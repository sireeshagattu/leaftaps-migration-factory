import type { Locator, Page } from '@playwright/test';

/**
 * Legacy MyLeadsPage, added by migrate_test.
 * @legacy MyLeadsPage
 */
export class MyLeadsPage {
  readonly createLeadLink: Locator;

  constructor(page: Page) {
    this.createLeadLink = page.getByRole('link', { name: 'Create Lead', exact: true });
  }
}
