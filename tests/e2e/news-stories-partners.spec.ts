import { expect, test } from '@playwright/test'
import { news } from '../../src/data/news'
import { partners } from '../../src/data/partners'
import { stories } from '../../src/data/stories'
import { sortNews } from '../../src/lib/news'

test('news: newest first, undated last and marked "Date not stated"', async ({ page }) => {
  await page.goto('/news')
  const items = page.locator('[data-news-item]')
  await expect(items).toHaveCount(news.length)
  const order = sortNews(news)
  for (let i = 0; i < order.length; i++) await expect(items.nth(i)).toContainText(order[i].title)
  const undated = order.filter((n) => !n.date)
  if (undated.length) await expect(items.last()).toContainText('Date not stated')
  for (const n of news) await expect(page.locator(`a[href="${n.source}"]`).first()).toBeAttached()
})

test('stories without consent show only headline, publication and link', async ({ page }) => {
  await page.goto('/stories')
  const cards = page.locator('[data-story]')
  await expect(cards).toHaveCount(stories.length)
  for (const [i, s] of stories.entries()) {
    const card = cards.nth(i)
    await expect(card).toContainText(s.title)
    await expect(card.locator(`a[href="${s.source}"]`)).toBeVisible()
    if (!s.consent) {
      await expect(card.locator('img, blockquote, q')).toHaveCount(0)
      await expect(card).not.toContainText(s.product)
    }
  }
  await expect(page.locator('main img')).toHaveCount(0)
})

test('partners: one card per partner with what it does for members', async ({ page }) => {
  await page.goto('/partners')
  const cards = page.locator('[data-partner]')
  await expect(cards).toHaveCount(partners.length)
  for (const [i, p] of partners.entries()) {
    await expect(cards.nth(i)).toContainText(p.name)
    await expect(cards.nth(i)).toContainText(p.what)
  }
})
