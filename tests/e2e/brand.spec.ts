import { expect, test } from '@playwright/test'

const alt = 'Taifa Sacco 3D logo: Your Sacco for all Seasons'

test('home shows the 3D brand showcase after the stats bar, with a join button', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('section', { has: page.locator('#brand-title') })
  await expect(section.getByRole('img', { name: alt })).toBeVisible()
  await expect(section.getByRole('link', { name: 'Become a member' })).toHaveAttribute('href', '/membership')
  const after = await page.locator('#stats-title').evaluate((h) => h.closest('section')?.nextElementSibling?.querySelector('#brand-title') != null)
  expect(after).toBe(true)
})

test('about hero shows the 3D logo; header keeps the flat logo; sharing tags set', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('main section').first().getByRole('img', { name: alt })).toBeVisible()
  await expect(page.locator('header img[alt="Taifa Sacco logo"]')).toBeVisible()
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /taifa-3d-logo\.png$/)
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /taifa-3d-logo\.png$/)
})
