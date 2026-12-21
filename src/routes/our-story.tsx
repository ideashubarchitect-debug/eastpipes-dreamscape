import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Factory, Link2, PaintBucket } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StorySection } from "@/components/site/StorySection";
import { Parallax, SplitFeature } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { usePageFields } from "@/hooks/use-page-fields";
import { cmsStr, cmsRows, rowStr } from "@/lib/wordpress/page-fields";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    meta: [
      { title: "Our Story — East Pipes Integrated Company" },
      {
        name: "description",
        content:
          "Established in 2010 in Dammam, East Pipes is one of the region's largest fully integrated HSAW pipe manufacturers, holding over 50% of the Saudi market.",
      },
    ],
  }),
  component: OurStory,
});

const units = [
  { icon: Factory, name: "HSAW Pipe Manufacturing", desc: "Four lines, up to 500,000 MT/year." },
  { icon: Link2, name: "Double Jointing", desc: "Extended joints up to 26 metres." },
  { icon: PaintBucket, name: "Pipe Coating", desc: "Up to 4.5M m²/year of protection." },
];

const stats = [
  { to: 500, suffix: "K MT", label: "Annual capacity" },
  { to: 223, suffix: "K m²", label: "Campus" },
  { to: 75, suffix: "+", label: "Projects" },
  { to: 480, suffix: "+", label: "Workforce" },
];

const values = ["Accountability", "Integrity", "Excellence", "Leadership", "Teamwork", "Diversity"];

const milestones = [
  { year: "2010", text: "Founded in Dammam — three spiral pipe lines commissioned." },
  { year: "2014", text: "Double Jointing plant installed." },
  { year: "2019", text: "Capacity expanded to 500,000 MT." },
  { year: "2020", text: "Rebranded as East Pipes Integrated Company." },
  { year: "2025", text: "Board nominations following public listing on Tadawul." },
];

const certsDefault = [
  "API 5L",
  "API Spec Q1",
  "ISO 9001:2015",
  "ISO 45001:2018",
  "ISO 14001:2015",
  "ISO/IEC 17025:2017",
  "Saudi Aramco approved",
  "SWCC approved",
];

function OurStory() {
  const f = usePageFields("our-story");

  const statRows = cmsRows(f, "os_numbers_stats");
  const unitRows = cmsRows(f, "os_units");
  const valueRows = cmsRows(f, "os_values_list");
  const msRows = cmsRows(f, "os_milestones");
  const certRows = cmsRows(f, "os_certs");

  const unitItems = units.map((u, i) => ({
    icon: u.icon,
    name: rowStr(unitRows[i], "unit_name", u.name),
    desc: rowStr(unitRows[i], "unit_desc", u.desc),
  }));
  const valueItems = valueRows.length
    ? valueRows.map((r) => rowStr(r, "value_text"))
    : values;
  const milestoneItems = msRows.length
    ? msRows.map((r) => ({ year: rowStr(r, "ms_year"), text: rowStr(r, "ms_text") }))
    : milestones;
  const certItems = certRows.length ? certRows.map((r) => rowStr(r, "cert_text")) : certsDefault;

  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={EP_MEDIA.story1}
          eyebrow="Our Story"
          title="Engineering the arteries of a nation."
          sub="Established in 2010 in the Second Industrial City of Dammam, East Pipes is one of the largest and most fully integrated HSAW pipe manufacturers in the region."
          stats={[
            { value: "2010", label: "Established" },
            { value: "50%+", label: "Saudi market share" },
            { value: "500K MT", label: "Annual capacity" },
            { value: "Tadawul 1321", label: "Publicly listed" },
          ]}
        />

        {/* Lede */}
        <section className="py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="accent-bar" />
              <p className="lede text-balance font-medium text-foreground">
                {cmsStr(
                  f,
                  "os_lede_main",
                  "With over a decade of engineering excellence and a production capacity of up to 500,000 metric tons per annum, East Pipes has grown to become one of the most fully integrated pipe manufacturers in the region.",
                )}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {cmsStr(
                  f,
                  "os_lede_secondary",
                  "Our advanced campus spans 223,000 m² and houses three core production units — HSAW manufacturing, double jointing and coating — enabling comprehensive, end-to-end piping solutions from a single facility, with exceptional logistical access via King Abdulaziz Port and Jubail Commercial Port.",
                )}
              </p>
            </div>
          </div>
        </section>

        {/* Parallax statement */}
        <Parallax
          image={EP_MEDIA.story2}
          eyebrow={cmsStr(f, "os_market_eyebrow", "Market Leadership")}
          title={cmsStr(f, "os_market_title", "Over 50% of the Saudi HSAW market.")}
          body={cmsStr(
            f,
            "os_market_body",
            "Held over the past three years — built on state-of-the-art facilities, robust governance, a strong delivery record and an experienced workforce.",
          )}
        />

        {/* Numbers band */}
        <section className="bg-ink py-20 text-white md:py-28">
          <div className="container-wide">
            <SectionHeading
              tone="dark"
              eyebrow={cmsStr(f, "os_numbers_eyebrow", "By the Numbers")}
              title={cmsStr(f, "os_numbers_title", "Scale you can measure.")}
            />
            <div className="mt-12 grid grid-cols-2 gap-y-12 lg:grid-cols-4">
              {stats.map((s, i) => {
                const value = rowStr(statRows[i], "num_value");
                const label = rowStr(statRows[i], "num_label", s.label);
                return (
                  <Reveal key={s.label} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                    <div className="text-5xl font-semibold tabular-nums text-white md:text-6xl">
                      {value ? <AnimatedValue value={value} /> : <Counter to={s.to} suffix={s.suffix} />}
                    </div>
                    <div className="mt-3 text-sm uppercase tracking-widest text-white/55">
                      {label}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Split: integrated facility */}
        <SplitFeature
          image={EP_MEDIA.glance2}
          eyebrow={cmsStr(f, "os_campus_eyebrow", "One Integrated Campus")}
          title={cmsStr(f, "os_campus_title", "End-to-end, under one roof.")}
          tone="muted"
        >
          <p className="text-lg leading-relaxed text-muted-foreground">
            {cmsStr(
              f,
              "os_campus_intro",
              "Vertical integration gives us total control over quality, lead time and cost — three core production units working as one.",
            )}
          </p>
          <div className="mt-8 space-y-4">
            {unitItems.map((u) => {
              const Icon = u.icon;
              return (
                <div key={u.name} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">{u.name}</div>
                    <div className="text-sm text-muted-foreground">{u.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </SplitFeature>

        {/* CEO quote over image */}
        <Parallax
          image={EP_MEDIA.whatWeDo1}
          eyebrow={cmsStr(f, "os_ceo_eyebrow", "Message from the CEO")}
          title={cmsStr(f, "os_ceo_title", "“Building the next chapter of growth.”")}
          body={cmsStr(
            f,
            "os_ceo_body",
            "Sustainable long-term shareholder returns, continued manufacturing excellence and an expanding footprint across new markets.",
          )}
          cta={{ label: "Read the CEO message", to: "/our-story/ceo-message" }}
          align="center"
        />

        {/* Values + strategy */}
        <section className="py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={cmsStr(f, "os_values_eyebrow", "Our Values")}
                title={cmsStr(f, "os_values_title", "What we stand for.")}
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {valueItems.map((v, i) => (
                <Reveal key={v} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="lift rounded-xl border border-border bg-card px-5 py-6 text-center font-semibold text-foreground">
                    {v}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones teaser */}
        <section className="bg-secondary py-20 md:py-28">
          <div className="container-wide">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={cmsStr(f, "os_journey_eyebrow", "Our Journey")}
                title={cmsStr(f, "os_journey_title", "From 2010 to a listed leader.")}
              />
              <Link
                to="/our-story/our-milestone"
                className="link-underline inline-flex w-fit items-center gap-2 font-medium text-ink"
              >
                View all milestones <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-5">
              {milestoneItems.map((m, i) => (
                <Reveal key={`${m.year}-${i}`} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5} className="bg-card">
                  <div className="flex h-full flex-col p-6">
                    <div className="text-2xl font-semibold tabular-nums text-brand">{m.year}</div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-20 md:py-28">
          <div className="container-wide">
            <SectionHeading
              eyebrow={cmsStr(f, "os_certs_eyebrow", "Recognition & Certifications")}
              title={cmsStr(f, "os_certs_title", "Independently certified, internationally recognised.")}
              intro={cmsStr(
                f,
                "os_certs_intro",
                "Our quality, environmental, safety and laboratory systems are certified to the standards that demanding operators require.",
              )}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {certItems.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        <StorySection
          image={EP_MEDIA.hsaw}
          eyebrow={cmsStr(f, "os_cta_eyebrow", "What We Do")}
          title={cmsStr(f, "os_cta_title", "See how we build.")}
          body={cmsStr(
            f,
            "os_cta_body",
            "Explore our HSAW manufacturing, double jointing and coating — engineered to the world's most demanding standards.",
          )}
          cta={{ label: "Explore what we do", to: "/what-we-do" }}
        />
      </main>
      <Footer />
    </div>
  );
}
