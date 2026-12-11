import { expect, test } from '@playwright/test'
import { LoginPage } from '../../pom/pages/LoginPage'

test('sign-in form cannot be submitted with empty required fields', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.open()

  await expect(loginPage.usernameField).toHaveValue('')
  await expect(loginPage.passwordField).toHaveValue('')

  await loginPage.signInButton.click()

  expect(await loginPage.usernameField.evaluate((element) => element.matches(':invalid'))).toBe(
    true,
  )
  expect(await loginPage.passwordField.evaluate((element) => element.matches(':invalid'))).toBe(
    true,
  )
  await expect(page).toHaveURL('https://fe-delivery.tallinn-learning.ee/signin')
})
