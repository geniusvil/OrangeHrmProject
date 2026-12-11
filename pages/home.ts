import { expect, type Locator, type Page } from '@playwright/test';
import { Header } from '../elements/header';

export class HomePage
{
  readonly page: Page;
  readonly header: Header;
  // readonly footer: Footer;

  constructor(page: Page)
  {
    this.page = page;
    this.header = new Header(page);
  }

  async goto()
  {
    const domain = process.env.domain;
    await this.page.goto(domain!);

    const closeBtn = this.page
      .locator(
        [
          'button[aria-label*="close" i]',
          '[class*="cookie" i] [class*="close" i]',
          '#cookie-notice .close',
          'button:has-text("×")',
          'button:has-text("✕")',
        ].join(', ')
      )
      .first();

    // Click only if the banner actually appears
    try
    {
      await closeBtn.waitFor({ state: 'visible', timeout: 5000 });
      await closeBtn.click();
      await expect(closeBtn).toBeHidden();
    } catch
    {
      console.log('No cookie banner shown');
    }
  }
}