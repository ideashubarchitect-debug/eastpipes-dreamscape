import { createFileRoute, Link } from "@tanstack/react-router";
import { Factory, Workflow, Users, ArrowUpRight } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { strategy } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/our-strategy")({
  head: () => ({
    meta: [
      { title: "Our Strategy — East Pipes" },
      {
        name: "description",
        content:
          "East Pipes' strategy: preserving competitive advantage through manufacturing capacity, disciplined processes and people development.",
      },
    ],
  }),
  component: Strategy,
});

const pillarIcons = [Factory, Workflow, Users];

function Strategy() {
  const c = useCms(strategy);
  return (
    <InfoPage
      image={EP_MEDIA.whatWeDo1}
      eyebrow={c.s("hero_eyebrow")}
      title="Our Strategy"
      sub="Preserving and strengthening our competitive advantage through manufacturing leadership, disciplined cost management and proactive business development."
    >
      <Section>
        <SectionHeading
          eyebrow={c.s("approach_eyebrow")}
          title={c.s("approach_title")}
          intro={c.s("approach_intro")}
        />
        <div className="mt-14 space-y-6">
          {c.rows("pillars").map((p, i) => {
            const Icon = pillarIcons[i % pillarIcons.length];
            return (
              <Reveal key={`${p.tag}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="grid gap-6 rounded-2xl border border-border bg-card p-8 md:grid-cols-12 md:items-start md:p-10">
                  <div className="md:col-span-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-brand">
                      {p.tag}
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold text-foreground">{p.title}</h3>
                  </div>
                  <p className="md:col-span-8 text-lg leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeading
          tone="dark"
          eyebrow={c.s("quality_eyebrow")}
          title={c.s("quality_title")}
          intro={c.s("quality_intro")}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {c.rows("certs").map((x, i) => (
            <span
              key={`${x.text}-${i}`}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white"
            >
              {x.text}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/our-story/company-governance"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
          >
            {c.s("button")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </InfoPage>
  );
}
