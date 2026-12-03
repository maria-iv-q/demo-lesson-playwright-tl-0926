import { expect, test } from '@playwright/test'

test('sign-in form cannot be submitted with empty required fields', async ({ page }) => {
  await page.goto('https://fe-delivery.tallinn-learning.ee/signin')

  const usernameField = page.getByTestId('username-input')
  const passwordField = page.getByTestId('password-input')

  await expect(usernameField).toHaveValue('')
  await expect(passwordField).toHaveValue('')

  await page.getByTestId('signIn-button').click()

  expect(await usernameField.evaluate((element) => element.matches(':invalid'))).toBe(true)
  expect(await passwordField.evaluate((element) => element.matches(':invalid'))).toBe(true)
  await expect(page).toHaveURL('https://fe-delivery.tallinn-learning.ee/signin')
})
