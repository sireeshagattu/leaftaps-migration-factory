import type { Locator, Page } from '@playwright/test';

/**
 * Legacy MyLeadsPage, added by migrate_test.
 * @legacy MyLeadsPage
 */
export class MyLeadsPage {
  readonly createLeadLink: Locator;
  readonly findLeadsLink: Locator;
  readonly mergeLeadsLink: Locator;

  constructor(page: Page) {
    this.createLeadLink = page.getByRole('link', { name: 'Create Lead', exact: true });
    this.findLeadsLink = page.getByRole('link', { name: 'Find Leads', exact: true });
    this.mergeLeadsLink = page.getByRole('link', { name: 'Merge Leads', exact: true });
  }
}
