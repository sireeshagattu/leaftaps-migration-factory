@web @regression @leads @crm
Feature: TC016 - Duplicate a lead and verify the copy gets its own lead id
  Migrated by migrate_test from TC016_DuplicateLead, keeping the legacy step text.

  @tc-016
  Scenario Outline: TC016 - Duplicate a lead and verify the copy gets its own lead id
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {originalId}
    And Click Duplicate Lead in View Lead Page
    Then Verify the Duplicate Lead Page Title
    And Verify the pre-filled company name is <companyName>
    And Verify the pre-filled first name is <firstName>
    And Verify the pre-filled last name is <lastName>
    When Click Create Lead button in Duplicate Lead Page
    And Save lead id in View Lead Page as {copyId}
    Then Verify the Page Title
    And Verify the company name is <companyName>
    And Verify the first name is <firstName>
    And Verify the last name is <lastName>
    And Check that {copyId} differs from {originalId}
    When Click Delete in View Lead Page
    And Click Find Leads Link in My Leads Page
    And Type lead id in Find Leads Page as {originalId}
    And Click Find Leads button in Find Leads Page
    And Click the first resulting lead
    And Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName  |
      | lg-dup-co   | Dora      | Duplicate |
