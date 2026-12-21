import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Factory, ShieldCheck, Boxes, Users } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { executiveLeadership } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/leadership/executive-leadership")({
  head: () => ({
    meta: [
      { title: "Executive Leadership — East Pipes" },
      {
        name: "description",
        content:
          "The executive leadership team driving East Pipes' operations, quality, supply chain and growth.",
      },
    ],
  }),
  component: Exec,
});

const focusIcons = [Factory, ShieldCheck, Boxes, Users];

function Exec() {
  const c = useCms(executiveLeadership);
  return (
    <InfoPage
      image={EP_MEDIA.glance2}
      eyebrow={c.s("hero_eyebrow")}
      title="Leading day-to-day excellence."
      sub="An experienced management team translating strategy into manufacturing excellence, quality and growth."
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

      <Section tone="muted">
        <SectionHeading eyebrow={c.s("team_eyebrow")} title={c.s("team_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.rows("team").map((m, i) => (
            <Reveal key={`${m.name}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="group lift media-zoom overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-ink to-brand/70">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold leading-snug text-foreground">{m.name}</h3>
                  <p className="mt-1 text-sm text-brand">{m.role}</p>
                  {m.note &&
                    (m.note_url ? (
                      <a
                        href={m.note_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block text-xs leading-relaxed text-muted-foreground hover:text-brand"
                      >
                        {m.note} ↗
                      </a>
                    ) : (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{m.note}</p>
                    ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Parallax
        image={EP_MEDIA.whatWeDo1}
        eyebrow={c.s("op_eyebrow")}
        title={c.s("op_title")}
        body={c.s("op_body")}
      />

      <Section>
        <SectionHeading eyebrow={c.s("focus_eyebrow")} title={c.s("focus_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("focus").map((f, i) => {
            const Icon = focusIcons[i % focusIcons.length];
            return (
              <Reveal key={`${f.k}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{f.k}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.v}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10">
          <Link
            to="/our-story/leadership/bod"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-brand"
          >
            {c.s("button")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </InfoPage>
  );
}
