import { expect } from '@playwright/test';
import { buildLead } from '@domains/leads/data/lead.builder';
import { Given, Then, When } from '../bdd';
import { uniqueValue, valueOf, uniqueEmail, uniquePhone } from '../support/legacy-values';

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

// Legacy CreateLeadPage.typeDepartment (src/main/java/pages/CreateLeadPage.java:37)
When(/^Type department in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, department: string) => {
  await createLeadPage.department.fill(valueOf(ctx, department));
});

// Legacy CreateLeadPage.typeAnnualRevenue (src/main/java/pages/CreateLeadPage.java:43)
When(/^Type annual revenue in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, annualRevenue: string) => {
  await createLeadPage.annualRevenue.fill(valueOf(ctx, annualRevenue));
});

// Legacy CreateLeadPage.typeNumberOfEmployees (src/main/java/pages/CreateLeadPage.java:49)
When(/^Type number of employees in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, employees: string) => {
  await createLeadPage.numberOfEmployees.fill(valueOf(ctx, employees));
});

// Legacy CreateLeadPage.typeDescription (src/main/java/pages/CreateLeadPage.java:55)
When(/^Type description in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, description: string) => {
  await createLeadPage.description.fill(valueOf(ctx, description));
});

// Legacy CreateLeadPage.typeEmail (src/main/java/pages/CreateLeadPage.java:73)
When(/^Type email in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, email: string) => {
  await createLeadPage.email.fill(uniqueEmail(ctx, email));
});

// Legacy CreateLeadPage.typePhoneAreaCode (src/main/java/pages/CreateLeadPage.java:61)
When(/^Type phone area code in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, areaCode: string) => {
  await createLeadPage.phoneAreaCode.fill(valueOf(ctx, areaCode));
});

// Legacy CreateLeadPage.typePhoneNumber (src/main/java/pages/CreateLeadPage.java:67)
When(/^Type phone number in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, phoneNumber: string) => {
  await createLeadPage.phoneNumber.fill(uniquePhone(ctx, phoneNumber));
});

// Legacy CreateLeadPage.selectSource (src/main/java/pages/CreateLeadPage.java:79)
When(/^Select source in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, source: string) => {
  await createLeadPage.source.selectOption({ label: valueOf(ctx, source) });
});

// Legacy CreateLeadPage.selectMarketingCampaign (src/main/java/pages/CreateLeadPage.java:85)
When(/^Select marketing campaign in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, campaign: string) => {
  await createLeadPage.marketingCampaign.selectOption({ label: valueOf(ctx, campaign) });
});

// Legacy CreateLeadPage.selectIndustry (src/main/java/pages/CreateLeadPage.java:91)
When(/^Select industry in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, industry: string) => {
  await createLeadPage.industry.selectOption({ label: valueOf(ctx, industry) });
});

// Legacy CreateLeadPage.selectOwnership (src/main/java/pages/CreateLeadPage.java:97)
When(/^Select ownership in Create Lead Page as (.*)$/, async ({ createLeadPage, ctx }, ownership: string) => {
  await createLeadPage.ownership.selectOption({ label: valueOf(ctx, ownership) });
});
