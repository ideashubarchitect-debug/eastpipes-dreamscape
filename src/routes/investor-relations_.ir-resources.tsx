import { createFileRoute, Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight, ExternalLink, FileBarChart, FileText, ScrollText } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { listDisclosures } from "@/lib/disclosures";
import { financialReports } from "@/lib/disclosures/reports";
import { SAUDI_EXCHANGE, formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import { useCms } from "@/hooks/use-cms";
import { irResources } from "@/lib/cms/schemas/investor-relations";

export const Route = createFileRoute("/investor-relations_/ir-resources")({
  head: () => ({
    meta: [
      { title: "IR Resources — East Pipes" },
      {
        name: "description",
        content:
          "Investor relations resources — official financial results announcements by fiscal year and governance information for investors and analysts.",
      },
    ],
  }),
  loader: () => listDisclosures(),
  component: IrResources,
});

// Governance items link to the pages that exist on this site (destinations stay
// fixed, the labels come from the CMS). PDF documents can be added once East
// Pipes provides the files.
const GOVERNANCE_TARGETS: LinkProps["to"][] = [
  "/our-story/company-governance",
  "/our-story/leadership/bod",
  "/sustainability/quality-hse-policy",
  "/investor-relations/nominations",
];

function IrResources() {
  const data = Route.useLoaderData();
  const { lang, t } = useLanguage();
  const years = financialReports(data[lang], lang);
  const c = useCms(irResources);
  const heroStats = c.rows("hero_stats").map((s, i) =>
    i === 2 ? { ...s, href: SAUDI_EXCHANGE.profile } : s,
  );

  return (
    <InfoPage
      image={EP_MEDIA.glance2}
      eyebrow={c.s("hero_eyebrow")}
      title="Everything in one place."
      sub="Official financial results by fiscal year and governance information for investors and analysts."
      stats={heroStats}
    >
      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
              <FileBarChart className="h-5 w-5" />
            </span>
            <SectionHeading
              eyebrow={t("Library", "المكتبة")}
              title={t("Financial Results", "النتائج المالية")}
            />
          </div>
          <a
            href={SAUDI_EXCHANGE.profile}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex w-fit items-center gap-2 text-sm font-medium text-ink"
          >
            {t("Financial statements on Saudi Exchange", "القوائم المالية على تداول السعودية")}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
          {t(
            "Each entry is East Pipes' official results announcement. The full financial statements (PDF) are published on the Saudi Exchange company page. East Pipes' fiscal year runs from 1 April to 31 March.",
            "كل بند هو إعلان النتائج الرسمي لأنابيب الشرق. تُنشر القوائم المالية الكاملة على صفحة الشركة في تداول السعودية. تبدأ السنة المالية للشركة في 1 أبريل وتنتهي في 31 مارس.",
          )}
        </p>
        <div className="mt-8 space-y-10">
          {years.map((y) => (
            <div key={y.fy}>
              <div className="flex items-center gap-4">
                <h3 className="text-xl font-semibold tabular-nums text-foreground">{y.fy}</h3>
                <span className="h-px flex-1 bg-border" />
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {y.entries.map((e, i) => (
                  <Reveal key={e.slug} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                    <Link
                      to="/news/$slug"
                      params={{ slug: e.slug }}
                      className="group lift flex h-full items-start justify-between gap-4 rounded-xl border border-border bg-card p-6 transition hover:border-brand/50"
                    >
                      <span className="flex items-start gap-3">
                        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                        <span>
                          <span className="block font-medium text-foreground">
                            {e.label}
                            {e.correction && ` (${t("correction", "تصحيح")})`}
                          </span>
                          <span className="mt-1 block text-xs text-muted-foreground">
                            {t("Period ending", "للفترة المنتهية في")} {e.period} ·{" "}
                            {t("announced", "أُعلن في")} {formatDisplayDate(e.iso, lang)}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-brand rtl:-scale-x-100" />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
              <ScrollText className="h-5 w-5" />
            </span>
            <SectionHeading eyebrow={c.s("gov_eyebrow")} title={c.s("gov_title")} />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {c.rows("gov_links").map((g, i) => (
              <Reveal key={`${g.label}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <Link
                  to={GOVERNANCE_TARGETS[i % GOVERNANCE_TARGETS.length]}
                  className="group lift flex h-full items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 transition hover:border-brand/50"
                >
                  <span className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-brand" />
                    <span className="font-medium text-foreground">{g.label}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:text-brand" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Parallax
        image={c.img("banner_image")}
        eyebrow={c.s("banner_eyebrow")}
        title={c.s("banner_title")}
        body={c.s("banner_body")}
        cta={{ label: c.s("banner_button"), to: "/investor-relations" }}
      />
    </InfoPage>
  );
}
