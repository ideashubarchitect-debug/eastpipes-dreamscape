import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { CmsContent } from "@/components/site/CmsContent";
import { getPost } from "@/lib/wordpress/posts";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/blog_/$slug")({
  loader: async ({ params }) => {
    const result = await getPost({ data: params.slug });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — East Pipes` },
          { name: "description", content: loaderData.post.excerpt },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "Blog — East Pipes" }],
  }),
  component: Post,
});

function Post() {
  const { post, related } = Route.useLoaderData();
  const { t } = useLanguage();

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <article className="pb-16 pt-32 md:pt-40">
          <div className="container-wide max-w-3xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("All posts", "كل المقالات")}
            </Link>
            <div className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">
              {post.date}
            </div>
            <h1 className="display-caps mt-3 text-4xl font-semibold text-foreground md:text-5xl">
              {post.title}
            </h1>
            {post.image && (
              <img
                src={post.image}
                alt=""
                className="mt-8 w-full rounded-2xl border border-border"
              />
            )}
            <div className="mt-10">
              <Reveal>
                <CmsContent blocks={post.blocks} />
              </Reveal>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="border-t border-border py-16">
            <div className="container-wide max-w-5xl">
              <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                {t("More posts", "مقالات أخرى")}
              </h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    to="/blog/$slug"
                    params={{ slug: p.slug }}
                    className="lift block rounded-2xl border border-border bg-card p-6"
                  >
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {p.date}
                    </div>
                    <h3 className="mt-2 font-semibold text-foreground">{p.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
