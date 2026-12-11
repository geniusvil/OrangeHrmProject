import { type Locator, type Page } from '@playwright/test';
import { PricingPage } from '../pages/pricing';
import { HomePage } from '../pages/home';
import { SolutionsMenu } from '../elements/header/solutions-menu';
import { WhyOrangeHrmMenu } from './header/why-orangehrm-menu';
import { ResourcesMenu } from '../elements/header/resources-menu';
import { CompanyMenu } from '../elements/header/company-menu';
import { GlobalMenu } from '../elements/header/global-menu';
import { BookAFreeDemoPage } from '../pages/book-a-free-demo';
import { ContactSalesPage } from '../pages/contact-sales';

export class Header
{
    readonly page: Page;
    readonly logo: Locator;
    readonly solutionsButton: Locator;
    readonly whyOrangeHrmButton: Locator;
    readonly resourcesButton: Locator;
    readonly companyButton: Locator;
    readonly pricingLink: Locator;
    readonly globalButton: Locator;
    readonly bookAFreeDemoLink: Locator;
    readonly contactSalesLink: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.logo = page.locator('.navbar-menu').getByAltText('OrangeHRM Logo');
        this.solutionsButton = page.locator('button.nav-link', { hasText: 'Solutions' });
        this.whyOrangeHrmButton = page.locator('button.nav-link', { hasText: 'Why OrangeHRM' });
        this.resourcesButton = page.locator('button.nav-link', { hasText: 'Resources' });
        this.companyButton = page.locator('button.nav-link', { hasText: 'Company' });
        this.pricingLink = page.locator('a.nav-link', { hasText: 'Pricing' });
        const navMenu = page.locator('ul.lan-menu-website');
        this.globalButton = navMenu.locator('#headerLanguageBar');
        this.bookAFreeDemoLink = navMenu.locator('a[href="/book-a-free-demo"]');
        this.contactSalesLink = navMenu.locator('a[href="/contact-sales"]');
    }

    async clickLogo()
    {
        await this.logo.click();
        return new HomePage(this.page);
    }

    async hoverSolutionsButton()
    {
        await this.solutionsButton.hover();
        return new SolutionsMenu(this.page);
    }

    async hoverWhyOrangeHrmButton()
    {
        await this.whyOrangeHrmButton.hover();
        return new WhyOrangeHrmMenu(this.page);
    }

    async hoverResourcesButton()
    {
        await this.resourcesButton.hover();
        return new ResourcesMenu(this.page);
    }

    async hoverCompanyButton()
    {
        await this.companyButton.hover();
        return new CompanyMenu(this.page, this.companyButton);
    }

    async clickPricingLink()
    {
        await this.pricingLink.click();
        return new PricingPage(this.page);
    }

    async clickGlobalButton()
    {
        await this.globalButton.click();
        return new GlobalMenu(this.page, this.globalButton);
    }

    async clickBookAFreeDemo()
    {
        await this.bookAFreeDemoLink.click();
        return new BookAFreeDemoPage(this.page);
    }

    async clickContactSales()
    {
        await this.contactSalesLink.click();
        return new ContactSalesPage(this.page);
    }



}