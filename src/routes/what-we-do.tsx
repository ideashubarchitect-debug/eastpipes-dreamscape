import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Factory, FlaskConical, Layers, Ship } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { whatWeDo } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do — East Pipes" },
      {
        name: "description",
        content:
          "Precision-engineered HSAW steel pipes, double jointing and coating for water, oil and gas — manufactured to the world's most demanding standards.",
      },
    ],
  }),
  component: Solutions,
});

// Visuals stay with their position; the text comes from the CMS.
const ecosystemVisuals = [
  { img: EP_MEDIA.hsaw, icon: Layers },
  { img: EP_MEDIA.doubleJointing, icon: Factory },
  { img: EP_MEDIA.coating, icon: FlaskConical },
];
const sectorIcons = [Layers, Factory, Ship, FlaskConical];

function Solutions() {
  const c = useCms(whatWeDo);
  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={EP_MEDIA.whatWeDo1}
          eyebrow={c.s("hero_eyebrow")}
          title="The pipes that move the world's energy and water."
          sub="From a single integrated complex in Saudi Arabia, we engineer steel pipe systems trusted by the most demanding operators on earth."
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
          >
            {c.s("hero_cta")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </PageHero>

        {/* Stat strip */}
        <section className="border-b border-border py-16">
          <div className="container-wide grid grid-cols-2 gap-8 lg:grid-cols-4">
            {c.rows("stats").map((s, i) => (
              <Reveal key={`${s.label}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="text-4xl font-semibold tabular-nums text-ink md:text-5xl">
                  <AnimatedValue value={s.value} />
                </div>
                <div className="mt-3 text-sm text-muted-foreground">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Ecosystem */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading
              eyebrow={c.s("eco_eyebrow")}
              title={c.s("eco_title")}
              intro={c.s("eco_intro")}
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {c.rows("eco_cards").map((e, i) => {
                const v = ecosystemVisuals[i % ecosystemVisuals.length];
                const Icon = v.icon;
                return (
                  <Reveal key={`${e.tag}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                        <img
                          src={v.img}
                          alt={e.title}
                          className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-md">
                          <Icon className="h-3.5 w-3.5" /> {e.tag}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-7">
                        <h3 className="text-xl font-semibold text-foreground">{e.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {e.desc}
                        </p>
                        <Link
                          to="/products"
                          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink transition hover:text-brand"
                        >
                          {c.s("eco_link")} <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process visualization */}
        <section className="bg-ink py-24 text-white md:py-32">
          <div className="container-wide">
            <SectionHeading
              tone="dark"
              eyebrow={c.s("process_eyebrow")}
              title={c.s("process_title")}
              intro={c.s("process_intro")}
            />
            <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-5">
              {c.rows("process_steps").map((p, i) => (
                <Reveal key={`${p.step}-${i}`} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5} className="bg-ink">
                  <li className="flex h-full flex-col p-7">
                    <span className="text-sm font-semibold text-brand">{p.step}</span>
                    <h3 className="mt-4 text-lg font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Sectors */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading eyebrow={c.s("sectors_eyebrow")} title={c.s("sectors_title")} />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.rows("sectors_items").map((s, i) => {
                const Icon = sectorIcons[i % sectorIcons.length];
                return (
                  <Reveal key={`${s.name}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                    <div className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition hover:border-brand/50">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-medium text-foreground">{s.name}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
