/**
 * CMS page schemas — the single source of truth for every editable text on a
 * page. Each page declares its fields (label + current copy as the default)
 * once, here. Then:
 *
 *   1. `npm run gen:cms` turns all schemas into eastpipes-schema.json, which the
 *      WordPress backend loads to register the ACF fields AND pre-fill them with
 *      these defaults (so admins see the real current text, not empty boxes).
 *   2. Pages read their text with `useCms(schema)` — the CMS value when set,
 *      otherwise the default declared here (so a page never renders blank).
 *
 * Keep this file free of app-specific imports: the generator bundles it with
 * esbuild and runs it under plain Node.
 */

export type TextField = { kind: "text"; label: string; def: string };

export type RowsField<S extends Record<string, string> = Record<string, string>> = {
  kind: "rows";
  label: string;
  /** sub-field name -> admin label */
  subs: S;
  /** default rows (current copy) */
  def: { [K in keyof S]: string }[];
  layout: "block" | "table";
};

export type SchemaField = TextField | RowsField<any>;

/** A single editable text. `label` is shown to admins; `def` is the current copy. */
export const txt = (label: string, def: string): TextField => ({ kind: "text", label, def });

/**
 * A repeatable group of texts (cards, stats, list items, table rows).
 * `layout: "table"` shows compact one-line rows in the admin; "block" stacks them.
 */
export const rows = <S extends Record<string, string>>(
  label: string,
  subs: S,
  def: { [K in keyof S]: string }[],
  layout: "block" | "table" = "block",
): RowsField<S> => ({ kind: "rows", label, subs, def, layout });

/**
 * The page's hero heading / subheading exactly as shown on the live page.
 * The backend uses it to correct an earlier approximate seed — only when an
 * editor hasn't changed the value yet. Use "" for "this page has no subheading".
 */
export type HeroText = { heading?: string; sub?: string };

export type PageSchema<F extends Record<string, SchemaField> = Record<string, SchemaField>> = {
  /** Flattened route slug of the mirrored WordPress page, e.g. "our-story-our-strategy". */
  slug: string;
  fields: F;
  hero?: HeroText;
};

export function defineSchema<F extends Record<string, SchemaField>>(
  slug: string,
  fields: F,
  hero?: HeroText,
): PageSchema<F> {
  return { slug, fields, hero };
}

/* ---- Type helpers used by useCms ---- */
export type TextKeys<F> = { [K in keyof F]: F[K] extends TextField ? K : never }[keyof F];
export type RowKeys<F> = { [K in keyof F]: F[K] extends RowsField<any> ? K : never }[keyof F];
export type RowOf<R> = R extends RowsField<infer S> ? { [P in keyof S]: string } : never;
