import { defineSchema, img, plain, rows, sub, txt } from "@/lib/cms/define";

const CDN = "https://www.eastpipes.com/wp-content/uploads";

/**
 * Global content shown on every page: header button, ticker, footer, social links.
 * WordPress: Pages → "Site Settings". (Field names match the earlier version so
 * anything already typed there is kept.)
 */
export const siteSettings = defineSchema(
  "site-settings",
  {
    header_cta_label: txt("Header · Button label (top right)", "Connect with our team"),
    utility_text: txt(
      "Header · Line at the very top (shown while the live share price loads)",
      "Listed on the Saudi Exchange (Tadawul) · 1321",
    ),
    ticker: rows(
      "Header · Scrolling ticker items (the live share price is added automatically) [Ticker item]",
      { text: "Text" },
      [
        { text: "Annual capacity 500,000 MT" },
        { text: ">50% Saudi market share" },
        { text: "API 5L · ISO 9001 · ISO 45001 · ISO 14001" },
        { text: "Supplying Saudi Aramco & SWCC" },
      ],
    ),
    footer_tagline: txt(
      "Footer · Tagline under the logo",
      "Engineering strength. Building tomorrow. World-class steel pipe solutions powering industries across 50+ countries.",
      "هندسة القوة وبناء المستقبل. حلول أنابيب فولاذية عالمية المستوى تخدم الصناعات في أكثر من 50 دولة.",
    ),
    hq_title: txt("Footer · Headquarters title", "Headquarters", "المقر الرئيسي"),
    hq_line1: txt("Footer · Address line 1", "Second Industrial City", "المدينة الصناعية الثانية"),
    hq_line2: txt(
      "Footer · Address line 2",
      "Dammam, Kingdom of Saudi Arabia",
      "الدمام، المملكة العربية السعودية",
    ),
    exchange_label: txt(
      "Footer · Saudi Exchange link",
      "Saudi Exchange (Tadawul): 1321",
      "السوق المالية السعودية (تداول): 1321",
    ),
    follow_label: txt("Footer · Social heading", "Follow East Pipes", "تابعوا أنابيب الشرق"),
    copyright: txt(
      "Footer · Copyright line (the year is added automatically)",
      "East Pipes Integrated Company for Industry. All rights reserved.",
      "شركة أنابيب الشرق المتكاملة للصناعة. جميع الحقوق محفوظة.",
    ),
    socials: rows(
      "Social links · Accounts (footer and Contact page; the icon is chosen from the name) [Account]",
      { label: sub.plain("Name (e.g. LinkedIn, X, YouTube)"), url: sub.plain("Link") },
      [
        { label: "LinkedIn", url: "https://www.linkedin.com/company/east-pipes-integrated-company-for-industry/" },
        { label: "X (Twitter)", url: "https://twitter.com/EastPipes" },
      ],
    ),
  },
  undefined,
  { title: "Site Settings", noHero: true },
);

/** / (home page). Field names match the earlier Home box so edits are kept. */
export const home = defineSchema(
  "home",
  {
    hero_slides: rows(
      "Hero slider · Slides (the button of each slide keeps its link) [Slide]",
      {
        slide_image: sub.img("Background image"),
        slide_eyebrow: "Small heading",
        slide_title: "Title",
        slide_sub: "Text",
        slide_cta: "Button label",
      },
      [
        {
          slide_image: "asset:hero-facility.png",
          slide_eyebrow: "Heritage & Scale",
          slide_eyebrow_ar: "الإرث والحجم",
          slide_title: "Excellence since 2010.",
          slide_title_ar: "تميّز منذ عام 2010.",
          slide_sub:
            "From the Second Industrial City in Dammam, East Pipes has grown into one of the region's largest fully integrated HSAW pipe manufacturers.",
          slide_sub_ar:
            "من المدينة الصناعية الثانية بالدمام، أصبحت أنابيب الشرق من أكبر الشركات المتكاملة لتصنيع أنابيب HSAW في المنطقة.",
          slide_cta: "Discover our story",
          slide_cta_ar: "اكتشف قصتنا",
        },
        {
          slide_image: "asset:hero-manufacturing.png",
          slide_eyebrow: "Innovation & Capacity",
          slide_eyebrow_ar: "الابتكار والطاقة الإنتاجية",
          slide_title: "500,000 MT annual capacity.",
          slide_title_ar: "طاقة إنتاجية سنوية 500,000 طن.",
          slide_sub:
            "Four HSAW production lines, in-house double jointing and 4.5 million m² of annual coating capacity.",
          slide_sub_ar:
            "أربعة خطوط إنتاج HSAW، ووصل مزدوج داخلي، وطاقة تغليف سنوية تبلغ 4.5 مليون متر مربع.",
          slide_cta: "Explore products & services",
          slide_cta_ar: "استكشف المنتجات والخدمات",
        },
        {
          slide_image: "asset:hero-banner.png",
          slide_eyebrow: "Global Impact",
          slide_eyebrow_ar: "أثر عالمي",
          slide_title: "Serving 50+ countries.",
          slide_title_ar: "نخدم أكثر من 50 دولة.",
          slide_sub:
            "More than 50% of the Saudi HSAW market, supplying Saudi Aramco, SWCC and water, oil and gas projects worldwide.",
          slide_sub_ar:
            "أكثر من 50% من سوق أنابيب HSAW في المملكة، ونورّد لأرامكو السعودية والمؤسسة العامة لتحلية المياه ومشاريع المياه والنفط والغاز حول العالم.",
          slide_cta: "See our projects",
          slide_cta_ar: "شاهد مشاريعنا",
        },
      ],
    ),

    about_eyebrow: txt("This is East Pipes · Small heading", "This is East Pipes"),
    about_tabs: rows(
      "This is East Pipes · Tabs [Tab]",
      { tab_image: sub.img("Image"), tab_label: "Tab name", tab_body: "Text" },
      [
        {
          tab_image: "asset:facility-flag.jpg",
          tab_label: "About Us",
          tab_body:
            "East Pipes Integrated Company is one of the Middle East's largest manufacturers of welded steel pipes — engineering the arteries that carry energy and water across the world. From our facility in Dammam, we serve oil & gas, water transmission, and infrastructure clients in over 50 countries.",
        },
        {
          tab_image: "asset:spiral-mill.jpg",
          tab_label: "Our Region",
          tab_body:
            "Headquartered in the Kingdom of Saudi Arabia at the heart of the world's energy economy, our location gives us unmatched access to the materials, talent, and logistics required to deliver pipe at the scale tomorrow demands.",
        },
        {
          tab_image: "asset:lab-quality.jpg",
          tab_label: "Our Capabilities",
          tab_body:
            "State-of-the-art HSAW mills produce spiral-welded pipe across a wide diameter range. A fully equipped metallurgical and NDT laboratory ensures every pipe we ship is independently certified to API, ISO, and project-specific standards.",
        },
      ],
    ),
    about_stats: rows(
      "This is East Pipes · Numbers [Number]",
      { astat_v: sub.plain("Value"), astat_l: "Label" },
      [
        { astat_v: "50+", astat_l: "Countries served" },
        { astat_v: "1M+", astat_l: "Tons of pipe shipped" },
        { astat_v: "1B+", astat_l: "USD project legacy" },
        { astat_v: "100%", astat_l: "Standards-compliant" },
      ],
    ),
    about_link: txt("This is East Pipes · Link label", "About East Pipes"),

    cap_eyebrow: txt("Capabilities · Small heading", "Capabilities"),
    cap_heading: txt("Capabilities · Title", "The pipes that carry the world's energy and water."),
    cap_link_all: txt("Capabilities · “View all” link", "View all products"),
    cap_cards: rows(
      "Capabilities · Cards (each card keeps its link) [Card]",
      { cap_image: sub.img("Image"), cap_tag: "Tag", cap_title: "Title", cap_desc: "Description" },
      [
        {
          cap_image: "asset:hero-manufacturing.png",
          cap_tag: "HSAW Pipes",
          cap_title: "Helical submerged-arc welded pipes",
          cap_desc:
            "Large-diameter pipes engineered for water, oil and gas transmission and infrastructure mega-projects.",
        },
        {
          cap_image: "asset:hero-banner.png",
          cap_tag: "Double Jointing",
          cap_title: "Double-jointed pipe strings",
          cap_desc: "Two pipes joined in the mill to cut field welds and speed up pipeline installation.",
        },
        {
          cap_image: "asset:hero-facility.png",
          cap_tag: "Coating",
          cap_title: "External pipe coatings",
          cap_desc:
            "3LPE, 3LPP, FBE, DFBE, ARO and rough coating systems for long-life corrosion protection.",
        },
      ],
    ),

    spotlight_blocks: rows(
      "Spotlight · Blocks (alternating light / dark; each keeps its link) [Block]",
      {
        sp_image: sub.img("Image"),
        sp_eyebrow: "Small heading",
        sp_title: "Title",
        sp_body: "Text",
        sp_cta: "Button label",
      },
      [
        {
          sp_image: "asset:lab-quality.jpg",
          sp_eyebrow: "Quality & Innovation",
          sp_title: "Our laboratory",
          sp_body:
            "Every pipe we ship is independently tested in our on-site metallurgical and NDT laboratory — ultrasonic, radiographic and hydrostatic — so what leaves our mill performs in the field for decades.",
          sp_cta: "Inside the lab",
        },
        {
          sp_image: "asset:pipe-interior.jpg",
          sp_eyebrow: "Manufacturing",
          sp_title: "Open for projects",
          sp_body:
            "Our mills run 24/7, producing HSAW pipe across the full diameter and wall-thickness range. Whether your project is an inland water artery or an offshore gas line, we engineer for the spec — not around it.",
          sp_cta: "Discover capabilities",
        },
      ],
    ),

    why_bg_image: img("Why East Pipes · Background image", "asset:hero-manufacturing.png"),
    why_eyebrow: txt("Why East Pipes · Small heading", "Why East Pipes"),
    why_heading: txt("Why East Pipes · Title", "Four pillars behind every pipe we ship."),
    why_pillars: rows(
      "Why East Pipes · Pillars [Pillar]",
      { why_title: "Title", why_desc: "Description" },
      [
        { why_title: "Precision Manufacturing", why_desc: "Tolerances measured in microns, every joint engineered to perform." },
        { why_title: "Advanced Technology", why_desc: "Modern HSAW lines built to global API and ISO standards." },
        { why_title: "Superior Quality", why_desc: "Multi-stage inspection — ultrasonic, X-ray, hydrostatic." },
        { why_title: "Built for Performance", why_desc: "Pipes that endure decades of pressure, corrosion and the field." },
      ],
    ),

    sectors_eyebrow: txt("Sectors · Small heading", "A network in motion"),
    sectors_heading: txt(
      "Sectors · Title",
      "East Pipes is enabled by an ecosystem of sectors, mills and partners.",
    ),
    sectors_items: rows(
      "Sectors · Sectors [Sector]",
      { sector_image: sub.img("Image"), sector_name: "Name", sector_desc: "Description" },
      [
        {
          // The previous stock photo for this card no longer exists (404), so the
          // Oil & Gas page photo is used instead.
          sector_image: `${CDN}/2022/01/wt85-scaled.jpg`,
          sector_name: "Oil & Gas",
          sector_desc: "High-pressure line pipe for upstream and midstream transmission.",
        },
        {
          sector_image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80",
          sector_name: "Water Transmission",
          sector_desc: "Large-diameter HSAW pipe for strategic water infrastructure.",
        },
        {
          sector_image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1600&q=80",
          sector_name: "Infrastructure",
          sector_desc: "Structural pipe for piling, foundations and major civil works.",
        },
        {
          sector_image: "https://images.unsplash.com/photo-1518306727298-4c17e1bf6942?auto=format&fit=crop&w=1600&q=80",
          sector_name: "Marine & Offshore",
          sector_desc: "Coated, corrosion-resistant pipe engineered for the harshest environments.",
        },
      ],
    ),

    latest_title: txt("Latest news · Title (the news items come from official disclosures)", "Latest News", "آخر الأخبار"),
    latest_intro: txt(
      "Latest news · Text",
      "Official announcements from East Pipes on the Saudi Exchange (Tadawul: 1321).",
      "الإعلانات الرسمية لأنابيب الشرق على السوق المالية السعودية (تداول: 1321).",
    ),
    latest_link: txt("Latest news · Button label", "Explore more", "المزيد"),

    reach_stats: rows(
      "Global reach · Numbers [Number]",
      { rstat_v: sub.plain("Value"), rstat_l: "Label" },
      [
        { rstat_v: "50+", rstat_l: "Countries served" },
        { rstat_v: "1B+", rstat_l: "USD legacy of delivery" },
        { rstat_v: "1M+", rstat_l: "Tons of pipe shipped" },
        { rstat_v: "100%", rstat_l: "Standards-compliant output" },
      ],
    ),
    reach_eyebrow: txt("Global reach · Small heading", "Let's build together"),
    reach_heading: txt("Global reach · Title", "Have a project? We'll engineer the pipe to match it."),
    reach_cta: txt("Global reach · Button label", "Contact our team"),

    news_heading: txt("Newsletter · Title", "Get news & updates from East Pipes"),
    news_body: txt(
      "Newsletter · Text",
      "Project announcements, plant news and engineering insights — delivered occasionally, never spammy.",
    ),
    news_placeholder: txt("Newsletter · Email box placeholder", "Your email"),
    news_button: txt("Newsletter · Button label", "Sign up"),
    news_done_placeholder: txt("Newsletter · Email box after signing up", "Subscribed — thank you"),
    news_done_button: txt("Newsletter · Button after signing up", "Done"),
  },
  undefined,
  { noHero: true },
);

/** /our-story. Field names match the earlier Our Story box so edits are kept. */
export const ourStory = defineSchema(
  "our-story",
  {
    hero_eyebrow: txt("Hero · Small heading", "Our Story"),
    hero_stats: rows(
      "Hero · Numbers along the bottom [Number]",
      { value: sub.plain("Value"), label: "Label" },
      [
        { value: "2010", label: "Established" },
        { value: "50%+", label: "Saudi market share" },
        { value: "500K MT", label: "Annual capacity" },
        { value: "Tadawul 1321", label: "Publicly listed" },
      ],
    ),
    os_lede_main: txt(
      "Introduction · Main statement",
      "With over a decade of engineering excellence and a production capacity of up to 500,000 metric tons per annum, East Pipes has grown to become one of the most fully integrated pipe manufacturers in the region.",
    ),
    os_lede_secondary: txt(
      "Introduction · Supporting text",
      "Our advanced campus spans 223,000 m² and houses three core production units — HSAW manufacturing, double jointing and coating — enabling comprehensive, end-to-end piping solutions from a single facility, with exceptional logistical access via King Abdulaziz Port and Jubail Commercial Port.",
    ),
    os_market_image: img("Market leadership · Background image", `${CDN}/2021/12/444DSC03209-scaled.jpg`),
    os_market_eyebrow: txt("Market leadership · Small heading", "Market Leadership"),
    os_market_title: txt("Market leadership · Title", "Over 50% of the Saudi HSAW market."),
    os_market_body: txt(
      "Market leadership · Text",
      "Held over the past three years — built on state-of-the-art facilities, robust governance, a strong delivery record and an experienced workforce.",
    ),
    os_numbers_eyebrow: txt("By the numbers · Small heading", "By the Numbers"),
    os_numbers_title: txt("By the numbers · Title", "Scale you can measure."),
    os_numbers_stats: rows(
      "By the numbers · Numbers [Number]",
      { num_value: sub.plain("Value"), num_label: "Label" },
      [
        { num_value: "500K MT", num_label: "Annual capacity" },
        { num_value: "223K m²", num_label: "Campus" },
        { num_value: "75+", num_label: "Projects" },
        { num_value: "480+", num_label: "Workforce" },
      ],
    ),
    os_campus_image: img("Integrated campus · Image", `${CDN}/2022/01/2Q2A9501-scaled.jpg`),
    os_campus_eyebrow: txt("Integrated campus · Small heading", "One Integrated Campus"),
    os_campus_title: txt("Integrated campus · Title", "End-to-end, under one roof."),
    os_campus_intro: txt(
      "Integrated campus · Text",
      "Vertical integration gives us total control over quality, lead time and cost — three core production units working as one.",
    ),
    os_units: rows(
      "Integrated campus · Production units [Unit]",
      { unit_name: "Name", unit_desc: "Description" },
      [
        { unit_name: "HSAW Pipe Manufacturing", unit_desc: "Four lines, up to 500,000 MT/year." },
        { unit_name: "Double Jointing", unit_desc: "Extended joints up to 26 metres." },
        { unit_name: "Pipe Coating", unit_desc: "Up to 4.5M m²/year of protection." },
      ],
    ),
    os_ceo_image: img("CEO message · Background image", `${CDN}/2022/01/wt85-scaled.jpg`),
    os_ceo_eyebrow: txt("CEO message · Small heading", "Message from the CEO"),
    os_ceo_title: txt("CEO message · Quote", "“Building the next chapter of growth.”"),
    os_ceo_body: txt(
      "CEO message · Text",
      "Sustainable long-term shareholder returns, continued manufacturing excellence and an expanding footprint across new markets.",
    ),
    os_ceo_button: txt("CEO message · Button label", "Read the CEO message"),
    os_values_eyebrow: txt("Values · Small heading", "Our Values"),
    os_values_title: txt("Values · Title", "What we stand for."),
    os_values_list: rows(
      "Values · Values [Value]",
      { value_text: "Value" },
      [
        { value_text: "Accountability" },
        { value_text: "Integrity" },
        { value_text: "Excellence" },
        { value_text: "Leadership" },
        { value_text: "Teamwork" },
        { value_text: "Diversity" },
      ],
    ),
    os_journey_eyebrow: txt("Our journey · Small heading", "Our Journey"),
    os_journey_title: txt("Our journey · Title", "From 2010 to a listed leader."),
    os_journey_link: txt("Our journey · Link label", "View all milestones"),
    os_milestones: rows(
      "Our journey · Milestones [Milestone]",
      { ms_year: sub.plain("Year"), ms_text: "Text" },
      [
        { ms_year: "2010", ms_text: "Founded in Dammam — three spiral pipe lines commissioned." },
        { ms_year: "2014", ms_text: "Double Jointing plant installed." },
        { ms_year: "2019", ms_text: "Capacity expanded to 500,000 MT." },
        { ms_year: "2020", ms_text: "Rebranded as East Pipes Integrated Company." },
        { ms_year: "2025", ms_text: "Board nominations following public listing on Tadawul." },
      ],
    ),
    os_certs_eyebrow: txt("Certifications · Small heading", "Recognition & Certifications"),
    os_certs_title: txt("Certifications · Title", "Independently certified, internationally recognised."),
    os_certs_intro: txt(
      "Certifications · Text",
      "Our quality, environmental, safety and laboratory systems are certified to the standards that demanding operators require.",
    ),
    os_certs: rows(
      "Certifications · Certifications [Certification]",
      { cert_text: "Certification" },
      [
        { cert_text: "API 5L" },
        { cert_text: "API Spec Q1" },
        { cert_text: "ISO 9001:2015" },
        { cert_text: "ISO 45001:2018" },
        { cert_text: "ISO 14001:2015" },
        { cert_text: "ISO/IEC 17025:2017" },
        { cert_text: "Saudi Aramco approved" },
        { cert_text: "SWCC approved" },
      ],
    ),
    os_cta_image: img("Closing banner · Background image", `${CDN}/2021/12/11113-scaled.jpg`),
    os_cta_eyebrow: txt("Closing banner · Small heading", "What We Do"),
    os_cta_title: txt("Closing banner · Title", "See how we build."),
    os_cta_body: txt(
      "Closing banner · Text",
      "Explore our HSAW manufacturing, double jointing and coating — engineered to the world's most demanding standards.",
    ),
    os_cta_button: txt("Closing banner · Button label", "Explore what we do"),
  },
  {
    heading: "Engineering the arteries of a nation.",
    sub: "Established in 2010 in the Second Industrial City of Dammam, East Pipes is one of the largest and most fully integrated HSAW pipe manufacturers in the region.",
    image: `${CDN}/2021/12/0107-scaled.jpg`,
  },
);
