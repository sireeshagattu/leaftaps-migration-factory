import { expect } from '@playwright/test';
import { Then, When } from '../bdd';

// Legacy MyLeadsPage.clickCreateLeadLink (src/main/java/pages/MyLeadsPage.java:19)
When('Click Create Lead Link in My Leads Page', async ({ myLeadsPage }) => {
  await myLeadsPage.createLeadLink.click();
});

// Legacy MyLeadsPage.verifyTitle (src/main/java/pages/MyLeadsPage.java:37)
Then('Verify the My Leads Page Title', async ({ page }) => {
  await expect(page).toHaveTitle('My Leads | opentaps CRM');
});

// Legacy MyLeadsPage.clickFindLeadsLink (src/main/java/pages/MyLeadsPage.java:25)
When('Click Find Leads Link in My Leads Page', async ({ myLeadsPage }) => {
  await myLeadsPage.findLeadsLink.click();
});

// Legacy MyLeadsPage.clickMergeLeadsLink (src/main/java/pages/MyLeadsPage.java:31)
When('Click Merge Leads Link in My Leads Page', async ({ myLeadsPage }) => {
  await myLeadsPage.mergeLeadsLink.click();
});
