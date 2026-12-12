import { test as base } from '@fixtures/base.fixture';
import { CrmHomePage } from './pages/crm-home.page';
import { CreateLeadPage } from './pages/create-lead.page';
import { ViewLeadPage } from './pages/view-lead.page';
import { MyLeadsPage } from './pages/my-leads.page';
import { FindLeadsPage } from './pages/find-leads.page';
import { EditLeadPage } from './pages/edit-lead.page';
import { DuplicateLeadPage } from './pages/duplicate-lead.page';
import { MergeLeadsPage } from './pages/merge-leads.page';
import { LookupLeadsPage } from './pages/lookup-leads.page';

export interface LeadsFixtures {
  crmHomePage: CrmHomePage;
  createLeadPage: CreateLeadPage;
  viewLeadPage: ViewLeadPage;
  myLeadsPage: MyLeadsPage;
  findLeadsPage: FindLeadsPage;
  editLeadPage: EditLeadPage;
  duplicateLeadPage: DuplicateLeadPage;
  mergeLeadsPage: MergeLeadsPage;
  lookupLeadsPage: LookupLeadsPage;
}

export const test = base.extend<LeadsFixtures>({
  crmHomePage: async ({ page }, use) => {
    await use(new CrmHomePage(page));
  },
  createLeadPage: async ({ page }, use) => {
    await use(new CreateLeadPage(page));
  },
  viewLeadPage: async ({ page }, use) => {
    await use(new ViewLeadPage(page));
  },
  myLeadsPage: async ({ page }, use) => {
    await use(new MyLeadsPage(page));
  },
  findLeadsPage: async ({ page }, use) => {
    await use(new FindLeadsPage(page));
  },
  editLeadPage: async ({ page }, use) => {
    await use(new EditLeadPage(page));
  },
  duplicateLeadPage: async ({ page }, use) => {
    await use(new DuplicateLeadPage(page));
  },
  mergeLeadsPage: async ({ page }, use) => {
    await use(new MergeLeadsPage(page));
  },
  lookupLeadsPage: async ({ page }, use) => {
    await use(new LookupLeadsPage(page));
  },
});

export { expect } from '@playwright/test';
