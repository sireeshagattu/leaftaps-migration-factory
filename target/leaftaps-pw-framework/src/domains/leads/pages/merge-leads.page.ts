import type { Locator, Page } from '@playwright/test';

/**
 * Legacy MergeLeadsPage, added by migrate_test.
 * @legacy MergeLeadsPage
 */
export class MergeLeadsPage {
  readonly fromLeadLookup: Locator;
  readonly fromLeadId: Locator;
  readonly toLeadLookup: Locator;
  readonly toLeadId: Locator;
  readonly mergeLink: Locator;

  constructor(page: Page) {
    this.fromLeadLookup = page.locator('xpath=(//img[@alt=\'Lookup\'])[1]/parent::a').first();
    this.fromLeadId = page.locator('[name="partyIdFrom"]').first();
    this.toLeadLookup = page.locator('xpath=(//img[@alt=\'Lookup\'])[2]/parent::a').first();
    this.toLeadId = page.locator('[name="partyIdTo"]').first();
    this.mergeLink = page.getByRole('link', { name: 'Merge', exact: true });
  }
}
