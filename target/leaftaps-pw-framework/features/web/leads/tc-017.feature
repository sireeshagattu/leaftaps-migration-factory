@web @regression @leads @crm
Feature: TC017 - Delete a lead and verify it can no longer be found
  Migrated by migrate_test from TC017_DeleteLead, keeping the legacy step text.

  @tc-017
  Scenario Outline: TC017 - Delete a lead and verify it can no longer be found
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {leadId}
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title
    When Click Find Leads Link in My Leads Page
    And Type lead id in Find Leads Page as {leadId}
    And Click Find Leads button in Find Leads Page
    Then Verify no records are displayed

    Examples:
      | companyName | firstName | lastName |
      | lg-del-co   | Dean      | Deleted  |
