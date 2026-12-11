import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home';
import { CompanyMenu } from '../elements/header/company-menu';

var homePage: HomePage;

test.beforeEach('Setup', async ({ page }) =>
{
  console.log(`beforeEach`);
  homePage = new HomePage(page);
  await homePage.goto();
});

test('verify header elements are visible', async () =>
{
  console.log(`Simple test`);

  await expect(homePage.header.logo).toBeVisible();
  await expect(homePage.header.solutionsButton).toBeVisible();
  await expect(homePage.header.whyOrangeHrmButton).toBeVisible();
  await expect(homePage.header.resourcesButton).toBeVisible();

  await expect(homePage.header.companyButton).toBeVisible();
  var companyMenu = new CompanyMenu(homePage.page, homePage.header.companyButton);
  await expect(companyMenu.submenu).toBeHidden();

  await expect(homePage.header.pricingLink).toBeVisible();
  await expect(homePage.header.globalButton).toBeVisible();
  await expect(homePage.header.bookAFreeDemoLink).toBeVisible();
  await expect(homePage.header.contactSalesLink).toBeVisible();
});
