/**
 * Builds the IR "Financial Reports" library from the official results and
 * dividend disclosures, so nothing is listed that East Pipes has not issued.
 *
 * East Pipes' fiscal year runs 1 April – 31 March, so "three months ending
 * 30 June 2026" is Q1 of FY 2026/27.
 */
import type { DisclosureSummary } from "@/lib/disclosures";

export type ReportEntry = {
  slug: string;
  iso: string;
  label: string;
  period: string;
  correction: boolean;
};

export type FiscalYearGroup = { fy: string; entries: ReportEntry[] };

const PERIODS: { re: RegExp; en: string; ar: string }[] = [
  { re: /three months|ثلاثة أشهر/i, en: "Q1 results", ar: "نتائج الربع الأول" },
  { re: /six months|ستة أشهر/i, en: "H1 results", ar: "نتائج النصف الأول" },
  { re: /nine months|تسعة أشهر/i, en: "9-month results", ar: "نتائج تسعة أشهر" },
  { re: /annual|السنوية/i, en: "Annual results", ar: "النتائج السنوية" },
];

function fiscalYear(y: number, m: number): string {
  const start = m >= 4 ? y : y - 1;
  return `FY ${start}/${String(start + 1).slice(2)}`;
}

function formatPeriodEnd(iso: string, lang: "en" | "ar"): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
    lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB",
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  );
}

/** Financial-results disclosures grouped by fiscal year (newest first). */
export function financialReports(items: DisclosureSummary[], lang: "en" | "ar"): FiscalYearGroup[] {
  const groups = new Map<string, ReportEntry[]>();
  for (const item of items) {
    if (item.category !== "Financial Results") continue;
    if (item.lang !== lang) continue;
    // The EN feed carries one Arabic-only post; keep the EN library English.
    if (lang === "en" && /[\u0600-\u06FF]/.test(item.title)) continue;
    const end = /(\d{4})-(\d{2})-(\d{2})/.exec(item.title);
    if (!end) continue;
    const period = PERIODS.find((p) => p.re.test(item.title));
    const fy = fiscalYear(Number(end[1]), Number(end[2]));
    const entry: ReportEntry = {
      slug: item.slug,
      iso: item.iso,
      label: period ? period[lang] : lang === "ar" ? "النتائج المالية" : "Financial results",
      period: formatPeriodEnd(end[0], lang),
      correction: /correction|تصحيحي/i.test(item.title),
    };
    groups.set(fy, [...(groups.get(fy) ?? []), entry]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([fy, entries]) => ({
      fy,
      entries: entries.sort((a, b) => a.iso.localeCompare(b.iso)),
    }));
}
