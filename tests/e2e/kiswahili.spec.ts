import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('taifa-lang', 'sw'))
})

test('Kiswahili: home title, footer and product names are translated', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Sacco yako kwa kila msimu/)
  await expect(page.locator('footer')).toContainText('Sacco ya kupokea amana yenye leseni ya SASRA')
  await page.goto('/products')
  await expect(page.getByRole('heading', { name: 'Amana ya Muda Maalum' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Fixed Deposit' })).toHaveCount(0)
})

test('Kiswahili: membership documents and PRECIOUS values', async ({ page }) => {
  await page.goto('/membership')
  await expect(page.getByRole('heading', { name: 'Watu binafsi' })).toBeVisible()
  await page.goto('/about')
  await expect(page.getByText('Weledi')).toBeVisible()
})
