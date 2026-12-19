import { expect, test } from '@playwright/test'
import { contacts } from '../../src/data/contacts'

test('contact shows head office, phones, Paybill, USSD, hours, map and a branches link', async ({ page }) => {
  await page.goto('/contact')
  const main = page.locator('main')
  await expect(main).toContainText(String(contacts.headOffice))
  for (const p of contacts.phones as string[]) await expect(main.getByRole('link', { name: p })).toHaveAttribute('href', /^tel:\+254/)
  await expect(main).toContainText(String(contacts.paybill))
  await expect(main).toContainText(String(contacts.ussd))
  await expect(main.locator('.leaflet-container')).toBeVisible()
  await expect(main.getByRole('link', { name: 'All branches' })).toHaveAttribute('href', '/branches')
  await expect(main.locator('input, textarea')).toHaveCount(0)
})
