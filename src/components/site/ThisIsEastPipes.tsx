import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

export function ThisIsEastPipes() {
  const c = useCms(home);
  const tabs = c.rows("about_tabs");
  const stats = c.rows("about_stats");
  const [active, setActive] = useState(0);
  const current = tabs[Math.min(active, tabs.length - 1)];
  if (!current) return null;

  return (
    <section className="relative bg-ink text-white py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {current.tab_image && (
          <img
            src={current.tab_image}
            alt=""
            className="h-full w-full object-cover transition-opacity duration-700"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />

      <div className="relative container-wide">
        <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
          {c.s("about_eyebrow")}
        </span>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          {/* Tabs */}
          <div className="lg:col-span-3">
            <ul className="space-y-1">
              {tabs.map((t, idx) => {
                const isActive = t === current;
                return (
                  <li key={idx}>
                    <button
                      onClick={() => setActive(idx)}
                      className="group block w-full text-start py-5 border-t border-white/15 transition"
                    >
                      <div
                        className={`h-px w-12 mb-4 transition-all ${
                          isActive ? "bg-brand w-24" : "bg-white/30 group-hover:bg-white/60"
                        }`}
                      />
                      <span
                        className={`text-base uppercase tracking-widest transition ${
                          isActive ? "text-brand" : "text-white/60 group-hover:text-white"
                        }`}
                      >
                        {t.tab_label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Center image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden">
              {current.tab_image && (
                <img
                  key={current.tab_label}
                  src={current.tab_image}
                  alt={current.tab_label}
                  className="absolute inset-0 h-full w-full object-cover animate-fade-up"
                />
              )}
              <div className="absolute inset-0 ring-1 ring-white/10" />
            </div>
          </div>

          {/* Stats + body */}
          <div className="lg:col-span-4">
            <div className="border-t border-brand/60 pt-6 grid grid-cols-2 gap-x-6 gap-y-10">
              {stats.map((s, idx) => (
                <div key={idx}>
                  <div className="text-3xl md:text-4xl font-semibold text-brand tracking-tight">
                    {s.astat_v}
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-widest text-white/60">
                    {s.astat_l}
                  </div>
                </div>
              ))}
            </div>

            <p key={current.tab_label} className="mt-10 text-white/75 leading-relaxed animate-fade-up">
              {current.tab_body}
            </p>

            <Link
              to="/our-story"
              className="group mt-10 inline-flex items-center gap-3 text-white border-b border-white/40 pb-2 hover:border-brand hover:text-brand transition"
            >
              {c.s("about_link")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
