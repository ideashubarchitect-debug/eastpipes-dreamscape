/**
 * Arabic strings for the interface "chrome" — menus, buttons, labels,
 * ticker and section titles (EPIC feedback V2, item 1). Page body copy will
 * use East Pipes' own Arabic text once provided.
 *
 * Keyed by the English string so shared data (e.g. src/lib/nav.ts) stays
 * single-source: `tr("Our Story", lang)` -> "قصتنا". Unknown strings fall
 * back to English.
 */
import type { Lang } from "@/hooks/use-language";

export const AR: Record<string, string> = {
  // Main menu
  "Our Story": "قصتنا",
  "What We Do": "ماذا نقدم",
  "Our Projects": "مشاريعنا",
  Sustainability: "الاستدامة",
  "Investor Relations": "علاقات المستثمرين",
  Media: "المركز الإعلامي",
  News: "الأخبار",
  Vendors: "الموردون",
  Career: "الوظائف",
  "Contact Us": "اتصل بنا",
  Home: "الرئيسية",
  Overview: "نظرة عامة",
  "Explore all on one page": "استعرض الكل في صفحة واحدة",
  "Connect with our team": "تواصل مع فريقنا",
  // Menu columns
  "The Company": "الشركة",
  "Leadership & Governance": "القيادة والحوكمة",
  "Products & Services": "المنتجات والخدمات",
  Sectors: "القطاعات",
  "Our Commitment": "التزامنا",
  Investors: "المستثمرون",
  // Menu links
  "At a Glance": "لمحة عامة",
  "Mission, Vision & Values": "الرسالة والرؤية والقيم",
  "Our Strategy": "استراتيجيتنا",
  "Our Milestone": "إنجازاتنا",
  "CEO Message": "كلمة الرئيس التنفيذي",
  "Board of Directors": "مجلس الإدارة",
  "Executive Leadership": "الإدارة التنفيذية",
  "Company Governance": "حوكمة الشركة",
  "HSAW Pipes": "أنابيب HSAW",
  "Double Jointing (DJ)": "الوصل المزدوج (DJ)",
  Coating: "التغليف",
  "Ancillary Services": "الخدمات المساندة",
  "Oil & Gas": "النفط والغاز",
  "Potable Water": "مياه الشرب",
  "Our Approach": "نهجنا",
  "Corporate Social Responsibility": "المسؤولية الاجتماعية",
  "Energy Management": "إدارة الطاقة",
  "Quality & HSE Policy": "سياسة الجودة والصحة والسلامة والبيئة",
  "Stock Information": "معلومات السهم",
  "Analyst Coverage": "تغطية المحللين",
  "IR Resources": "موارد المستثمرين",
  Nominations: "الترشيحات",
  FAQs: "الأسئلة الشائعة",
  Disclaimer: "إخلاء المسؤولية",
  // Mega-menu feature cards
  "About East Pipes": "عن أنابيب الشرق",
  "Established in 2010 in Dammam — one of the region's largest fully integrated HSAW pipe manufacturers.":
    "تأسست عام 2010 في الدمام، وهي من أكبر الشركات المتكاملة لتصنيع أنابيب HSAW في المنطقة.",
  "End-to-end piping solutions — manufacturing, double jointing and coating — from a single facility.":
    "حلول أنابيب متكاملة من التصنيع إلى الوصل المزدوج والتغليف في منشأة واحدة.",
  "Built for the Kingdom": "صُنعت للمملكة",
  "Supplying critical water, oil and gas infrastructure to Saudi Aramco, SWCC and beyond.":
    "نورّد البنية التحتية الحيوية للمياه والنفط والغاز لأرامكو السعودية والمؤسسة العامة لتحلية المياه وغيرهما.",
  "Building responsibly": "نبني بمسؤولية",
  "A focused strategy across environment, community and governance.":
    "استراتيجية واضحة تشمل البيئة والمجتمع والحوكمة.",
  "Invest in East Pipes": "استثمر في أنابيب الشرق",
  "Listed on the Saudi Exchange (Tadawul: 1321). Explore the investment story.":
    "مدرجة في السوق المالية السعودية (تداول: 1321). اكتشف قصة الاستثمار.",
  // Ticker / utility bar
  "Listed on the Saudi Exchange (Tadawul) · 1321": "مدرجة في السوق المالية السعودية (تداول) · 1321",
  "Annual capacity 500,000 MT": "طاقة إنتاجية سنوية 500,000 طن",
  ">50% Saudi market share": "أكثر من 50% من السوق السعودية",
  "Supplying Saudi Aramco & SWCC": "نورّد لأرامكو السعودية والمؤسسة العامة لتحلية المياه",
  TADAWUL: "تداول",
  SAR: "ر.س",
  Menu: "القائمة",
  "Switch language": "تغيير اللغة",
  // Homepage sections (pending East Pipes review of the Arabic copy)
  "This is East Pipes": "هذه هي أنابيب الشرق",
  "About Us": "من نحن",
  "Our Region": "منطقتنا",
  "Our Capabilities": "قدراتنا",
  "East Pipes Integrated Company is one of the Middle East's largest manufacturers of welded steel pipes — engineering the arteries that carry energy and water across the world. From our facility in Dammam, we serve oil & gas, water transmission, and infrastructure clients in over 50 countries.":
    "شركة أنابيب الشرق المتكاملة من أكبر مصنّعي أنابيب الصلب الملحومة في الشرق الأوسط، نصنع الشرايين التي تنقل الطاقة والمياه حول العالم. ومن منشأتنا في الدمام نخدم عملاء النفط والغاز ونقل المياه والبنية التحتية في أكثر من 50 دولة.",
  "Headquartered in the Kingdom of Saudi Arabia at the heart of the world's energy economy, our location gives us unmatched access to the materials, talent, and logistics required to deliver pipe at the scale tomorrow demands.":
    "يقع مقرنا في المملكة العربية السعودية، في قلب اقتصاد الطاقة العالمي، ما يمنحنا وصولاً متميزاً إلى المواد والكفاءات والخدمات اللوجستية اللازمة لتوريد الأنابيب بالحجم الذي يتطلبه المستقبل.",
  "State-of-the-art HSAW mills produce spiral-welded pipe across a wide diameter range. A fully equipped metallurgical and NDT laboratory ensures every pipe we ship is independently certified to API, ISO, and project-specific standards.":
    "تنتج مصانع HSAW الحديثة لدينا أنابيب ملحومة حلزونياً بنطاق واسع من الأقطار، ويضمن مختبرنا المجهّز للفحص المعدني والاختبارات غير الإتلافية مطابقة كل أنبوب لمعايير API وISO ومتطلبات المشاريع.",
  "Countries served": "دولة نخدمها",
  "Tons of pipe shipped": "طن من الأنابيب تم شحنها",
  "USD project legacy": "دولار من المشاريع المنجزة",
  "Standards-compliant": "مطابقة للمعايير",
  "USD legacy of delivery": "دولار من المشاريع المنجزة",
  "Standards-compliant output": "إنتاج مطابق للمعايير",
  Capabilities: "قدراتنا",
  "The pipes that carry the world's energy and water.": "أنابيب تنقل طاقة العالم ومياهه.",
  "View all products": "عرض جميع المنتجات",
  "Double Jointing": "الوصل المزدوج",
  "Helical submerged-arc welded pipes": "أنابيب ملحومة حلزونياً بالقوس المغمور",
  "Large-diameter pipes engineered for water, oil and gas transmission and infrastructure mega-projects.":
    "أنابيب كبيرة القطر لنقل المياه والنفط والغاز ومشاريع البنية التحتية الكبرى.",
  "Double-jointed pipe strings": "أنابيب موصولة مزدوجاً",
  "Two pipes joined in the mill to cut field welds and speed up pipeline installation.":
    "وصل أنبوبين في المصنع لتقليل اللحامات الميدانية وتسريع تركيب خطوط الأنابيب.",
  "External pipe coatings": "التغليف الخارجي للأنابيب",
  "3LPE, 3LPP, FBE, DFBE, ARO and rough coating systems for long-life corrosion protection.":
    "أنظمة تغليف 3LPE و3LPP وFBE وDFBE وARO والتغليف الخشن لحماية طويلة الأمد من التآكل.",
  "Quality & Innovation": "الجودة والابتكار",
  "Our laboratory": "مختبرنا",
  "Inside the lab": "داخل المختبر",
  "Every pipe we ship is independently tested in our on-site metallurgical and NDT laboratory — ultrasonic, radiographic and hydrostatic — so what leaves our mill performs in the field for decades.":
    "يُختبر كل أنبوب نشحنه في مختبرنا للفحص المعدني والاختبارات غير الإتلافية — بالموجات فوق الصوتية والتصوير الإشعاعي والضغط الهيدروستاتيكي — ليؤدي في الميدان لعقود.",
  Manufacturing: "التصنيع",
  "Open for projects": "جاهزون لمشاريعكم",
  "Discover capabilities": "اكتشف قدراتنا",
  "Our mills run 24/7, producing HSAW pipe across the full diameter and wall-thickness range. Whether your project is an inland water artery or an offshore gas line, we engineer for the spec — not around it.":
    "تعمل مصانعنا على مدار الساعة لإنتاج أنابيب HSAW بمختلف الأقطار وسماكات الجدران. سواء كان مشروعك خط مياه داخلياً أو خط غاز بحرياً، نصنع وفق المواصفات تماماً.",
  "Why East Pipes": "لماذا أنابيب الشرق",
  "Four pillars behind every pipe we ship.": "أربع ركائز وراء كل أنبوب نشحنه.",
  "Precision Manufacturing": "تصنيع دقيق",
  "Tolerances measured in microns, every joint engineered to perform.":
    "تفاوتات تقاس بالميكرون، وكل وصلة مصممة للأداء.",
  "Advanced Technology": "تقنية متقدمة",
  "Modern HSAW lines built to global API and ISO standards.":
    "خطوط HSAW حديثة وفق معايير API وISO العالمية.",
  "Superior Quality": "جودة فائقة",
  "Multi-stage inspection — ultrasonic, X-ray, hydrostatic.":
    "فحص متعدد المراحل — بالموجات فوق الصوتية والأشعة السينية والضغط الهيدروستاتيكي.",
  "Built for Performance": "مصممة للأداء",
  "Pipes that endure decades of pressure, corrosion and the field.":
    "أنابيب تتحمل عقوداً من الضغط والتآكل وظروف الميدان.",
  "A network in motion": "شبكة في حركة دائمة",
  "East Pipes is enabled by an ecosystem of sectors, mills and partners.":
    "تعتمد أنابيب الشرق على منظومة من القطاعات والمصانع والشركاء.",
  "Water Transmission": "نقل المياه",
  Infrastructure: "البنية التحتية",
  "Marine & Offshore": "البحرية والمنشآت البحرية",
  "High-pressure line pipe for upstream and midstream transmission.":
    "أنابيب خطوط عالية الضغط لعمليات المنبع والنقل.",
  "Large-diameter HSAW pipe for strategic water infrastructure.":
    "أنابيب HSAW كبيرة القطر للبنية التحتية الاستراتيجية للمياه.",
  "Structural pipe for piling, foundations and major civil works.":
    "أنابيب إنشائية للخوازيق والأساسات والأعمال المدنية الكبرى.",
  "Coated, corrosion-resistant pipe engineered for the harshest environments.":
    "أنابيب مغلفة مقاومة للتآكل لأقسى البيئات.",
  "Let's build together": "لنبنِ معاً",
  "Have a project? We'll engineer the pipe to match it.": "لديك مشروع؟ سنصنع الأنبوب المناسب له.",
  "Contact our team": "تواصل مع فريقنا",
  "Get news & updates from East Pipes": "احصل على أخبار وتحديثات أنابيب الشرق",
  "Project announcements, plant news and engineering insights — delivered occasionally, never spammy.":
    "إعلانات المشاريع وأخبار المصنع والرؤى الهندسية — بين الحين والآخر ودون إزعاج.",
  "Your email": "بريدك الإلكتروني",
  "Subscribed — thank you": "تم الاشتراك — شكراً لك",
  "Sign up": "اشترك",
  Done: "تم",
  "A listed leader, built for the long term.": "شركة رائدة مدرجة، مبنية للمدى الطويل.",
  "Explore the opportunity": "اكتشف الفرصة",
  "12-month share price": "سعر السهم خلال 12 شهراً",
  "Investor hub": "مركز المستثمرين",
  "Page not found": "الصفحة غير موجودة",
  "Go home": "العودة للرئيسية",
};

export function tr(en: string, lang: Lang): string {
  return lang === "ar" ? (AR[en] ?? en) : en;
}
