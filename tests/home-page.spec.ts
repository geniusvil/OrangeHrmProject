import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home';

test('verify has title OrangeHRM', async ({ page }) =>
{
  var homePage = new HomePage(page);
  await homePage.goto();
  await expect(homePage.page).toHaveTitle(/OrangeHRM/);
});
