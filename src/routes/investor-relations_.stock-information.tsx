import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { StockChart } from "@/components/site/StockChart";
import { LISTING, ANALYST, SHOW_ANALYST_RATING, formatNumber } from "@/lib/market";
import { useStockQuote } from "@/hooks/use-stock-quote";
import { EP_MEDIA } from "@/lib/media";
import { SAUDI_EXCHANGE } from "@/lib/news";
import { useCms } from "@/hooks/use-cms";
import { stockInformation } from "@/lib/cms/schemas/investor-relations";

function StockBody() {
  const quote = useStockQuote();
  const c = useCms(stockInformation);
  const up = (quote?.change ?? 0) >= 0;
  const Trend = up ? TrendingUp : TrendingDown;

  // Metric/fact labels are editable; the values always come from the live feed / listing data.
  const metricLabels = c.rows("metrics").map((m) => m.label);
  const factLabels = c.rows("facts").map((f) => f.label);

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow={c.s("live_eyebrow")}
          title={c.s("live_title")}
          intro={`${c.s("live_intro")} ${
            quote ? `${quote.updatedAt} · Source: ${quote.source}.` : "Live price currently unavailable."
          }`}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-ink p-8 text-white">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/50">
                    {LISTING.exchangeShort} : {LISTING.ticker}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-white/45">
                    {quote?.live ? (
                      <>
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        {c.s("live_label")}
                      </>
                    ) : (
                      c.s("unavailable_label")
                    )}
                  </span>
                </div>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-5xl font-semibold tabular-nums">{formatNumber(quote?.price)}</span>
                  <span className="pb-1 text-sm text-white/50">{LISTING.currency}</span>
                </div>
                <div className={`mt-3 flex items-center gap-2 text-sm font-medium tabular-nums ${up ? "text-emerald-400" : "text-red-400"}`}>
                  {quote ? (
                    <>
                      <Trend className="h-4 w-4" />
                      {up ? "+" : ""}
                      {formatNumber(quote.change)} ({up ? "+" : ""}
                      {formatNumber(quote.changePct)}%)
                    </>
                  ) : (
                    <a
                      href={SAUDI_EXCHANGE.profile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand"
                    >
                      {c.s("unavailable_link")}
                    </a>
                  )}
                </div>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6 text-sm">
                {[
                  [metricLabels[0] ?? "Open", formatNumber(quote?.open)],
                  [metricLabels[1] ?? "Prev close", formatNumber(quote?.prevClose)],
                  [metricLabels[2] ?? "Day high", formatNumber(quote?.high)],
                  [metricLabels[3] ?? "Day low", formatNumber(quote?.low)],
                  [metricLabels[4] ?? "Volume", formatNumber(quote?.volume, 0)],
                  [
                    metricLabels[5] ?? "Market cap",
                    quote?.marketCap != null ? `SAR ${formatNumber(quote.marketCap)}B` : "—",
                  ],
                ]
                  // With a live quote, hide fields the source does not provide.
                  .filter(([, v]) => !quote || v !== "—")
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-white/45">{k}</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-white">{v}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          </Reveal>
          <Reveal delay={1} className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{c.s("chart_title")}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{c.s("chart_unit")}</span>
              </div>
              <StockChart />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Listing facts */}
      <Section tone="muted">
        <SectionHeading eyebrow={c.s("facts_eyebrow")} title={c.s("facts_title")} />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            [factLabels[0] ?? "Exchange", LISTING.exchange],
            [factLabels[1] ?? "Ticker symbol", LISTING.ticker],
            [factLabels[2] ?? "Sector", LISTING.sector],
            [factLabels[3] ?? "Currency", LISTING.currency],
          ].map(([k, v]) => (
            <div key={k} className="bg-card p-7">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{k}</div>
              <div className="mt-2 font-semibold text-foreground">{v}</div>
            </div>
          ))}
        </div>
      </Section>

      {SHOW_ANALYST_RATING ? (
        <Parallax
          image={EP_MEDIA.ipo}
          eyebrow="Analyst View"
          title={`${ANALYST.firm}: ${ANALYST.rating}, target ${ANALYST.target}.`}
          body={`${ANALYST.upside} — see the full analyst coverage and the East Pipes investment case.`}
          cta={{ label: "Analyst coverage", to: "/investor-relations/analyst-coverage" }}
        />
      ) : (
        <Parallax
          image={c.img("banner_image")}
          eyebrow={c.s("banner_eyebrow")}
          title={c.s("banner_title")}
          body={c.s("banner_body")}
          cta={{ label: c.s("banner_button"), to: "/news" }}
        />
      )}

      <Section>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-secondary p-10 md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">{c.s("cta_title")}</h2>
            <p className="mt-2 text-muted-foreground">{c.s("cta_body")}</p>
          </div>
          <Link
            to="/investor-relations"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-brand"
          >
            {c.s("cta_button")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}

function StockInformation() {
  const c = useCms(stockInformation);
  return (
    <InfoPage
      image={EP_MEDIA.ipo}
      eyebrow={c.s("hero_eyebrow")}
      title="Transparent by listing."
      sub="Live share price and performance for East Pipes Integrated Company on the Saudi Exchange (Tadawul: 1321)."
      stats={c.rows("hero_stats")}
    >
      <StockBody />
    </InfoPage>
  );
}

export const Route = createFileRoute("/investor-relations_/stock-information")({
  head: () => ({
    meta: [
      { title: "Stock Information — East Pipes (Tadawul: 1321)" },
      {
        name: "description",
        content: "Live share price, performance chart, listing details and key market data for East Pipes (Tadawul: 1321).",
      },
    ],
  }),
  component: StockInformation,
});
