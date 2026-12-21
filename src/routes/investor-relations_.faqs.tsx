import { createFileRoute } from "@tanstack/react-router";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Parallax } from "@/components/site/Parallax";
import { ANALYST, SHOW_ANALYST_RATING } from "@/lib/market";
import { EP_MEDIA } from "@/lib/media";
import { useCms } from "@/hooks/use-cms";
import { faqs } from "@/lib/cms/schemas/investor-relations";

export const Route = createFileRoute("/investor-relations_/faqs")({
  head: () => ({
    meta: [
      { title: "Investor FAQs — East Pipes" },
      { name: "description", content: "Frequently asked questions for investors in East Pipes Integrated Company (Tadawul: 1321)." },
    ],
  }),
  component: Faqs,
});

function Faqs() {
  const c = useCms(faqs);

  // Group the questions by their "Group" name, keeping the order they were entered in.
  const groups: { heading: string; items: { q: string; a: string }[] }[] = [];
  for (const row of c.rows("questions")) {
    let g = groups.find((x) => x.heading === row.group);
    if (!g) {
      g = { heading: row.group, items: [] };
      groups.push(g);
    }
    g.items.push({ q: row.q, a: row.a });
  }

  // The 4th hero stat switches to the analyst firm only when that rating is approved for display.
  const stats = c.rows("hero_stats").map((s, i) =>
    i === 3 && SHOW_ANALYST_RATING ? { value: ANALYST.firm, label: "Coverage" } : s,
  );

  return (
    <InfoPage
      image={EP_MEDIA.glance2}
      eyebrow={c.s("hero_eyebrow")}
      title="Answers for investors."
      sub="The questions investors and analysts ask most — about the company, our operations and how to reach us."
      stats={stats}
    >
      <Section>
        <div className="mx-auto max-w-3xl space-y-12">
          {groups.map((g) => (
            <div key={g.heading}>
              <SectionHeading eyebrow={c.s("faq_label")} title={g.heading} />
              <div className="mt-6 divide-y divide-border border-y border-border">
                {g.items.map((f, i) => (
                  <details key={`${f.q}-${i}`} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground">
                      {f.q}
                      <span className="text-2xl leading-none text-brand transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Parallax
        image={c.img("banner_image")}
        eyebrow={c.s("banner_eyebrow")}
        title={c.s("banner_title")}
        body={c.s("banner_body")}
        cta={{ label: c.s("banner_button"), to: "/investor-relations" }}
        align="center"
      />
    </InfoPage>
  );
}
