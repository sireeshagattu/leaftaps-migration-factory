import { When } from '../bdd';
import { uniqueValue, valueOf } from '../support/legacy-values';

// Legacy EditLeadPage.typeCompanyName (src/main/java/pages/EditLeadPage.java:11)
When(/^Type company name in Edit Lead Page as (.*)$/, async ({ editLeadPage, ctx }, companyName: string) => {
  await editLeadPage.companyName.fill(uniqueValue(ctx, companyName));
});

// Legacy EditLeadPage.clickUpdate (src/main/java/pages/EditLeadPage.java:41)
When('Click Update button in Edit Lead Page', async ({ editLeadPage }) => {
  await editLeadPage.update.click();
});

// Legacy EditLeadPage.typeFirstName (src/main/java/pages/EditLeadPage.java:17)
When(/^Type first name in Edit Lead Page as (.*)$/, async ({ editLeadPage, ctx }, firstName: string) => {
  await editLeadPage.firstName.fill(uniqueValue(ctx, firstName));
});

// Legacy EditLeadPage.typeDepartment (src/main/java/pages/EditLeadPage.java:29)
When(/^Type department in Edit Lead Page as (.*)$/, async ({ editLeadPage, ctx }, department: string) => {
  await editLeadPage.department.fill(valueOf(ctx, department));
});

// Legacy EditLeadPage.typeDescription (src/main/java/pages/EditLeadPage.java:35)
When(/^Type description in Edit Lead Page as (.*)$/, async ({ editLeadPage, ctx }, description: string) => {
  await editLeadPage.description.fill(valueOf(ctx, description));
});
