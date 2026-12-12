@web @regression @leads @crm
Feature: TC011 - Find a lead by company name
  Migrated by migrate_test from TC011_FindLeadByCompany, keeping the legacy step text.

  @tc-011
  Scenario Outline: TC011 - Find a lead by company name
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {leadId}
    And Click Leads Tab in View Lead Page
    And Click Find Leads Link in My Leads Page
    And Type company name in Find Leads Page as <companyName>
    And Click Find Leads button in Find Leads Page
    Then Verify the first resulting company name is <companyName>
    And Verify the first resulting lead id is {leadId}
    When Click the first resulting lead
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName |
      | lg-comp-co  | Cora      | Company  |
