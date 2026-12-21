import { defineSchema, img, rows, txt } from "@/lib/cms/define";
import { EP_MEDIA } from "@/lib/media";

/**
 * Investor Relations pages. Live market data (share price, volume…) and the
 * approved analyst figures stay in code/feeds on purpose — only the editorial
 * copy around them is editable here.
 */

/** /investor-relations */
export const investorRelations = defineSchema(
  "investor-relations",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Invest in East Pipes · TADAWUL 1321"),
    hero_cta: txt("Hero · button label", "Connect with our team"),
    listing_eyebrow: txt("Listing band · eyebrow", "Publicly Listed"),
    listing_title: txt("Listing band · title", "Transparent by listing."),
    listing_body: txt(
      "Listing band · text",
      "East Pipes is listed on the Saudi Exchange (Tadawul) under symbol 1321. Our share price is public and updated through the trading day.",
    ),
    chart_title: txt("Listing band · Chart title", "12-month share price"),
    chart_unit: txt("Listing band · Chart unit label", "SAR per share"),
    case_eyebrow: txt("Investment case · eyebrow", "The Investment Case"),
    case_title: txt("Investment case · title", "Why East Pipes"),
    case_intro: txt(
      "Investment case · intro",
      "A focused, integrated business with the scale, market position and growth runway to compound value over the long term.",
    ),
    case_items: rows(
      "Investment case · figures",
      { value: "Value", headline: "Headline", label: "Description" },
      [
        { value: "50%+", headline: "Market leadership", label: "Share of the Saudi HSAW market over the past three years" },
        { value: "500K MT", headline: "Scale & capacity", label: "Annual HSAW production across four lines" },
        { value: "2M+ MT", headline: "Proven delivery", label: "HSAW pipe supplied to date across 75+ projects" },
        { value: "50+", headline: "Global reach", label: "Countries supplied with East Pipes products" },
      ],
    ),
    reasons_eyebrow: txt("Reasons · eyebrow", "What Sets Us Apart"),
    reasons_title: txt("Reasons · title", "A business built to be trusted."),
    reasons: rows(
      "Reasons · cards",
      { title: "Title", desc: "Description" },
      [
        { title: "A resilient, listed business", desc: "Publicly traded on the Saudi Exchange (Tadawul: 1321), with robust corporate governance and a strong delivery track record." },
        { title: "Leveraged to Vision 2030", desc: "Directly exposed to the Kingdom's water, oil and gas infrastructure build-out, and a beneficiary of local-content programmes." },
        { title: "Trusted by the largest buyers", desc: "An API-approved direct manufacturer supplying Saudi Aramco and SWCC — able to fulfil large orders without subcontracting." },
      ],
    ),
    story_image: img("Growth story · Background image", "asset:spiral-mill.jpg"),
    story_eyebrow: txt("Growth story · eyebrow", "Our Growth Story"),
    story_title: txt("Growth story · title", "From one complex to global pipelines."),
    story_body: txt(
      "Growth story · text",
      "Explore how an integrated manufacturing platform in Saudi Arabia delivers critical infrastructure across more than 50 countries.",
    ),
    story_button: txt("Growth story · button label", "See our projects"),
    connect_eyebrow: txt("Enquiries · eyebrow", "Investor Enquiries"),
    connect_title: txt("Enquiries · title", "Let's talk."),
    connect_intro: txt(
      "Enquiries · intro",
      "Institutional investors, analysts and shareholders are welcome to reach out for a briefing or to arrange a meeting with our team.",
    ),
    email_label: txt("Enquiries · email card label", "Email us"),
    meeting_label: txt("Enquiries · meeting card label", "Request a meeting"),
    meeting_value: txt("Enquiries · meeting card text", "Schedule an investor call"),
  },
  {
    heading: "Building the arteries of nations.",
    sub: "A market-leading, publicly listed manufacturer at the heart of the Kingdom's water, energy and infrastructure ambitions — and a compelling long-term opportunity.",
    image: EP_MEDIA.ipo,
  },
);

/** /investor-relations/stock-information */
export const stockInformation = defineSchema(
  "investor-relations-stock-information",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · Stock Information"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "Tadawul", label: "Exchange" },
        { value: "1321", label: "Ticker" },
        { value: "SAR", label: "Currency" },
        { value: "Materials", label: "Sector" },
      ],
      "table",
    ),
    live_eyebrow: txt("Live data · eyebrow", "Live Market Data"),
    live_title: txt("Live data · title", "Share price & performance."),
    live_intro: txt(
      "Live data · intro (the live source line is added automatically)",
      "Listed on the Saudi Exchange (Tadawul) under symbol 1321.",
    ),
    live_label: txt("Quote card · live badge", "Live"),
    unavailable_label: txt("Quote card · unavailable badge", "Unavailable"),
    unavailable_link: txt("Quote card · link when price is unavailable", "View on Saudi Exchange ↗"),
    metrics: rows(
      "Quote card · metric labels (values come from the live feed, in this order)",
      { label: "Label" },
      [
        { label: "Open" },
        { label: "Prev close" },
        { label: "Day high" },
        { label: "Day low" },
        { label: "Volume" },
        { label: "Market cap" },
      ],
      "table",
    ),
    chart_title: txt("Chart · title", "12-month performance"),
    chart_unit: txt("Chart · unit label", "SAR per share"),
    facts_eyebrow: txt("Listing details · eyebrow", "Listing Details"),
    facts_title: txt("Listing details · title", "The essentials."),
    facts: rows(
      "Listing details · labels (values come from the listing data, in this order)",
      { label: "Label" },
      [{ label: "Exchange" }, { label: "Ticker symbol" }, { label: "Sector" }, { label: "Currency" }],
      "table",
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.ipo),
    banner_eyebrow: txt("Banner · eyebrow", "Official Disclosures"),
    banner_title: txt("Banner · title", "Every announcement, as filed on Tadawul."),
    banner_body: txt(
      "Banner · text",
      "Results, dividends, contracts and general assembly announcements from East Pipes.",
    ),
    banner_button: txt("Banner · button label", "Latest disclosures"),
    cta_title: txt("Closing CTA · title", "Explore the investment story."),
    cta_body: txt("Closing CTA · text", "Market leadership, scale and a confident outlook."),
    cta_button: txt("Closing CTA · button label", "Investor relations hub"),
  },
  {
    heading: "Transparent by listing.",
    sub: "Live share price and performance for East Pipes Integrated Company on the Saudi Exchange (Tadawul: 1321).",
    image: EP_MEDIA.ipo,
  },
);

/** /investor-relations/ir-resources */
export const irResources = defineSchema(
  "investor-relations-ir-resources",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · Resources"),
    hero_stats: rows(
      "Hero · stats (the third one links to the Saudi Exchange)",
      { value: "Value", label: "Label" },
      [
        { value: "Results", label: "By fiscal year" },
        { value: "Governance", label: "& policies" },
        { value: "Tadawul 1321", label: "Disclosures" },
      ],
      "table",
    ),
    gov_eyebrow: txt("Governance · eyebrow", "Library"),
    gov_title: txt("Governance · title", "Governance & Policies"),
    gov_links: rows(
      "Governance · link labels (destinations stay fixed, in this order)",
      { label: "Label" },
      [
        { label: "Company Governance" },
        { label: "Board of Directors" },
        { label: "Quality & HSE Policy" },
        { label: "Board Nominations" },
      ],
      "table",
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story1),
    banner_eyebrow: txt("Banner · eyebrow", "Investor Enquiries"),
    banner_title: txt("Banner · title", "Need something specific?"),
    banner_body: txt("Banner · text", "Our IR team is happy to help — reach us at IR@eastpipes.com."),
    banner_button: txt("Banner · button label", "Contact investor relations"),
  },
  {
    heading: "Everything in one place.",
    sub: "Official financial results by fiscal year and governance information for investors and analysts.",
    image: EP_MEDIA.glance2,
  },
);

/** /investor-relations/analyst-coverage (currently hidden until approval) */
export const analystCoverage = defineSchema(
  "investor-relations-analyst-coverage",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · Analyst Coverage"),
    intro_eyebrow: txt("Intro · eyebrow", "Initiating Coverage"),
    intro_title: txt("Intro · title", "A confident outlook."),
    intro_body: txt(
      "Intro · text",
      "East Pipes has received initiating analyst coverage, underlining the strength of its market leadership, scale and execution track record.",
    ),
    thesis_eyebrow: txt("Thesis · eyebrow", "What Underpins the View"),
    thesis_title: txt("Thesis · title", "The investment thesis."),
    drivers: rows(
      "Thesis · cards",
      { t: "Title", d: "Description" },
      [
        { t: "Market leadership", d: "Over 50% of the Saudi HSAW market across the past three years." },
        { t: "Scale & capacity", d: "500,000 MT annual capacity across four integrated production lines." },
        { t: "Proven delivery", d: "An API-approved manufacturer trusted by Saudi Aramco and SWCC." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story2),
    banner_eyebrow: txt("Banner · eyebrow", "The Opportunity"),
    banner_title: txt("Banner · title", "A listed leader, built for the long term."),
    banner_body: txt(
      "Banner · text",
      "Explore the full East Pipes investment case and connect with our investor relations team.",
    ),
    banner_button: txt("Banner · button label", "Investor relations hub"),
  },
  {
    heading: "The street is positive.",
    sub: "Independent research coverage reflecting confidence in East Pipes' market position and growth prospects.",
    image: EP_MEDIA.ipo,
  },
);

/** /investor-relations/faqs */
export const faqs = defineSchema(
  "investor-relations-faqs",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · FAQs"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "Tadawul 1321", label: "Listing" },
        { value: "500K MT", label: "Capacity" },
        { value: "50%+", label: "Market share" },
        { value: "50+", label: "Countries" },
      ],
      "table",
    ),
    faq_label: txt("Questions · Small heading above each group", "FAQ"),
    questions: rows(
      "Questions · Questions (questions with the same Group name are shown together, in this order) [Question]",
      { group: "Group", q: "Question", a: "Answer" },
      [
        { group: "The Company", q: "Where is East Pipes listed and what is the ticker?", a: "East Pipes Integrated Company for Industry is listed on the Saudi Exchange (Tadawul) under symbol 1321." },
        { group: "The Company", q: "What does East Pipes manufacture?", a: "HSAW pipes, plus double jointing and pipe coating, for the water, oil and gas sectors." },
        { group: "The Company", q: "What is the company's market position?", a: "One of the largest fully integrated HSAW pipe manufacturers in the region, holding over 50% of the Saudi market over the past three years." },
        { group: "Operations & Clients", q: "What is the production capacity?", a: "Up to 500,000 MT of HSAW pipe per annum across four lines, plus 4.5 million m² of annual coating capacity." },
        { group: "Operations & Clients", q: "Who are the major clients?", a: "Major clients include Saudi Aramco and the Saline Water Conversion Corporation (SWCC), among others." },
        { group: "Investor Contact", q: "How can I contact Investor Relations?", a: "You can reach our Investor Relations team at IR@eastpipes.com." },
        { group: "Investor Contact", q: "Where can I find financial reports?", a: "Reports, presentations and results are available in the IR Resources section." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story1),
    banner_eyebrow: txt("Banner · eyebrow", "Still Have Questions?"),
    banner_title: txt("Banner · title", "Talk to our IR team."),
    banner_body: txt("Banner · text", "Reach our Investor Relations team directly at IR@eastpipes.com."),
    banner_button: txt("Banner · button label", "Investor relations hub"),
  },
  {
    heading: "Answers for investors.",
    sub: "The questions investors and analysts ask most — about the company, our operations and how to reach us.",
    image: EP_MEDIA.glance2,
  },
);

/** /investor-relations/nominations */
export const nominations = defineSchema(
  "investor-relations-nominations",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · Nominations"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "2025–2029", label: "Board term" },
        { value: "Tadawul 1321", label: "Listed" },
        { value: "Governance", label: "CMA-aligned" },
        { value: "Open", label: "Process" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "As a publicly listed company, East Pipes follows a transparent, regulated process for nominating and electing its Board of Directors.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "Shareholders and prospective candidates can find nomination requirements, forms and timelines through the company's official disclosures. For queries, please contact our Board Nominations & Investor Relations team.",
    ),
    process_eyebrow: txt("Process · eyebrow", "The Process"),
    process_title: txt("Process · title", "How nominations work."),
    steps: rows(
      "Process · steps",
      { t: "Title", d: "Description" },
      [
        { t: "Eligibility & forms", d: "Review the nomination requirements and complete the official forms." },
        { t: "Submission window", d: "Submit candidacy within the announced nomination period." },
        { t: "Review & disclosure", d: "Candidacies are reviewed and disclosed in line with regulations." },
      ],
    ),
    contact_eyebrow: txt("Contact · eyebrow", "Get in Touch"),
    contact_title: txt("Contact · title", "Board Nominations & IR."),
    contact_label: txt("Contact · email card label", "Email us"),
    banner_image: img("Banner · Background image", EP_MEDIA.story2),
    banner_eyebrow: txt("Banner · eyebrow", "Governance"),
    banner_title: txt("Banner · title", "Independent, accountable, transparent."),
    banner_body: txt(
      "Banner · text",
      "A governance framework built to the standards expected of a listed enterprise.",
    ),
    banner_button: txt("Banner · button label", "Company governance"),
  },
  {
    heading: "Board nominations 2025–2029.",
    sub: "Following its public listing on the Saudi Exchange, East Pipes initiated Board of Directors nominations for the 2025–2029 term.",
    image: EP_MEDIA.glance1,
  },
);

/** /investor-relations/disclaimer */
export const disclaimer = defineSchema(
  "investor-relations-disclaimer",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Investor Relations · Disclaimer"),
    points: rows(
      "Disclaimer · Points [Point]",
      { t: "Title", d: "Text" },
      [
        { t: "Information only", d: "Content in the Investor Relations section is for general information only and does not constitute an offer, invitation or recommendation to buy, sell or subscribe for any securities, nor investment advice." },
        { t: "Forward-looking statements", d: "Certain statements may be forward-looking. They are not guarantees of future performance and involve risks and uncertainties; actual results may differ materially." },
        { t: "Third-party & delayed data", d: "Share-price and analyst information is indicative, may be delayed, and is sourced from third parties. For official information, refer to the Saudi Exchange (Tadawul) and the company's official disclosures." },
        { t: "No liability", d: "East Pipes Integrated Company for Industry accepts no liability for any loss arising from reliance on the information contained on this website." },
      ],
    ),
    footnote: txt(
      "Disclaimer · Closing note",
      "By using this website you acknowledge and accept the terms of this disclaimer. For official disclosures, please refer to the Saudi Exchange (Tadawul) under symbol 1321.",
    ),
  },
  {
    heading: "Important information.",
    sub: "Please read the following before relying on any investor materials presented on this website.",
    image: EP_MEDIA.story2,
  },
);
