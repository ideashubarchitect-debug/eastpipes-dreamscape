import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Scale, Users, ShieldCheck, Landmark } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { boardOfDirectors } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/leadership/bod")({
  head: () => ({
    meta: [
      { title: "Board of Directors — East Pipes" },
      {
        name: "description",
        content:
          "The Board of Directors of East Pipes Integrated Company (Tadawul: 1321) for the 2025–2029 term — experienced, independent stewardship.",
      },
    ],
  }),
  component: Bod,
});

const committeeIcons = [Scale, Users, ShieldCheck];

function Bod() {
  const c = useCms(boardOfDirectors);
  return (
    <InfoPage
      image={EP_MEDIA.glance1}
      eyebrow={c.s("hero_eyebrow")}
      title="Stewardship you can trust."
      sub="An experienced board guiding East Pipes through its 2025–2029 term following the company's public listing on the Saudi Exchange."
      stats={c.rows("hero_stats")}
    >
      {/* Lede */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="accent-bar" />
            <p className="lede text-balance font-medium text-foreground">{c.s("lede_main")}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted-foreground">{c.s("lede_secondary")}</p>
          </div>
        </div>
      </Section>

      {/* Members */}
      <Section tone="muted">
        <SectionHeading eyebrow={c.s("members_eyebrow")} title={c.s("members_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("members").map((m, i) => (
            <Reveal key={`${m.name}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="group lift media-zoom overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-ink to-brand/70">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                    {m.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold leading-snug text-foreground">{m.name}</h3>
                  <p className="mt-1 text-sm text-brand">{m.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Parallax governance statement */}
      <Parallax
        image={c.img("gov_image")}
        eyebrow={c.s("gov_eyebrow")}
        title={c.s("gov_title")}
        body={c.s("gov_body")}
        cta={{ label: c.s("gov_button"), to: "/our-story/company-governance" }}
      />

      {/* Committees */}
      <Section>
        <SectionHeading eyebrow={c.s("committees_eyebrow")} title={c.s("committees_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("committees").map((m, i) => {
            const Icon = committeeIcons[i % committeeIcons.length];
            return (
              <Reveal key={`${m.name}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{m.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Principles */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              tone="dark"
              eyebrow={c.s("principles_eyebrow")}
              title={c.s("principles_title")}
            />
          </div>
          <div className="lg:col-span-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {c.rows("principles").map((p, i) => (
              <Reveal key={`${p.k}-${i}`} delay={((i % 2) + 1) as 1 | 2} className="bg-ink">
                <div className="flex h-full gap-4 p-7">
                  <Landmark className="h-6 w-6 shrink-0 text-brand" />
                  <div>
                    <div className="font-semibold text-white">{p.k}</div>
                    <p className="mt-1 text-sm leading-relaxed text-white/65">{p.v}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/our-story/leadership/executive-leadership"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
          >
            {c.s("link_exec")} <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/investor-relations"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white/60"
          >
            {c.s("link_ir")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </InfoPage>
  );
}
