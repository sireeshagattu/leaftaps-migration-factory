@web @regression @leads @crm
Feature: TC008 - Create a lead with a mandatory field left empty and verify the validation error
  Migrated by migrate_test from TC008_CreateLeadMissingMandatoryField, keeping the legacy step text.

  @tc-008
  Scenario Outline: TC008 - Create a lead with a mandatory field left empty and verify the validation error
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Click Create Lead button expecting a validation error
    Then Verify the error message contains <expectedError>

    Examples:
      | companyName | firstName | lastName | expectedError                 |
      | lg-neg-co   | Nina      |          | crmsfa.createLead.lastName    |
      |             | Nate      | Missing  | crmsfa.createLead.companyName |
      | lg-neg-co   |           | Missing  | crmsfa.createLead.firstName   |
