import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { listPosts } from "@/lib/wordpress/posts";
import { useLanguage } from "@/hooks/use-language";
import hero from "@/assets/hero-manufacturing.png";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — East Pipes" },
      {
        name: "description",
        content: "Insights, stories and perspectives from East Pipes Integrated Company.",
      },
    ],
  }),
  loader: () => listPosts(),
  component: Blog,
});

function Blog() {
  const posts = Route.useLoaderData();
  const { t } = useLanguage();

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={hero}
          eyebrow={t("Blog", "المدونة")}
          title={t("Insights & stories.", "رؤى وقصص.")}
          sub={t(
            "Perspectives on manufacturing, infrastructure and the people behind East Pipes.",
            "رؤى حول التصنيع والبنية التحتية والأشخاص خلف أنابيب الشرق.",
          )}
        />

        <section className="py-16 md:py-24">
          <div className="container-wide">
            {posts.length === 0 ? (
              <p className="text-muted-foreground">
                {t("No posts yet — check back soon.", "لا توجد مقالات بعد — تحقق قريبًا.")}
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((p, i) => (
                  <Reveal key={p.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
                    <Link
                      to="/blog/$slug"
                      params={{ slug: p.slug }}
                      className="lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
                    >
                      {p.image && (
                        <img src={p.image} alt="" loading="lazy" className="h-48 w-full object-cover" />
                      )}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">
                          {p.date}
                        </div>
                        <h3 className="mt-2 font-semibold text-foreground">{p.title}</h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                          {p.excerpt}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">
                          {t("Read more", "اقرأ المزيد")}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
