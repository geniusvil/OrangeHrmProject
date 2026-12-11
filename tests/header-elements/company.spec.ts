import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home';

var homePage: HomePage;

test.beforeEach('Setup', async ({ page }) =>{
  console.log(`beforeEach`);
  homePage = new HomePage(page);
  await homePage.goto();
});

test('verify Company submenu visibility', async () =>{
  const companyMenu = await homePage.header.hoverCompanyButton();

  await expect(companyMenu.submenu).toBeVisible();

  const links = [
    companyMenu.starterLink,
    companyMenu.advancedLink,
    companyMenu.partnerLink,
    companyMenu.aboutUsLink,
    companyMenu.pressReleasesLink,
    companyMenu.newsArticlesLink,
    companyMenu.careersLink,
    companyMenu.contactUsLink,
  ];

  for (const link of links){
    await expect(link).toBeVisible();
  }
});

test('navigate to About Us from the Company menu', async ({ page }) =>{
  const companyMenu = await homePage.header.hoverCompanyButton();

  await companyMenu.aboutUsLink.click();

  await expect(page).toHaveURL(/\/company\/about-orangehrm/);
  await expect(page.getByRole('heading', { name: 'About OrangeHRM', exact: true }))
    .toBeVisible();
});
