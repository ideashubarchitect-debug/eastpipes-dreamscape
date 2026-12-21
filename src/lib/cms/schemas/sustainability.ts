import { defineSchema, img, rows, txt } from "@/lib/cms/define";
import { EP_MEDIA } from "@/lib/media";

/** /sustainability */
export const sustainability = defineSchema(
  "sustainability",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Sustainability"),
    pillars_eyebrow: txt("Pillars · eyebrow", "Our Approach"),
    pillars_title: txt("Pillars · title", "Four pillars of responsible industry."),
    pillars_intro: txt(
      "Pillars · intro",
      "A focused strategy that creates value for shareholders while protecting the environment and communities we operate in.",
    ),
    pillars: rows(
      "Pillars · cards",
      { title: "Title", desc: "Description" },
      [
        { title: "Decarbonisation", desc: "Energy-efficient mills, renewable power integration and a clear roadmap to lower emissions per tonne." },
        { title: "Water stewardship", desc: "Responsible use and reuse of process water in a water-scarce region." },
        { title: "Circular materials", desc: "Maximising scrap recovery and responsible sourcing across the steel value chain." },
        { title: "Vision 2030 aligned", desc: "Enabling the Kingdom's water, energy and infrastructure ambitions with local content." },
      ],
    ),
    cta_title: txt("Closing CTA · title", "Our approach in detail"),
    cta_body: txt(
      "Closing CTA · text",
      "How sustainability, quality and HSE are managed across our operations.",
    ),
    cta_button: txt("Closing CTA · button label", "Explore our approach"),
  },
  {
    heading: "Building the future without compromising it.",
    sub: "Sustainability is engineered into our operations — from the energy we use to the water we recycle and the steel we recover.",
    image: EP_MEDIA.sustainability,
  },
);

/** /sustainability/our-approach */
export const ourApproach = defineSchema(
  "sustainability-our-approach",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Sustainability · Our Approach"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "Environment", label: "Protect" },
        { value: "Social", label: "Invest" },
        { value: "Governance", label: "Uphold" },
        { value: "Vision 2030", label: "Aligned" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "As a responsible and ethical business, we are committed to protecting the environment, ensuring a safe and healthy workplace, and contributing meaningfully to the communities in which we operate.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "Our approach aligns with the Kingdom's Vision 2030 — embedding environmental responsibility, social value and strong governance into our manufacturing and growth, and supporting the water, energy and infrastructure ambitions of the nation.",
    ),
    framework_eyebrow: txt("Framework · eyebrow", "Our Framework"),
    framework_title: txt("Framework · title", "Environment, Social & Governance."),
    pillars: rows(
      "Framework · pillars (one point per line)",
      { tag: "Tag", title: "Title", points: "Points (one per line)" },
      [
        { tag: "Environment", title: "Protecting the environment", points: "Energy-efficient, modern equipment\nResponsible resource and water management\nLower emissions intensity per tonne" },
        { tag: "Social", title: "Investing in people & community", points: "A safe, healthy workplace for all\nContinuous workforce training\nLocal-content and community contribution" },
        { tag: "Governance", title: "Operating responsibly", points: "Robust corporate governance\nTransparent disclosure as a listed company\nStrong risk and compliance controls" },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story2),
    banner_eyebrow: txt("Banner · eyebrow", "Vision 2030"),
    banner_title: txt("Banner · title", "Enabling a sustainable Kingdom."),
    banner_body: txt(
      "Banner · text",
      "From the water that reaches communities to the energy that powers industry — we build the infrastructure of a sustainable future.",
    ),
    focus_eyebrow: txt("Focus areas · eyebrow", "Focus Areas"),
    focus_title: txt("Focus areas · title", "Where we act."),
    focus: rows(
      "Focus areas · cards",
      { t: "Title", d: "Description" },
      [
        { t: "Decarbonisation", d: "Energy-efficient mills and a roadmap to lower emissions per tonne produced." },
        { t: "Water stewardship", d: "Responsible water management in a water-scarce region." },
        { t: "Circular materials", d: "Maximising scrap recovery and responsible steel sourcing." },
        { t: "Health & safety", d: "A world-class HSE culture protecting our people and contractors." },
      ],
    ),
    explore_eyebrow: txt("Explore · eyebrow", "Explore Sustainability"),
    explore_title: txt("Explore · title", "Dive deeper."),
    explore_links: rows(
      "Explore · link labels (destinations stay fixed)",
      { label: "Label" },
      [
        { label: "Corporate Social Responsibility" },
        { label: "Energy Management" },
        { label: "Quality & HSE Policy" },
      ],
      "table",
    ),
  },
  {
    heading: "Building the future, responsibly.",
    sub: "Sustainability is engineered into how we operate — protecting the environment, investing in our people, and upholding the governance expected of a listed company.",
    image: EP_MEDIA.sustainability,
  },
);

/** /sustainability/corporate-social-responsibility */
export const csr = defineSchema(
  "sustainability-corporate-social-responsibility",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Sustainability · Social"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "480+", label: "Workforce" },
        { value: "Local content", label: "Prioritised" },
        { value: "Training", label: "Continuous" },
        { value: "Vision 2030", label: "Aligned" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "Our workforce is our greatest asset. East Pipes invests in regular training programmes — both internal and through external providers — to develop skills, uphold safety and keep pace with industry developments.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "As a leading Saudi manufacturer, we actively support the Kingdom's local-content programmes and contribute to national industrial development — reinforcing our role in the communities we serve.",
    ),
    commitments_eyebrow: txt("Commitments · eyebrow", "Our Commitments"),
    commitments_title: txt("Commitments · title", "People, talent and community."),
    commitments: rows(
      "Commitments · cards",
      { t: "Title", d: "Description" },
      [
        { t: "People & training", d: "Regular internal and external training programmes that grow technical skills and uphold safety." },
        { t: "Local talent", d: "Developing a 480-strong workforce and supporting Saudization and local capability." },
        { t: "Community", d: "Contributing meaningfully to the communities in which we operate." },
        { t: "Local content", d: "An active supporter of the Kingdom's local-content programmes and Vision 2030." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story1),
    banner_eyebrow: txt("Banner · eyebrow", "Our People"),
    banner_title: txt("Banner · title", "A team that builds nations."),
    banner_body: txt(
      "Banner · text",
      "From engineers to operators, our people take pride in manufacturing the infrastructure that powers the Kingdom.",
    ),
    banner_button: txt("Banner · button label", "Join our team"),
  },
  {
    heading: "Investing in our people and communities.",
    sub: "Our workforce is our greatest asset — and we are committed to contributing meaningfully to the communities and the Kingdom we are part of.",
    image: EP_MEDIA.glance2,
  },
);

/** /sustainability/energy-management */
export const energyManagement = defineSchema(
  "sustainability-energy-management",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Sustainability · Environment"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "Efficient", label: "Modern equipment" },
        { value: "KPI-driven", label: "Monitoring" },
        { value: "Monthly", label: "Reporting" },
        { value: "Lower", label: "Energy intensity" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "East Pipes continually invests in modern, efficient equipment and processes that reduce energy intensity per tonne produced.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "Energy and resource management is integrated into our operational reviews, with performance tracked and consolidated in monthly reporting to drive continuous improvement across the organisation.",
    ),
    measures_eyebrow: txt("Measures · eyebrow", "How We Manage Energy"),
    measures_title: txt("Measures · title", "Efficiency, by design."),
    measures: rows(
      "Measures · cards",
      { t: "Title", d: "Description" },
      [
        { t: "Efficient equipment", d: "Modern, energy-efficient machinery from leading OEMs across our lines." },
        { t: "Monitored KPIs", d: "Energy and resource metrics tracked against clearly defined KPIs." },
        { t: "Continuous improvement", d: "Monthly reporting drives ongoing efficiency gains across the campus." },
        { t: "Resource recovery", d: "Maximising steel yield and minimising material and energy waste." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.whatWeDo2),
    banner_eyebrow: txt("Banner · eyebrow", "Continuous Improvement"),
    banner_title: txt("Banner · title", "Measured, monitored, improved."),
    banner_body: txt(
      "Banner · text",
      "Clearly defined KPIs and disciplined monthly reporting turn efficiency into an everyday operating standard.",
    ),
  },
  {
    heading: "Energy, managed responsibly.",
    sub: "We continually invest in efficient equipment and disciplined monitoring to reduce energy intensity across our manufacturing campus.",
    image: EP_MEDIA.story2,
  },
);

/** /sustainability/quality-hse-policy */
export const qhse = defineSchema(
  "sustainability-quality-hse-policy",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Sustainability · QHSE"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "6", label: "Core certifications" },
        { value: "ISO 17025", label: "Certified lab" },
        { value: "12 hr", label: "Incident reporting" },
        { value: "Monthly", label: "Compliance reporting" },
      ],
      "table",
    ),
    framework_eyebrow: txt("Framework · eyebrow", "QHSE Framework"),
    framework_title: txt("Framework · title", "Three disciplines, one standard."),
    disciplines: rows(
      "Framework · cards",
      { tag: "Tag", title: "Title", body: "Text" },
      [
        { tag: "Quality", title: "Certified excellence", body: "An extensive portfolio of internationally recognised certifications and an ISO 17025 laboratory supporting product development, quality assurance and conformity assessment." },
        { tag: "Health", title: "A healthy workplace", body: "We are firmly committed to providing a safe and healthy workplace for all employees and contractors, with a strong, monitored culture of wellbeing." },
        { tag: "Safety", title: "Safety, without compromise", body: "Emergency and critical incidents are reported within 12 hours to activate response plans; all incidents are investigated to capture lessons learned and prevent recurrence." },
      ],
    ),
    certs_eyebrow: txt("Certifications · eyebrow", "Certifications"),
    certs_title: txt("Certifications · title", "Independently certified."),
    certs: rows(
      "Certifications · list",
      { text: "Certification" },
      [
        { text: "API 5L — Line Pipe" },
        { text: "API Spec Q1 — Quality Management Systems" },
        { text: "ISO 9001:2015 — Quality Management" },
        { text: "ISO 45001:2018 — Occupational Health & Safety" },
        { text: "ISO 14001:2015 — Environmental Management" },
        { text: "ISO/IEC 17025:2017 — Laboratory Testing Competence" },
      ],
      "table",
    ),
    lab_image: img("Laboratory banner · Background image", EP_MEDIA.story2),
    lab_eyebrow: txt("Laboratory banner · eyebrow", "Laboratory Services"),
    lab_title: txt("Laboratory banner · title", "Verified, to the highest standards."),
    lab_body: txt(
      "Laboratory banner · text",
      "Our fully equipped, ISO 17025-certified laboratory tests pipe and coating products — evaluating material properties, dimensional tolerances and coating performance.",
    ),
    improve_image: img("Continuous improvement · Image", EP_MEDIA.ancillary),
    improve_eyebrow: txt("Continuous improvement · eyebrow", "Continuous Improvement"),
    improve_title: txt("Continuous improvement · title", "Audited and accountable."),
    improve_body: txt(
      "Continuous improvement · text",
      "We conduct periodic management audits and performance reviews, with findings tracked through to closure. Monthly reporting consolidates all incident and compliance data for transparency and continuous improvement across the organisation.",
    ),
  },
  {
    heading: "Quality, Health, Safety & Environment.",
    sub: "An uncompromising commitment to manufacturing excellence, safety and environmental responsibility — independently certified to international standards.",
    image: EP_MEDIA.glance1,
  },
);
