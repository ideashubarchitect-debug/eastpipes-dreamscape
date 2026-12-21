import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarDays, Download, Newspaper } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { DisclosureCard } from "@/components/site/DisclosureCard";
import { listDisclosures } from "@/lib/disclosures";
import { SAUDI_EXCHANGE } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import { useCms } from "@/hooks/use-cms";
import { media } from "@/lib/cms/schemas/company";
import { EP_MEDIA } from "@/lib/media";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Center — East Pipes" },
      {
        name: "description",
        content:
          "Press releases, news, media resources and the upcoming events calendar for East Pipes Integrated Company.",
      },
    ],
  }),
  loader: () => listDisclosures(),
  component: Media,
});

// Destinations/icons stay fixed (in this order); titles and descriptions come from the CMS.
const resourceTargets = [
  { icon: Newspaper, href: "mailto:info@eastpipes.com?subject=Press%20kit%20request" },
  { icon: Download, href: "mailto:info@eastpipes.com?subject=Brand%20assets%20request" },
  { icon: CalendarDays, href: "/contact" },
];

function Media() {
  const data = Route.useLoaderData();
  const { lang } = useLanguage();
  const press = data[lang].slice(0, 4);
  const c = useCms(media);
  return (
    <InfoPage
      image={EP_MEDIA.story1}
      eyebrow={c.s("hero_eyebrow")}
      title="News, stories and momentum."
      sub="Press releases, company news, media resources and our upcoming events — the running record of East Pipes."
      stats={c
        .rows("hero_stats")
        .map((s, i) => (i === 3 ? { ...s, href: SAUDI_EXCHANGE.profile } : s))}
    >
      {/* Press / news */}
      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={c.s("press_eyebrow")} title={c.s("press_title")} />
          <Link
            to="/news"
            className="link-underline inline-flex w-fit items-center gap-2 font-medium text-ink"
          >
            {c.s("press_link")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {press.map((a, i) => (
            <Reveal key={a.slug} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <DisclosureCard item={a} compact />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Upcoming calendar */}
      <Section tone="dark">
        <SectionHeading tone="dark" eyebrow={c.s("calendar_eyebrow")} title={c.s("calendar_title")} />
        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {c.rows("calendar").map((ev, i) => (
            <Reveal key={`${ev.event}-${i}`} as="div">
              <div className="flex items-center justify-between gap-6 py-5">
                <div className="flex items-center gap-5">
                  <CalendarDays className="h-6 w-6 shrink-0 text-brand" />
                  <div>
                    <div className="font-medium text-white">{ev.event}</div>
                    <div className="text-sm text-white/55">{ev.date}</div>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-widest text-white/70">
                  {ev.type}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/45">{c.s("calendar_note")}</p>
      </Section>

      {/* Media resources */}
      <Section tone="muted">
        <SectionHeading eyebrow={c.s("resources_eyebrow")} title={c.s("resources_title")} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.rows("resources").map((r, i) => {
            const target = resourceTargets[i % resourceTargets.length];
            const Icon = target.icon;
            return (
              <Reveal key={`${r.t}-${i}`} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <a
                  href={target.href}
                  className="group lift flex h-full items-start justify-between gap-4 rounded-2xl border border-border bg-card p-7"
                >
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-semibold text-foreground">{r.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-brand" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </InfoPage>
  );
}
