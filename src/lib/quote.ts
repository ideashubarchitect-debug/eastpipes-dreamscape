import { createServerFn } from "@tanstack/react-start";
import { LISTING, type Quote } from "@/lib/market";
import { getTadawulQuote } from "@/lib/tadawul";

export type QuoteSource = "Saudi Exchange (Tadawul)" | "Yahoo Finance";

export type LiveQuote = Quote & {
  live: true;
  source: QuoteSource;
  symbol: string;
};

export type PricePoint = { date: string; close: number };
export type PriceHistory = { points: PricePoint[]; source: QuoteSource };

/**
 * Data sources, in order:
 *   1. Official Tadawul GetDetailQuote feed (server-side, secure key).
 *   2. Yahoo Finance chart endpoint for 1321.SR (keyless, ~15 min delayed).
 * Override (2) with MARKET_QUOTE_URL to point at a licensed vendor feed.
 *
 * There is NO static fallback. Every price display on the site uses this one
 * function (via useStockQuote), so they always agree; when no source answers
 * the UI shows "—" and links to the Saudi Exchange instead of a stale number.
 */
const YAHOO_CHART = "https://query1.finance.yahoo.com/v8/finance/chart/1321.SR";
const SYMBOL = `${LISTING.exchangeShort}:${LISTING.ticker}`;

const QUOTE_TTL_MS = 60_000;
const HISTORY_TTL_MS = 60 * 60_000;
let quoteCache: { at: number; value: LiveQuote | null } | undefined;
let historyCache: { at: number; value: PriceHistory | null } | undefined;

function num(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

type YahooChart = {
  chart?: {
    result?: Array<{
      meta?: Record<string, unknown>;
      timestamp?: number[];
      indicators?: { quote?: Array<{ open?: (number | null)[]; close?: (number | null)[] }> };
    }>;
  };
};

async function fetchYahoo(query: string): Promise<YahooChart | null> {
  const base = process.env.MARKET_QUOTE_URL ?? YAHOO_CHART;
  const res = await fetch(`${base}${query}`, {
    headers: { "user-agent": "Mozilla/5.0 (compatible; EastPipesIR/1.0)" },
    signal: AbortSignal.timeout(4000),
  });
  return res.ok ? ((await res.json()) as YahooChart) : null;
}

async function loadQuote(): Promise<LiveQuote | null> {
  try {
    const t = await getTadawulQuote();
    if (t?.price !== undefined && t.change !== undefined && t.changePct !== undefined) {
      return {
        ...t,
        price: t.price,
        change: t.change,
        changePct: t.changePct,
        updatedAt: t.updatedAt ?? "Tadawul · live",
        live: true,
        source: "Saudi Exchange (Tadawul)",
        symbol: SYMBOL,
      };
    }
  } catch {
    // fall through to Yahoo
  }

  try {
    const data = await fetchYahoo("?range=1d&interval=1d");
    const result = data?.chart?.result?.[0];
    const meta = result?.meta;
    const opens = result?.indicators?.quote?.[0]?.open ?? [];
    const price = num(meta?.regularMarketPrice);
    const prevClose = num(meta?.chartPreviousClose) ?? num(meta?.previousClose);
    if (!meta || price === undefined || prevClose === undefined) return null;
    const change = price - prevClose;
    const marketCap = num(meta.marketCap);
    const time = num(meta.regularMarketTime);
    return {
      price,
      prevClose,
      change,
      changePct: prevClose !== 0 ? (change / prevClose) * 100 : 0,
      open: num(meta.regularMarketOpen) ?? num(opens[opens.length - 1]),
      high: num(meta.regularMarketDayHigh),
      low: num(meta.regularMarketDayLow),
      volume: num(meta.regularMarketVolume),
      marketCap: marketCap !== undefined ? marketCap / 1e9 : undefined,
      updatedAt: time
        ? `Last trade ${new Date(time * 1000).toLocaleString("en-GB", {
            timeZone: "Asia/Riyadh",
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          })} (Riyadh) · delayed`
        : "Delayed up to 15 min",
      live: true,
      source: "Yahoo Finance",
      symbol: SYMBOL,
    };
  } catch {
    return null;
  }
}

export const getQuote = createServerFn({ method: "GET" }).handler(
  async (): Promise<LiveQuote | null> => {
    if (quoteCache && Date.now() - quoteCache.at < QUOTE_TTL_MS) return quoteCache.value;
    const value = await loadQuote();
    quoteCache = { at: Date.now(), value };
    return value;
  },
);

/** Weekly closing prices for the last 12 months (real data; null when unavailable). */
export const getPriceHistory = createServerFn({ method: "GET" }).handler(
  async (): Promise<PriceHistory | null> => {
    if (historyCache && Date.now() - historyCache.at < HISTORY_TTL_MS) return historyCache.value;
    let value: PriceHistory | null = null;
    try {
      const r = (await fetchYahoo("?range=1y&interval=1wk"))?.chart?.result?.[0];
      const ts = r?.timestamp ?? [];
      const closes = r?.indicators?.quote?.[0]?.close ?? [];
      const points: PricePoint[] = [];
      ts.forEach((t, i) => {
        const c = closes[i];
        if (typeof c === "number" && Number.isFinite(c)) {
          points.push({
            date: new Date(t * 1000).toISOString().slice(0, 10),
            close: Math.round(c * 100) / 100,
          });
        }
      });
      if (points.length > 4) value = { points, source: "Yahoo Finance" };
    } catch {
      value = null;
    }
    historyCache = { at: Date.now(), value };
    return value;
  },
);
