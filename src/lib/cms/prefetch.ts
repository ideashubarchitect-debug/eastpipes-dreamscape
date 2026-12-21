import type { QueryClient } from "@tanstack/react-query";
import { getPageFields } from "@/lib/wordpress/page-fields";
import { CMS_STALE_MS, SITE_SETTINGS_SLUG, pageFieldsKey, pathToSlug } from "@/lib/cms/slug";

/**
 * Loads the CMS content needed to render `pathname` (the page itself plus the
 * global header/footer settings) into the query cache. Never throws: if
 * WordPress is unreachable the page renders with its built-in content.
 */
export async function prefetchCms(queryClient: QueryClient, pathname: string): Promise<void> {
  const slugs = [pathToSlug(pathname), SITE_SETTINGS_SLUG];
  await Promise.all(
    slugs.map((slug) =>
      queryClient
        .prefetchQuery({
          queryKey: pageFieldsKey(slug),
          queryFn: () => getPageFields({ data: slug }),
          staleTime: CMS_STALE_MS,
        })
        .catch(() => undefined),
    ),
  );
}
