import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

/** Each card keeps the link of its position (WordPress: Home → Capabilities). */
const CARD_LINKS: LinkProps["to"][] = [
  "/what-we-do/products-and-services/hsaw-pipes",
  "/what-we-do/products-and-services/double-jointing",
  "/what-we-do/products-and-services/coating",
];

export function Capabilities() {
  const c = useCms(home);
  return (
    <section className="py-32 bg-background">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
              {c.s("cap_eyebrow")}
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.05] text-balance">
              {c.s("cap_heading")}
            </h2>
          </div>
          <Link
            to="/what-we-do/products-and-services"
            className="inline-flex items-center gap-2 text-ink font-medium hover:text-brand transition"
          >
            {c.s("cap_link_all")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {c.rows("cap_cards").map((it, idx) => (
            <Link
              key={idx}
              to={CARD_LINKS[idx % CARD_LINKS.length]}
              className="group relative block overflow-hidden bg-ink aspect-[4/5]"
            >
              {it.cap_image && (
                <img
                  src={it.cap_image}
                  alt={it.cap_title}
                  className="absolute inset-0 h-full w-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="relative h-full p-8 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-[0.3em] text-brand">{it.cap_tag}</span>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">{it.cap_title}</h3>
                <p className="mt-3 text-white/75 text-sm leading-relaxed">{it.cap_desc}</p>
                <ArrowUpRight className="mt-6 h-5 w-5 text-white/70 group-hover:text-brand group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
