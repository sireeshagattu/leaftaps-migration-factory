import { expect } from '@playwright/test';
import { Then, When } from '../bdd';
import { valueOf } from '../support/legacy-values';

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
