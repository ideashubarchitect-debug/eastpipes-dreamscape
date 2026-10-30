import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Coins,
  FileSignature,
  Presentation,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DisclosureCategory, DisclosureSummary } from "@/lib/disclosures";
import { categoryLabel, formatDisplayDate } from "@/lib/news";

const ICONS: Record<DisclosureCategory, LucideIcon> = {
  "Financial Results": BarChart3,
  Contracts: FileSignature,
  Dividends: Coins,
  "General Assembly": Users,
  "Investor Relations": Presentation,
  Corporate: Building2,
};

/**
 * Typographic cover for a disclosure. Official announcements have no photos,
 * and EPIC flagged the repeated stock images (feedback V2), so each card gets
 * a category icon + date instead of a reused picture.
 */
export function DisclosureVisual({
  item,
  className = "",
  large = false,
}: {
  item: Pick<DisclosureSummary, "category" | "iso" | "lang">;
  className?: string;
  large?: boolean;
}) {
  const Icon = ICONS[item.category] ?? Building2;
  const [y, m, d] = item.iso.split("-");
  const month = new Date(Date.UTC(Number(y), Number(m) - 1, 1)).toLocaleDateString(
    item.lang === "ar" ? "ar-SA-u-ca-gregory" : "en-GB",
    { month: "short", timeZone: "UTC" },
  );
  return (
    <div
      dir={item.lang === "ar" ? "rtl" : "ltr"}
      className={`relative overflow-hidden bg-ink text-white ${className}`}
      aria-hidden="true"
    >
      {/* Subtle spiral-seam motif */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 22px)",
        }}
      />
      <div className="absolute -bottom-16 -end-16 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-brand">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
            {item.lang === "ar" ? "تداول · 1321" : "Tadawul · 1321"}
          </span>
        </div>
        <div>
          <div
            className={`font-semibold tabular-nums leading-none ${large ? "text-6xl md:text-7xl" : "text-5xl"}`}
          >
            {d}
          </div>
          <div className="mt-2 text-sm uppercase tracking-widest text-white/60">
            {month} {y}
          </div>
          <div className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-brand">
            {categoryLabel(item.category, item.lang)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DisclosureCard({
  item,
  compact = false,
}: {
  item: DisclosureSummary;
  compact?: boolean;
}) {
  return (
    <Link
      to="/news/$slug"
      params={{ slug: item.slug }}
      dir={item.lang === "ar" ? "rtl" : "ltr"}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-brand/40"
    >
      <DisclosureVisual item={item} className={compact ? "aspect-[16/9]" : "aspect-[16/10]"} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
          <span className="text-brand">{categoryLabel(item.category, item.lang)}</span>
          <span>·</span>
          <time dateTime={item.iso}>{formatDisplayDate(item.iso, item.lang)}</time>
        </div>
        <h3
          className={`mt-3 flex-1 font-semibold leading-snug text-foreground group-hover:text-brand ${compact ? "text-sm line-clamp-4" : "line-clamp-4"}`}
        >
          {item.title}
        </h3>
        <ArrowUpRight className="mt-5 h-5 w-5 text-muted-foreground transition group-hover:text-brand rtl:-scale-x-100" />
      </div>
    </Link>
  );
}
