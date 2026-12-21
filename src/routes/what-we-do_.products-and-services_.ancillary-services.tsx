import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical, Headset, PiggyBank, Boxes } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { ancillary } from "@/lib/cms/schemas/what-we-do";

export const Route = createFileRoute("/what-we-do_/products-and-services_/ancillary-services")({
  head: () => ({
    meta: [
      { title: "Ancillary Services — East Pipes" },
      {
        name: "description",
        content:
          "ISO 17025 laboratory services, technical support, cost-effective solutions and a sophisticated yard management system from East Pipes.",
      },
    ],
  }),
  component: Ancillary,
});

// Icons and images stay with each position; the text comes from the CMS.
const visuals = [
  { icon: FlaskConical, img: EP_MEDIA.ancillary },
  { icon: Headset, img: EP_MEDIA.techSupport },
  { icon: PiggyBank, img: EP_MEDIA.costSavings },
  { icon: Boxes, img: EP_MEDIA.whatWeDo1 },
];

function Ancillary() {
  const c = useCms(ancillary);
  return (
    <InfoPage
      image={EP_MEDIA.ancillary}
      eyebrow={c.s("hero_eyebrow")}
      title="Ancillary Services"
      sub="Value-added services that complement our manufacturing and support customers from specification to delivery."
    >
      <Section>
        <div className="space-y-16">
          {c.rows("services").map((s, idx) => {
            const v = visuals[idx % visuals.length];
            const Icon = v.icon;
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={`${s.tag}-${idx}`}>
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                  <div className={reverse ? "lg:order-2" : ""}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink">
                      <img
                        src={v.img}
                        alt={s.tag}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={reverse ? "lg:order-1" : ""}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="mt-5 text-xs font-medium uppercase tracking-[0.25em] text-brand">
                      {s.tag}
                    </div>
                    <h2 className="mt-3 text-2xl font-semibold text-foreground md:text-3xl">{s.title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </InfoPage>
  );
}
