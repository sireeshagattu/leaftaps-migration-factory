import type { Locator, Page } from '@playwright/test';

/**
 * Legacy FindLeadsPage, added by migrate_test.
 * @legacy FindLeadsPage
 */
export class FindLeadsPage {
  readonly firstName: Locator;
  readonly findLeadsButton: Locator;
  readonly firstResultingFirstName: Locator;
  readonly firstResultingLeadId: Locator;
  readonly leadId: Locator;

  constructor(page: Page) {
    this.firstName = page.locator('xpath=(//input[@name=\'firstName\'])[3]').first();
    this.findLeadsButton = page.locator('xpath=//button[text()=\'Find Leads\']').first();
    this.firstResultingFirstName = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-firstName\')]/a)[1]').first();
    this.firstResultingLeadId = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-partyId\')]/a)[1]').first();
    this.leadId = page.locator('xpath=//input[@name=\'id\']').first();
  }
}
