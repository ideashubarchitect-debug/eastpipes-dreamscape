import { useQuery } from "@tanstack/react-query";
import { getPriceHistory, getQuote, type LiveQuote, type PriceHistory } from "@/lib/quote";
import { LISTING } from "@/lib/market";

/**
 * The single live quote shared by every price display (ticker tape, header,
 * IR pages). Returns null while loading or when no live source is available —
 * callers render "—" rather than a static number.
 */
export function useStockQuote(): LiveQuote | null {
  const { data } = useQuery({
    queryKey: ["stock-quote", LISTING.ticker],
    queryFn: () => getQuote(),
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
    staleTime: 30_000,
  });
  return data ?? null;
}

/** 12-month weekly closes; `undefined` while loading, `null` when unavailable. */
export function usePriceHistory(): PriceHistory | null | undefined {
  const { data, isPending } = useQuery({
    queryKey: ["stock-history", LISTING.ticker],
    queryFn: () => getPriceHistory(),
    staleTime: 30 * 60_000,
  });
  return isPending ? undefined : (data ?? null);
}
