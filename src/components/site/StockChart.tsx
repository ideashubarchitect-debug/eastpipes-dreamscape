import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ExternalLink } from "lucide-react";
import { LISTING } from "@/lib/market";
import { SAUDI_EXCHANGE } from "@/lib/news";
import { usePriceHistory } from "@/hooks/use-stock-quote";

const monthLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
const dayLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * 12-month share-price chart from real weekly closes. No illustrative series:
 * when the data source is unavailable we say so and link to the Saudi Exchange.
 */
export function StockChart({ tone = "light" }: { tone?: "light" | "dark" }) {
  const history = usePriceHistory();
  const muted = tone === "dark" ? "text-white/60" : "text-muted-foreground";

  if (history === undefined) {
    return (
      <div
        className={`h-72 w-full animate-pulse rounded-xl md:h-80 ${tone === "dark" ? "bg-white/5" : "bg-secondary"}`}
        aria-label="Loading share price history"
      />
    );
  }

  if (history === null) {
    return (
      <div
        className={`flex h-72 w-full flex-col items-center justify-center gap-3 text-center text-sm md:h-80 ${muted}`}
      >
        <p>Share price history is temporarily unavailable.</p>
        <a
          href={SAUDI_EXCHANGE.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-brand"
        >
          View on Saudi Exchange <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  // One x-axis tick per month.
  const ticks = history.points
    .filter((p, i, arr) => i === 0 || p.date.slice(0, 7) !== arr[i - 1].date.slice(0, 7))
    .map((p) => p.date);

  return (
    <div>
      <div className="h-72 w-full md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history.points} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="brandFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0072ce" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0072ce" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              ticks={ticks}
              tickFormatter={monthLabel}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#6b6b6b" }}
              dy={8}
            />
            <YAxis
              domain={["dataMin - 8", "dataMax + 8"]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "#6b6b6b" }}
              width={56}
              tickFormatter={(v: number) => `${Math.round(v)}`}
            />
            <Tooltip
              cursor={{ stroke: "#0072ce", strokeWidth: 1, strokeDasharray: "4 4" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e6e9ec",
                boxShadow: "0 12px 40px -12px rgba(0,0,0,0.25)",
                fontSize: 13,
              }}
              labelStyle={{ fontWeight: 600, color: "#16191d" }}
              labelFormatter={(d: string) => `Week of ${dayLabel(d)}`}
              formatter={(value: number) => [`${value.toFixed(2)} ${LISTING.currency}`, "Close"]}
            />
            <Area
              type="monotone"
              dataKey="close"
              stroke="#0072ce"
              strokeWidth={2.5}
              fill="url(#brandFill)"
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className={`mt-3 text-xs ${muted}`}>
        Weekly closing prices · Source: {history.source} · Delayed. For official data see the{" "}
        <a
          href={SAUDI_EXCHANGE.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand"
        >
          Saudi Exchange
        </a>
        .
      </p>
    </div>
  );
}
