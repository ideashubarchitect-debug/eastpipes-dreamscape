import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

/** Each block keeps the link of its position (WordPress: Home → Spotlight). */
const BLOCK_LINKS: LinkProps["to"][] = ["/sustainability/quality-hse-policy", "/what-we-do/products-and-services"];

/** Alternating light / dark image + text blocks. */
export function Spotlight() {
  const blocks = useCms(home).rows("spotlight_blocks");
  return (
    <>
      {blocks.map((b, idx) => {
        const dark = idx % 2 === 1;
        return (
          <section key={idx} className={dark ? "bg-ink text-white py-28" : "bg-background py-28"}>
            <div className="container-wide grid gap-16 md:grid-cols-2 items-center">
              <div className={`relative aspect-[4/3] overflow-hidden ${dark ? "md:order-2" : ""}`}>
                {b.sp_image && <img src={b.sp_image} alt={b.sp_title} className="h-full w-full object-cover" />}
              </div>
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
                  {b.sp_eyebrow}
                </span>
                <h3
                  className={`mt-5 text-3xl md:text-5xl font-semibold leading-[1.05] text-balance ${dark ? "" : "text-ink"}`}
                >
                  {b.sp_title}
                </h3>
                <p className={`mt-6 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>
                  {b.sp_body}
                </p>
                {b.sp_cta && (
                  <Link
                    to={BLOCK_LINKS[idx % BLOCK_LINKS.length]}
                    className={
                      dark
                        ? "mt-8 inline-flex items-center gap-2 rounded-full bg-white text-ink px-6 py-3 text-sm font-medium hover:bg-brand hover:text-white transition"
                        : "mt-8 inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-medium hover:bg-ink hover:text-white transition"
                    }
                  >
                    {b.sp_cta}
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
