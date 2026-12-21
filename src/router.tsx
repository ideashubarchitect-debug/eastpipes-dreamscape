import { QueryClient, dehydrate, hydrate, type DehydratedState } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { CMS_STALE_MS } from "@/lib/cms/slug";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: CMS_STALE_MS } },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Hand the data loaded during server rendering (CMS content) to the
    // browser, so the page shows the edited content immediately and does not
    // fetch it a second time.
    dehydrate: () => ({ queryState: JSON.stringify(dehydrate(queryClient)) }),
    hydrate: (d: { queryState: string }) => {
      try {
        hydrate(queryClient, JSON.parse(d.queryState) as DehydratedState);
      } catch {
        // Ignore — components simply fetch again.
      }
    },
  });

  return router;
};
