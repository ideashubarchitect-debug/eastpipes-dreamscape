/**
 * Home page content from the WordPress "Home Page" ACF group.
 *
 * Every field is optional. The home components fall back to their built-in copy
 * for anything empty, so the page is never blank even before it's edited (or if
 * WordPress is unavailable).
 */
import { createServerFn } from "@tanstack/react-start";
import { wpFetch } from "@/lib/wordpress/client";

export type HomeSlide = { eyebrow: string; title: string; sub: string };
export type HomeTab = { label: string; body: string };
export type HomeStat = { value: string; label: string };
export type HomeCard = { tag: string; title: string; desc: string };
export type HomeBlock = { eyebrow: string; title: string; body: string };
export type HomePillar = { title: string; desc: string };
export type HomeSector = { name: string; desc: string };

export type HomeContent = {
  heroSlides: HomeSlide[];
  aboutEyebrow: string;
  aboutTabs: HomeTab[];
  aboutStats: HomeStat[];
  capEyebrow: string;
  capHeading: string;
  capCards: HomeCard[];
  spotlightBlocks: HomeBlock[];
  whyEyebrow: string;
  whyHeading: string;
  whyPillars: HomePillar[];
  sectorsEyebrow: string;
  sectorsHeading: string;
  sectorsItems: HomeSector[];
  reachEyebrow: string;
  reachHeading: string;
  reachStats: HomeStat[];
  newsletterHeading: string;
  newsletterBody: string;
};

const s = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const rows = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? (v as Record<string, unknown>[]) : [];

export const getHomeContent = createServerFn({ method: "GET" }).handler(
  async (): Promise<HomeContent | null> => {
    // Custom route (not /wp/v2) so it isn't served from the host's REST cache.
    const acf = await wpFetch<Record<string, unknown>>("/eastpipes/v1/home");
    if (!acf) return null;

    return {
      heroSlides: rows(acf.hero_slides).map((r) => ({
        eyebrow: s(r.slide_eyebrow),
        title: s(r.slide_title),
        sub: s(r.slide_sub),
      })),
      aboutEyebrow: s(acf.about_eyebrow),
      aboutTabs: rows(acf.about_tabs).map((r) => ({ label: s(r.tab_label), body: s(r.tab_body) })),
      aboutStats: rows(acf.about_stats).map((r) => ({ value: s(r.astat_v), label: s(r.astat_l) })),
      capEyebrow: s(acf.cap_eyebrow),
      capHeading: s(acf.cap_heading),
      capCards: rows(acf.cap_cards).map((r) => ({
        tag: s(r.cap_tag),
        title: s(r.cap_title),
        desc: s(r.cap_desc),
      })),
      spotlightBlocks: rows(acf.spotlight_blocks).map((r) => ({
        eyebrow: s(r.sp_eyebrow),
        title: s(r.sp_title),
        body: s(r.sp_body),
      })),
      whyEyebrow: s(acf.why_eyebrow),
      whyHeading: s(acf.why_heading),
      whyPillars: rows(acf.why_pillars).map((r) => ({ title: s(r.why_title), desc: s(r.why_desc) })),
      sectorsEyebrow: s(acf.sectors_eyebrow),
      sectorsHeading: s(acf.sectors_heading),
      sectorsItems: rows(acf.sectors_items).map((r) => ({
        name: s(r.sector_name),
        desc: s(r.sector_desc),
      })),
      reachEyebrow: s(acf.reach_eyebrow),
      reachHeading: s(acf.reach_heading),
      reachStats: rows(acf.reach_stats).map((r) => ({ value: s(r.rstat_v), label: s(r.rstat_l) })),
      newsletterHeading: s(acf.news_heading),
      newsletterBody: s(acf.news_body),
    };
  },
);
