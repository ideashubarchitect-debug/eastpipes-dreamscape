import { useEffect, useState } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { useLanguage } from "@/hooks/use-language";
import { useHomeContent, pick } from "@/hooks/use-home-content";
import { ArrowRight } from "lucide-react";
import banner from "@/assets/hero-banner.png";
import facility from "@/assets/hero-facility.png";
import manufacturing from "@/assets/hero-manufacturing.png";

type Slide = {
  image: string;
  eyebrow: { en: string; ar: string };
  title: { en: string; ar: string };
  sub: { en: string; ar: string };
  cta: { en: string; ar: string; to: LinkProps["to"] };
};

/**
 * EPIC feedback V2 item 2 — Heritage & Scale / Innovation & Capacity /
 * Global Impact, using figures already published on the site.
 * - Capacity: 500,000 MT is the figure used site-wide; East Pipes to confirm
 *   vs the 600,000 MT in EPIC's recommendation.
 * - Images: placeholders until the three unique banners are approved.
 */
const slides: Slide[] = [
  {
    image: facility,
    eyebrow: { en: "Heritage & Scale", ar: "الإرث والحجم" },
    title: { en: "Excellence since 2010.", ar: "تميّز منذ عام 2010." },
    sub: {
      en: "From the Second Industrial City in Dammam, East Pipes has grown into one of the region's largest fully integrated HSAW pipe manufacturers.",
      ar: "من المدينة الصناعية الثانية بالدمام، أصبحت أنابيب الشرق من أكبر الشركات المتكاملة لتصنيع أنابيب HSAW في المنطقة.",
    },
    cta: { en: "Discover our story", ar: "اكتشف قصتنا", to: "/our-story" },
  },
  {
    image: manufacturing,
    eyebrow: { en: "Innovation & Capacity", ar: "الابتكار والطاقة الإنتاجية" },
    title: { en: "500,000 MT annual capacity.", ar: "طاقة إنتاجية سنوية 500,000 طن." },
    sub: {
      en: "Four HSAW production lines, in-house double jointing and 4.5 million m² of annual coating capacity.",
      ar: "أربعة خطوط إنتاج HSAW، ووصل مزدوج داخلي، وطاقة تغليف سنوية تبلغ 4.5 مليون متر مربع.",
    },
    cta: {
      en: "Explore products & services",
      ar: "استكشف المنتجات والخدمات",
      to: "/what-we-do/products-and-services",
    },
  },
  {
    image: banner,
    eyebrow: { en: "Global Impact", ar: "أثر عالمي" },
    title: { en: "Serving 50+ countries.", ar: "نخدم أكثر من 50 دولة." },
    sub: {
      en: "More than 50% of the Saudi HSAW market, supplying Saudi Aramco, SWCC and water, oil and gas projects worldwide.",
      ar: "أكثر من 50% من سوق أنابيب HSAW في المملكة، ونورّد لأرامكو السعودية والمؤسسة العامة لتحلية المياه ومشاريع المياه والنفط والغاز حول العالم.",
    },
    cta: { en: "See our projects", ar: "شاهد مشاريعنا", to: "/our-projects" },
  },
];

export function Hero() {
  const [i, setI] = useState(0);
  const { lang, t } = useLanguage();
  const home = useHomeContent();
  const slide = slides[i];
  const cms = home?.heroSlides?.[i];
  const eyebrow = pick(cms?.eyebrow, slide.eyebrow[lang]);
  const title = pick(cms?.title, slide.title[lang]);
  const sub = pick(cms?.sub, slide.sub[lang]);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            idx === i ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={s.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 h-full container-wide flex flex-col justify-end pt-44 pb-20 md:pb-24">
        <div key={i} className="max-w-3xl animate-fade-up">
          <span className="inline-block text-xs md:text-sm uppercase tracking-[0.3em] text-brand font-medium mb-5">
            {eyebrow}
          </span>
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1] text-balance">
            {title}
          </h1>
          <p className="mt-6 text-white/80 text-base md:text-lg max-w-xl leading-relaxed">
            {sub}
          </p>
          <Link
            to={slide.cta.to}
            className="group mt-8 inline-flex items-center gap-3 text-white text-base font-medium border-b border-white/40 pb-2 hover:border-brand hover:text-brand transition"
          >
            {slide.cta[lang]}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100" />
          </Link>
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
                  idx === i
                    ? "w-full transition-transform duration-[7000ms] ease-linear scale-x-100"
                    : "scale-x-0"
                }`}
                style={{ transform: idx === i ? "scaleX(1)" : "scaleX(0)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
