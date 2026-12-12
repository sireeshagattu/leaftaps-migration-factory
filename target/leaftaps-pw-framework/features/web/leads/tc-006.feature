@web @regression @leads @crm
Feature: TC006 - Create a lead with only the mandatory fields
  Migrated by migrate_test from TC006_CreateLeadMandatoryFields, keeping the legacy step text.

  @tc-006
  Scenario Outline: TC006 - Create a lead with only the mandatory fields
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button in Create Lead Page
    Then Verify the Page Title
    And Verify the company name is <companyName>
    And Verify the first name is <firstName>
    And Verify the last name is <lastName>
    And Verify the status is Assigned
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName |
      | lg-mand-co  | Mandy     | Required |
      | lg-mand-co2 | Rick      | Fields   |
