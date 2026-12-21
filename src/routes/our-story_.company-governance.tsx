import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, FileCheck, ShieldCheck, Scale, Users, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/facility-flag.jpg";
import { useCms } from "@/hooks/use-cms";
import { governance } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/company-governance")({
  head: () => ({
    meta: [
      { title: "Governance & Leadership — East Pipes" },
      {
        name: "description",
        content:
          "Institutional-grade governance: board composition, executive leadership, board committees, compliance certifications and ESG commitments at East Pipes.",
      },
    ],
  }),
  component: Governance,
});

const trustIcons = [ShieldCheck, FileCheck, Award, Scale];
const committeeIcons = [Scale, Users, ShieldCheck];

function Governance() {
  const c = useCms(governance);
  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={hero}
          eyebrow={c.s("hero_eyebrow")}
          title="Institutional-grade trust, by design."
          sub="As a publicly listed company, accountability and transparency are built into how we operate — from boardroom to shop floor."
        />

        {/* Trust signal strip */}
        <section className="border-b border-border py-10">
          <div className="container-wide flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
            {c.rows("trust").map((t, i) => {
              const Icon = trustIcons[i % trustIcons.length];
              return (
                <span key={`${t.text}-${i}`} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-brand" /> {t.text}
                </span>
              );
            })}
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading
              eyebrow={c.s("leadership_eyebrow")}
              title={c.s("leadership_title")}
              intro={c.s("leadership_intro")}
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {c.rows("leadership").map((m, i) => (
                <Reveal key={`${m.name}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className="group rounded-2xl border border-border bg-card p-6">
                    <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-ink to-brand/70 text-3xl font-semibold text-white">
                      {m.initials}
                    </div>
                    <h3 className="mt-5 font-semibold text-foreground">{m.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Committees */}
        <section className="bg-secondary py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading eyebrow={c.s("committees_eyebrow")} title={c.s("committees_title")} />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {c.rows("committees").map((m, i) => {
                const Icon = committeeIcons[i % committeeIcons.length];
                return (
                  <Reveal key={`${m.name}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                    <div className="h-full rounded-2xl border border-border bg-card p-8">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 text-lg font-semibold text-foreground">{m.name}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-24 md:py-32">
          <div className="container-wide">
            <SectionHeading
              eyebrow={c.s("certs_eyebrow")}
              title={c.s("certs_title")}
              intro={c.s("certs_intro")}
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.rows("certs").map((x, i) => (
                <Reveal key={`${x.code}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ink text-xs font-semibold text-white">
                      {x.code.split(" ")[0]}
                    </span>
                    <div>
                      <div className="font-semibold text-foreground">{x.code}</div>
                      <div className="text-sm text-muted-foreground">{x.label}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ESG */}
        <section className="bg-ink py-24 text-white md:py-32">
          <div className="container-wide">
            <SectionHeading tone="dark" eyebrow={c.s("esg_eyebrow")} title={c.s("esg_title")} />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {c.rows("esg").map((e, i) => (
                <Reveal key={`${e.title}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-2xl font-semibold text-brand-foreground">
                      {e.letter}
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-white">{e.title}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {e.points
                        .split("\n")
                        .map((p) => p.trim())
                        .filter(Boolean)
                        .map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm text-white/70">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                            {p}
                          </li>
                        ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-12">
              <Link
                to="/sustainability"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
              >
                {c.s("esg_button")} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
