@web @regression @leads @crm
Feature: TC014 - Edit the company name of a lead
  Migrated by migrate_test from TC014_EditLeadCompany, keeping the legacy step text.

  @tc-014
  Scenario Outline: TC014 - Edit the company name of a lead
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {leadId}
    And Click Edit in View Lead Page
    And Type company name in Edit Lead Page as <newCompanyName>
    And Click Update button in Edit Lead Page
    Then Verify the Page Title
    And Verify the company name is {<newCompanyName>} ({leadId})
    And Verify the first name is <firstName>
    And Verify the last name is <lastName>
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName | newCompanyName |
      | lg-ed-co    | Edith     | Editor   | lg-ed-new      |
