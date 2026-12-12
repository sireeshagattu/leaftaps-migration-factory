import { expect } from '@playwright/test';
import { Then, When } from '../bdd';
import { valueOf } from '../support/legacy-values';

// Legacy MergeLeadsPage.verifyTitle (src/main/java/pages/MergeLeadsPage.java:11)
Then('Verify the Merge Leads Page Title', async ({ page }) => {
  await expect(page).toHaveTitle('Merge Leads | opentaps CRM');
});

// Legacy MergeLeadsPage.clickFromLeadLookup (src/main/java/pages/MergeLeadsPage.java:18)
// Legacy switchToWindow(1): the lookup opens a popup window; the Lookup Leads steps act on it.
When('Click From Lead lookup in Merge Leads Page', async ({ mergeLeadsPage, page, ctx }) => {
  const [lookup] = await Promise.all([page.waitForEvent('popup'), mergeLeadsPage.fromLeadLookup.click()]);
  ctx.set('lookupWindow', lookup);
});

// Legacy MergeLeadsPage.verifyFromLeadId (src/main/java/pages/MergeLeadsPage.java:32)
Then(/^Verify the From Lead id is (.*)$/, async ({ mergeLeadsPage, ctx }, leadId: string) => {
  await expect(mergeLeadsPage.fromLeadId).toHaveValue(valueOf(ctx, leadId));
});

// Legacy MergeLeadsPage.clickToLeadLookup (src/main/java/pages/MergeLeadsPage.java:25)
// Legacy switchToWindow(1), as for the From lookup.
When('Click To Lead lookup in Merge Leads Page', async ({ mergeLeadsPage, page, ctx }) => {
  const [lookup] = await Promise.all([page.waitForEvent('popup'), mergeLeadsPage.toLeadLookup.click()]);
  ctx.set('lookupWindow', lookup);
});

// Legacy MergeLeadsPage.verifyToLeadId (src/main/java/pages/MergeLeadsPage.java:38)
Then(/^Verify the To Lead id is (.*)$/, async ({ mergeLeadsPage, ctx }, leadId: string) => {
  await expect(mergeLeadsPage.toLeadId).toHaveValue(valueOf(ctx, leadId));
});

// Legacy MergeLeadsPage.clickMerge (src/main/java/pages/MergeLeadsPage.java:45)
// Deliberate difference from legacy: LeafTaps asks "Are you sure?" (a JS confirm) before
// merging. Legacy never accepts it (no acceptAlert, no unhandled-prompt setting), so it
// most likely fails here too; Playwright would dismiss it and cancel the merge. Accepting
// it does what the test means to do: merge the two leads.
When('Click Merge button in Merge Leads Page', async ({ mergeLeadsPage, page }) => {
  page.once('dialog', (dialog) => dialog.accept());
  await mergeLeadsPage.mergeLink.click();
});
