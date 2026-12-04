import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class FoundPage extends BasePage {
  readonly page: Page
  readonly orderDetailsBlock: Locator
  readonly deliveredStatus: Locator

  constructor(page: Page) {
    super(page)
    this.page = page
    this.orderDetailsBlock = page.locator('.order-details')
    this.deliveredStatus = page.getByTestId('status-DELIVERED-active')
  }
  async checkFoundPageVisible(visible = true): Promise<void> {
    await expect(this.orderDetailsBlock).toBeVisible({ visible })
  }
}
