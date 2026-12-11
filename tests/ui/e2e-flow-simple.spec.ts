import { test } from '../../fixtures/delivery.fixture'
import { LoginPage } from '../../pom/pages/LoginPage'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'
import { OrderPage } from '../../pom/pages/OrderPage'
import { FoundPage } from '../../pom/pages/FoundPage'
import { expect } from '@playwright/test'

test('TL-17-1 signIn button disabled when incorrect data inserted', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkVisible()
  await loginPage.signInButton.checkEnabled(false)
})

test('TL-17-2 login with correct credentials and verify order creation page', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.statusButton.checkVisible()
  await orderCreationPage.usernameField.checkVisible()
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.commentField.checkVisible()
})

test('TL-23-1 verify order creation page', async ({ OrderCreation }) => {
  await OrderCreation.statusButton.checkVisible()
  await OrderCreation.usernameField.checkVisible()
  await OrderCreation.phoneField.checkVisible()
  await OrderCreation.commentField.checkVisible()
})

test('TL-23-2 verify order creation page', async ({ OrderCreation, orderId }) => {
  console.log(orderId)
  await OrderCreation.statusButton.checkVisible()
  await OrderCreation.usernameField.checkVisible()
  await OrderCreation.phoneField.checkVisible()
  await OrderCreation.commentField.checkVisible()
})

test('TL-23-3 find delivered order test', async ({ OrderCreation, deliveredOrderId, mainPage }) => {
  await OrderCreation.statusButton.click()
  await OrderCreation.searchOrderInput.fill(deliveredOrderId)
  await OrderCreation.searchButton.click()
  await expect(mainPage.orderDetailsBlock).toBeVisible()
  await expect(mainPage.deliveredStatus).toBeVisible()
})

test('TL-23-4 create order', async ({ OrderCreation }) => {
  await OrderCreation.usernameField.fill(faker.lorem.word(2))
  await OrderCreation.phoneField.fill(faker.lorem.word(6))
  await OrderCreation.commentField.fill(faker.lorem.word(8))
  await OrderCreation.orderButton.click()
  await OrderCreation.successPopup.checkVisible()
  await expect(OrderCreation.successPopup.titleEt).toBeVisible()
})
