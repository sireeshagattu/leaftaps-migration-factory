@web @regression @leads @crm
Feature: TC010 - Find a lead by its lead id
  Migrated by migrate_test from TC010_FindLeadByLeadId, keeping the legacy step text.

  @tc-010
  Scenario Outline: TC010 - Find a lead by its lead id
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
    Then Verify the Find Leads Page Title
    When Type lead id in Find Leads Page as {leadId}
    And Click Find Leads button in Find Leads Page
    Then Verify the first resulting lead id is {leadId}
    And Verify the first resulting first name is <firstName>
    When Click the first resulting lead
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName |
      | lg-id-co    | Ivan      | Identity |
