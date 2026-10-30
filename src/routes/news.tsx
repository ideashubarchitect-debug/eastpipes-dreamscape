import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Search } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { DisclosureCard, DisclosureVisual } from "@/components/site/DisclosureCard";
import { listDisclosures, type DisclosureCategory } from "@/lib/disclosures";
import { CATEGORY_LABELS, SAUDI_EXCHANGE, categoryLabel, formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import hero from "@/assets/welding-sparks.jpg";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Disclosures — East Pipes" },
      {
        name: "description",
        content:
          "Official announcements and disclosures from East Pipes Integrated Company for Industry (Saudi Exchange: 1321) — financial results, contracts, dividends and general assemblies.",
      },
    ],
  }),
  loader: () => listDisclosures(),
  component: News,
});

const PAGE_SIZE = 12;

function News() {
  const data = Route.useLoaderData();
  const { lang, t } = useLanguage();
  const items = data[lang];

  const [filter, setFilter] = useState<DisclosureCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);

  const categories = useMemo(
    () =>
      (Object.keys(CATEGORY_LABELS) as DisclosureCategory[]).filter((c) =>
        items.some((i) => i.category === c),
      ),
    [items],
  );

  const q = query.trim().toLowerCase();
  const filtered = items.filter(
    (a) =>
      (filter === "All" || a.category === filter) &&
      (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)),
  );
  const showFeatured = filter === "All" && !q;
  const featured = showFeatured ? filtered[0] : undefined;
  const grid = showFeatured ? filtered.slice(1) : filtered;
  const visible = grid.slice(0, shown);

  const reset = () => setShown(PAGE_SIZE);

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={hero}
          eyebrow={t("News & Disclosures", "الأخبار والإعلانات")}
          title={t("Official news, as disclosed.", "أخبارنا الرسمية كما أُعلنت.")}
          sub={t(
            "Every announcement East Pipes files on the Saudi Exchange (Tadawul: 1321) — results, contracts, dividends and general assemblies.",
            "جميع الإعلانات التي تنشرها أنابيب الشرق على السوق المالية السعودية (تداول: 1321) — النتائج المالية والعقود والأرباح والجمعيات العامة.",
          )}
        />

        {/* Filters + search */}
        <section className="border-b border-border py-6">
          <div className="container-wide flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {(["All", ...categories] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setFilter(c);
                    reset();
                  }}
                  aria-pressed={filter === c}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filter === c
                      ? "bg-ink text-white"
                      : "border border-border text-muted-foreground hover:border-brand/50 hover:text-brand"
                  }`}
                >
                  {c === "All" ? t("All", "الكل") : categoryLabel(c, lang)}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">{t("Search announcements", "ابحث في الإعلانات")}</span>
              <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  reset();
                }}
                placeholder={t("Search announcements", "ابحث في الإعلانات")}
                className="w-full rounded-full border border-border bg-background py-2.5 pe-4 ps-11 text-sm outline-none transition focus:border-brand"
              />
            </label>
          </div>
        </section>

        {/* Featured */}
        {featured && (
          <section className="py-16 md:py-20">
            <div className="container-wide">
              <Reveal>
                <Link
                  to="/news/$slug"
                  params={{ slug: featured.slug }}
                  dir={featured.lang === "ar" ? "rtl" : "ltr"}
                  className="group grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2"
                >
                  <DisclosureVisual
                    item={featured}
                    large
                    className="min-h-[260px] lg:min-h-[360px]"
                  />
                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="text-brand">{categoryLabel(featured.category, lang)}</span>
                      <span>·</span>
                      <time dateTime={featured.iso}>{formatDisplayDate(featured.iso, lang)}</time>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                      {featured.title}
                    </h2>
                    {featured.excerpt !== featured.title && (
                      <p className="mt-4 line-clamp-4 leading-relaxed text-muted-foreground">
                        {featured.excerpt}
                      </p>
                    )}
                    <span className="mt-6 inline-flex items-center gap-2 font-medium text-ink transition group-hover:text-brand">
                      {t("Read the announcement", "اقرأ الإعلان")}{" "}
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </div>
          </section>
        )}

        {/* Grid */}
        <section className="pb-24 pt-8 md:pb-32">
          <div className="container-wide">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={t("Archive", "الأرشيف")}
                title={t("All announcements", "جميع الإعلانات")}
              />
              <a
                href={SAUDI_EXCHANGE.profile}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex w-fit items-center gap-2 text-sm font-medium text-ink"
              >
                {t("East Pipes on Saudi Exchange", "أنابيب الشرق على تداول السعودية")}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            {visible.length === 0 ? (
              <p className="mt-12 text-muted-foreground">
                {t("No announcements match your search.", "لا توجد إعلانات مطابقة لبحثك.")}
              </p>
            ) : (
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visible.map((a, i) => (
                  <Reveal key={a.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                    <DisclosureCard item={a} />
                  </Reveal>
                ))}
              </div>
            )}
            {grid.length > shown && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={() => setShown((s) => s + PAGE_SIZE)}
                  className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition hover:bg-ink hover:text-white"
                >
                  {t("Load more", "عرض المزيد")} ({grid.length - shown})
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
