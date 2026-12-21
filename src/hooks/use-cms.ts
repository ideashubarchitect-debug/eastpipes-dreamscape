import { usePageFields } from "@/hooks/use-page-fields";
import { cmsRows, rowStr } from "@/lib/wordpress/page-fields";
import type { PageSchema, RowKeys, RowOf, SchemaField, TextKeys } from "@/lib/cms/define";

/**
 * Typed access to a page's editable content.
 *
 *   const c = useCms(schema);
 *   c.s("intro_title")            // CMS text, else the schema default
 *   c.rows("cards")               // CMS rows, else the schema default rows
 *
 * Keys are checked against the schema at compile time, so a typo can't ship.
 * Empty CMS values fall back to the default, so a page is never blank — even
 * before it's edited or while WordPress is unreachable.
 */
export function useCms<F extends Record<string, SchemaField>>(schema: PageSchema<F>) {
  const fields = usePageFields(schema.slug);

  return {
    s<K extends TextKeys<F>>(key: K): string {
      const field = schema.fields[key as string];
      const def = field.kind === "text" ? field.def : "";
      const v = fields?.[key as string];
      return typeof v === "string" && v.trim() ? v : def;
    },

    rows<K extends RowKeys<F>>(key: K): RowOf<F[K]>[] {
      const field = schema.fields[key as string];
      if (field.kind !== "rows") return [];
      const defs = field.def as Record<string, string>[];
      const cms = cmsRows(fields, key as string).filter((r) =>
        Object.keys(field.subs).some((sub) => rowStr(r, sub) !== ""),
      );
      if (cms.length === 0) return defs as RowOf<F[K]>[];
      return cms.map((r, i) => {
        const out: Record<string, string> = {};
        for (const sub of Object.keys(field.subs)) {
          out[sub] = rowStr(r, sub, defs[i]?.[sub] ?? "");
        }
        return out;
      }) as RowOf<F[K]>[];
    },
  };
}
