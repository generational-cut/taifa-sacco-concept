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

test('every product card has a one-line description and a details panel with its source', async ({ page }) => {
  const { productDetails } = await import('../../src/data/product-details')
  const { products } = await import('../../src/data/products')
  // Every product in the data has an entry, and every description is 12 words at most.
  for (const name of Object.values(products).flat()) {
    expect(productDetails[name], name).toBeDefined()
    expect(productDetails[name].description.split(/\s+/).filter(Boolean).length, name).toBeLessThanOrEqual(12)
  }
  await page.goto('/products')
  await expect(page.getByText('Details at your branch', { exact: true })).toHaveCount(0)
  const eagle = page.locator('li', { has: page.getByRole('heading', { name: "Eagle's Account" }) })
  await expect(eagle.getByText(productDetails["Eagle's Account"].description)).toBeVisible()
  await eagle.getByRole('button', { name: /See details/ }).click()
  const panel = page.getByRole('dialog', { name: "Eagle's Account" })
  await expect(panel.getByText('Students in colleges and secondary schools')).toBeVisible()
  await expect(panel.getByText('Confirmed at your branch')).toBeVisible()
  await expect(panel.getByRole('link', { name: /eagles-accountfor-students/ })).toHaveAttribute('href', 'https://taifasacco.coop/eagles-accountfor-students/')
  await page.keyboard.press('Escape')
  await expect(panel).toHaveCount(0)
  await expect(eagle.getByRole('button', { name: /See details/ })).toBeFocused()

  // No published description: "Ask at any branch".
  const piggy = page.locator('li', { has: page.getByRole('heading', { name: 'Taifa Piggy Bank' }) })
  await expect(piggy.getByText('Ask at any branch')).toBeVisible()
})
