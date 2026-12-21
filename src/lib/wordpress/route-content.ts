/**
 * Per-route page content (the generic "Page Content" hero fields) for any
 * mirrored WordPress page, read from the uncached /eastpipes/v1/page endpoint.
 *
 * Used by the shared PageHero so the heading / subheading / image of every
 * interior page can be edited in WordPress, falling back to the built-in copy.
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

export type RouteHero = {
  heading: string;
  subheading: string;
  image: string;
};

type RawPage = Partial<{
  hero_heading: string;
  hero_subheading: string;
  hero_image: string;
}>;

const s = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

export const getRouteContent = createServerFn({ method: "GET" })
  .validator((slug: unknown) => String(slug ?? ""))
  .handler(async ({ data: slug }): Promise<RouteHero | null> => {
    if (!slug) return null;
    const d = await wpFetch<RawPage>("/eastpipes/v1/page", { slug });
    if (!d) return null;
    return {
      heading: s(d.hero_heading),
      subheading: s(d.hero_subheading),
      image: s(d.hero_image),
    };
  });
