import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pom/pages/LoginPage'
import { faker } from '@faker-js/faker/locale/en'
import { OrderPage } from '../../pom/pages/OrderPage'
import { FoundPage } from '../../pom/pages/FoundPage'
import { UnexpectedErrorPage } from '../../pom/pages/UnexpectedErrorPage'

const beUrl = 'https://backend.tallinn-learning.ee';
const tempJwt = 'eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ1c2VyLXFhYS1hbGwiLCJleHAiOjE3OTYwNTY4ODQsImlhdCI6MTc5NjAzODg4NH0.xTfKz82LgtF_1dF3lgIJiKFmvMhArEUTHK0BWP05Scfj7PZ3cA3dCcEKPSaAQnczf03FXGIotMg1KdYrNmyoHA'
const createdOrderResponse = {
    status: 'OPEN',
    courierId: null,
    customerName: 'test',
    customerPhone: '1234567',
    comment: 'comment ',
    id: 21324,
  }

const deliveredOrderResponse = {
  status: 'DELIVERED',
  courierId: 123,
  customerName: 'test customer',
  customerPhone: '1234567',
  comment: 'comment',
  id: 21325,
}

test('TL-22-1 mocked signIn test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = new OrderPage(page)
  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(10))
  await loginPage.passwordField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/login/student`, async (route) => {
    await route.fulfill({
      status:200,
      body: tempJwt
    })
  })
  await loginPage.signInButton.click()
  await orderPage.statusButton.checkVisible()
})

test('TL-22-2 mocked create order test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = new OrderPage(page)
  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(10))
  await loginPage.passwordField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/login/student`, async (route) => {
    await route.fulfill({
      status: 200,
      body: tempJwt,
    })
  })
  await loginPage.signInButton.click()
  await orderPage.statusButton.checkVisible()
  //await page.unrouteAll() - выключение обработчика

  await orderPage.usernameField.fill(faker.lorem.word(10))
  await orderPage.phoneField.fill(faker.lorem.word(10))
  await orderPage.commentField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/orders**`, async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(createdOrderResponse),
      })
    } else if(route.request().method() === 'GET') {
    } else {
        await route.abort();
      }
    })
  await orderPage.orderButton.click()
  await orderPage.successPopup.checkVisible()
  await expect(orderPage.successPopup.notificationPopupText).toContainText(
    String(createdOrderResponse.id))
  // const innerText = await orderPage.successPopup.notificationPopupText.innerText();
  // expect(innerText.includes(String(createdOrderResponse.id))).toBeTruthy();
})

test('TL-22-3 mocked find order test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = new OrderPage(page)
  const foundPage = new FoundPage(page)

  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(10))
  await loginPage.passwordField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/login/student`, async (route) => {
    await route.fulfill({
      status: 200,
      body: tempJwt,
    })
  })
  await loginPage.signInButton.click()
  await orderPage.statusButton.checkVisible()

  await orderPage.usernameField.fill(faker.lorem.word(10))
  await orderPage.phoneField.fill(faker.lorem.word(10))
  await orderPage.commentField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/orders**`, async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(createdOrderResponse),
      })
    } else if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(createdOrderResponse),
      })
    } else {
      await route.abort()
    }
  })
  await orderPage.orderButton.click()
  await orderPage.successPopup.checkVisible()
  await expect(orderPage.successPopup.notificationPopupText).toContainText(
    String(createdOrderResponse.id),
  )
  await orderPage.successPopup.popupCloseButton.click()
  await orderPage.statusButton.click()
  await orderPage.searchOrderInput.fill(createdOrderResponse.id)
  await orderPage.searchButton.click()
  await expect(foundPage.orderDetailsBlock).toBeVisible()
})

test('TL-22-4 mocked find delivered order test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = new OrderPage(page)
  const foundPage = new FoundPage(page)

  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(10))
  await loginPage.passwordField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/login/student`, async (route) => {
    await route.fulfill({
      status: 200,
      body: tempJwt,
    })
  })
  await loginPage.signInButton.click()
  await orderPage.statusButton.checkVisible()

  await page.route(`${beUrl}/orders**`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        body: JSON.stringify(deliveredOrderResponse),
      })
    } else {
      await route.abort()
    }
  })
  await orderPage.statusButton.click()
  await orderPage.searchOrderInput.fill(deliveredOrderResponse.id)
  await orderPage.searchButton.click()

  await expect(foundPage.orderDetailsBlock).toBeVisible()
  await expect(foundPage.deliveredStatus).toBeVisible()
})

test('TL-22-5 mocked find order returns 500 test', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderPage = new OrderPage(page)
  const unexpectedErrorPage = new UnexpectedErrorPage(page)

  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(10))
  await loginPage.passwordField.fill(faker.lorem.word(10))
  await page.route(`${beUrl}/login/student`, async (route) => {
    await route.fulfill({
      status: 200,
      body: tempJwt,
    })
  })
  await loginPage.signInButton.click()
  await orderPage.statusButton.checkVisible()

  await page.route(`${beUrl}/orders**`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 500,
        body: JSON.stringify({ message: 'Order not found' }),
      })
    } else {
      await route.abort()
    }
  })
  await orderPage.statusButton.click()
  await orderPage.searchOrderInput.fill('999999')
  await orderPage.searchButton.click()

  await unexpectedErrorPage.checkUnexpectedErrorVisible()
})

