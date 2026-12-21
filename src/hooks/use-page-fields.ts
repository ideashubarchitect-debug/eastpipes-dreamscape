import { useQuery } from "@tanstack/react-query";
import { getPageFields, type PageFields } from "@/lib/wordpress/page-fields";
import { CMS_STALE_MS, pageFieldsKey } from "@/lib/cms/slug";

/**
 * All WordPress content of a page (e.g. "our-story"). The root route pre-loads
 * the current page and the site settings before rendering — on the server for
 * the first visit, in the browser on navigation — so this normally returns data
 * immediately. Returns null when WordPress is unavailable; callers then show
 * the built-in content.
 */
export function usePageFields(slug: string): PageFields | null {
  const { data } = useQuery({
    queryKey: pageFieldsKey(slug),
    queryFn: () => getPageFields({ data: slug }),
    staleTime: CMS_STALE_MS,
    refetchOnWindowFocus: true,
  });
  return data ?? null;
}
