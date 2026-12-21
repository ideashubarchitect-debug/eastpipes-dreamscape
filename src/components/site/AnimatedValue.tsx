import { Counter } from "@/components/site/Counter";

/**
 * Renders a stat value like "500K MT", "75+", "$1.2B" or "4.5M m²/yr".
 * When the text is an optional prefix, then one number, then a suffix, the
 * number counts up on scroll (like the original design). Everything else is
 * rendered as plain text: years ("2010"), ranges ("2025–2029", "2–120") and
 * non-numeric values ("API 5L" is fine; "Tadawul 1321" stays as typed).
 * This lets admins type stats as free text in the CMS without losing the effect.
 */
export function AnimatedValue({ value, className }: { value: string; className?: string }) {
  const plain = <span className={className}>{value}</span>;
  const m = /^([^\d]*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value.trim());
  if (!m) return plain;
  const [, prefix, num, suffix] = m;
  // Years, ranges and anything with a second number must not count up.
  if (/\d/.test(suffix)) return plain;
  // Codes like "X-80", "API 5L" or "Tadawul 1321" are labels, not quantities.
  // Only symbols ("$", "~") or phrases like "Up to" may precede a counting number.
  if (/[A-Za-z]/.test(prefix) && !/^(up to|over|more than|about)\s*$/i.test(prefix.trim())) {
    return plain;
  }
  if (!prefix && !suffix && /^(19|20)\d{2}$/.test(num)) return plain;
  const to = Number(num.replace(/,/g, ""));
  if (!Number.isFinite(to)) return plain;
  const decimals = num.includes(".") ? (num.split(".")[1]?.length ?? 0) : 0;
  return <Counter to={to} prefix={prefix} suffix={suffix} decimals={decimals} className={className} />;
}
