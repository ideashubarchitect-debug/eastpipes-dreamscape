import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send } from "lucide-react";
import { InfoPage, Section } from "@/components/site/InfoPage";
import { SectionHeading } from "@/components/site/SectionHeading";
import hero from "@/assets/pipe-interior.jpg";
import { useCms } from "@/hooks/use-cms";
import { getQuote } from "@/lib/cms/schemas/company";

const field =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export const Route = createFileRoute("/get-quote")({
  head: () => ({
    meta: [
      { title: "Get a Quote — East Pipes" },
      {
        name: "description",
        content: "Request a quote for HSAW pipes, double jointing or coating from East Pipes.",
      },
    ],
  }),
  component: GetQuote,
});

function GetQuote() {
  const [sent, setSent] = useState(false);
  const c = useCms(getQuote);
  return (
    <InfoPage
      image={hero}
      eyebrow={c.s("hero_eyebrow")}
      title="Request a quote"
      sub="Tell us about your project and our engineers will respond with the right piping solution."
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow={c.s("intro_eyebrow")}
            title={c.s("intro_title")}
            intro={c.s("intro_body")}
          />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-2xl border border-border bg-card p-8"
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder={c.s("ph_name")} className={field} />
                <input required type="email" placeholder={c.s("ph_email")} className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input placeholder={c.s("ph_company")} className={field} />
                <select className={field} defaultValue="">
                  <option value="" disabled>
                    {c.s("ph_product")}
                  </option>
                  {c.rows("products").map((p, i) => (
                    <option key={`${p.text}-${i}`}>{p.text}</option>
                  ))}
                </select>
              </div>
              <textarea required rows={5} placeholder={c.s("ph_details")} className={field} />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition hover:bg-brand/90"
              >
                {sent ? c.s("submitted") : c.s("submit")}
                <Send className="h-4 w-4" />
              </button>
              {sent && (
                <p className="text-sm text-muted-foreground">
                  {c.s("note_prefix")}{" "}
                  <a href={`mailto:${c.s("note_email")}`} className="font-medium text-brand">
                    {c.s("note_email")}
                  </a>
                  {c.s("note_suffix")}
                </p>
              )}
            </div>
          </form>
        </div>
      </Section>
    </InfoPage>
  );
}
