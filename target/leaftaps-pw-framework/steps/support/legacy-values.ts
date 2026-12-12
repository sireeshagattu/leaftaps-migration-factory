// migrate_test support v3: uniqueValue, uniqueEmail, uniquePhone, saveValue, valueOf, todo
import { generateUniqueName } from '@testleaf/pw-asset';
import type { ScenarioContext } from '@testleaf/pw-asset/fixtures';
import type { ScenarioState } from '@fixtures/scenario-state';

/**
 * Values in steps migrated from the legacy suite (added by migrate_test), kept per scenario.
 *
 * - A sheet value the legacy test made unique (UniqueData.of/email/phone) is made unique the first
 *   time a step types it; every later step that types or checks the same sheet value gets that form.
 *   An empty cell stays empty: it means "leave the field blank" (a negative test such as TC008).
 * - A value a step reads off the page (a lead id) is saved under a name; later steps write it as {name}.
 */
type Ctx = ScenarioContext<ScenarioState>;

function known(ctx: Ctx): Record<string, string> {
  if (!ctx.has('uniqueValues')) ctx.set('uniqueValues', {});
  return ctx.get('uniqueValues');
}

const prefix = () => process.env.DATA_PREFIX ?? '';

/** UniqueData.of: DATA_PREFIX + the sheet value + a unique suffix, made once per scenario. */
export function uniqueValue(ctx: Ctx, value: string): string {
  if (value.trim() === '') return value;
  const values = known(ctx);
  return (values[value] ??= `${prefix()}${generateUniqueName(value)}`);
}

/** UniqueData.email: a unique lower-case address at example.com, made once per scenario. */
export function uniqueEmail(ctx: Ctx, value: string): string {
  if (value.trim() === '') return value;
  const values = known(ctx);
  return (values[value] ??= `${prefix()}${generateUniqueName(value)}`.toLowerCase() + '@example.com');
}

/** UniqueData.phone: a random seven-digit number for {name}, made once per scenario; other text is used as written. */
export function uniquePhone(ctx: Ctx, text: string): string {
  if (!/^\{\w+\}$/.test(text)) return text;
  const values = known(ctx);
  return (values[text] ??= String(1_000_000 + Math.floor(Math.random() * 9_000_000)));
}

/** Keep a value read off the page (a lead id) for later steps, which write it as {name}. */
export function saveValue(ctx: Ctx, name: string, value: string): void {
  known(ctx)[`{${name}}`] = value;
}

/**
 * What a step's text stands for in this scenario: the unique form of a sheet value, or the text with
 * every {name} filled in ({leadId} -> a saved value, {lg-co} -> that sheet value's unique form).
 */
export function valueOf(ctx: Ctx, text: string): string {
  if (!ctx.has('uniqueValues')) return text;
  const values = ctx.get('uniqueValues');
  const whole = values[text];
  if (whole !== undefined) return whole;
  return text.replace(/\{([^{}]+)\}/g, (token: string, inner: string) => values[token] ?? values[inner] ?? token);
}

/** A legacy step migrate_test could not translate: it fails the scenario until someone finishes it. */
export function todo(what: string): never {
  throw new Error(`TODO(migrate_test): ${what}`);
}
