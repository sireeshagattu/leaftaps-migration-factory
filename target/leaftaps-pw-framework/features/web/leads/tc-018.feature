@web @regression @leads @crm
Feature: TC018 - Merge two leads and verify only the target lead remains
  Migrated by migrate_test from TC018_MergeLeads, keeping the legacy step text.

  @tc-018
  Scenario Outline: TC018 - Merge two leads and verify only the target lead remains
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <fromCompany>
    And Type first name in Create Lead Page as <fromFirstName>
    And Type last name in Create Lead Page as <fromLastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {fromId}
    And Click Leads Tab in View Lead Page
    And Click Create Lead Link in My Leads Page
    And Type company name in Create Lead Page as <toCompany>
    And Type first name in Create Lead Page as <toFirstName>
    And Type last name in Create Lead Page as <toLastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {toId}
    And Click Leads Tab in View Lead Page
    And Click Merge Leads Link in My Leads Page
    Then Verify the Merge Leads Page Title
    When Click From Lead lookup in Merge Leads Page
    And Type lead id in Lookup Leads Page as {fromId}
    And Click Find Leads button in Lookup Leads Page
    And Click the first resulting lead in Lookup Leads Page
    Then Verify the From Lead id is {fromId}
    When Click To Lead lookup in Merge Leads Page
    And Type lead id in Lookup Leads Page as {toId}
    And Click Find Leads button in Lookup Leads Page
    And Click the first resulting lead in Lookup Leads Page
    Then Verify the To Lead id is {toId}
    When Click Merge button in Merge Leads Page
    Then Verify the Page Title
    And Verify the company name is {<toCompany>} ({toId})
    When Click Leads Tab in View Lead Page
    And Click Find Leads Link in My Leads Page
    And Type lead id in Find Leads Page as {fromId}
    And Click Find Leads button in Find Leads Page
    Then Verify no records are displayed
    When Type lead id in Find Leads Page as {toId}
    And Click Find Leads button in Find Leads Page
    And Click the first resulting lead
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | fromCompany | fromFirstName | fromLastName | toCompany | toFirstName | toLastName |
      | lg-mrg-from | Fred          | Source       | lg-mrg-to | Tara        | Target     |
