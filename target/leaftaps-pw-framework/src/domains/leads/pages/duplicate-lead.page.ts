import type { Locator, Page } from '@playwright/test';

/**
 * Legacy DuplicateLeadPage, added by migrate_test.
 * @legacy DuplicateLeadPage
 */
export class DuplicateLeadPage {
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly createLead: Locator;

  constructor(page: Page) {
    this.companyName = page.locator('#createLeadForm_companyName');
    this.firstName = page.locator('#createLeadForm_firstName');
    this.lastName = page.locator('#createLeadForm_lastName');
    this.createLead = page.locator('.smallSubmit').first();
  }
}
