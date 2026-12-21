/**
 * CMS page schemas — the single source of truth for every editable text and
 * image on a page. Each page declares its fields (label + current content as
 * the default) once, here. Then:
 *
 *   1. `npm run gen:cms` turns all schemas into eastpipes-schema.json, which the
 *      WordPress backend loads to register the fields (one tab per page section,
 *      English and Arabic side by side) and pre-fill them with these defaults —
 *      including importing the current images into the Media Library.
 *   2. Pages read their content with `useCms(schema)` — the CMS value when set,
 *      otherwise the default declared here (so a page never renders blank).
 *
 * Labels use "Section · Field": the part before " · " becomes the tab name in
 * WordPress, the part after it the field label.
 *
 * Keep this file free of app-specific imports: the generator bundles it with
 * esbuild and runs it under plain Node.
 */

/** A translatable text (gets an Arabic twin in WordPress). */
export type TextField = { kind: "text"; label: string; def: string; ar?: string; plain?: false };
/** A language-neutral text: numbers, codes, emails, phones, links (no Arabic twin). */
export type PlainField = { kind: "text"; label: string; def: string; plain: true };
/** An image. `def` is a URL or "asset:<file in src/assets>". */
export type ImageField = { kind: "image"; label: string; def: string };

export type SubSpec = string | { label: string; type: "image" | "plain" };

export type RowDef<S extends Record<string, SubSpec>> = { [K in keyof S]: string } & Partial<
  Record<`${Extract<keyof S, string>}_ar`, string>
>;

export type RowsField<S extends Record<string, SubSpec> = Record<string, SubSpec>> = {
  kind: "rows";
  label: string;
  /** sub-field name -> admin label (or {label, type} for image / language-neutral sub-fields) */
  subs: S;
  /** default rows (current content). `<sub>_ar` keys give explicit Arabic defaults. */
  def: RowDef<S>[];
  layout: "block" | "table";
};

export type SchemaField = TextField | PlainField | ImageField | RowsField<any>;

/** A translatable text. `ar` is an explicit Arabic default (else the site dictionary is used). */
export const txt = (label: string, def: string, ar?: string): TextField => ({
  kind: "text",
  label,
  def,
  ar,
});

/** A language-neutral text (number, code, email, phone, URL) — no Arabic twin. */
export const plain = (label: string, def: string): PlainField => ({
  kind: "text",
  label,
  def,
  plain: true,
});

/** An image field, pre-filled with the current image. */
export const img = (label: string, def: string): ImageField => ({ kind: "image", label, def });

/** Sub-field markers for `rows()`. */
export const sub = {
  img: (label: string) => ({ label, type: "image" as const }),
  plain: (label: string) => ({ label, type: "plain" as const }),
};

/**
 * A repeatable group (cards, stats, list items, table rows).
 * `layout: "table"` shows compact one-line rows in the admin; "block" stacks them.
 */
export const rows = <S extends Record<string, SubSpec>>(
  label: string,
  subs: S,
  def: RowDef<S>[],
  layout: "block" | "table" = "block",
): RowsField<S> => ({ kind: "rows", label, subs, def, layout });

/**
 * The page's top banner exactly as shown on the live page. Becomes the "Hero"
 * tab (heading, sub-heading, image) and is used to correct earlier seeds that
 * an editor hasn't changed. Use sub: "" for "this page has no sub-heading".
 */
export type HeroText = {
  heading?: string;
  heading_ar?: string;
  sub?: string;
  sub_ar?: string;
  /** current hero image: URL or "asset:<file>" */
  image?: string;
};

export type PageSchema<F extends Record<string, SchemaField> = Record<string, SchemaField>> = {
  /** Flattened route slug of the mirrored WordPress page, e.g. "our-story-our-strategy". */
  slug: string;
  fields: F;
  hero?: HeroText;
  /** Page title in WordPress (used when the page has to be created). */
  title?: string;
  /** Set for pages without the standard top banner (Home, Site Settings). */
  noHero?: boolean;
};

export function defineSchema<F extends Record<string, SchemaField>>(
  slug: string,
  fields: F,
  hero?: HeroText,
  opts: { title?: string; noHero?: boolean } = {},
): PageSchema<F> {
  return { slug, fields, hero, ...opts };
}

/* ---- Type helpers used by useCms ---- */
export type TextKeys<F> = {
  [K in keyof F]: F[K] extends TextField | PlainField ? K : never;
}[keyof F];
export type ImageKeys<F> = { [K in keyof F]: F[K] extends ImageField ? K : never }[keyof F];
export type RowKeys<F> = { [K in keyof F]: F[K] extends RowsField<any> ? K : never }[keyof F];
export type RowOf<R> = R extends RowsField<infer S> ? { [P in keyof S]: string } : never;
