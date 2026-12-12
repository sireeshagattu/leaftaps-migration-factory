import { expect } from '@playwright/test';
import { Then, When } from '../bdd';
import { valueOf, saveValue } from '../support/legacy-values';

// Legacy ViewLeadPage.verifyTitle (src/main/java/pages/ViewLeadPage.java:19)
Then('Verify the Page Title', async ({ page }) => {
  await expect(page).toHaveTitle('View Lead | opentaps CRM');
});

// Legacy ViewLeadPage.verifyCompanyName (src/main/java/pages/ViewLeadPage.java:26)
Then(/^Verify the company name is (.*)$/, async ({ viewLeadPage, ctx }, companyName: string) => {
  await expect(viewLeadPage.companyName).toContainText(valueOf(ctx, companyName));
});

// Legacy ViewLeadPage.verifyFirstName (src/main/java/pages/ViewLeadPage.java:32)
Then(/^Verify the first name is (.*)$/, async ({ viewLeadPage, ctx }, firstName: string) => {
  await expect(viewLeadPage.firstName).toHaveText(valueOf(ctx, firstName));
});

// Legacy ViewLeadPage.verifyLastName (src/main/java/pages/ViewLeadPage.java:38)
Then(/^Verify the last name is (.*)$/, async ({ viewLeadPage, ctx }, lastName: string) => {
  await expect(viewLeadPage.lastName).toHaveText(valueOf(ctx, lastName));
});

// Legacy ViewLeadPage.verifyStatus (src/main/java/pages/ViewLeadPage.java:44)
Then(/^Verify the status is (.*)$/, async ({ viewLeadPage, ctx }, status: string) => {
  await expect(viewLeadPage.status).toHaveText(valueOf(ctx, status));
});

// Legacy ViewLeadPage.clickDelete (src/main/java/pages/ViewLeadPage.java:135)
When('Click Delete in View Lead Page', async ({ viewLeadPage }) => {
  await viewLeadPage.deleteLink.click();
});

// Legacy ViewLeadPage.verifyDepartment (src/main/java/pages/ViewLeadPage.java:50)
Then(/^Verify the department is (.*)$/, async ({ viewLeadPage, ctx }, department: string) => {
  await expect(viewLeadPage.department).toHaveText(valueOf(ctx, department));
});

// Legacy ViewLeadPage.verifyAnnualRevenue (src/main/java/pages/ViewLeadPage.java:56)
Then(/^Verify the annual revenue is (.*)$/, async ({ viewLeadPage, ctx }, annualRevenue: string) => {
  await expect(viewLeadPage.annualRevenue).toHaveText(valueOf(ctx, annualRevenue));
});

// Legacy ViewLeadPage.verifyNumberOfEmployees (src/main/java/pages/ViewLeadPage.java:62)
Then(/^Verify the number of employees is (.*)$/, async ({ viewLeadPage, ctx }, employees: string) => {
  await expect(viewLeadPage.numberOfEmployees).toHaveText(valueOf(ctx, employees));
});

// Legacy ViewLeadPage.verifyDescription (src/main/java/pages/ViewLeadPage.java:68)
Then(/^Verify the description is (.*)$/, async ({ viewLeadPage, ctx }, description: string) => {
  await expect(viewLeadPage.description).toHaveText(valueOf(ctx, description));
});

// Legacy ViewLeadPage.verifySource (src/main/java/pages/ViewLeadPage.java:74)
Then(/^Verify the source is (.*)$/, async ({ viewLeadPage, ctx }, source: string) => {
  await expect(viewLeadPage.source).toHaveText(valueOf(ctx, source));
});

// Legacy ViewLeadPage.verifyMarketingCampaign (src/main/java/pages/ViewLeadPage.java:80)
Then(/^Verify the marketing campaign is (.*)$/, async ({ viewLeadPage, ctx }, campaign: string) => {
  await expect(viewLeadPage.marketingCampaign).toHaveText(valueOf(ctx, campaign));
});

// Legacy ViewLeadPage.verifyIndustry (src/main/java/pages/ViewLeadPage.java:86)
Then(/^Verify the industry is (.*)$/, async ({ viewLeadPage, ctx }, industry: string) => {
  await expect(viewLeadPage.industry).toHaveText(valueOf(ctx, industry));
});

// Legacy ViewLeadPage.verifyOwnership (src/main/java/pages/ViewLeadPage.java:92)
Then(/^Verify the ownership is (.*)$/, async ({ viewLeadPage, ctx }, ownership: string) => {
  await expect(viewLeadPage.ownership).toHaveText(valueOf(ctx, ownership));
});

// Legacy ViewLeadPage.verifyEmail (src/main/java/pages/ViewLeadPage.java:99)
Then(/^Verify the email is (.*)$/, async ({ ctx, page }, email: string) => {
  await expect(page.getByRole('link', { name: valueOf(ctx, email), exact: true })).toBeVisible();
});

// Legacy ViewLeadPage.verifyPhoneNumber (src/main/java/pages/ViewLeadPage.java:105)
Then(/^Verify the phone number is (.*)$/, async ({ ctx, page }, phoneNumber: string) => {
  await expect(page.locator(`xpath=//div[contains(@class,'tabletext') and contains(.,'${valueOf(ctx, phoneNumber)}')]`).first()).toContainText(valueOf(ctx, phoneNumber));
});

// Legacy ViewLeadPage.getLeadId (src/main/java/pages/ViewLeadPage.java:111)
When(/^Save lead id in View Lead Page as \{(\w+)\}$/, async ({ viewLeadPage, ctx }, name: string) => {
  saveValue(ctx, name, await viewLeadPage.leadId());
});

// Legacy ViewLeadPage.clickLeadsTab (src/main/java/pages/ViewLeadPage.java:117)
When('Click Leads Tab in View Lead Page', async ({ viewLeadPage }) => {
  await viewLeadPage.leadsTabLink.click();
});

// Legacy ViewLeadPage.clickEdit (src/main/java/pages/ViewLeadPage.java:123)
When('Click Edit in View Lead Page', async ({ viewLeadPage }) => {
  await viewLeadPage.editLink.click();
});

// Legacy ViewLeadPage.clickDuplicateLead (src/main/java/pages/ViewLeadPage.java:129)
When('Click Duplicate Lead in View Lead Page', async ({ viewLeadPage }) => {
  await viewLeadPage.duplicateLeadLink.click();
});
