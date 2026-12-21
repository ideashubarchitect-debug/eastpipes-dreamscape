/**
 * Generates eastpipes-schema.json from the page schemas in src/lib/cms/schemas.
 *
 * The WordPress backend (eastpipes-headless mu-plugin) loads that JSON to
 * register each page's ACF fields and pre-fill them with the current copy.
 *
 * Usage:   npm run gen:cms
 * Output:  $EP_SCHEMA_OUT, or ../archive/wp-content/mu-plugins/eastpipes-schema.json
 */
import { build } from "esbuild";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(
  root,
  process.env.EP_SCHEMA_OUT ?? "../archive/wp-content/mu-plugins/eastpipes-schema.json",
);

// Bundle the schemas (resolves the "@/..." alias) into a temp ESM file we can import.
const tmp = mkdtempSync(join(tmpdir(), "ep-schema-"));
const bundle = join(tmp, "schemas.mjs");
await build({
  entryPoints: [resolve(root, "src/lib/cms/schemas/index.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: bundle,
  tsconfig: resolve(root, "tsconfig.json"),
  logLevel: "silent",
});
const { ALL_SCHEMAS } = await import(pathToFileURL(bundle).href);
rmSync(tmp, { recursive: true, force: true });

const LONG = 90;
const type = (s: string) => (s.length > LONG || s.includes("\n") ? "textarea" : "text");

const seen = new Set<string>();
const pages = ALL_SCHEMAS.map((schema: any) => {
  if (seen.has(schema.slug)) throw new Error(`Duplicate schema slug: ${schema.slug}`);
  seen.add(schema.slug);

  const fields = Object.entries(schema.fields).map(([name, f]: [string, any]) => {
    if (!/^[a-z][a-z0-9_]*$/.test(name)) throw new Error(`${schema.slug}: bad field name "${name}"`);
    if (f.kind === "text") {
      return { kind: "text", name, label: f.label, type: type(f.def), def: f.def };
    }
    const subs = Object.entries(f.subs).map(([sname, slabel]) => {
      if (!/^[a-z][a-z0-9_]*$/.test(sname)) throw new Error(`${schema.slug}.${name}: bad sub "${sname}"`);
      const values = f.def.map((r: any) => String(r[sname] ?? ""));
      const longest = Math.max(0, ...values.map((v: string) => v.length));
      const multiline = values.some((v: string) => v.includes("\n"));
      return { name: sname, label: slabel, type: longest > LONG || multiline ? "textarea" : "text" };
    });
    return { kind: "rows", name, label: f.label, layout: f.layout, subs, def: f.def };
  });
  return { slug: schema.slug, hero: schema.hero ?? null, fields };
});

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ pages }, null, 1) + "\n");
const count = pages.reduce((n: number, p: any) => n + p.fields.length, 0);
console.log(`${pages.length} pages, ${count} fields -> ${out}`);
