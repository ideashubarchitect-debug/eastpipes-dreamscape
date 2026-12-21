import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Droplets, Ruler, Link2, ShieldCheck } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { potableWater } from "@/lib/cms/schemas/our-projects";

export const Route = createFileRoute("/our-projects_/potable-water")({
  head: () => ({
    meta: [
      { title: "Potable Water Projects — East Pipes" },
      {
        name: "description",
        content:
          "Large-diameter HSAW pipe for potable water distribution networks and irrigation, supplied to SWCC and national water programmes.",
      },
    ],
  }),
  component: PotableWater,
});

const capabilityIcons = [Ruler, ShieldCheck, Link2];

function PotableWater() {
  const c = useCms(potableWater);
  return (
    <InfoPage
      image={EP_MEDIA.glance2}
      eyebrow={c.s("hero_eyebrow")}
      title="Carrying water to communities."
      sub="Large-diameter HSAW pipe for the strategic water networks and irrigation systems that serve the Kingdom."
      stats={c.rows("hero_stats")}
    >
      {/* Overview */}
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

      {/* Uses */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={c.s("uses_eyebrow")} title={c.s("uses_title")} />
            <ul className="mt-8 space-y-3">
              {c.rows("uses").map((u, i) => (
                <li key={`${u.text}-${i}`} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="leading-relaxed">{u.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4">
            {c.rows("capabilities").map((cap, i) => {
              const Icon = capabilityIcons[i % capabilityIcons.length];
              return (
                <Reveal key={`${cap.t}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="lift flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-foreground">{cap.t}</div>
                      <div className="text-sm text-muted-foreground">{cap.d}</div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Parallax */}
      <Parallax
        image={c.img("banner_image")}
        eyebrow={c.s("banner_eyebrow")}
        title={c.s("banner_title")}
        body={c.s("banner_body")}
      />

      {/* Notable projects */}
      <Section>
        <SectionHeading eyebrow={c.s("projects_eyebrow")} title={c.s("projects_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("projects").map((p, i) => (
            <Reveal key={`${p.client}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="lift h-full overflow-hidden rounded-2xl border border-border bg-card">
                <div className="bg-gradient-to-br from-ink to-brand/70 p-6 text-white">
                  <Droplets className="h-7 w-7 text-white/90" />
                  <div className="mt-4 text-xs uppercase tracking-widest text-white/60">
                    {c.s("projects_label")}
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">{p.client}</h3>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.scope}</p>
                  <div className="mt-4 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                    {p.metric}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/what-we-do/products-and-services/hsaw-pipes"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-brand"
          >
            {c.s("link_hsaw")} <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/our-projects/oil-and-gas"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-ink transition hover:border-brand hover:text-brand"
          >
            {c.s("link_other")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </InfoPage>
  );
}
