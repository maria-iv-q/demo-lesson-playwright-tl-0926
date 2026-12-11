import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class UnexpectedErrorPage extends BasePage {
  readonly unexpectedErrorTitle: Locator
  readonly retryMessage: Locator

  constructor(page: Page) {
    super(page)
    this.unexpectedErrorTitle = page.getByRole('heading', { name: 'An unexpected error has occurred' })
    this.retryMessage = page.getByText('Please retry your request later')
  }

  async checkUnexpectedErrorVisible(): Promise<void> {
    await expect(this.unexpectedErrorTitle).toBeVisible()
    await expect(this.retryMessage).toBeVisible()
  }
}