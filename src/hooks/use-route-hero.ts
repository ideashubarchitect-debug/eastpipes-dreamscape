import { useRouterState } from "@tanstack/react-router";
import { usePageFields } from "@/hooks/use-page-fields";
import { useLanguage } from "@/hooks/use-language";
import { pathToSlug } from "@/lib/cms/slug";
import { cmsText } from "@/lib/wordpress/page-fields";

export type RouteHero = { heading: string; subheading: string; image: string };

/**
 * The current page's top banner from WordPress ("Top banner" tab): heading,
 * sub-heading and background image. Empty values mean "use the built-in one".
 * Shared by PageHero, so every interior page's banner is editable.
 */
export function useRouteHero(): RouteHero | null {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const fields = usePageFields(pathToSlug(pathname));
  const { lang } = useLanguage();
  if (!fields) return null;
  const pick = (name: string) =>
    (lang === "ar" && cmsText(fields, `${name}_ar`)) || cmsText(fields, name);
  return {
    heading: pick("hero_heading"),
    subheading: pick("hero_subheading"),
    image: cmsText(fields, "hero_image"),
  };
}
