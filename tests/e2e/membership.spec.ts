import { expect, test } from '@playwright/test'
import { membership } from '../../src/data/membership'

test('membership: published who, benefits and documents, costs left to the branch', async ({ page }) => {
  await page.goto('/membership')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Taifa member')
  await expect(page.getByRole('link', { name: 'Nearest branch' }).first()).toHaveAttribute('href', '/branches?nearest=1')
  for (const who of membership.whoCanJoin) await expect(page.getByText(who, { exact: true })).toBeVisible()
  for (const b of membership.benefits) await expect(page.getByText(b, { exact: true })).toBeVisible()
  for (const d of membership.documents) await expect(page.getByRole('heading', { name: d.group })).toBeVisible()
  // Joining costs disagree on Taifa's own page, so they stay with the branch.
  await expect(page.getByText('Confirmed at your branch')).toHaveCount(1)
  await expect(page.getByText(/1,100|Minimum share subscription/)).toHaveCount(0)
  await expect(page.getByRole('link', { name: /taifasacco\.coop\/who-can-join-us/ })).toHaveAttribute('href', 'https://taifasacco.coop/who-can-join-us/')
  await expect(page.locator('form input')).toHaveCount(0) // rule 7: no fields at all here
})
