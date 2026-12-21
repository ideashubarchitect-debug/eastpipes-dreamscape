import { useQuery } from "@tanstack/react-query";
import { getPageFields, type PageFields } from "@/lib/wordpress/page-fields";

/**
 * All WordPress fields for a given mirrored page slug (e.g. "our-story").
 * Returns null while loading / unavailable so callers fall back to built-in copy.
 */
export function usePageFields(slug: string): PageFields | null {
  const { data } = useQuery({
    queryKey: ["page-fields", slug],
    queryFn: () => getPageFields({ data: slug }),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return data ?? null;
}
