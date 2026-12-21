import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Users, HeartHandshake, ShieldCheck } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { csr } from "@/lib/cms/schemas/sustainability";

export const Route = createFileRoute("/sustainability_/corporate-social-responsibility")({
  head: () => ({
    meta: [
      { title: "Corporate Social Responsibility — East Pipes" },
      {
        name: "description",
        content:
          "East Pipes' commitment to its people, local content and the communities in which it operates.",
      },
    ],
  }),
  component: Csr,
});

const icons = [GraduationCap, Users, HeartHandshake, ShieldCheck];

function Csr() {
  const c = useCms(csr);
  return (
    <InfoPage
      image={EP_MEDIA.glance2}
      eyebrow={c.s("hero_eyebrow")}
      title="Investing in our people and communities."
      sub="Our workforce is our greatest asset — and we are committed to contributing meaningfully to the communities and the Kingdom we are part of."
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
        <SectionHeading eyebrow={c.s("commitments_eyebrow")} title={c.s("commitments_title")} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("commitments").map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={`${p.t}-${i}`} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="lift h-full rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-semibold text-foreground">{p.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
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
        cta={{ label: c.s("banner_button"), to: "/career" }}
      />
    </InfoPage>
  );
}
