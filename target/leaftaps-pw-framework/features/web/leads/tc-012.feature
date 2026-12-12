@web @regression @leads @crm
Feature: TC012 - Find a lead by phone number
  Migrated by migrate_test from TC012_FindLeadByPhone, keeping the legacy step text.

  @tc-012
  Scenario Outline: TC012 - Find a lead by phone number
    Given I am logged in to LeafTaps
    And CRM is clicked
    And Click Leads Tab in My Home Page
    And Click Create Lead Link in My Leads Page
    When Type company name in Create Lead Page as <companyName>
    And Type first name in Create Lead Page as <firstName>
    And Type last name in Create Lead Page as <lastName>
    And Type phone area code in Create Lead Page as <areaCode>
    And Type phone number in Create Lead Page as {phone}
    And Click Create Lead button in Create Lead Page
    And Save lead id in View Lead Page as {leadId}
    And Click Leads Tab in View Lead Page
    And Click Find Leads Link in My Leads Page
    And Click Phone tab in Find Leads Page
    And Type phone number in Find Leads Page as {phone}
    And Click Find Leads button in Find Leads Page
    Then Verify the first resulting lead id is {leadId}
    When Click the first resulting lead
    Then Verify the phone number is {phone}
    When Click Delete in View Lead Page
    Then Verify the My Leads Page Title

    Examples:
      | companyName | firstName | lastName | areaCode |
      | lg-ph-co    | Phil      | Phone    | 555      |
