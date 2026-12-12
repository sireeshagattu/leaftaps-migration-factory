@web @regression @leads @crm
Feature: TC015 - Edit company, first name, department and description of a lead
  Migrated by migrate_test from TC015_EditLeadMultipleFields, keeping the legacy step text.

  @tc-015
  Scenario Outline: TC015 - Edit company, first name, department and description of a lead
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
    And Type first name in Edit Lead Page as <newFirstName>
    And Type department in Edit Lead Page as <newDepartment>
    And Type description in Edit Lead Page as <newDescription>
    And Click Update button in Edit Lead Page
    Then Verify the Page Title
    And Verify the company name is {<newCompanyName>} ({leadId})
    And Verify the first name is <newFirstName>
    And Verify the last name is <lastName>
    And Verify the department is <newDepartment>
    And Verify the description is <newDescription>
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName | newCompanyName | newFirstName | newDepartment | newDescription                 |
      | lg-ed2-co   | Eddie     | Multi    | lg-ed2-new     | Edwin        | Support       | Edited by the multi field test |
