import type { Locator, Page } from '@playwright/test';

/**
 * Legacy LookupLeadsPage, added by migrate_test.
 * @legacy LookupLeadsPage
 */
export class LookupLeadsPage {
  readonly leadId: Locator;
  readonly findLeadsButton: Locator;
  readonly firstResultingLead: Locator;

  constructor(page: Page) {
    this.leadId = page.locator('xpath=//input[@name=\'id\']').first();
    this.findLeadsButton = page.locator('xpath=//button[text()=\'Find Leads\']').first();
    this.firstResultingLead = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-partyId\')]/a)[1]').first();
  }
}
