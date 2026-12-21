import { useEffect, useState } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { useCms } from "@/hooks/use-cms";
import { home } from "@/lib/cms/schemas/site";

/** Each slide keeps the link of its position (WordPress: Home → Hero slider). */
const SLIDE_LINKS: LinkProps["to"][] = ["/our-story", "/what-we-do/products-and-services", "/our-projects"];

export function Hero() {
  const [i, setI] = useState(0);
  const { t } = useLanguage();
  const slides = useCms(home).rows("hero_slides");
  const index = slides.length ? i % slides.length : 0;
  const slide = slides[index];

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => setI((p) => (p + 1) % slides.length), 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (!slide) return null;

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            idx === index ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {s.slide_image && (
            <img
              src={s.slide_image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${idx === index ? "animate-ken-burns" : ""}`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 h-full container-wide flex flex-col justify-end pt-44 pb-20 md:pb-24">
        <div key={index} className="max-w-3xl animate-fade-up">
          <span className="inline-block text-xs md:text-sm uppercase tracking-[0.3em] text-brand font-medium mb-5">
            {slide.slide_eyebrow}
          </span>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1] text-balance">
            {slide.slide_title}
          </h1>
          <p className="mt-6 text-white/80 text-base md:text-lg max-w-xl leading-relaxed">
            {slide.slide_sub}
          </p>
          {slide.slide_cta && (
            <Link
              to={SLIDE_LINKS[index % SLIDE_LINKS.length]}
              className="group mt-8 inline-flex items-center gap-3 text-white text-base font-medium border-b border-white/40 pb-2 hover:border-brand hover:text-brand transition"
            >
              {slide.slide_cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
            </Link>
          )}
        </div>

        <div className="mt-10 flex items-center gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`${t("Slide", "الشريحة")} ${idx + 1}`}
              onClick={() => setI(idx)}
              className="h-1 w-12 bg-white/25 overflow-hidden"
            >
              <span
                className={`block h-full bg-white origin-left ${
                  idx === index
                    ? "w-full transition-transform duration-[7000ms] ease-linear scale-x-100"
                    : "scale-x-0"
                }`}
                style={{ transform: idx === index ? "scaleX(1)" : "scaleX(0)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
