import { expect, test } from '@playwright/test'
import { contacts } from '../../src/data/contacts'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const hasData = existsSync(resolve(process.cwd(), 'src/data/membership.ts'))

test('membership: steps, Paybill from src/data, and no invented requirements', async ({ page }) => {
  await page.goto('/membership')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Taifa member')
  await expect(page.getByRole('link', { name: 'Nearest branch' }).first()).toHaveAttribute('href', '/branches?nearest=1')
  if (!hasData) {
    await expect(page.getByText(String(contacts.paybill)).first()).toBeVisible()
    // Who can join, why, fees and documents all wait for verified data.
    await expect(page.getByText('Confirmed at your branch')).toHaveCount(4)
  }
  await expect(page.locator('form input')).toHaveCount(0) // rule 7: no fields at all here
})
