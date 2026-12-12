import type { Locator, Page } from '@playwright/test';

/**
 * Legacy EditLeadPage, added by migrate_test.
 * @legacy EditLeadPage
 */
export class EditLeadPage {
  readonly companyName: Locator;
  readonly update: Locator;
  readonly firstName: Locator;
  readonly department: Locator;
  readonly description: Locator;

  constructor(page: Page) {
    this.companyName = page.locator('#updateLeadForm_companyName');
    this.update = page.locator('xpath=//input[@value=\'Update\']').first();
    this.firstName = page.locator('#updateLeadForm_firstName');
    this.department = page.locator('#updateLeadForm_departmentName');
    this.description = page.locator('#updateLeadForm_description');
  }
}
