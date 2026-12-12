@web @regression @leads @crm
Feature: TC019 - Verify the view lead page title and the field values of a new lead
  Migrated by migrate_test from TC019_ViewLeadFields, keeping the legacy step text.

  @tc-019
  Scenario Outline: TC019 - Verify the view lead page title and the field values of a new lead
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Type department in Create Lead Page as <department>
    And Type description in Create Lead Page as <description>
    And Click Create Lead button in Create Lead Page
    Then Verify the Page Title
    And Save lead id in View Lead Page as {leadId}
    And Verify the company name is {<companyName>} ({leadId})
    And Verify the first name is <firstName>
    And Verify the last name is <lastName>
    And Verify the status is Assigned
    And Verify the department is <department>
    And Verify the description is <description>
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName | department        | description                   |
      | lg-view-co  | Vera      | Viewer   | Quality Assurance | Fields shown on the view page |
