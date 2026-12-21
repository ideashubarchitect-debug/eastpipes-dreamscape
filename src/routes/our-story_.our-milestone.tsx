import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/spiral-mill.jpg";
import { useCms } from "@/hooks/use-cms";
import { milestones } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/our-milestone")({
  head: () => ({
    meta: [
      { title: "Our Milestone — East Pipes" },
      {
        name: "description",
        content: "Key milestones in the East Pipes journey from 2010 to a listed regional leader.",
      },
    ],
  }),
  component: Milestones,
});

function Milestones() {
  const c = useCms(milestones);
  return (
    <InfoPage
      image={hero}
      eyebrow={c.s("hero_eyebrow")}
      title="Our Milestone"
      sub="From our founding in 2010 to becoming a publicly listed regional leader."
    >
      <Section>
        <SectionHeading eyebrow={c.s("journey_eyebrow")} title={c.s("journey_title")} />
        <div className="mt-14 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
          {c.rows("journey").map((j, i) => (
            <Reveal key={`${j.year}-${i}`} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5} className="bg-card">
              <div className="flex flex-col gap-2 p-7 md:flex-row md:items-center md:gap-10">
                <div className="text-3xl font-semibold tabular-nums text-brand md:w-32">
                  {j.year}
                </div>
                <p className="text-muted-foreground md:flex-1">{j.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </InfoPage>
  );
}
