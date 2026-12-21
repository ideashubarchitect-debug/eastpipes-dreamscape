import { createFileRoute } from "@tanstack/react-router";
import { Factory, Link2, PaintBucket, Anchor } from "lucide-react";
import { InfoPage, Section, FactGrid } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { atAGlance } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/at-a-glance")({
  head: () => ({
    meta: [
      { title: "At a Glance — East Pipes" },
      {
        name: "description",
        content:
          "East Pipes at a glance — a state-of-the-art HSAW pipe manufacturer founded in 2010 in Dammam, with 500,000 MT capacity across a 223,000 m² campus.",
      },
    ],
  }),
  component: Glance,
});

const unitIcons = [Factory, Link2, PaintBucket];

function Glance() {
  const c = useCms(atAGlance);
  return (
    <InfoPage
      image={EP_MEDIA.glance1}
      eyebrow={c.s("hero_eyebrow")}
      title="At a Glance"
      sub="A state-of-the-art manufacturer of Helical Submerged Arc Welded (HSAW) pipes, founded in 2010 in the Second Industrial City of Dammam, Kingdom of Saudi Arabia."
      stats={c.rows("hero_stats")}
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={c.s("who_eyebrow")} title={c.s("who_title")} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{c.s("who_body")}</p>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
              <img src={c.img("who_image")} alt="East Pipes facility" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeading tone="dark" eyebrow={c.s("numbers_eyebrow")} title={c.s("numbers_title")} />
        <div className="mt-12">
          <FactGrid tone="dark" items={c.rows("numbers")} />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={c.s("units_eyebrow")} title={c.s("units_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("units").map((u, i) => {
            const Icon = unitIcons[i % unitIcons.length];
            return (
              <Reveal key={`${u.name}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{u.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{u.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-ink p-10 text-white md:flex-row md:items-center md:gap-10 md:p-14">
          <Anchor className="h-12 w-12 shrink-0 text-brand" />
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">{c.s("location_title")}</h2>
            <p className="mt-3 max-w-2xl text-white/70">{c.s("location_body")}</p>
          </div>
        </div>
      </Section>
    </InfoPage>
  );
}
