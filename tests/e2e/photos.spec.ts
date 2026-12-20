import { expect, test } from '@playwright/test'
import { photoCredits } from '../../src/data/photo-credits'
import { products } from '../../src/data/products'
import { productPhoto } from '../../src/lib/photos'

test('home loads images only from this site (and no hotlinks)', async ({ page }) => {
  const outside: string[] = []
  page.on('request', (r) => {
    if (r.resourceType() === 'image' && !r.url().startsWith('http://localhost')) outside.push(r.url())
  })
  await page.goto('/')
  await page.locator('#product-panel img').first().scrollIntoViewIfNeeded()
  await expect(page.locator('#product-panel img[src^="/photos/product-"]')).toHaveCount(products.savings.filter((n) => productPhoto(n)).length)
  expect(outside).toEqual([])
})

test('footer links to /credits, which lists every photo', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('contentinfo').getByRole('link', { name: 'Photo credits' }).click()
  await expect(page).toHaveURL(/\/credits$/)
  await expect(page.locator('[data-credit]')).toHaveCount(photoCredits.length)
  for (const c of photoCredits) {
    await expect(page.locator(`[data-credit="${c.id}"]`)).toContainText(c.author)
  }
})
