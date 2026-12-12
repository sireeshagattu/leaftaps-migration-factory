@web @regression @leads @crm
Feature: TC009 - Find a lead by first name
  Migrated by migrate_test from TC009_FindLeadByFirstName, keeping the legacy step text.

  @tc-009
  Scenario Outline: TC009 - Find a lead by first name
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
    And Type first name in Find Leads Page as <firstName>
    And Click Find Leads button in Find Leads Page
    Then Verify the first resulting first name is <firstName>
    And Verify the first resulting lead id is {leadId}
    When Click the first resulting lead
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName |
      | lg-find-co  | Fiona     | Finder   |
