import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { MajorProjects } from "@/components/site/MajorProjects";
import { listContracts } from "@/lib/disclosures";
import hero from "@/assets/welding-sparks.jpg";
import p1 from "@/assets/hero-facility.png";
import p2 from "@/assets/spiral-mill.jpg";
import p3 from "@/assets/pipe-interior.jpg";
import p4 from "@/assets/hero-banner.png";

import { useCms } from "@/hooks/use-cms";
import { ourProjects } from "@/lib/cms/schemas/our-projects";

export const Route = createFileRoute("/our-projects")({
  head: () => ({
    meta: [
      { title: "Projects & Impact — East Pipes" },
      {
        name: "description",
        content:
          "Landmark energy, water and infrastructure projects delivered by East Pipes across the Kingdom and beyond — proof of execution at scale.",
      },
    ],
  }),
  loader: () => listContracts(),
  component: Projects,
});

const caseImages = [p1, p2, p3, p4];

function Projects() {
  const contracts = Route.useLoaderData();
  const c = useCms(ourProjects);
  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={hero}
          eyebrow={c.s("hero_eyebrow")}
          title="Execution you can measure in kilometres."
          sub="Behind every statistic is critical infrastructure delivered on time, to specification, in some of the most demanding environments on earth."
        />

        {/* Impact stats */}
        <section className="bg-ink py-16 text-white">
          <div className="container-wide grid grid-cols-2 gap-8 lg:grid-cols-4">
            {c.rows("impact").map((s, i) => (
              <Reveal key={`${s.label}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="text-4xl font-semibold tabular-nums text-white md:text-5xl">
                  <AnimatedValue value={s.value} />
                </div>
                <div className="mt-3 text-sm text-white/60">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Major projects — disclosed contract awards */}
        <section id="major-projects" className="scroll-mt-24 py-24 md:py-32">
          <div className="container-wide">
            <MajorProjects contracts={contracts} />
          </div>
        </section>

        {/* Project stories */}
        <section className="bg-secondary py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading
              eyebrow={c.s("cases_eyebrow")}
              title={c.s("cases_title")}
              intro={c.s("cases_intro")}
            />
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {c.rows("cases").map((p, i) => (
                <Reveal key={`${p.title}-${i}`} delay={((i % 2) + 1) as 1 | 2}>
                  <article className="group overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                      <img
                        src={caseImages[i % caseImages.length]}
                        alt={p.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                      <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-foreground">
                          {p.sector}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                          <MapPin className="h-3 w-3" /> {p.location}
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                        <span className="text-xs font-medium uppercase tracking-widest text-brand">
                          {p.metric}
                        </span>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:text-brand" />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24 md:pb-32">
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
