import { expect } from '@playwright/test';
import { buildLead } from '@domains/leads/data/lead.builder';
import { Given, Then, When } from '../bdd';
import { uniqueValue, valueOf } from '../support/legacy-values';

Given('I open the Create Lead form', async ({ crmHomePage, createLeadPage }) => {
  await crmHomePage.openCrm();
  await crmHomePage.openLeadsTab();
  await createLeadPage.open();
});

When('I create a lead with a unique company and last name', async ({ createLeadPage, ctx }) => {
  const lead = buildLead();
  ctx.set('lead', lead);
  await createLeadPage.create(lead);
});

Then('the View Lead page should be displayed', async ({ page }) => {
  await expect(page).toHaveTitle('View Lead | opentaps CRM');
});

Then('the lead details should match what I entered', async ({ viewLeadPage, ctx }) => {
  const lead = ctx.get('lead');
  await expect(viewLeadPage.companyName).toContainText(lead.companyName);
  await expect(viewLeadPage.firstName).toHaveText(lead.firstName);
  await expect(viewLeadPage.lastName).toHaveText(lead.lastName);
});

// Legacy CreateLeadPage.typeCompanyName (src/main/java/pages/CreateLeadPage.java:19)
When(/^Type company name in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, companyName: string) => {
  await createLeadPage.companyName.fill(uniqueValue(ctx, companyName));
});

// Legacy CreateLeadPage.typeFirstName (src/main/java/pages/CreateLeadPage.java:25)
When(/^Type first name in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, firstName: string) => {
  await createLeadPage.firstName.fill(uniqueValue(ctx, firstName));
});

// Legacy CreateLeadPage.typeLastName (src/main/java/pages/CreateLeadPage.java:31)
When(/^Type last name in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, lastName: string) => {
  await createLeadPage.lastName.fill(uniqueValue(ctx, lastName).trim());
});

// Legacy CreateLeadPage.clickCreateLead (src/main/java/pages/CreateLeadPage.java:103)
When('Click Create Lead button in Create Lead Page', async ({ createLeadPage }) => {
  await createLeadPage.submit.click();
});

// Legacy CreateLeadPage.clickCreateLeadExpectingError (src/main/java/pages/CreateLeadPage.java:110)
When('Click Create Lead button expecting a validation error', async ({ createLeadPage }) => {
  await createLeadPage.submit.click();
});

// Legacy CreateLeadPage.verifyErrorMessage (src/main/java/pages/CreateLeadPage.java:116)
Then(/^Verify the error message contains (.*)$/, async ({ createLeadPage, ctx }, expectedText: string) => {
  await expect(createLeadPage.errorMessage).toContainText(valueOf(ctx, expectedText));
});
