import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { DisclosureLang, DisclosureSummary } from "@/lib/disclosures";
import { categoryLabel, formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import { DisclosureCard, DisclosureVisual } from "./DisclosureCard";

/**
 * Homepage news block — the four most recent official disclosures
 * (no sample stories). Data comes from the home route loader.
 */
export function LatestNews({ items }: { items: Record<DisclosureLang, DisclosureSummary[]> }) {
  const { lang, t } = useLanguage();
  const [featured, ...rest] = items[lang].slice(0, 4);
  if (!featured) return null;

  return (
    <section className="py-32 bg-secondary">
      <div className="container-wide">
        <div className="flex items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-ink">
              {t("Latest News", "آخر الأخبار")}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {t(
                "Official announcements from East Pipes on the Saudi Exchange (Tadawul: 1321).",
                "الإعلانات الرسمية لأنابيب الشرق على السوق المالية السعودية (تداول: 1321).",
              )}
            </p>
          </div>
          <Link
            to="/news"
            className="hidden md:inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition"
          >
            {t("Explore more", "المزيد")}
          </Link>
        </div>

        <Link
          to="/news/$slug"
          params={{ slug: featured.slug }}
          dir={featured.lang === "ar" ? "rtl" : "ltr"}
          className="group mb-16 grid gap-10 lg:grid-cols-2"
        >
          <DisclosureVisual item={featured} large className="aspect-[16/10]" />
          <div className="flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
              {categoryLabel(featured.category, featured.lang)}
            </span>
            <h3 className="mt-4 text-2xl md:text-4xl font-semibold leading-tight text-ink text-balance group-hover:text-brand transition">
              {featured.title}
            </h3>
            {featured.excerpt !== featured.title && (
              <p className="mt-5 line-clamp-3 text-muted-foreground leading-relaxed">
                {featured.excerpt}
              </p>
            )}
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
              <time dateTime={featured.iso}>{formatDisplayDate(featured.iso, featured.lang)}</time>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </span>
          </div>
        </Link>

        <div className="grid gap-8 md:grid-cols-3">
          {rest.map((it) => (
            <DisclosureCard key={it.slug} item={it} compact />
          ))}
        </div>

        <Link
          to="/news"
          className="mt-10 inline-flex md:hidden items-center rounded-full border border-ink/20 px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition"
        >
          {t("Explore more", "المزيد")}
        </Link>
      </div>
    </section>
  );
}
