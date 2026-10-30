import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Clock, FileSignature } from "lucide-react";
import type { ContractAward, DisclosureLang } from "@/lib/disclosures";
import { formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

/**
 * "Major Projects" (EPIC feedback V2, item 3): contract awards East Pipes has
 * publicly disclosed on Tadawul — client, value, signing date, duration —
 * each linking to the official announcement. Wording to be approved by
 * East Pipes; project photos to follow.
 */
export function MajorProjects({
  contracts,
  tone = "light",
  limit,
}: {
  contracts: Record<DisclosureLang, ContractAward[]>;
  tone?: "light" | "dark";
  limit?: number;
}) {
  const { lang, t } = useLanguage();
  const list = contracts[lang];
  const items = limit ? list.slice(0, limit) : list;
  if (items.length === 0) return null;
  const dark = tone === "dark";
  const since = list[list.length - 1]?.iso.slice(0, 4);

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          tone={tone}
          eyebrow={t("Major Projects", "أبرز المشاريع")}
          title={t("Contract awards, as disclosed.", "عقود موقّعة كما أُعلن عنها.")}
          intro={t(
            `${list.length} supply contracts announced on the Saudi Exchange since ${since}. Values as disclosed, including VAT.`,
            `${list.length} عقد توريد أُعلن عنها على السوق المالية السعودية منذ ${since}. القيم كما وردت في الإعلانات شاملة ضريبة القيمة المضافة.`,
          )}
        />
        {limit && list.length > limit && (
          <Link
            to="/our-projects"
            hash="major-projects"
            className={`inline-flex w-fit items-center gap-2 text-sm font-medium ${dark ? "text-white" : "text-ink"} hover:text-brand`}
          >
            {t("All contract awards", "جميع العقود")}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </Link>
        )}
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <Reveal key={`${c.slug}-${c.client}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
            <Link
              to="/news/$slug"
              params={{ slug: c.slug }}
              className={`group lift flex h-full flex-col rounded-2xl border p-7 transition ${
                dark
                  ? "border-white/10 bg-white/5 hover:border-brand/60"
                  : "border-border bg-card hover:border-brand/50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-brand">
                  <FileSignature className="h-5 w-5" />
                </span>
                {c.value && (
                  <span
                    className={`text-end text-2xl font-semibold tabular-nums ${dark ? "text-white" : "text-foreground"}`}
                  >
                    {c.value}
                  </span>
                )}
              </div>
              <div className="mt-6 text-xs font-medium uppercase tracking-widest text-brand">
                {t("Client", "العميل")}
              </div>
              <h3
                className={`mt-1 font-semibold leading-snug ${dark ? "text-white" : "text-foreground"}`}
              >
                {c.client}
              </h3>
              {c.subject && (
                <p
                  className={`mt-3 flex-1 text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted-foreground"}`}
                >
                  {c.subject}
                </p>
              )}
              <div
                className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5 text-xs ${
                  dark ? "border-white/10 text-white/55" : "border-border text-muted-foreground"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {t("Signed", "التوقيع")} {formatDisplayDate(c.iso, lang)}
                </span>
                {c.duration && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {c.duration.replace(/\.$/, "")}
                  </span>
                )}
                <ArrowUpRight className="ms-auto h-4 w-4 transition group-hover:text-brand rtl:-scale-x-100" />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
