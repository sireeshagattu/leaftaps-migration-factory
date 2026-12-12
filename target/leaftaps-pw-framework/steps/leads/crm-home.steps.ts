import { When } from '../bdd';

// Legacy HomePage.clickCRMSFA (src/main/java/pages/HomePage.java:25)
When('CRM is clicked', async ({ crmHomePage }) => {
  await crmHomePage.openCrm();
});

// Legacy MyHomePage.clickLeadsTab (src/main/java/pages/MyHomePage.java:19)
When('Click Leads Tab in My Home Page', async ({ crmHomePage }) => {
  await crmHomePage.openLeadsTab();
});
