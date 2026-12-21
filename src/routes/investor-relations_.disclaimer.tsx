import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, TrendingUp, FileWarning, Scale } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { Reveal } from "@/components/site/Reveal";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { disclaimer } from "@/lib/cms/schemas/investor-relations";

export const Route = createFileRoute("/investor-relations_/disclaimer")({
  head: () => ({
    meta: [
      { title: "Investor Relations Disclaimer — East Pipes" },
      { name: "description", content: "Important information and disclaimer regarding investor materials on this website." },
    ],
  }),
  component: Disclaimer,
});

const icons = [FileWarning, TrendingUp, ShieldAlert, Scale];

function Disclaimer() {
  const c = useCms(disclaimer);
  return (
    <InfoPage
      image={EP_MEDIA.story2}
      eyebrow={c.s("hero_eyebrow")}
      title="Important information."
      sub="Please read the following before relying on any investor materials presented on this website."
    >
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {c.rows("points").map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={`${p.t}-${i}`} delay={((i % 2) + 1) as 1 | 2}>
                <div className="lift flex h-full gap-5 rounded-2xl border border-border bg-card p-8">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{p.t}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{p.d}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-muted-foreground">{c.s("footnote")}</p>
      </Section>
    </InfoPage>
  );
}
