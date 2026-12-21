import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { productsAndServices } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do_/products-and-services")({
  head: () => ({
    meta: [
      { title: "Products & Specifications — East Pipes" },
      {
        name: "description",
        content:
          "HSAW pipes, double jointing and pipe coating from East Pipes — full technical specifications to API 5L, ASTM, AWWA, EN, ISO and Saudi Aramco standards.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const c = useCms(productsAndServices);
  const products = [
    {
      tag: c.s("hsaw_tag"),
      title: c.s("hsaw_title"),
      intro: c.s("hsaw_intro"),
      specs: c.rows("hsaw_specs").map((r) => [r.k, r.v] as const),
    },
    {
      tag: c.s("dj_tag"),
      title: c.s("dj_title"),
      intro: c.s("dj_intro"),
      specs: c.rows("dj_specs").map((r) => [r.k, r.v] as const),
    },
    {
      tag: c.s("coat_tag"),
      title: c.s("coat_title"),
      intro: c.s("coat_intro"),
      specs: c.rows("coat_specs").map((r) => [r.k, r.v] as const),
    },
  ];

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={EP_MEDIA.hsawAlt}
          eyebrow={c.s("hero_eyebrow")}
          title="Pipes engineered for the world."
          sub="Comprehensive, end-to-end piping solutions — manufacturing, double jointing and coating — produced to the most demanding international standards."
        />

        {/* Product spec sections */}
        <section className="py-24 md:py-32">
          <div className="container-wide space-y-20">
            {products.map((p, idx) => (
              <Reveal key={`${p.tag}-${idx}`}>
                <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
                  <div>
                    <span className="eyebrow text-brand">{`0${idx + 1} · ${p.tag}`}</span>
                    <h2 className="mt-4 display-caps text-3xl text-foreground md:text-4xl">
                      {p.title}
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-border">
                    <table className="w-full text-sm">
                      <tbody>
                        {p.specs.map(([k, v], i) => (
                          <tr key={`${k}-${i}`} className={i % 2 === 0 ? "bg-secondary" : "bg-card"}>
                            <th className="w-2/5 px-5 py-4 text-left align-top font-semibold text-foreground">
                              {k}
                            </th>
                            <td className="px-5 py-4 align-top text-muted-foreground">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* HSAW advantages */}
        <section className="bg-ink py-24 text-white md:py-32">
          <div className="container-wide grid gap-12 lg:grid-cols-2 lg:items-center">
            <SectionHeading
              tone="dark"
              eyebrow={c.s("why_eyebrow")}
              title={c.s("why_title")}
              intro={c.s("why_intro")}
            />
            <ul className="space-y-4">
              {c.rows("why_points").map((a, i) => (
                <Reveal key={i} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <li className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                    <Check className="h-5 w-5 shrink-0 text-brand" />
                    <span className="text-white/80">{a.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-secondary p-10 md:flex-row md:items-center md:p-14">
              <div>
                <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
                  {c.s("cta_title")}
                </h2>
                <p className="mt-2 text-muted-foreground">{c.s("cta_body")}</p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-brand"
              >
                {c.s("cta_button")} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
