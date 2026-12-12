import { expect } from '@playwright/test';
import { Then, When } from '../bdd';
import { uniqueValue, valueOf, uniquePhone, uniqueEmail } from '../support/legacy-values';

// Legacy FindLeadsPage.typeFirstName (src/main/java/pages/FindLeadsPage.java:23)
When(/^Type first name in Find Leads Page as (.*)$/, async ({ findLeadsPage, ctx }, firstName: string) => {
  await findLeadsPage.firstName.fill(uniqueValue(ctx, firstName));
});

// Legacy FindLeadsPage.clickFindLeadsButton (src/main/java/pages/FindLeadsPage.java:65)
When('Click Find Leads button in Find Leads Page', async ({ findLeadsPage }) => {
  await findLeadsPage.findLeadsButton.click();
});

// Legacy FindLeadsPage.verifyFirstResultingFirstName (src/main/java/pages/FindLeadsPage.java:78)
Then(/^Verify the first resulting first name is (.*)$/, async ({ findLeadsPage, ctx }, firstName: string) => {
  await expect(findLeadsPage.firstResultingFirstName).toHaveText(valueOf(ctx, firstName));
});

// Legacy FindLeadsPage.verifyFirstResultingLeadId (src/main/java/pages/FindLeadsPage.java:72)
Then(/^Verify the first resulting lead id is (.*)$/, async ({ findLeadsPage, ctx }, leadId: string) => {
  await expect(findLeadsPage.firstResultingLeadId).toHaveText(valueOf(ctx, leadId));
});

// Legacy FindLeadsPage.clickFirstResultingLead (src/main/java/pages/FindLeadsPage.java:97)
When('Click the first resulting lead', async ({ findLeadsPage }) => {
  await findLeadsPage.firstResultingLeadId.click();
});

// Legacy FindLeadsPage.verifyTitle (src/main/java/pages/FindLeadsPage.java:11)
Then('Verify the Find Leads Page Title', async ({ page }) => {
  await expect(page).toHaveTitle('Find Leads | opentaps CRM');
});

// Legacy FindLeadsPage.typeLeadId (src/main/java/pages/FindLeadsPage.java:17)
When(/^Type lead id in Find Leads Page as (.*)$/, async ({ findLeadsPage, ctx }, leadId: string) => {
  await findLeadsPage.leadId.fill(valueOf(ctx, leadId));
});

// Legacy FindLeadsPage.typeCompanyName (src/main/java/pages/FindLeadsPage.java:35)
When(/^Type company name in Find Leads Page as (.*)$/, async ({ findLeadsPage, ctx }, companyName: string) => {
  await findLeadsPage.companyName.fill(uniqueValue(ctx, companyName));
});

// Legacy FindLeadsPage.verifyFirstResultingCompanyName (src/main/java/pages/FindLeadsPage.java:84)
Then(/^Verify the first resulting company name is (.*)$/, async ({ findLeadsPage, ctx }, companyName: string) => {
  await expect(findLeadsPage.firstResultingCompanyName).toHaveText(valueOf(ctx, companyName));
});

// Legacy FindLeadsPage.clickPhoneTab (src/main/java/pages/FindLeadsPage.java:41)
When('Click Phone tab in Find Leads Page', async ({ findLeadsPage }) => {
  await findLeadsPage.phoneTab.click();
});

// Legacy FindLeadsPage.typePhoneNumber (src/main/java/pages/FindLeadsPage.java:47)
When(/^Type phone number in Find Leads Page as (.*)$/, async ({ findLeadsPage, ctx }, phoneNumber: string) => {
  await findLeadsPage.phoneNumber.fill(uniquePhone(ctx, phoneNumber));
});

// Legacy FindLeadsPage.clickEmailTab (src/main/java/pages/FindLeadsPage.java:53)
When('Click Email tab in Find Leads Page', async ({ findLeadsPage }) => {
  await findLeadsPage.emailTab.click();
});

// Legacy FindLeadsPage.typeEmailAddress (src/main/java/pages/FindLeadsPage.java:59)
When(/^Type email address in Find Leads Page as (.*)$/, async ({ findLeadsPage, ctx }, email: string) => {
  await findLeadsPage.emailAddress.fill(uniqueEmail(ctx, email));
});

// Legacy FindLeadsPage.verifyNoRecords (src/main/java/pages/FindLeadsPage.java:90)
Then('Verify no records are displayed', async ({ findLeadsPage }) => {
  await expect(findLeadsPage.noRecords).toHaveText('No records to display');
});
