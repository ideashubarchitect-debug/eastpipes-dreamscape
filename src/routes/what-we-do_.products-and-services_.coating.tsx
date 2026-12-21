import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Ruler, Gauge, Layers } from "lucide-react";
import { InfoPage, Section, SpecTable } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { coating } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do_/products-and-services_/coating")({
  head: () => ({
    meta: [
      { title: "Pipe Coating — East Pipes" },
      {
        name: "description",
        content:
          "Protective pipe coatings — 3LPE, 3LPP, FBE, DFBE, ARO and rough coating — up to 4.5M m²/year, OD 2–120 inches, to Saudi Aramco, SWCC and international standards.",
      },
    ],
  }),
  component: Coating,
});

const kpiIcons = [Ruler, Gauge, Layers];

function Coating() {
  const c = useCms(coating);
  const systems = c.rows("systems");
  const environment = c.rows("environment");
  // Optional columns appear in the comparison table as soon as any value is filled.
  const showStandards = systems.some((s) => s.standards);
  const showTemperature = systems.some((s) => s.temperature);

  return (
    <InfoPage
      image={EP_MEDIA.coating}
      eyebrow={c.s("hero_eyebrow")}
      title="Pipe Coating"
      sub="A full range of protective coatings for pipes of all sizes, including those for the harshest and most corrosive environments."
      cta={{ label: c.s("hero_cta"), to: "/get-quote" }}
      stats={c.rows("hero_stats")}
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={c.s("overview_eyebrow")} title={c.s("overview_title")} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {c.s("overview_body")}
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-secondary p-5">
              <ShieldCheck className="h-8 w-8 shrink-0 text-brand" />
              <div>
                <div className="text-2xl font-semibold text-foreground">
                  <AnimatedValue value={c.s("callout_value")} />
                </div>
                <div className="text-sm text-muted-foreground">{c.s("callout_label")}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {c.rows("kpis").map((k, i) => {
              const Icon = kpiIcons[i % kpiIcons.length];
              return (
                <Reveal key={`${k.label}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="h-full rounded-2xl border border-border bg-card p-5 text-center">
                    <Icon className="mx-auto h-6 w-6 text-brand" />
                    <div className="mt-3 text-xl font-semibold tabular-nums text-foreground">
                      {k.value}
                      <span className="text-sm font-normal text-muted-foreground">{k.unit}</span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{k.label}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Coating systems */}
      <Section tone="muted">
        <SectionHeading
          eyebrow={c.s("systems_eyebrow")}
          title={c.s("systems_title")}
          intro={c.s("systems_intro")}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((s, i) => (
            <Reveal key={`${s.code}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="h-full rounded-2xl border border-border bg-card p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-sm font-semibold text-white">
                  {s.code}
                </div>
                <h3 className="mt-5 font-semibold text-foreground">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Uses + notable projects */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading tone="dark" eyebrow={c.s("uses_eyebrow")} title={c.s("uses_title")} />
            <ul className="mt-6 space-y-3">
              {c.rows("uses").map((u, i) => (
                <li key={`${u.text}-${i}`} className="flex items-start gap-3 text-white/75">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="leading-relaxed">{u.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading
              tone="dark"
              eyebrow={c.s("projects_eyebrow")}
              title={c.s("projects_title")}
            />
            <div className="mt-6 space-y-4">
              {c.rows("projects").map((p, i) => (
                <div key={`${p.client}-${i}`} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <div className="text-xs font-medium uppercase tracking-widest text-brand">
                    {c.s("projects_label")}
                  </div>
                  <h3 className="mt-2 font-semibold text-white">{p.client}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          {/* Coating systems compared */}
          <Section tone="muted">
            <SectionHeading eyebrow={c.s("compare_eyebrow")} title={c.s("compare_title")} />
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="bg-secondary">
                  <tr>
                    <th scope="col" className="px-5 py-3 text-start font-semibold text-foreground">
                      {c.s("compare_system")}
                    </th>
                    <th scope="col" className="px-5 py-3 text-start font-semibold text-foreground">
                      {c.s("compare_best")}
                    </th>
                    {showStandards && (
                      <th scope="col" className="px-5 py-3 text-start font-semibold text-foreground">
                        {c.s("compare_standards")}
                      </th>
                    )}
                    {showTemperature && (
                      <th scope="col" className="px-5 py-3 text-start font-semibold text-foreground">
                        {c.s("compare_temperature")}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {systems.map((s, i) => (
                    <tr key={`${s.code}-${i}`}>
                      <td className="px-5 py-4 align-top">
                        <div className="font-semibold text-brand">{s.code}</div>
                        <div className="text-xs text-muted-foreground">{s.name}</div>
                      </td>
                      <td className="px-5 py-4 align-top text-muted-foreground">{s.desc}</td>
                      {showStandards && (
                        <td className="px-5 py-4 align-top text-muted-foreground">
                          {s.standards || "—"}
                        </td>
                      )}
                      {showTemperature && (
                        <td className="px-5 py-4 align-top text-muted-foreground">
                          {s.temperature || "—"}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
          {environment.length > 0 && (
            <Section>
              <SectionHeading
                eyebrow={c.s("environment_eyebrow")}
                title={c.s("environment_title")}
              />
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {environment.map((e, i) => (
                  <li
                    key={`${e.text}-${i}`}
                    className="rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground"
                  >
                    {e.text}
                  </li>
                ))}
              </ul>
            </Section>
          )}
          <SectionHeading eyebrow={c.s("specs_eyebrow")} title={c.s("specs_title")} />
          <div className="mt-8">
            <SpecTable rows={c.rows("specs").map((r) => [r.k, r.v] as [string, string])} />
          </div>
        </div>
      </Section>
    </InfoPage>
  );
}
