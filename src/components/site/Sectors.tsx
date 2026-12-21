import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

export function Sectors() {
  const c = useCms(home);
  return (
    <section className="py-32 bg-background">
      <div className="container-wide">
        <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
          {c.s("sectors_eyebrow")}
        </span>
        <h2 className="mt-4 max-w-3xl text-3xl md:text-5xl font-semibold leading-[1.05] text-ink text-balance">
          {c.s("sectors_heading")}
        </h2>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.rows("sectors_items").map((s, idx) => (
            <Link
              key={idx}
              to="/products"
              className="group relative block aspect-[3/4] overflow-hidden bg-ink"
            >
              {s.sector_image && (
                <img
                  src={s.sector_image}
                  alt={s.sector_name}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-700"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative h-full p-6 flex flex-col justify-end text-white">
                <h3 className="text-xl font-semibold">{s.sector_name}</h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">{s.sector_desc}</p>
                <ArrowUpRight className="mt-4 h-5 w-5 text-white/70 group-hover:text-brand transition" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
