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
  readonly companyName: Locator;
  readonly firstResultingCompanyName: Locator;
  readonly phoneTab: Locator;
  readonly phoneNumber: Locator;
  readonly emailTab: Locator;
  readonly emailAddress: Locator;
  readonly noRecords: Locator;

  constructor(page: Page) {
    this.firstName = page.locator('xpath=(//input[@name=\'firstName\'])[3]').first();
    this.findLeadsButton = page.locator('xpath=//button[text()=\'Find Leads\']').first();
    this.firstResultingFirstName = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-firstName\')]/a)[1]').first();
    this.firstResultingLeadId = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-partyId\')]/a)[1]').first();
    this.leadId = page.locator('xpath=//input[@name=\'id\']').first();
    this.companyName = page.locator('xpath=(//input[@name=\'companyName\'])[2]').first();
    this.firstResultingCompanyName = page.locator('xpath=(//div[contains(@class,\'x-grid3-col-companyName\')])[1]').first();
    this.phoneTab = page.locator('xpath=//span[text()=\'Phone\']').first();
    this.phoneNumber = page.locator('xpath=//input[@name=\'phoneNumber\']').first();
    this.emailTab = page.locator('xpath=//span[text()=\'Email\']').first();
    this.emailAddress = page.locator('xpath=//input[@name=\'emailAddress\']').first();
    this.noRecords = page.locator('xpath=//div[text()=\'No records to display\']').first();
  }
}
