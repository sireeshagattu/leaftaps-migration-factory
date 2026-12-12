import type { Locator, Page } from '@playwright/test';

/**
 * Legacy EditLeadPage, added by migrate_test.
 * @legacy EditLeadPage
 */
export class EditLeadPage {
  readonly companyName: Locator;
  readonly update: Locator;

  constructor(page: Page) {
    this.companyName = page.locator('#updateLeadForm_companyName');
    this.update = page.locator('xpath=//input[@value=\'Update\']').first();
  }
}
