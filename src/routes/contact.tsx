import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Anchor, Mail, MapPin, Phone, Send, ArrowUpRight } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { LOCATIONS } from "@/lib/locations";
import { useCms } from "@/hooks/use-cms";
import { useSocials } from "@/hooks/use-socials";
import { contact } from "@/lib/cms/schemas/company";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — East Pipes" },
      {
        name: "description",
        content:
          "Contact East Pipes Integrated Company — Second Industrial City, Dammam. Phone, department emails, location map and enquiry form.",
      },
    ],
  }),
  component: Contact,
});

const field =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

/** "+966 13 8616801" -> "tel:+966138616801" */
const telHref = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

function Contact() {
  const [sent, setSent] = useState(false);
  const c = useCms(contact);
  const socials = useSocials();
  const addressLines = c
    .s("visit_address")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <InfoPage
      image={EP_MEDIA.glance1}
      eyebrow={c.s("hero_eyebrow")}
      title="Let's build together."
      sub="Whether it's a project enquiry, a partnership or an investor question, our team is ready to help."
    >
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="lift flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-7">
              <Phone className="h-7 w-7 text-brand" />
              <div className="font-semibold text-foreground">{c.s("call_title")}</div>
              <div className="text-muted-foreground">
                {c.rows("phones").map((p, i) => (
                  <a key={`${p.text}-${i}`} href={telHref(p.text)} className="block hover:text-brand">
                    {p.text}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="lift flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-7">
              <Mail className="h-7 w-7 text-brand" />
              <div className="font-semibold text-foreground">{c.s("email_title")}</div>
              <div className="text-muted-foreground">
                {c.rows("emails").map((e, i) => (
                  <a key={`${e.text}-${i}`} href={`mailto:${e.text}`} className="block hover:text-brand">
                    {e.text}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="lift flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-7">
              <MapPin className="h-7 w-7 text-brand" />
              <div className="font-semibold text-foreground">{c.s("visit_title")}</div>
              <p className="text-muted-foreground">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Department emails + social */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={c.s("dept_eyebrow")} title={c.s("dept_title")} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.rows("departments").map((d, i) => (
                <a
                  key={`${d.dept}-${i}`}
                  href={`mailto:${d.email}`}
                  className="lift flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div>
                    <div className="font-medium text-foreground">{d.dept}</div>
                    <div className="text-sm text-brand">{d.email}</div>
                  </div>
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={c.s("social_eyebrow")} title={c.s("social_title")} />
            <div className="mt-8 flex items-start gap-4 rounded-xl border border-border bg-card p-5">
              <Anchor className="h-6 w-6 shrink-0 text-brand" />
              <p className="text-sm text-muted-foreground">{c.s("logistics_text")}</p>
            </div>
            <div className="mt-4 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label + s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      {/* Our locations */}
      <Section>
        <SectionHeading
          eyebrow={c.s("locations_eyebrow")}
          title={c.s("locations_title")}
          intro={c.s("locations_intro")}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((loc, i) => (
            <Reveal key={loc.id} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <iframe
                    title={`East Pipes — ${loc.name}`}
                    src={loc.embedUrl}
                    className="pointer-events-none h-full w-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <div className="text-xs uppercase tracking-widest text-brand">{loc.kind}</div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-foreground">{loc.name}</div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-brand" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {loc.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand">
                    {c.s("locations_cta")}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Form + map */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <h3 className="text-xl font-semibold text-foreground">{c.s("form_title")}</h3>
              <div className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder={c.s("ph_name")} className={field} />
                  <input required type="email" placeholder={c.s("ph_email")} className={field} />
                </div>
                <input placeholder={c.s("ph_company")} className={field} />
                <textarea required rows={5} placeholder={c.s("ph_message")} className={field} />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
                >
                  {sent ? c.s("submitted") : c.s("submit")}
                  <Send className="h-4 w-4" />
                </button>
                {sent && <p className="text-sm text-muted-foreground">{c.s("submitted_note")}</p>}
              </div>
            </form>
          </Reveal>
          <Reveal delay={1}>
            <div className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border border-border">
              <iframe
                title="East Pipes — Head Office"
                src={LOCATIONS[0].embedUrl}
                className="w-full flex-1"
                style={{ border: 0, minHeight: 300 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={LOCATIONS[0].mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 border-t border-border bg-card px-5 py-4 text-sm font-medium text-foreground transition hover:text-brand"
              >
                {c.s("map_cta")}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </InfoPage>
  );
}
