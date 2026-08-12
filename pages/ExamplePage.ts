import { Page, Locator, expect } from '@playwright/test';
import { CommonUtils } from '../utils/CommonUtils';

export class ExamplePage {
  readonly page: Page;
  // Intentionally wrong locator initially
  readonly learnMoreLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.learnMoreLink = page.getByRole('link', { name: 'Learn more' });
  }

  async navigate(): Promise<void> {
    CommonUtils.log('Navigating to Example Domain page');
    await this.page.goto('https://example.com');
  }

  async clickLearnMore(): Promise<void> {
    CommonUtils.log('Attempting to click "Learn more" link via Page Object...');
    await this.learnMoreLink.click({ timeout: 3000 });
  }

  async verifyOnIanaPage(): Promise<void> {
    CommonUtils.log('Verifying navigation to iana.org domain');
    await expect(this.page).toHaveURL(/iana\.org/);
  }
}
