import type { Page, Locator } from '@playwright/test';
import type { LeadData } from '../data/lead.builder';

/** Create Lead form (Leads tab → "Create Lead"). */
export class CreateLeadPage {
  readonly companyName: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly submit: Locator;
  readonly errorMessage: Locator;
  readonly department: Locator;
  readonly annualRevenue: Locator;
  readonly numberOfEmployees: Locator;
  readonly description: Locator;
  readonly email: Locator;
  readonly phoneAreaCode: Locator;
  readonly phoneNumber: Locator;
  readonly source: Locator;
  readonly marketingCampaign: Locator;
  readonly industry: Locator;
  readonly ownership: Locator;

  constructor(private readonly page: Page) {
    this.companyName = page.locator('#createLeadForm_companyName');
    this.firstName = page.locator('#createLeadForm_firstName');
    this.lastName = page.locator('#createLeadForm_lastName');
    this.submit = page.locator('.smallSubmit');
    this.errorMessage = page.locator('.errorMessage').first();
    this.department = page.locator('#createLeadForm_departmentName');
    this.annualRevenue = page.locator('#createLeadForm_annualRevenue');
    this.numberOfEmployees = page.locator('#createLeadForm_numberEmployees');
    this.description = page.locator('#createLeadForm_description');
    this.email = page.locator('#createLeadForm_primaryEmail');
    this.phoneAreaCode = page.locator('#createLeadForm_primaryPhoneAreaCode');
    this.phoneNumber = page.locator('#createLeadForm_primaryPhoneNumber');
    this.source = page.locator('#createLeadForm_dataSourceId');
    this.marketingCampaign = page.locator('#createLeadForm_marketingCampaignId');
    this.industry = page.locator('#createLeadForm_industryEnumId');
    this.ownership = page.locator('#createLeadForm_ownershipEnumId');
  }

  async open(): Promise<void> {
    await this.page.getByRole('link', { name: 'Create Lead' }).click();
    await this.companyName.waitFor({ state: 'visible' });
  }

  async create(lead: LeadData): Promise<void> {
    await this.companyName.fill(lead.companyName);
    await this.firstName.fill(lead.firstName);
    await this.lastName.fill(lead.lastName);
    await this.submit.click();
  }
}
