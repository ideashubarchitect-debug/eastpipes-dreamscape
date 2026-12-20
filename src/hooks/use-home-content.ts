import { useQuery } from "@tanstack/react-query";
import { getHomeContent, type HomeContent } from "@/lib/wordpress/home";

/**
 * Home page content from WordPress, shared by every home section component.
 * Returns null while loading or when unavailable — components then render their
 * built-in copy. CMS values, where present, override per field.
 */
export function useHomeContent(): HomeContent | null {
  const { data } = useQuery({
    queryKey: ["home-content"],
    queryFn: () => getHomeContent(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return data ?? null;
}

/** Returns the trimmed CMS value if non-empty, else the fallback. */
export function pick(cms: string | undefined, fallback: string): string {
  return cms && cms.trim() ? cms : fallback;
}
