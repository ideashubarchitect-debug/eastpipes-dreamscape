/**
 * Extracts contract awards from the official "Contract Sign Off" disclosures
 * (Tadawul's standard table: entity, subject, value, duration, dates), so the
 * Major Projects section is built only from publicly disclosed facts.
 */
import type { Disclosure, DisclosureLang } from "@/lib/disclosures/parse";

export type ContractAward = {
  slug: string;
  lang: DisclosureLang;
  /** Signing date (YYYY-MM-DD), falling back to the announcement date. */
  iso: string;
  client: string;
  subject?: string;
  /** Short value label, e.g. "SAR 771M+" (incl. VAT where stated). */
  value?: string;
  /** Value in SAR millions, for sorting / totals. */
  valueMillions?: number;
  duration?: string;
};

const FIELDS = {
  client: /entity with which|الجهة التي/i,
  subject: /subject matter|موضوع العقد/i,
  value: /^contract value|قيمة العقد/i,
  duration: /contract duration|مدة العقد/i,
  signed: /date of signing|تاريخ توقيع/i,
};

const WORDS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
  hundred: 100,
  مائة: 100,
  مئة: 100,
  مائتان: 200,
  مائتين: 200,
  ثلاثمائة: 300,
  أربعمائة: 400,
  خمسمائة: 500,
  ستمائة: 600,
  سبعمائة: 700,
  ثمانمائة: 800,
  تسعمائة: 900,
  عشرون: 20,
  ثلاثون: 30,
  أربعون: 40,
  خمسون: 50,
  ستون: 60,
  سبعون: 70,
  ثمانون: 80,
  تسعون: 90,
};

/** "One Billion Six Hundred Fifty Million" / "مليار وستمائة وخمسون مليون" -> 1650 (millions). */
function wordsToMillions(raw: string): number | undefined {
  const tokens = raw
    .toLowerCase()
    .replace(/(^|\s)و/g, "$1")
    .split(/[\s-]+/);
  let total = 0;
  let current = 0;
  let seen = false;
  for (const tok of tokens) {
    if (/^(billion|مليار)$/.test(tok)) {
      total += (current || 1) * 1000;
      current = 0;
      seen = true;
    } else if (/^(million|مليون)$/.test(tok)) {
      total += current || 1;
      current = 0;
      seen = true;
      break;
    } else if (tok === "hundred") {
      current = (current || 1) * 100;
    } else if (tok in WORDS) {
      current += WORDS[tok];
    }
  }
  return seen && total > 0 ? total : undefined;
}

function shortValue(raw: string, lang: DisclosureLang) {
  const m = /([\d][\d,.]*)\s*(million|billion|مليون|مليار)/i.exec(raw);
  const millions = m
    ? Number(m[1].replace(/,/g, "")) * (/billion|مليار/i.test(m[2]) ? 1000 : 1)
    : wordsToMillions(raw);
  if (!millions || !Number.isFinite(millions)) return { label: raw };
  const exceeding = /exceed|more than|تتجاوز|يتجاوز|أكثر/i.test(raw);
  const big = millions >= 1000;
  const n = big ? String(Math.round((millions / 1000) * 100) / 100) : String(millions);
  const label =
    lang === "ar"
      ? `${exceeding ? "أكثر من " : ""}${n} ${big ? "مليار" : "مليون"} ريال`
      : `SAR ${n}${big ? "B" : "M"}${exceeding ? "+" : ""}`;
  return { label, millions };
}

export function extractContracts(items: Disclosure[]): ContractAward[] {
  const out: ContractAward[] = [];
  for (const d of items) {
    if (d.category !== "Contracts") continue;
    if (!/sign off|توقيع عقد|توقيع عقود|توقيع عدة عقود/i.test(d.title)) continue;
    for (const block of d.blocks) {
      if (block.type !== "table") continue;
      const get = (re: RegExp) => block.rows.find((r) => re.test(r[0] ?? ""))?.[1]?.trim();
      const client = get(FIELDS.client);
      if (!client) continue;
      const rawValue = get(FIELDS.value);
      const value = rawValue ? shortValue(rawValue, d.lang) : undefined;
      // Arabic rows give the Hijri date first: "1448-04-09 الموافق 2026-09-20".
      const signed = /(?:19|20)\d{2}-\d{2}-\d{2}/.exec(get(FIELDS.signed) ?? "")?.[0];
      out.push({
        slug: d.slug,
        lang: d.lang,
        iso: signed ?? d.iso,
        client,
        subject: get(FIELDS.subject),
        value: value?.label,
        valueMillions: value?.millions,
        duration: get(FIELDS.duration),
      });
    }
  }
  return out.sort((a, b) => b.iso.localeCompare(a.iso));
}
