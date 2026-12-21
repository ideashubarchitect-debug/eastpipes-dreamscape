import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Droplets,
  Flame,
  Factory,
  Check,
  Ruler,
  Layers3,
  Gauge,
  Award,
} from "lucide-react";
import { InfoPage, Section, SpecTable } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { MajorProjects } from "@/components/site/MajorProjects";
import { listContracts } from "@/lib/disclosures";
import { useCms } from "@/hooks/use-cms";
import { hsawPipes } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do_/products-and-services_/hsaw-pipes")({
  head: () => ({
    meta: [
      { title: "HSAW Pipes — East Pipes" },
      {
        name: "description",
        content:
          "Helical Submerged Arc Welded (HSAW) steel pipes for water, oil and gas — 500,000 MT/year across four lines, API 5L up to grade X-80.",
      },
    ],
  }),
  loader: () => listContracts(),
  component: HsawPipes,
});

const kpiIcons = [Ruler, Layers3, Gauge, Factory];
const appIcons = [Droplets, Flame, Factory];

function HsawPipes() {
  const contracts = Route.useLoaderData();
  const c = useCms(hsawPipes);
  const handling = c.rows("handling");
  return (
    <InfoPage
      image={EP_MEDIA.hsaw}
      eyebrow={c.s("hero_eyebrow")}
      title="HSAW Pipes"
      sub="Helical Submerged Arc Welded steel pipes for water, oil and gas — engineered to the world's most demanding standards."
      cta={{ label: c.s("hero_cta"), to: "/get-quote" }}
      stats={c.rows("hero_stats")}
    >
      {/* Intro + KPI cards */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow={c.s("overview_eyebrow")} title={c.s("overview_title")} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {c.s("overview_body")}
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-secondary p-5">
              <Award className="h-8 w-8 shrink-0 text-brand" />
              <div>
                <div className="text-2xl font-semibold text-foreground">
                  <AnimatedValue value={c.s("callout_value")} />
                </div>
                <div className="text-sm text-muted-foreground">{c.s("callout_label")}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {c.rows("kpis").map((k, i) => {
              const Icon = kpiIcons[i % kpiIcons.length];
              return (
                <Reveal key={`${k.label}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <Icon className="h-6 w-6 text-brand" />
                    <div className="mt-4 text-2xl font-semibold tabular-nums text-foreground">
                      {k.value}
                      <span className="text-base font-normal text-muted-foreground">{k.unit}</span>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{k.label}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Applications */}
      <Section tone="muted">
        <SectionHeading eyebrow={c.s("apps_eyebrow")} title={c.s("apps_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("apps").map((a, i) => {
            const Icon = appIcons[i % appIcons.length];
            return (
              <Reveal key={`${a.name}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">{a.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{a.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Project references — real contract awards from Tadawul disclosures */}
      <Section tone="dark">
        <MajorProjects contracts={contracts} tone="dark" limit={6} />
      </Section>
      {/* Handling & installation guidance — renders once East Pipes provides it */}
      {handling.length > 0 && (
        <Section tone="muted">
          <SectionHeading eyebrow={c.s("handling_eyebrow")} title={c.s("handling_title")} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {handling.map((h, i) => (
              <Reveal key={`${h.title}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="h-full rounded-2xl border border-border bg-card p-7">
                  <div className="text-xs font-medium uppercase tracking-widest text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-3 font-semibold text-foreground">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
      {/* Technical advantages + image */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={c.img("edge_image")}
                alt="HSAW pipe production"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading tone="dark" eyebrow={c.s("edge_eyebrow")} title={c.s("edge_title")} />
            <ul className="mt-8 space-y-4">
              {c.rows("edge_points").map((a, i) => (
                <Reveal
                  key={i}
                  as="li"
                  delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
                  className="flex gap-3"
                >
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <span className="text-white/80">{a.text}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Specs + standards */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionHeading eyebrow={c.s("specs_eyebrow")} title={c.s("specs_title")} />
            <div className="mt-8">
              <SpecTable rows={c.rows("specs").map((r) => [r.k, r.v] as [string, string])} />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow={c.s("standards_eyebrow")} title={c.s("standards_title")} />
            <div className="mt-8 flex flex-wrap gap-3">
              {c.rows("standards").map((s, i) => (
                <span
                  key={`${s.text}-${i}`}
                  className="rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground"
                >
                  {s.text}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/what-we-do/products-and-services/double-jointing"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-brand"
              >
                {c.s("link_dj")} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/what-we-do/products-and-services/coating"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-ink transition hover:border-brand hover:text-brand"
              >
                {c.s("link_coating")} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </InfoPage>
  );
}
