import { type Page, Locator } from '@playwright/test';

export class GlobalMenu
{
    readonly submenu: Locator;
    readonly globalLink: Locator;
    readonly globalText: Locator;
    readonly usaLink: Locator;
    readonly usaText: Locator;
    readonly seychellesLink: Locator;
    readonly seychellesText: Locator;
    readonly gccLink: Locator;
    readonly gccText: Locator;
    readonly caribbeanLink: Locator;
    readonly caribbeanText: Locator;

    constructor(page: Page, globalButton: Locator)
    {
        this.submenu = globalButton
            .locator('xpath=..')
            .locator('.region-select-menu.show');

        // By href (most stable if link text changes)
        this.globalLink = this.submenu.locator('a[href="/"]', { hasText: 'Global' });
        this.globalText = this.submenu.locator('a[href="/"]', { hasText: 'Worldwide — all regions' });

        this.usaLink = this.submenu.locator('a[href="/hr-software-usa"]');
        this.usaText = this.submenu.locator('a[href="/hr-software-usa"]', { hasText: 'United States' });

        this.seychellesLink = this.submenu.locator('a[href="/seychelles"]');
        this.seychellesText = this.submenu.locator('a[href="/seychelles"]', { hasText: 'Republic of Seychelles' });

        this.gccLink = this.submenu.locator('a[href="/hr-software-middle-east"]');
        this.gccText = this.submenu.locator('a[href="/hr-software-middle-east"]', { hasText: 'Gulf Cooperation Council' });

        this.caribbeanLink = this.submenu.locator('a[href="/hr-software-caribbean"]');
        this.caribbeanText = this.submenu.locator('a[href="/hr-software-caribbean"]', { hasText: 'Caribbean Region' });
    }
}
