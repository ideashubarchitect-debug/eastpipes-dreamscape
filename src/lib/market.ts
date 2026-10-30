/**
 * Centralised investor / company data — sourced from the East Pipes
 * Corporate Profile. Share-price data comes only from the live feed
 * (see src/lib/quote.ts); operational figures are factual.
 */

export const LISTING = {
  exchange: "Saudi Exchange (Tadawul)",
  exchangeShort: "TADAWUL",
  ticker: "1321",
  name: "East Pipes Integrated Company for Industry",
  currency: "SAR",
  sector: "Materials — Capital Goods",
} as const;

/** Investor Relations mailbox (EPIC feedback V2, item 4). */
export const IR_EMAIL = "IR@eastpipes.com";
/** Board nominations mailbox — used only on the Nominations page. */
export const NOMINATIONS_EMAIL = "Nomination@eastpipes.com";

export const HQ = {
  line1: "Second Industrial City",
  line2: "Dammam, Kingdom of Saudi Arabia",
} as const;

/**
 * A share-price quote. There is deliberately NO static fallback price: EPIC
 * (feedback V2, item 3) saw a hard-coded 142.80 next to the live 175.40. When
 * no live source answers, the UI shows "—" and links to the Saudi Exchange.
 */
export type Quote = {
  price: number;
  change: number;
  changePct: number;
  open?: number;
  high?: number;
  low?: number;
  prevClose?: number;
  volume?: number;
  marketCap?: number; // in SAR billions
  updatedAt: string;
};

/** Factual operational highlights from the corporate profile. */
export const COMPANY_HIGHLIGHTS = [
  { value: 500, suffix: "K MT", prefix: "", decimals: 0, label: "Annual production capacity" },
  { value: 50, suffix: "%+", prefix: "", decimals: 0, label: "Saudi market share (3 yrs)" },
  { value: 75, suffix: "+", prefix: "", decimals: 0, label: "Projects completed" },
  { value: 16, suffix: "M+ m²", prefix: "", decimals: 0, label: "Coating supplied" },
] as const;

/**
 * Third-party analyst rating. Hidden until East Pipes IR/Legal approve it
 * (EPIC feedback V2, item 11). To show it again, set
 * VITE_SHOW_ANALYST_RATING=true at build time — no code change needed.
 */
export const SHOW_ANALYST_RATING = import.meta.env.VITE_SHOW_ANALYST_RATING === "true";

/** Real analyst coverage (per corporate profile). */
export const ANALYST = {
  firm: "EFG Hermes",
  rating: "BUY",
  target: "SAR 185",
  upside: "~30% upside",
  note: "Initiating coverage",
  source: "EFG Hermes Research, published 16 December 2025",
} as const;

/** Formats a number; missing values render as an em dash. */
export function formatNumber(n: number | undefined | null, decimals = 2) {
  if (n == null || !Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
