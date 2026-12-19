import { expect, test } from '@playwright/test'
import { products } from '../../src/data/products'
import { reducingBalance } from '../../src/lib/loan'

test('products lists every product from src/data in its section', async ({ page }) => {
  await page.goto('/products')
  for (const [group, names] of Object.entries(products)) {
    const section = page.locator(`section#${group}`)
    await expect(section).toBeVisible()
    for (const name of names) await expect(section.getByText(name, { exact: true })).toBeVisible()
  }
})

test('full calculator: typed amount updates the monthly repayment; rate is labelled as a sample', async ({ page }) => {
  await page.goto('/products#calculator')
  const calc = page.locator('section#calculator')
  await expect(calc.getByRole('heading', { level: 2 })).toBeInViewport()
  await expect(calc.getByText('sample rate, confirm at your branch')).toBeVisible()
  await calc.getByRole('spinbutton', { name: 'Loan amount' }).fill('500000')
  const expected = Math.round(reducingBalance(500_000, 24, 1).monthly).toLocaleString('en-KE')
  await expect(calc.locator('[aria-live="polite"]')).toContainText(expected)
  await calc.locator('summary', { hasText: 'Repayment by year' }).click()
  await expect(calc.getByRole('row')).toHaveCount(3) // header + 2 years
})

test('home calculator links to the full one', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Open the full calculator' }).click()
  await expect(page).toHaveURL(/\/products#calculator$/)
})
