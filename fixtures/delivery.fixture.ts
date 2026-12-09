import { test as base } from '@playwright/test'
import { USERNAME, PASSWORD, BASE_API, loginPath, orderPath } from '../config/env-data'
import { OrderPage } from '../pom/pages/OrderPage'
import { FoundPage } from '../pom/pages/FoundPage'

type Fixtures = {
  OrderCreation: OrderPage
  auth: { jwt: string }
  orderId: string
  deliveredOrderId: string
  mainPage: FoundPage
}

export const test = base.extend<Fixtures>({
   auth: async ({ request }, use) => {
    // Authorization fixture: Fetch JWT and provide it
    //console.log('Init: getting jwt')
    const response = await request.post(`${BASE_API}${loginPath}`, {
      data: {
        username: USERNAME,
        password: PASSWORD,
      },
    })
    const jwt = await response.text()

    await use({ jwt })
  },

  OrderCreation: async ({ page,context, auth }, use) => {
    await context.addInitScript(
      ({ jwt, lang }) => {
        localStorage.setItem('jwt', jwt)
        localStorage.setItem('i18nextLng', lang)
      },
      { jwt: auth.jwt, lang: 'et' },
    )

    console.log('fixture used')

    const OrderCreation = new OrderPage(page)
    await OrderCreation.goto()

    await use(OrderCreation)
  },

   orderId: async ({ auth, request }, use) => {
    // Order ID fixture: Create an order and expose the orderId
    const response = await request.post(`${BASE_API}${orderPath}`, {
      data: {
        status: 'OPEN',
        customerName: 'John',
        customerPhone: '1234567',
        comment: 'no comment',
      },
      headers: {
        Authorization: `Bearer ${auth.jwt}`,
      },
    })

    const responseData = await response.json()
    const orderId = responseData.id
    console.log('order created with id: ', orderId)
    await use(orderId)
  },

  deliveredOrderId: async ({ auth, request }, use) => {
    // Order ID fixture: Create an order and expose the orderId
    const response = await request.post(`${BASE_API}${orderPath}`, {
      data: {
        status: 'DELIVERED',
        customerName: 'John',
        customerPhone: '1234567889',
        comment: 'no comment',
      },
      headers: {
        Authorization: `Bearer ${auth.jwt}`,
      },
    })
    const responseData = await response.json()
    const deliveredOrderId = responseData.id
    console.log('delivered order created with id: ', deliveredOrderId)
    await use(deliveredOrderId)
  },

  mainPage: async ({ page }, use) => {
    const mainPage = new FoundPage(page)
    await use(mainPage)
  },
})

export { expect } from '@playwright/test'
