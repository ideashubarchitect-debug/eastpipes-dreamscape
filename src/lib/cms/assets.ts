/**
 * Resolves image defaults declared in the CMS schemas.
 * "asset:hero-banner.png" -> the bundled file in src/assets; anything else is a URL.
 */
const FILES = import.meta.glob("/src/assets/*.{jpg,jpeg,png,webp,gif,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export function resolveImage(value: string | undefined | null): string {
  if (!value) return "";
  if (!value.startsWith("asset:")) return value;
  return FILES[`/src/assets/${value.slice("asset:".length)}`] ?? "";
}
