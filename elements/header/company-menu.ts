import { type Locator, Page } from '@playwright/test';

export class CompanyMenu
{
    readonly submenu: Locator;
    readonly starterLink: Locator;
    readonly advancedLink: Locator;
    readonly partnerLink: Locator;
    readonly aboutUsLink: Locator;
    readonly pressReleasesLink: Locator;
    readonly newsArticlesLink: Locator;
    readonly careersLink: Locator;
    readonly contactUsLink: Locator;

    constructor(page: Page, companyButton: Locator)
    {
        this.submenu = companyButton
            .locator('xpath=..') //means “select the parent of this button.”
            .locator('.dropdown-menu-mega-company');

        const leftMenu = this.submenu.locator('.left-sub-menu');
        // By href (most stable if link text changes)
        this.starterLink = leftMenu.locator('a[href="/open-source-hr-software"]');
        this.advancedLink = leftMenu.locator('a[href="/30-day-free-trial"]');
        this.partnerLink = leftMenu.locator('a[href="/why-orangehrm/partners/partner-programs"]');

        const rightMenu = this.submenu.locator('.right-menu');
        this.aboutUsLink = rightMenu.locator('a[href="/company/about-orangehrm"]');
        this.pressReleasesLink = rightMenu.locator('a[href="/company/press-releases"]');
        this.newsArticlesLink = rightMenu.locator('a[href="/company/news-articles"]');
        this.careersLink = rightMenu.locator('a[href="/company/careers"]');
        this.contactUsLink = rightMenu.locator('a[href="/company/contact-us"]');
    }
}

