import { Link, type LinkProps } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, FileText, Search, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { MEGA_MENU, SIMPLE_NAV, UTILITY_NAV } from "@/lib/nav";
import { listDisclosures } from "@/lib/disclosures";
import { categoryLabel, formatDisplayDate } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";

type PageHit = { kind: "page"; title: string; section: string; text: string; to: string };

/** Extra search terms for pages whose menu blurb doesn't mention them. */
const KEYWORDS: Record<string, string> = {
  "/what-we-do/products-and-services/hsaw-pipes":
    "spiral welded helical api 5l specifications diameter wall thickness grade x70 x80 line pipe",
  "/what-we-do/products-and-services/coating":
    "3lpe 3lpp fbe dfbe aro rough coating corrosion protection specifications",
  "/what-we-do/products-and-services/double-jointing": "dj double joint field welds",
  "/investor-relations/stock-information": "share price stock tadawul 1321 chart market",
  "/investor-relations/ir-resources": "financial results reports annual interim statements",
  "/news": "announcements disclosures tadawul press",
  "/career": "jobs careers vacancies apply",
  "/vendors": "supplier vendor registration procurement",
  "/contact": "email phone address dammam",
};

function buildPages(): PageHit[] {
  const pages: PageHit[] = [];
  const seen = new Set<string>();
  const add = (title: string, section: string, to: string, blurb = "") => {
    if (seen.has(to)) return;
    seen.add(to);
    pages.push({ kind: "page", title, section, to, text: `${blurb} ${KEYWORDS[to] ?? ""}` });
  };
  for (const m of MEGA_MENU) {
    add(m.label, m.label, m.to, m.feature?.text);
    for (const c of m.columns) for (const l of c.links) add(l.label, m.label, l.to, l.blurb);
  }
  for (const l of [...SIMPLE_NAV, ...UTILITY_NAV]) add(l.label, "", l.to, l.blurb);
  return pages;
}

const PAGES = buildPages();

/** Every query word must appear somewhere in the haystack. */
function matches(haystack: string, words: string[]) {
  const h = haystack.toLowerCase();
  return words.every((w) => h.includes(w));
}

/**
 * Site search (EPIC feedback V2, item 6): pages from the site navigation plus
 * every official disclosure. Runs entirely client-side.
 */
export function SearchDialog({
  triggerClassName,
  iconClassName = "h-3.5 w-3.5",
}: {
  triggerClassName: string;
  iconClassName?: string;
}) {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const { data } = useQuery({
    queryKey: ["disclosures-search"],
    queryFn: () => listDisclosures(),
    enabled: open,
    staleTime: 15 * 60_000,
  });

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  // Small in-memory lists — filtering on every keystroke is cheap.
  const pageHits = words.length
    ? PAGES.filter((p) => matches(`${p.title} ${p.section} ${p.text}`, words)).slice(0, 8)
    : [];
  const newsHits =
    words.length && data
      ? data[lang].filter((d) => matches(`${d.title} ${d.excerpt}`, words)).slice(0, 8)
      : [];

  const close = () => setOpen(false);
  const nothing = words.length > 0 && pageHits.length === 0 && newsHits.length === 0;

  return (
    <DialogPrimitive.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setQ("");
      }}
    >
      <DialogPrimitive.Trigger aria-label={t("Search", "بحث")} className={triggerClassName}>
        <Search className={iconClassName} />
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm" />
        <DialogPrimitive.Content
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="fixed inset-x-4 top-20 z-[61] mx-auto max-w-2xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
        >
          <DialogPrimitive.Title className="sr-only">
            {t("Search the site", "ابحث في الموقع")}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            {t("Search pages and announcements", "ابحث في الصفحات والإعلانات")}
          </DialogPrimitive.Description>
          <div className="flex items-center gap-3 border-b border-border px-5">
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t(
                "Search products, pages and announcements…",
                "ابحث في المنتجات والصفحات والإعلانات…",
              )}
              aria-label={t("Search", "بحث")}
              className="h-16 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <DialogPrimitive.Close
              aria-label={t("Close", "إغلاق")}
              className="rounded-full p-2 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3" aria-live="polite">
            {words.length === 0 && (
              <p className="px-3 py-6 text-sm text-muted-foreground">
                {t(
                  "Try “coating”, “HSAW”, “dividend” or “Aramco”.",
                  "جرّب «التغليف» أو «توزيع الأرباح» أو «أرامكو».",
                )}
              </p>
            )}
            {nothing && (
              <p className="px-3 py-6 text-sm text-muted-foreground">
                {t("No results for", "لا توجد نتائج لـ")} “{q.trim()}”.
              </p>
            )}

            {pageHits.length > 0 && (
              <ResultGroup label={t("Pages", "الصفحات")}>
                {pageHits.map((p) => (
                  <ResultLink
                    key={p.to}
                    to={p.to as LinkProps["to"]}
                    onClick={close}
                    title={p.title}
                    meta={p.section !== p.title ? p.section : undefined}
                  />
                ))}
              </ResultGroup>
            )}

            {newsHits.length > 0 && (
              <ResultGroup label={t("Announcements", "الإعلانات")}>
                {newsHits.map((d) => (
                  <ResultLink
                    key={d.slug}
                    to="/news/$slug"
                    params={{ slug: d.slug }}
                    onClick={close}
                    title={d.title}
                    meta={`${categoryLabel(d.category, d.lang)} · ${formatDisplayDate(d.iso, d.lang)}`}
                    doc
                  />
                ))}
              </ResultGroup>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function ResultGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="py-2">
      <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
      <ul>{children}</ul>
    </div>
  );
}

function ResultLink({
  to,
  params,
  title,
  meta,
  onClick,
  doc = false,
}: {
  to: LinkProps["to"];
  params?: { slug: string };
  title: string;
  meta?: string;
  onClick: () => void;
  doc?: boolean;
}) {
  return (
    <li>
      <Link
        to={to}
        params={params as never}
        onClick={onClick}
        className="group flex items-start justify-between gap-4 rounded-lg px-3 py-3 transition hover:bg-secondary focus:bg-secondary focus:outline-none"
      >
        <span className="flex items-start gap-3">
          {doc && <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand" />}
          <span>
            <span className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-brand">
              {title}
            </span>
            {meta && <span className="mt-0.5 block text-xs text-muted-foreground">{meta}</span>}
          </span>
        </span>
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground rtl:-scale-x-100" />
      </Link>
    </li>
  );
}
