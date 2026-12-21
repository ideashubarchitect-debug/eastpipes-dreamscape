import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Quote } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { AnimatedValue } from "@/components/site/AnimatedValue";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { ceoMessage } from "@/lib/cms/schemas/our-story";

export const Route = createFileRoute("/our-story_/ceo-message")({
  head: () => ({
    meta: [
      { title: "CEO Message — East Pipes" },
      {
        name: "description",
        content:
          "A message from Dr. Mohammed Saleh Ali Darweesh, CEO Interim & CFO of East Pipes Integrated Company for Industry.",
      },
    ],
  }),
  component: CeoMessage,
});

function CeoMessage() {
  const c = useCms(ceoMessage);
  const paragraphs = c.rows("paragraphs");
  const lastIndex = paragraphs.length - 1;
  return (
    <InfoPage image={EP_MEDIA.glance1} eyebrow={c.s("hero_eyebrow")} title="Message from the CEO">
      {/* Pull quote opener */}
      <Section>
        <Reveal className="mx-auto max-w-4xl text-center">
          <Quote className="mx-auto h-12 w-12 text-brand" />
          <p className="lede mt-8 text-balance font-medium text-foreground">{c.s("quote")}</p>
        </Reveal>
      </Section>

      {/* Portrait + message */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <div className="lift media-zoom group relative overflow-hidden rounded-3xl bg-ink">
              <div className="aspect-[4/5]">
                <img
                  src={c.img("ceo_photo")}
                  alt={c.s("ceo_name")}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-7 pt-20">
                <div className="text-xl font-semibold text-white">{c.s("ceo_name")}</div>
                <div className="text-sm text-brand">{c.s("ceo_role")}</div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="accent-bar" />
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={i === lastIndex && lastIndex > 0 ? "text-xl font-medium text-foreground" : undefined}
                >
                  {p.text}
                </p>
              ))}
            </div>
            <div className="mt-8 border-t border-border pt-6">
              <div className="text-lg font-semibold text-foreground">{c.s("ceo_name")}</div>
              <div className="text-sm text-muted-foreground">
                {c.s("ceo_role")}, {c.s("ceo_org")}
              </div>
              <a
                href={c.s("ceo_note_url")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand"
              >
                {c.s("ceo_note")} ↗
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Proof points */}
      <Section tone="dark">
        <SectionHeading tone="dark" eyebrow={c.s("proof_eyebrow")} title={c.s("proof_title")} />
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {c.rows("proof_stats").map((s, i) => (
            <Reveal key={`${s.label}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="bg-ink">
              <div className="p-8">
                <div className="text-3xl font-semibold tabular-nums text-white md:text-4xl">
                  <AnimatedValue value={s.value} />
                </div>
                <div className="mt-2 text-sm text-white/60">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/our-story/our-strategy"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
          >
            {c.s("proof_button")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </InfoPage>
  );
}
