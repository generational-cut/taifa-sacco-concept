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

test('about hero shows the 3D logo; header shows the logo; sharing tags set', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('main section').first().getByRole('img', { name: alt })).toBeVisible()
  await expect(page.locator('header img[alt="Taifa Sacco logo"]')).toBeVisible()
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /taifa-3d-logo\.png$/)
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /taifa-3d-logo\.png$/)
})

test('header 3D logo is sharp (2x pixels or more) and not stretched; favicons stay flat', async ({ page }) => {
  await page.goto('/')
  const logo = page.locator('header img[alt="Taifa Sacco logo"]')
  await expect(logo).toHaveAttribute('src', /taifa-3d-mark/)
  const m = await logo.evaluate((img: HTMLImageElement) => {
    const r = img.getBoundingClientRect()
    return { w: r.width, h: r.height, nw: img.naturalWidth, nh: img.naturalHeight }
  })
  expect(m.nw).toBeGreaterThanOrEqual(2 * m.w - 1)
  expect(Math.abs(m.w / m.h - m.nw / m.nh)).toBeLessThan(0.03)
  expect(m.h).toBeGreaterThanOrEqual(44) // readable, and a tap target, at 375 px
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon-32.png')
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/apple-touch-icon.png')
})
