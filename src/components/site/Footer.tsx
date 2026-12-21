import { Link, type LinkProps } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import logo from "@/assets/east-pipes-logo.png";
import { SAUDI_EXCHANGE } from "@/lib/news";
import { useLanguage } from "@/hooks/use-language";
import { useSiteContent } from "@/hooks/use-site-content";
import { useSocials } from "@/hooks/use-socials";

type FooterLink = { en: string; ar: string; to: LinkProps["to"] };

const cols: { en: string; ar: string; links: FooterLink[] }[] = [
  {
    en: "About",
    ar: "عن الشركة",
    links: [
      { en: "Our story", ar: "قصتنا", to: "/our-story" },
      { en: "Leadership", ar: "القيادة", to: "/our-story/leadership/executive-leadership" },
      { en: "Sustainability", ar: "الاستدامة", to: "/sustainability" },
      {
        en: "Quality & HSE",
        ar: "الجودة والصحة والسلامة",
        to: "/sustainability/quality-hse-policy",
      },
    ],
  },
  {
    en: "Products",
    ar: "المنتجات",
    links: [
      { en: "HSAW Pipes", ar: "أنابيب HSAW", to: "/what-we-do/products-and-services/hsaw-pipes" },
      {
        en: "Double Jointing",
        ar: "الوصل المزدوج",
        to: "/what-we-do/products-and-services/double-jointing",
      },
      { en: "Coating", ar: "التغليف", to: "/what-we-do/products-and-services/coating" },
      {
        en: "Ancillary Services",
        ar: "الخدمات المساندة",
        to: "/what-we-do/products-and-services/ancillary-services",
      },
    ],
  },
  {
    en: "Sectors",
    ar: "القطاعات",
    links: [
      { en: "Oil & Gas", ar: "النفط والغاز", to: "/our-projects/oil-and-gas" },
      { en: "Potable Water", ar: "مياه الشرب", to: "/our-projects/potable-water" },
      { en: "All projects", ar: "جميع المشاريع", to: "/our-projects" },
    ],
  },
  {
    en: "Company",
    ar: "الشركة",
    links: [
      { en: "Careers", ar: "الوظائف", to: "/career" },
      { en: "Investor Relations", ar: "علاقات المستثمرين", to: "/investor-relations" },
      { en: "News", ar: "الأخبار", to: "/news" },
      { en: "Media", ar: "المركز الإعلامي", to: "/media" },
      { en: "Contact", ar: "اتصل بنا", to: "/contact" },
    ],
  },
];

export function Footer() {
  const { t } = useLanguage();
  // CMS overrides (WordPress "Site Settings"); fall back to built-in copy.
  const site = useSiteContent();
  const socials = useSocials();
  return (
    <footer className="bg-ink text-white">
      <div className="container-wide pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <img src={logo} alt="East Pipes" className="h-10 w-auto brightness-0 invert mb-6" />
            <p className="max-w-md text-white/65 leading-relaxed">
              {site.footerTagline ||
                t(
                  "Engineering strength. Building tomorrow. World-class steel pipe solutions powering industries across 50+ countries.",
                  "هندسة القوة وبناء المستقبل. حلول أنابيب فولاذية عالمية المستوى تخدم الصناعات في أكثر من 50 دولة.",
                )}
            </p>
            <div className="mt-8">
              <div className="text-xs uppercase tracking-[0.3em] text-white/45 mb-3">
                {t("Headquarters", "المقر الرئيسي")}
              </div>
              <p className="text-white/75 leading-relaxed">
                {site.hqLine1 || t("Second Industrial City", "المدينة الصناعية الثانية")}
                <br />
                {site.hqLine2 || t("Dammam, Kingdom of Saudi Arabia", "الدمام، المملكة العربية السعودية")}
              </p>
            </div>
            <a
              href={SAUDI_EXCHANGE.profile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-brand"
            >
              {t("Saudi Exchange (Tadawul): 1321", "السوق المالية السعودية (تداول): 1321")}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.en}>
                <h4 className="text-xs uppercase tracking-[0.25em] text-white/45 mb-5">
                  {t(c.en, c.ar)}
                </h4>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l.en}>
                      <Link to={l.to} className="text-white/80 hover:text-brand transition">
                        {t(l.en, l.ar)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-xs uppercase tracking-[0.25em] text-white/45">
            {t("Follow East Pipes", "تابعوا أنابيب الشرق")}
          </div>
          <div className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="h-10 w-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-brand hover:border-brand transition"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Privacy / Terms / Cookies links are hidden until East Pipes provides the policy texts. */}
      <div className="border-t border-white/10">
        <div className="container-wide py-5 text-xs text-white/45">
          © {new Date().getFullYear()}{" "}
          {site.companyLegalName
            ? t(
                `${site.companyLegalName}. All rights reserved.`,
                `${site.companyLegalName}. جميع الحقوق محفوظة.`,
              )
            : t(
                "East Pipes Integrated Company for Industry. All rights reserved.",
                "شركة أنابيب الشرق المتكاملة للصناعة. جميع الحقوق محفوظة.",
              )}
        </div>
      </div>
    </footer>
  );
}
