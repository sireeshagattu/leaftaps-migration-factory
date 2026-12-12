import { expect } from '@playwright/test';
import { Then, When } from '../bdd';
import { valueOf } from '../support/legacy-values';

// Legacy DuplicateLeadPage.verifyTitle (src/main/java/pages/DuplicateLeadPage.java:11)
Then('Verify the Duplicate Lead Page Title', async ({ page }) => {
  await expect(page).toHaveTitle('Duplicate Lead | opentaps CRM');
});

// Legacy DuplicateLeadPage.verifyCompanyName (src/main/java/pages/DuplicateLeadPage.java:18)
Then(/^Verify the pre-filled company name is (.*)$/, async ({ duplicateLeadPage, ctx }, companyName: string) => {
  await expect(duplicateLeadPage.companyName).toHaveValue(valueOf(ctx, companyName));
});

// Legacy DuplicateLeadPage.verifyFirstName (src/main/java/pages/DuplicateLeadPage.java:24)
Then(/^Verify the pre-filled first name is (.*)$/, async ({ duplicateLeadPage, ctx }, firstName: string) => {
  await expect(duplicateLeadPage.firstName).toHaveValue(valueOf(ctx, firstName));
});

// Legacy DuplicateLeadPage.verifyLastName (src/main/java/pages/DuplicateLeadPage.java:30)
Then(/^Verify the pre-filled last name is (.*)$/, async ({ duplicateLeadPage, ctx }, lastName: string) => {
  await expect(duplicateLeadPage.lastName).toHaveValue(valueOf(ctx, lastName));
});

// Legacy DuplicateLeadPage.clickCreateLead (src/main/java/pages/DuplicateLeadPage.java:36)
When('Click Create Lead button in Duplicate Lead Page', async ({ duplicateLeadPage }) => {
  await duplicateLeadPage.createLead.click();
});
