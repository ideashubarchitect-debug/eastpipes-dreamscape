import { createFileRoute } from "@tanstack/react-router";
import { Zap, Gauge, LineChart, Recycle } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { energyManagement } from "@/lib/cms/schemas/sustainability";

export const Route = createFileRoute("/sustainability_/energy-management")({
  head: () => ({
    meta: [
      { title: "Energy Management — East Pipes" },
      {
        name: "description",
        content:
          "Energy efficiency and responsible resource management across East Pipes' manufacturing campus, tracked and continuously improved.",
      },
    ],
  }),
  component: EnergyManagement,
});

const icons = [Zap, LineChart, Gauge, Recycle];

function EnergyManagement() {
  const c = useCms(energyManagement);
  return (
    <InfoPage
      image={EP_MEDIA.story2}
      eyebrow={c.s("hero_eyebrow")}
      title="Energy, managed responsibly."
      sub="We continually invest in efficient equipment and disciplined monitoring to reduce energy intensity across our manufacturing campus."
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
        <SectionHeading eyebrow={c.s("measures_eyebrow")} title={c.s("measures_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("measures").map((m, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={`${m.t}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{m.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Parallax
        image={c.img("banner_image")}
        eyebrow={c.s("banner_eyebrow")}
        title={c.s("banner_title")}
        body={c.s("banner_body")}
      />
    </InfoPage>
  );
}
