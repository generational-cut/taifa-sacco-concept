import { expect, test } from '@playwright/test'

async function openChat(page: import('@playwright/test').Page, isMobile: boolean) {
  if (isMobile) await page.getByRole('navigation', { name: /quick/i }).getByRole('button', { name: 'Ask Taifa' }).click()
  else await page.getByRole('button', { name: 'Ask Taifa' }).click()
  const dialog = page.getByRole('dialog', { name: 'Ask Taifa' })
  await expect(dialog).toBeVisible()
  return dialog
}

test('Ask Taifa answers a loan question and warns about PINs', async ({ page }, info) => {
  await page.goto('/')
  const dialog = await openChat(page, info.project.name.startsWith('phone'))
  const box = dialog.getByRole('textbox', { name: 'Your question' })
  await expect(box).toBeFocused()

  await box.fill('Loan of 200,000 for 12 months')
  await box.press('Enter')
  await expect(dialog.locator('[data-reply]').last()).toContainText('sample rate')

  await box.fill('what is my PIN')
  await dialog.getByRole('button', { name: 'Send' }).click()
  await expect(dialog.locator('[data-warning]')).toContainText('Never share your PIN')

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('a branch answer links to that branch on the map', async ({ page }, info) => {
  await page.goto('/')
  const dialog = await openChat(page, info.project.name.startsWith('phone'))
  await dialog.getByRole('button', { name: 'Branch in Karatina' }).click()
  await dialog.getByRole('link', { name: 'See all branches' }).click()
  await expect(page).toHaveURL(/\/branches$/)
  await expect(page.getByRole('heading', { name: /Karatina/ }).first()).toBeVisible()
})
