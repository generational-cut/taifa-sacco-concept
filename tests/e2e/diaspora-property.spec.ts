import { expect, test } from '@playwright/test'
import { branches } from '../../src/data/branches'

test('diaspora: remote channels, steps and a diaspora desk using the head-office phone', async ({ page }) => {
  await page.goto('/diaspora')
  await expect(page.locator('[data-channel]', { hasText: 'Internet banking' })).toBeVisible()
  await expect(page.locator('[data-channel]', { hasText: 'Pesalink' })).toBeVisible()
  const hq = branches.find((b) => /head office/i.test(b.name))!
  const digits = hq.phone.replace(/\D/g, '').slice(1)
  await expect(page.getByRole('link', { name: /\+254/ })).toHaveAttribute('href', `tel:+254${digits}`)
  await expect(page.getByRole('heading', { name: 'Talk to the diaspora desk' })).toBeVisible()
  await expect(page.locator('main input')).toHaveCount(0)
})

test('property: partners from data, no prices, "Listings coming soon"', async ({ page }) => {
  await page.goto('/property')
  await expect(page.locator('[data-property-partner]', { hasText: 'Certified Homes' })).toBeVisible()
  await expect(page.locator('[data-listings]')).toContainText('Listings coming soon')
  await expect(page.locator('main')).not.toContainText(/KSh\s?\d/)
})
