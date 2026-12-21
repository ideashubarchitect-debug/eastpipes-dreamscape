import { Crosshair, Settings, ShieldCheck, TrendingUp } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

/** Icons stay with each position (WordPress: Home → Why East Pipes). */
const ICONS = [Crosshair, Settings, ShieldCheck, TrendingUp];

export function WhyEastPipes() {
  const c = useCms(home);
  const bg = c.img("why_bg_image");
  return (
    <section className="relative py-32 bg-ink text-white overflow-hidden">
      {bg && <img src={bg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />

      <div className="relative container-wide">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
            {c.s("why_eyebrow")}
          </span>
          <h2 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.05] text-balance">
            {c.s("why_heading")}
          </h2>
        </div>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("why_pillars").map((p, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div key={idx} className="group">
                <div className="h-14 w-14 rounded-md border border-white/15 bg-white/5 flex items-center justify-center group-hover:border-brand transition">
                  <Icon className="h-6 w-6 text-brand" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{p.why_title}</h3>
                <p className="mt-3 text-white/65 leading-relaxed">{p.why_desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
