@web @regression @leads @crm
Feature: TC007 - Create a lead filling every optional field and verify them on the view page
  Migrated by migrate_test from TC007_CreateLeadAllFields, keeping the legacy step text.

  @tc-007
  Scenario Outline: TC007 - Create a lead filling every optional field and verify them on the view page
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Type department in Create Lead Page as <department>
    And Type annual revenue in Create Lead Page as <annualRevenue>
    And Type number of employees in Create Lead Page as <employees>
    And Type description in Create Lead Page as <description>
    And Type email in Create Lead Page as <emailPrefix>
    And Type phone area code in Create Lead Page as <areaCode>
    And Type phone number in Create Lead Page as {phone}
    And Select source in Create Lead Page as <source>
    And Select marketing campaign in Create Lead Page as <campaign>
    And Select industry in Create Lead Page as <industry>
    And Select ownership in Create Lead Page as <ownership>
    And Click Create Lead button in Create Lead Page
    Then Verify the Page Title
    And Verify the company name is <companyName>
    And Verify the first name is <firstName>
    And Verify the last name is <lastName>
    And Verify the department is <department>
    And Verify the annual revenue is <revenueShown>
    And Verify the number of employees is <employees>
    And Verify the description is <description>
    And Verify the source is <source>
    And Verify the marketing campaign is <campaign>
    And Verify the industry is <industry>
    And Verify the ownership is <ownership>
    And Verify the email is <emailPrefix>
    And Verify the phone number is {phone}
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName | department        | annualRevenue | employees | description                            | emailPrefix | areaCode | source    | campaign   | industry          | ownership   | revenueShown |
      | lg-all-co   | Alma      | Complete | Quality Assurance | 120000        | 25        | Lead created with every optional field | lg-all      | 555      | Cold Call | Automobile | Computer Software | Partnership | $120,000.00  |
