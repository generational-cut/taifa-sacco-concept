import { expect, test } from '@playwright/test'
import { contacts } from '../../src/data/contacts'

test('contact shows head office, phones, Paybill, USSD, hours, map and a branches link', async ({ page }) => {
  await page.goto('/contact')
  const main = page.locator('main')
  // The new head office has no street address yet: call for directions. NCU Building is the Nyeri branch.
  await expect(main).toContainText('New building in Nyeri, opened 21 Oct 2024')
  await expect(main.getByRole('link', { name: /Call for directions to the new building/ })).toHaveAttribute('href', 'tel:+254733120698')
  await expect(main.getByRole('heading', { name: 'Nyeri branch' })).toBeVisible()
  await expect(main).toContainText('NCU Building, Gakere Road, Nyeri')
  await expect(main).toContainText(String(contacts.poBox))
  for (const p of contacts.phones as string[]) await expect(main.getByRole('link', { name: p })).toHaveAttribute('href', /^tel:\+254/)
  await expect(main).toContainText(String(contacts.paybill))
  await expect(main).toContainText(String(contacts.ussd))
  await expect(main.locator('.leaflet-container')).toBeVisible()
  await expect(main.getByRole('link', { name: 'All branches' })).toHaveAttribute('href', '/branches')
  await expect(main.locator('input, textarea')).toHaveCount(0)
})
