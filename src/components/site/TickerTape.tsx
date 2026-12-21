import { Link } from "@tanstack/react-router";
import { TrendingDown, TrendingUp } from "lucide-react";
import { LISTING, formatNumber, ANALYST, SHOW_ANALYST_RATING } from "@/lib/market";
import { useStockQuote } from "@/hooks/use-stock-quote";
import { useLanguage } from "@/hooks/use-language";
import { tr } from "@/lib/i18n";
import { useCms } from "@/hooks/use-cms";
import { siteSettings } from "@/lib/cms/schemas/site";

/**
 * Slim, always-on scrolling market ticker line ("ticker tape").
 * Shows the live Tadawul quote plus headline operational facts.
 */
export function TickerTape() {
  const quote = useStockQuote();
  const { lang } = useLanguage();
  const T = (en: string) => tr(en, lang);
  // Fixed facts in the ticker are edited in WordPress → Site Settings → Header.
  const facts: { label: string; strong?: boolean; value?: string; up?: boolean }[] = useCms(siteSettings)
    .rows("ticker")
    .map((r) => ({ label: r.text }));
  const up = (quote?.change ?? 0) >= 0;
  const Trend = up ? TrendingUp : TrendingDown;

  const items = [
    { label: `${T(LISTING.exchangeShort)}: ${LISTING.ticker}`, strong: true },
    // Live price only — no static fallback (omitted until the feed answers).
    ...(quote
      ? [
          {
            label: `${formatNumber(quote.price)} ${T(LISTING.currency)}`,
            value: `${up ? "+" : ""}${formatNumber(quote.change)} (${up ? "+" : ""}${formatNumber(quote.changePct)}%)`,
            up,
          },
        ]
      : []),
    ...facts.slice(0, 3),
    ...(SHOW_ANALYST_RATING
      ? [{ label: `${ANALYST.firm}: ${ANALYST.rating} · Target ${ANALYST.target}` }]
      : []),
    ...facts.slice(3),
  ];

  const Row = () => (
    <div className="flex shrink-0 items-center">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2 px-6">
          {it.strong && i === 0 && (
            <span className="relative flex h-1.5 w-1.5">
              {quote?.live && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white/90" />
            </span>
          )}
          <span className={it.strong ? "font-semibold" : "text-white/85"}>{it.label}</span>
          {"value" in it && it.value && (
            <span className="inline-flex items-center gap-1 font-medium text-white">
              <Trend className="h-3 w-3" />
              {it.value}
            </span>
          )}
          <span className="ml-6 text-white/30">•</span>
        </span>
      ))}
    </div>
  );

  return (
    <Link
      to="/investors"
      aria-label="Investor relations and live share price"
      className="marquee-pause block w-full overflow-hidden bg-brand text-[11px] uppercase tracking-wider text-white"
    >
      <div className="flex w-max animate-marquee py-1.5 will-change-transform">
        <Row />
        <Row aria-hidden />
      </div>
    </Link>
  );
}
