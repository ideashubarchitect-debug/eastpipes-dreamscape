/**
 * Generates the WordPress editor definition from the page schemas in
 * src/lib/cms/schemas, plus copies the images those pages use.
 *
 * Output (inside the WordPress repo, deployed with it):
 *   wp-content/mu-plugins/eastpipes-schema.json   — every page's tabs and fields
 *   wp-content/mu-plugins/eastpipes-assets/*      — current images, imported into
 *                                                  the Media Library on first run
 *
 * The editor layout works with the FREE version of ACF:
 *   - one tab per page section ("Section · Field" labels → tab "Section")
 *   - English and Arabic fields side by side
 *   - list items (cards, stats…) as numbered boxes, with a few empty extra boxes
 *     for adding items (repeater fields are a paid-ACF feature, so not used)
 *
 * Usage:   npm run gen:cms
 * Env:     EP_WP_DIR — the mu-plugins folder (default ../archive/wp-content/mu-plugins)
 */
import { build } from "esbuild";
import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const wpDir = resolve(root, process.env.EP_WP_DIR ?? "../archive/wp-content/mu-plugins");
const outFile = join(wpDir, "eastpipes-schema.json");
const assetsOut = join(wpDir, "eastpipes-assets");

/* ---------- load schemas + the site's Arabic dictionary ---------- */
const entry = join(root, "scripts", ".cms-entry.ts");
const bundle = join(root, "scripts", ".cms-entry.mjs");
writeFileSync(
  entry,
  `export { ALL_SCHEMAS } from "../src/lib/cms/schemas/index.ts";\nexport { AR } from "../src/lib/i18n.ts";\n`,
);
try {
  await build({
    entryPoints: [entry],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: bundle,
    tsconfig: join(root, "tsconfig.json"),
    logLevel: "silent",
  });
} finally {
  rmSync(entry, { force: true });
}
const mod = await import(pathToFileURL(bundle).href + `?t=${Date.now()}`);
rmSync(bundle, { force: true });
const ALL_SCHEMAS: any[] = mod.ALL_SCHEMAS;
const AR: Record<string, string> = mod.AR;

/* ---------- helpers ---------- */
const LONG = 90;
const NAME = /^[a-z][a-z0-9_]*$/;
const RESERVED = new Set(["hero_heading", "hero_subheading", "hero_image"]);

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

/** "Overview · title" → tab "Overview"; "Hero · …" → "Top banner". */
function tabOf(label: string): string {
  const i = label.indexOf(" · ");
  const t = (i >= 0 ? label.slice(0, i) : label.replace(/\s*[[(].*$/, "")).trim();
  return t === "Hero" ? "Top banner" : t;
}

/** "Overview · title" → "Title"; strips the "[Item]" marker. */
function labelOf(label: string): string {
  const i = label.indexOf(" · ");
  let l = (i >= 0 ? label.slice(i + 3) : label).replace(/\s*\[[^\]]*\]\s*/g, " ").trim();
  if (/^eyebrow$/i.test(l)) l = "Small heading above the title";
  l = l.replace(/\beyebrow\b/gi, "small heading");
  return cap(l);
}

/** Name of one list item: "[Case study]" marker, else singular of the last word. */
function itemOf(label: string): string {
  const m = label.match(/\[([^\]]+)\]/);
  if (m) return m[1].trim();
  const words = labelOf(label).replace(/\s*\(.*\)\s*$/, "").trim().split(/\s+/);
  const w = (words[words.length - 1] ?? "").toLowerCase();
  if (/ies$/.test(w)) return cap(w.replace(/ies$/, "y"));
  if (/s$/.test(w) && !/ss$/.test(w)) return cap(w.replace(/s$/, ""));
  return "Item";
}

const isLong = (...vals: string[]) => vals.some((v) => v.length > LONG || v.includes("\n"));
const arOf = (def: string, explicit?: string) => explicit ?? AR[def] ?? "";

const assets = new Set<string>();
function noteAsset(v: string, where: string) {
  if (typeof v !== "string") throw new Error(`${where}: image default must be a string`);
  if (!v.startsWith("asset:")) return;
  const file = v.slice("asset:".length);
  if (!existsSync(join(root, "src/assets", file))) throw new Error(`${where}: missing asset ${file}`);
  assets.add(file);
}

/* ---------- build each page ---------- */
const seen = new Set<string>();
const pages = ALL_SCHEMAS.map((schema) => {
  const slug: string = schema.slug;
  if (seen.has(slug)) throw new Error(`Duplicate schema slug: ${slug}`);
  seen.add(slug);
  const names = new Set<string>();
  const claim = (n: string) => {
    if (!NAME.test(n)) throw new Error(`${slug}: bad field name "${n}"`);
    if (names.has(n)) throw new Error(`${slug}: duplicate field name "${n}"`);
    names.add(n);
  };

  const tabs: { label: string; fields: any[] }[] = [];
  const tabFor = (label: string) => {
    let t = tabs.find((x) => x.label === label);
    if (!t) tabs.push((t = { label, fields: [] }));
    return t;
  };

  // The standard top banner of every page (heading, sub-heading, image).
  if (!schema.noHero) {
    const h = schema.hero ?? {};
    const t = tabFor("Top banner");
    for (const n of RESERVED) claim(n);
    names.add("hero_heading_ar");
    names.add("hero_subheading_ar");
    t.fields.push(
      {
        kind: "text",
        name: "hero_heading",
        label: "Main heading",
        type: isLong(h.heading ?? "") ? "textarea" : "text",
        def: h.heading ?? "",
        ar: arOf(h.heading ?? "", h.heading_ar),
        plain: false,
      },
      {
        kind: "text",
        name: "hero_subheading",
        label: "Sub-heading (text under the main heading)",
        type: "textarea",
        def: h.sub ?? "",
        ar: arOf(h.sub ?? "", h.sub_ar),
        plain: false,
      },
      { kind: "image", name: "hero_image", label: "Background image", def: h.image ?? "" },
    );
    if (!h.heading) throw new Error(`${slug}: hero.heading is missing (the page's main heading)`);
    if (!h.image) throw new Error(`${slug}: hero.image is missing (the page's banner image)`);
    noteAsset(h.image, `${slug}.hero.image`);
  }

  for (const [name, f] of Object.entries<any>(schema.fields)) {
    if (RESERVED.has(name)) throw new Error(`${slug}: "${name}" is generated automatically — use the hero option`);
    claim(name);
    const tab = tabFor(tabOf(f.label));
    const label = labelOf(f.label);

    if (f.kind === "text") {
      const ar = f.plain ? "" : arOf(f.def, f.ar);
      if (!f.plain) claim(`${name}_ar`);
      tab.fields.push({
        kind: "text",
        name,
        label,
        type: isLong(f.def, ar) ? "textarea" : "text",
        def: f.def,
        ar,
        plain: !!f.plain,
      });
      continue;
    }

    if (f.kind === "image") {
      noteAsset(f.def, `${slug}.${name}`);
      tab.fields.push({ kind: "image", name, label, def: f.def });
      continue;
    }

    // rows → numbered boxes
    const subs = Object.entries<any>(f.subs).map(([sname, spec]) => {
      if (!NAME.test(sname)) throw new Error(`${slug}.${name}: bad sub-field "${sname}"`);
      const type = typeof spec === "string" ? "text" : spec.type;
      const slabel = typeof spec === "string" ? spec : spec.label;
      if (type === "image") return { name: sname, label: slabel, type: "image", plain: true };
      const values = f.def.map((r: any) => String(r[sname] ?? ""));
      return {
        name: sname,
        label: slabel,
        type: isLong(...values) ? "textarea" : "text",
        plain: type === "plain",
      };
    });
    const def = f.def.map((r: any, i: number) => {
      const row: Record<string, string> = {};
      for (const s of subs) {
        const v = String(r[s.name] ?? "");
        row[s.name] = v;
        if (s.type === "image") noteAsset(v, `${slug}.${name}[${i}].${s.name}`);
        else if (!s.plain) row[`${s.name}_ar`] = arOf(v, r[`${s.name}_ar`]);
      }
      return row;
    });
    const d = def.length;
    const slots = d + (d === 0 ? 6 : d >= 10 ? 4 : 2);
    tab.fields.push({
      kind: "rows",
      name,
      label: label.replace(/\s*\([^)]*\)\s*$/, ""),
      help: (label.match(/\(([^)]*)\)\s*$/)?.[1] ?? "").trim(),
      item: itemOf(f.label),
      slots,
      subs,
      def,
    });
  }

  return { slug, title: schema.title ?? null, hero: schema.noHero ? null : (schema.hero ?? null), tabs };
});

/* ---------- write ---------- */
mkdirSync(wpDir, { recursive: true });
writeFileSync(outFile, JSON.stringify({ pages }) + "\n");

rmSync(assetsOut, { recursive: true, force: true });
mkdirSync(assetsOut, { recursive: true });
for (const file of assets) copyFileSync(join(root, "src/assets", file), join(assetsOut, file));

const count = pages.reduce(
  (n: number, p: any) => n + p.tabs.reduce((m: number, t: any) => m + t.fields.length, 0),
  0,
);
console.log(
  `${pages.length} pages, ${pages.reduce((n: number, p: any) => n + p.tabs.length, 0)} tabs, ${count} fields, ${assets.size} bundled images -> ${outFile}`,
);
