import { Counter } from "@/components/site/Counter";

/**
 * Renders a stat value like "500K MT", "75+", "$1.2B" or "4.5M m²/yr".
 * When the text starts with an optional prefix then a number, the number counts
 * up on scroll (like the original design); anything else renders as plain text.
 * This lets admins type stats as free text in the CMS without losing the effect.
 */
export function AnimatedValue({ value, className }: { value: string; className?: string }) {
  const m = /^([^\d]*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value.trim());
  if (!m) return <span className={className}>{value}</span>;
  const [, prefix, num, suffix] = m;
  const to = Number(num.replace(/,/g, ""));
  if (!Number.isFinite(to)) return <span className={className}>{value}</span>;
  const decimals = num.includes(".") ? (num.split(".")[1]?.length ?? 0) : 0;
  return <Counter to={to} prefix={prefix} suffix={suffix} decimals={decimals} className={className} />;
}
