import type { Page } from '@playwright/test';
import type { LeadData } from '@domains/leads/data/lead.builder';

/**
 * Values one BDD step hands to a later step within the same scenario, via the
 * asset's per-scenario `ctx` fixture. Reading a key no earlier step set fails
 * explicitly.
 */
export interface ScenarioState {
  /** The lead created by the scenario's "create a lead" step. */
  lead: LeadData;
  /** Unique forms of data-sheet values (steps/support/legacy-values.ts). */
  uniqueValues: Record<string, string>;
  /** The Merge Leads lookup popup window, open between a Lookup click and picking a result. */
  lookupWindow: Page;
}
