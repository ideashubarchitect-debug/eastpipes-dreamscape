import { useQuery } from "@tanstack/react-query";
import { getSiteContent, EMPTY_SITE_CONTENT, type SiteContent } from "@/lib/wordpress/content";

/**
 * Global site content from the WordPress "Site Settings" panel, shared by the
 * header, footer, etc. Returns empty strings while loading or when unavailable,
 * so every consumer must fall back to its built-in copy:
 *
 *   const site = useSiteContent();
 *   {site.footerTagline || t("English default", "Arabic default")}
 */
export function useSiteContent(): SiteContent {
  const { data } = useQuery({
    queryKey: ["site-content"],
    queryFn: () => getSiteContent(),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return data ?? EMPTY_SITE_CONTENT;
}
