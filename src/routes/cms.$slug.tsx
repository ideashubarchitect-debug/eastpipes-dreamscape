import { createFileRoute, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CmsContent } from "@/components/site/CmsContent";
import { getWpPage } from "@/lib/wordpress/pages";
import { useLanguage } from "@/hooks/use-language";
import heroFallback from "@/assets/hero-facility.png";

/**
 * Renders any WordPress "page" by slug at /cms/<slug>.
 *
 * SSR loads the English page (SSR always renders English — see
 * use-language.tsx). After hydration, if the visitor's language is Arabic we
 * refetch the Arabic translation (falling back to English server-side).
 */
export const Route = createFileRoute("/cms/$slug")({
  loader: async ({ params }) => {
    const page = await getWpPage({ data: { slug: params.slug, lang: "en" } });
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — East Pipes` },
          { name: "description", content: loaderData.excerpt || loaderData.title },
          { property: "og:title", content: loaderData.title },
          { property: "og:type", content: "website" },
        ]
      : [{ title: "East Pipes" }],
  }),
  component: CmsPage,
});

function CmsPage() {
  const initial = Route.useLoaderData();
  const { slug } = Route.useParams();
  const { lang, t } = useLanguage();

  const { data } = useQuery({
    queryKey: ["wp-page", slug, lang],
    queryFn: () => getWpPage({ data: { slug, lang } }),
    initialData: lang === "en" ? initial : undefined,
    staleTime: 5 * 60 * 1000,
  });

  const page = data ?? initial;

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={page.heroImage ?? page.featuredImage ?? heroFallback}
          eyebrow={t("East Pipes", "أنابيب الشرق")}
          title={page.heroHeading || page.title}
          sub={page.heroSubheading || page.excerpt || undefined}
        />
        <section className="py-16 md:py-24">
          <div className="container-wide max-w-3xl">
            <Reveal>
              <CmsContent blocks={page.blocks} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
