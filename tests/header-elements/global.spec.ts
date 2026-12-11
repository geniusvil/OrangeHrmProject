import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home';

var homePage: HomePage;

test.beforeEach('Setup', async ({ page }) =>
{
  console.log(`beforeEach`);
  homePage = new HomePage(page);
  await homePage.goto();
});

test('verify Global submenu visibility', async () =>
{
  const globalMenu = await homePage.header.clickGlobalButton();

  await expect(globalMenu.submenu).toBeVisible();

  const links = [
    globalMenu.globalLink,
    globalMenu.usaLink,
    globalMenu.seychellesLink,
    globalMenu.gccLink,
    globalMenu.caribbeanLink,
  ];

  for (const link of links)
  {
    await expect(link).toBeVisible();
  }

  const texts = [
    globalMenu.globalText,
    globalMenu.usaText,
    globalMenu.seychellesText,
    globalMenu.gccText,
    globalMenu.caribbeanText,
  ];

  for (const text of texts)
  {
    await expect(text).toBeVisible();
  }
});

test('navigate to Seychelles from the Global menu', async () =>
{
  const globalMenu = await homePage.header.clickGlobalButton();

  await globalMenu.seychellesLink.click();

  await expect(homePage.page).toHaveURL(/\/seychelles/);
  await expect(homePage.page.getByRole('heading', { name: 'Seychelles for Modern Workforces', exact: false }))
    .toBeVisible();
});