import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Leaf, Users, Landmark, Droplets, Recycle, Sun, ShieldCheck } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { ourApproach } from "@/lib/cms/schemas/sustainability";

export const Route = createFileRoute("/sustainability_/our-approach")({
  head: () => ({
    meta: [
      { title: "Our Approach — Sustainability | East Pipes" },
      {
        name: "description",
        content:
          "East Pipes' sustainability approach across Environment, Social and Governance — protecting the environment, our people and the communities we serve, aligned with Vision 2030.",
      },
    ],
  }),
  component: Approach,
});

const pillarIcons = [Leaf, Users, Landmark];
const focusIcons = [Sun, Droplets, Recycle, ShieldCheck];
// Destinations stay fixed; the labels come from the CMS.
const exploreTargets = [
  "/sustainability/corporate-social-responsibility",
  "/sustainability/energy-management",
  "/sustainability/quality-hse-policy",
] as const;

function Approach() {
  const c = useCms(ourApproach);
  return (
    <InfoPage
      image={EP_MEDIA.sustainability}
      eyebrow={c.s("hero_eyebrow")}
      title="Building the future, responsibly."
      sub="Sustainability is engineered into how we operate — protecting the environment, investing in our people, and upholding the governance expected of a listed company."
      stats={c.rows("hero_stats")}
    >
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

      {/* ESG pillars */}
      <Section tone="muted">
        <SectionHeading eyebrow={c.s("framework_eyebrow")} title={c.s("framework_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("pillars").map((p, i) => {
            const Icon = pillarIcons[i % pillarIcons.length];
            return (
              <Reveal key={`${p.tag}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-brand">
                    {p.tag}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{p.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.points
                      .split("\n")
                      .map((pt) => pt.trim())
                      .filter(Boolean)
                      .map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          {pt}
                        </li>
                      ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Parallax */}
      <Parallax
        image={c.img("banner_image")}
        eyebrow={c.s("banner_eyebrow")}
        title={c.s("banner_title")}
        body={c.s("banner_body")}
      />

      {/* Focus areas */}
      <Section>
        <SectionHeading eyebrow={c.s("focus_eyebrow")} title={c.s("focus_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("focus").map((f, i) => {
            const Icon = focusIcons[i % focusIcons.length];
            return (
              <Reveal key={`${f.t}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Explore more */}
      <Section tone="dark">
        <SectionHeading tone="dark" eyebrow={c.s("explore_eyebrow")} title={c.s("explore_title")} />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {exploreTargets.map((to, i) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/5 p-6 transition hover:border-brand/60"
            >
              <span className="font-medium text-white">{c.rows("explore_links")[i]?.label}</span>
              <ArrowUpRight className="h-5 w-5 text-white/40 transition group-hover:text-white" />
            </Link>
          ))}
        </div>
      </Section>
    </InfoPage>
  );
}
