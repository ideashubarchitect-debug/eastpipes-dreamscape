import { createFileRoute } from "@tanstack/react-router";
import { Award, HeartPulse, HardHat } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { qhse } from "@/lib/cms/schemas/sustainability";

export const Route = createFileRoute("/sustainability_/quality-hse-policy")({
  head: () => ({
    meta: [
      { title: "Quality & HSE Policy — East Pipes" },
      {
        name: "description",
        content:
          "East Pipes' Quality, Health, Safety & Environment commitments — internationally certified systems and an ISO 17025 laboratory.",
      },
    ],
  }),
  component: Qhse,
});

const disciplineIcons = [Award, HeartPulse, HardHat];

function Qhse() {
  const c = useCms(qhse);
  return (
    <InfoPage
      image={EP_MEDIA.glance1}
      eyebrow={c.s("hero_eyebrow")}
      title="Quality, Health, Safety & Environment."
      sub="An uncompromising commitment to manufacturing excellence, safety and environmental responsibility — independently certified to international standards."
      stats={c.rows("hero_stats")}
    >
      <Section>
        <SectionHeading eyebrow={c.s("framework_eyebrow")} title={c.s("framework_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("disciplines").map((q, i) => {
            const Icon = disciplineIcons[i % disciplineIcons.length];
            return (
              <Reveal key={`${q.tag}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-brand">
                    {q.tag}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">{q.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{q.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Certifications */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading tone="dark" eyebrow={c.s("certs_eyebrow")} title={c.s("certs_title")} />
          </div>
          <div className="lg:col-span-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {c.rows("certs").map((x, i) => (
              <Reveal key={`${x.text}-${i}`} delay={((i % 2) + 1) as 1 | 2} className="bg-ink">
                <div className="flex items-center gap-4 p-6">
                  <Award className="h-6 w-6 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-white/85">{x.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Lab parallax */}
      <Parallax
        image={c.img("lab_image")}
        eyebrow={c.s("lab_eyebrow")}
        title={c.s("lab_title")}
        body={c.s("lab_body")}
      />

      {/* Continuous improvement */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={c.s("improve_eyebrow")} title={c.s("improve_title")} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{c.s("improve_body")}</p>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
              <img src={c.img("improve_image")} alt="Laboratory testing" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>
    </InfoPage>
  );
}
