import { useQuery } from "@tanstack/react-query";
import { useRouterState } from "@tanstack/react-router";
import { getRouteContent, type RouteHero } from "@/lib/wordpress/route-content";

/** "/our-story/ceo-message" -> "our-story-ceo-message"; "/" -> "home". */
function pathToSlug(pathname: string): string {
  const p = pathname.replace(/^\/+|\/+$/g, "");
  return p === "" ? "home" : p.replace(/\//g, "-");
}

/**
 * Hero overrides for the current route from its WordPress page. Returns null
 * while loading or when the page has no CMS entry, so callers keep their
 * built-in hero. Shared by PageHero, so every interior page's heading /
 * subheading / image becomes editable from the backend.
 */
export function useRouteHero(): RouteHero | null {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const slug = pathToSlug(pathname);
  const { data } = useQuery({
    queryKey: ["route-hero", slug],
    queryFn: () => getRouteContent({ data: slug }),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return data ?? null;
}
