import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import banner from "@/assets/hero-banner.png";
import manufacturing from "@/assets/hero-manufacturing.png";
import facility from "@/assets/hero-facility.png";
import { useLanguage } from "@/hooks/use-language";
import { useHomeContent, pick } from "@/hooks/use-home-content";
import { tr } from "@/lib/i18n";

const items: {
  img: string;
  tag: string;
  title: string;
  desc: string;
  to: LinkProps["to"];
}[] = [
  {
    img: manufacturing,
    tag: "HSAW Pipes",
    title: "Helical submerged-arc welded pipes",
    desc: "Large-diameter pipes engineered for water, oil and gas transmission and infrastructure mega-projects.",
    to: "/what-we-do/products-and-services/hsaw-pipes",
  },
  {
    img: banner,
    tag: "Double Jointing",
    title: "Double-jointed pipe strings",
    desc: "Two pipes joined in the mill to cut field welds and speed up pipeline installation.",
    to: "/what-we-do/products-and-services/double-jointing",
  },
  {
    img: facility,
    tag: "Coating",
    title: "External pipe coatings",
    desc: "3LPE, 3LPP, FBE, DFBE, ARO and rough coating systems for long-life corrosion protection.",
    to: "/what-we-do/products-and-services/coating",
  },
];

export function Capabilities() {
  const { lang } = useLanguage();
  const T = (en: string) => tr(en, lang);
  const home = useHomeContent();
  const eyebrow = pick(home?.capEyebrow, T("Capabilities"));
  const heading = pick(home?.capHeading, T("The pipes that carry the world's energy and water."));
  const mergedItems = items.map((it, idx) => ({
    ...it,
    tag: pick(home?.capCards?.[idx]?.tag, T(it.tag)),
    title: pick(home?.capCards?.[idx]?.title, T(it.title)),
    desc: pick(home?.capCards?.[idx]?.desc, T(it.desc)),
  }));
  return (
    <section className="py-32 bg-background">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-brand font-medium">
              {eyebrow}
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.05] text-balance">
              {heading}
            </h2>
          </div>
          <Link
            to="/what-we-do/products-and-services"
            className="inline-flex items-center gap-2 text-ink font-medium hover:text-brand transition"
          >
            {T("View all products")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {mergedItems.map((it) => (
            <Link
              key={it.tag}
              to={it.to}
              className="group relative block overflow-hidden bg-ink aspect-[4/5]"
            >
              <img
                src={it.img}
                alt={it.title}
                className="absolute inset-0 h-full w-full object-cover opacity-70 group-hover:opacity-50 group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="relative h-full p-8 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-[0.3em] text-brand">{it.tag}</span>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">{it.title}</h3>
                <p className="mt-3 text-white/75 text-sm leading-relaxed">{it.desc}</p>
                <ArrowUpRight className="mt-6 h-5 w-5 text-white/70 group-hover:text-brand group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
