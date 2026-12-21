import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Factory, Link2, PaintBucket } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StorySection } from "@/components/site/StorySection";
import { Parallax, SplitFeature } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { ourStory } from "@/lib/cms/schemas/site";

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

/** Icons stay with each position (WordPress: Our Story → Integrated campus). */
const UNIT_ICONS = [Factory, Link2, PaintBucket];

function OurStory() {
  const c = useCms(ourStory);
  return (
    <div className="bg-background">
      <Header />
      <main className="brand-theme">
        <PageHero
          image={EP_MEDIA.story1}
          eyebrow={c.s("hero_eyebrow")}
          title="Engineering the arteries of a nation."
          sub="Established in 2010 in the Second Industrial City of Dammam, East Pipes is one of the largest and most fully integrated HSAW pipe manufacturers in the region."
          stats={c.rows("hero_stats")}
        />

        {/* Lede */}
        <section className="py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="accent-bar" />
              <p className="lede text-balance font-medium text-foreground">{c.s("os_lede_main")}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted-foreground">{c.s("os_lede_secondary")}</p>
            </div>
          </div>
        </section>

        {/* Parallax statement */}
        <Parallax
          image={c.img("os_market_image")}
          eyebrow={c.s("os_market_eyebrow")}
          title={c.s("os_market_title")}
          body={c.s("os_market_body")}
        />

        {/* Numbers band */}
        <section className="bg-ink py-20 text-white md:py-28">
          <div className="container-wide">
            <SectionHeading
              tone="dark"
              eyebrow={c.s("os_numbers_eyebrow")}
              title={c.s("os_numbers_title")}
            />
            <div className="mt-12 grid grid-cols-2 gap-y-12 lg:grid-cols-4">
              {c.rows("os_numbers_stats").map((s, i) => (
                <Reveal key={i} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <div className="text-5xl font-semibold tabular-nums text-white md:text-6xl">
                    <AnimatedValue value={s.num_value} />
                  </div>
                  <div className="mt-3 text-sm uppercase tracking-widest text-white/55">{s.num_label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Split: integrated facility */}
        <SplitFeature
          image={c.img("os_campus_image")}
          eyebrow={c.s("os_campus_eyebrow")}
          title={c.s("os_campus_title")}
          tone="muted"
        >
          <p className="text-lg leading-relaxed text-muted-foreground">{c.s("os_campus_intro")}</p>
          <div className="mt-8 space-y-4">
            {c.rows("os_units").map((u, i) => {
              const Icon = UNIT_ICONS[i % UNIT_ICONS.length];
              return (
                <div key={i} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-foreground">{u.unit_name}</div>
                    <div className="text-sm text-muted-foreground">{u.unit_desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </SplitFeature>

        {/* CEO quote over image */}
        <Parallax
          image={c.img("os_ceo_image")}
          eyebrow={c.s("os_ceo_eyebrow")}
          title={c.s("os_ceo_title")}
          body={c.s("os_ceo_body")}
          cta={{ label: c.s("os_ceo_button"), to: "/our-story/ceo-message" }}
          align="center"
        />

        {/* Values */}
        <section className="py-20 md:py-28">
          <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={c.s("os_values_eyebrow")} title={c.s("os_values_title")} />
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {c.rows("os_values_list").map((v, i) => (
                <Reveal key={i} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="lift rounded-xl border border-border bg-card px-5 py-6 text-center font-semibold text-foreground">
                    {v.value_text}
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
              <SectionHeading eyebrow={c.s("os_journey_eyebrow")} title={c.s("os_journey_title")} />
              <Link
                to="/our-story/our-milestone"
                className="link-underline inline-flex w-fit items-center gap-2 font-medium text-ink"
              >
                {c.s("os_journey_link")} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-5">
              {c.rows("os_milestones").map((m, i) => (
                <Reveal key={i} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5} className="bg-card">
                  <div className="flex h-full flex-col p-6">
                    <div className="text-2xl font-semibold tabular-nums text-brand">{m.ms_year}</div>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.ms_text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-20 md:py-28">
          <div className="container-wide">
            <SectionHeading
              eyebrow={c.s("os_certs_eyebrow")}
              title={c.s("os_certs_title")}
              intro={c.s("os_certs_intro")}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {c.rows("os_certs").map((x, i) => (
                <span
                  key={i}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
                >
                  {x.cert_text}
                </span>
              ))}
            </div>
          </div>
        </section>

        <StorySection
          image={c.img("os_cta_image")}
          eyebrow={c.s("os_cta_eyebrow")}
          title={c.s("os_cta_title")}
          body={c.s("os_cta_body")}
          cta={{ label: c.s("os_cta_button"), to: "/what-we-do" }}
        />
      </main>
      <Footer />
    </div>
  );
}
