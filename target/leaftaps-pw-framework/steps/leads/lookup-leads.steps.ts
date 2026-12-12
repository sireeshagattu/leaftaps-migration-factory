import { LookupLeadsPage } from '@domains/leads/pages/lookup-leads.page';
import type { ScenarioContext } from '@testleaf/pw-asset/fixtures';
import type { ScenarioState } from '@fixtures/scenario-state';
import { When } from '../bdd';
import { valueOf } from '../support/legacy-values';

// The Lookup Leads page lives in the popup a Merge Leads "Lookup" click opened
// (merge-leads.steps.ts), not in the main page, so it is built on that window.
const lookupPage = (ctx: ScenarioContext<ScenarioState>) => new LookupLeadsPage(ctx.get('lookupWindow'));

// Legacy LookupLeadsPage.typeLeadId (src/main/java/pages/LookupLeadsPage.java:12)
When(/^Type lead id in Lookup Leads Page as (.*)$/, async ({ ctx }, leadId: string) => {
  await lookupPage(ctx).leadId.fill(valueOf(ctx, leadId));
});

// Legacy LookupLeadsPage.clickFindLeadsButton (src/main/java/pages/LookupLeadsPage.java:18)
When('Click Find Leads button in Lookup Leads Page', async ({ ctx }) => {
  await lookupPage(ctx).findLeadsButton.click();
});

// Legacy LookupLeadsPage.clickFirstResultingLead (src/main/java/pages/LookupLeadsPage.java:26)
// Legacy switchToWindow(0): picking a result closes the popup and fills the Merge Leads
// form; later steps use the main page again. The click can end with the page already
// closed, which is the expected outcome, not an error.
When('Click the first resulting lead in Lookup Leads Page', async ({ ctx }) => {
  const lookup = ctx.get('lookupWindow');
  const closed = lookup.waitForEvent('close');
  await lookupPage(ctx).firstResultingLead.click().catch((err: unknown) => {
    if (!lookup.isClosed()) throw err;
  });
  await closed;
});
