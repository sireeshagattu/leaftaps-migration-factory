import type { Page, Locator } from '@playwright/test';

/** View Lead details page (title "View Lead | opentaps CRM"). */
export class ViewLeadPage {
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly editLink: Locator;
  readonly deleteLink: Locator;
  readonly status: Locator;
  readonly department: Locator;
  readonly annualRevenue: Locator;
  readonly numberOfEmployees: Locator;
  readonly description: Locator;
  readonly source: Locator;
  readonly marketingCampaign: Locator;
  readonly industry: Locator;
  readonly ownership: Locator;
  readonly leadsTabLink: Locator;
  readonly duplicateLeadLink: Locator;

  constructor(private readonly page: Page) {
    this.companyName = page.locator('#viewLead_companyName_sp');
    this.firstName = page.locator('#viewLead_firstName_sp');
    this.lastName = page.locator('#viewLead_lastName_sp');
    this.editLink = page.getByRole('link', { name: 'Edit', exact: true });
    this.deleteLink = page.getByRole('link', { name: 'Delete', exact: true });
    this.status = page.locator('#viewLead_statusId_sp');
    this.department = page.locator('#viewLead_departmentName_sp');
    this.annualRevenue = page.locator('#viewLead_annualRevenue_sp');
    this.numberOfEmployees = page.locator('#viewLead_numberEmployees_sp');
    this.description = page.locator('#viewLead_description_sp');
    this.source = page.locator('#viewLead_dataSources_sp');
    this.marketingCampaign = page.locator('#viewLead_marketingCampaigns_sp');
    this.industry = page.locator('#viewLead_industryEnumId_sp');
    this.ownership = page.locator('#viewLead_ownershipEnumId_sp');
    this.leadsTabLink = page.getByRole('link', { name: 'Leads', exact: true });
    this.duplicateLeadLink = page.getByRole('link', { name: 'Duplicate Lead', exact: true });
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  /** Lead id as shown in the company field, e.g. "Acme (10123)" → "10123". */
  async leadId(): Promise<string> {
    const text = (await this.companyName.innerText()).trim();
    const match = /\((\d+)\)/.exec(text);
    if (!match?.[1]) {
      throw new Error(`Could not read lead id from company field: "${text}"`);
    }
    return match[1];
  }
}
