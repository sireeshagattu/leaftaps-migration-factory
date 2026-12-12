import { When } from '../bdd';
import { uniqueValue } from '../support/legacy-values';

// Legacy EditLeadPage.typeCompanyName (src/main/java/pages/EditLeadPage.java:11)
When(/^Type company name in Edit Lead Page as (.*)$/, async ({ editLeadPage, ctx }, companyName: string) => {
  await editLeadPage.companyName.fill(uniqueValue(ctx, companyName));
});

// Legacy EditLeadPage.clickUpdate (src/main/java/pages/EditLeadPage.java:41)
When('Click Update button in Edit Lead Page', async ({ editLeadPage }) => {
  await editLeadPage.update.click();
});
