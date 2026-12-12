import { expect } from '@playwright/test';
import { Then } from '../bdd';
import { valueOf } from '../support/legacy-values';

// Legacy Assert.assertNotEquals in src/main/java/tests/TC016_DuplicateLead.java:52
Then(/^Check that (.*) differs from (.*)$/, async ({ ctx }, actual: string, expected: string) => {
  expect(valueOf(ctx, actual), 'The duplicate must get a new lead id').not.toBe(valueOf(ctx, expected));
});
