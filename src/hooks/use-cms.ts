import { usePageFields } from "@/hooks/use-page-fields";
import { useLanguage } from "@/hooks/use-language";
import { AR } from "@/lib/i18n";
import { resolveImage } from "@/lib/cms/assets";
import { cmsRows, cmsText, rowText } from "@/lib/wordpress/page-fields";
import type {
  ImageKeys,
  PageSchema,
  RowKeys,
  RowOf,
  RowsField,
  SchemaField,
  SubSpec,
  TextKeys,
} from "@/lib/cms/define";

const subType = (spec: SubSpec) => (typeof spec === "string" ? "text" : spec.type);

/**
 * Typed access to a page's editable content, in the visitor's language.
 *
 *   const c = useCms(schema);
 *   c.s("intro_title")   // text
 *   c.img("lab_image")   // image URL
 *   c.rows("cards")      // list items (empty boxes in WordPress are skipped)
 *
 * English: the WordPress value, else the built-in text.
 * Arabic:  the WordPress Arabic value, else the built-in Arabic, else English.
 * Images:  the WordPress image, else the built-in image.
 */
export function useCms<F extends Record<string, SchemaField>>(schema: PageSchema<F>) {
  const fields = usePageFields(schema.slug);
  const { lang } = useLanguage();
  const ar = lang === "ar";

  const pickText = (en: string, enDef: string, arCms: string, arDef: string) => {
    const english = en || enDef;
    if (!ar) return english;
    return arCms || arDef || english;
  };

  return {
    s<K extends TextKeys<F>>(key: K): string {
      const f = schema.fields[key as string];
      if (f.kind !== "text") return "";
      const en = cmsText(fields, key as string);
      if (f.plain) return en || f.def;
      return pickText(en, f.def, cmsText(fields, `${key as string}_ar`), f.ar ?? AR[f.def] ?? "");
    },

    img<K extends ImageKeys<F>>(key: K): string {
      const f = schema.fields[key as string];
      if (f.kind !== "image") return "";
      return cmsText(fields, key as string) || resolveImage(f.def);
    },

    rows<K extends RowKeys<F>>(key: K): RowOf<F[K]>[] {
      const f = schema.fields[key as string] as RowsField;
      if (f.kind !== "rows") return [];
      const defs = f.def as Record<string, string>[];
      const subs = Object.entries(f.subs);

      const resolveRow = (row: Record<string, unknown> | undefined, def: Record<string, string> | undefined) => {
        const out: Record<string, string> = {};
        for (const [name, spec] of subs) {
          const type = subType(spec);
          const cms = rowText(row as never, name);
          const d = def?.[name] ?? "";
          if (type === "image") out[name] = cms || resolveImage(d);
          else if (type === "plain") out[name] = cms || d;
          else
            out[name] = pickText(
              cms,
              d,
              rowText(row as never, `${name}_ar`),
              def?.[`${name}_ar`] ?? AR[d] ?? "",
            );
        }
        return out;
      };

      // Each WordPress box keeps its position, so an empty field falls back to
      // the original content of that same box. Boxes left completely empty
      // (e.g. the spare "add a new card" boxes) are not shown.
      const boxes = cmsRows(fields, key as string);
      const filled = boxes
        .map((row, index) => ({ row, index }))
        .filter(({ row }) =>
          subs.some(([name, spec]) => subType(spec) !== "image" && rowText(row, name) !== ""),
        );
      if (filled.length === 0) return defs.map((d) => resolveRow(undefined, d)) as RowOf<F[K]>[];
      return filled.map(({ row, index }) => resolveRow(row, defs[index])) as RowOf<F[K]>[];
    },
  };
}
