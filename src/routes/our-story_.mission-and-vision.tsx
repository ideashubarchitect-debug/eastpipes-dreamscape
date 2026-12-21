import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/lab-quality.jpg";
import { useCms } from "@/hooks/use-cms";
import { missionVision } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/mission-and-vision")({
  head: () => ({
    meta: [
      { title: "Mission, Vision & Values — East Pipes" },
      {
        name: "description",
        content: "The mission, vision and values of East Pipes Integrated Company.",
      },
    ],
  }),
  component: MissionVision,
});

function MissionVision() {
  const c = useCms(missionVision);
  return (
    <InfoPage image={hero} eyebrow={c.s("hero_eyebrow")} title="Mission, Vision & Values">
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-10">
            <span className="eyebrow text-brand">{c.s("vision_label")}</span>
            <p className="mt-5 text-xl leading-relaxed text-foreground">{c.s("vision_text")}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-10">
            <span className="eyebrow text-brand">{c.s("mission_label")}</span>
            <p className="mt-5 text-xl leading-relaxed text-foreground">{c.s("mission_text")}</p>
          </div>
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading tone="dark" eyebrow={c.s("values_eyebrow")} title={c.s("values_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.rows("values").map((v, i) => (
            <Reveal key={`${v.t}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                <h3 className="text-lg font-semibold text-brand">{v.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </InfoPage>
  );
}
