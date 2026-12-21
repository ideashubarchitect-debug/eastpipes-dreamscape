import { createFileRoute } from "@tanstack/react-router";
import { Link2, Truck, ShieldCheck, Timer } from "lucide-react";
import { InfoPage, Section, SpecTable } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { doubleJointing } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do_/products-and-services_/double-jointing")({
  head: () => ({
    meta: [
      { title: "Double Jointing (DJ) — East Pipes" },
      {
        name: "description",
        content:
          "Double Jointing merges pipe lengths into extended joints of up to 26 metres — fewer field joints, lower transport and installation costs, verified by NDT.",
      },
    ],
  }),
  component: DoubleJointing,
});

const benefitIcons = [Link2, Truck, Timer, ShieldCheck];

function DoubleJointing() {
  const c = useCms(doubleJointing);
  return (
    <InfoPage
      image={EP_MEDIA.doubleJointing}
      eyebrow={c.s("hero_eyebrow")}
      title="Double Jointing (DJ)"
      sub="Merging individual pipe lengths into extended double-jointed pipes of up to 26 metres."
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
              <Link2 className="h-8 w-8 shrink-0 text-brand" />
              <div>
                <div className="text-2xl font-semibold text-foreground">
                  <AnimatedValue value={c.s("callout_value")} />
                </div>
                <div className="text-sm text-muted-foreground">{c.s("callout_label")}</div>
              </div>
            </div>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={c.img("overview_image")}
                alt="Double jointing line"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={c.s("benefits_eyebrow")} title={c.s("benefits_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("benefits").map((b, i) => {
            const Icon = benefitIcons[i % benefitIcons.length];
            return (
              <Reveal key={`${b.title}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              </Reveal>
            );
          })}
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
          <SectionHeading eyebrow={c.s("specs_eyebrow")} title={c.s("specs_title")} />
          <div className="mt-8">
            <SpecTable rows={c.rows("specs").map((r) => [r.k, r.v] as [string, string])} />
          </div>
        </div>
      </Section>
    </InfoPage>
  );
}
