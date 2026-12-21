import { defineSchema, img, rows, sub, txt } from "@/lib/cms/define";
import { EP_MEDIA } from "@/lib/media";

/** /what-we-do */
export const whatWeDo = defineSchema("what-we-do", {
  hero_eyebrow: txt("Hero · eyebrow", "What We Do"),
  hero_cta: txt("Hero · button label", "Explore product specifications"),
  stats: rows(
    "Stat strip",
    { value: "Value", label: "Label" },
    [
      { value: "500K MT", label: "Annual HSAW capacity" },
      { value: '100"', label: "Maximum pipe diameter" },
      { value: "4.5M m²", label: "Annual coating capacity" },
      { value: "26 m", label: "Maximum jointed length" },
    ],
    "table",
  ),
  eco_eyebrow: txt("Product ecosystem · eyebrow", "Product Ecosystem"),
  eco_title: txt("Product ecosystem · title", "One integrated platform, three core capabilities."),
  eco_intro: txt(
    "Product ecosystem · intro",
    "Vertical integration — from forming to coating under one roof — gives us total control over quality, lead time and cost.",
  ),
  eco_link: txt("Product ecosystem · card link label", "Learn more"),
  eco_cards: rows(
    "Product ecosystem · cards",
    { image: sub.img("Image"), tag: "Tag", title: "Title", desc: "Description" },
    [
      {
        image: EP_MEDIA.hsaw,
        tag: "HSAW Pipes",
        title: "Helical submerged-arc welded pipes",
        desc: "Four high-capacity lines producing up to 500,000 MT/year — OD 20–100 inches, wall up to 25.4 mm — for water, oil and gas, to API 5L, ASTM, AWWA, EN, ISO and Saudi Aramco standards.",
      },
      {
        image: EP_MEDIA.doubleJointing,
        tag: "Double Jointing",
        title: "Extended double-jointed pipes",
        desc: "Merging pipe lengths into double joints of up to 26 metres, reducing field joints, installation time and overall project cost — with comprehensive NDT at every stage.",
      },
      {
        image: EP_MEDIA.coating,
        tag: "Pipe Coating",
        title: "Protective coatings & linings",
        desc: "3LPE, 3LPP, FBE, DFBE, ARO and rough coating up to 4.5M m²/year, OD 2–120 inches, engineered for the harshest and most corrosive environments.",
      },
    ],
  ),
  process_eyebrow: txt("Process · eyebrow", "How We Build"),
  process_title: txt("Process · title", "From steel coil to commissioned pipeline."),
  process_intro: txt(
    "Process · intro",
    "A continuous, quality-gated process — every metre fully traceable, every weld verified.",
  ),
  process_steps: rows(
    "Process · steps",
    { step: "Step number", title: "Title", desc: "Description" },
    [
      { step: "01", title: "Steel intake", desc: "Certified hot-rolled coil and plate, fully traceable from mill to dispatch." },
      { step: "02", title: "Helical forming", desc: "Spiral mills form coil into precise pipe geometry and tolerance." },
      { step: "03", title: "Submerged-arc welding", desc: "Dual inner and outer spiral welds for rigidity and pressure-bearing capacity." },
      { step: "04", title: "Inspection & test", desc: "Digital X-ray, ultrasonic and hydrostatic testing to API, ISO and client specs." },
      { step: "05", title: "Coating & dispatch", desc: "Internal and external protection, then logistics via Dammam and Jubail ports." },
    ],
  ),
  sectors_eyebrow: txt("Sectors · eyebrow", "Sectors We Serve"),
  sectors_title: txt("Sectors · title", "Engineered for the world's critical infrastructure."),
  sectors_items: rows(
    "Sectors · items",
    { name: "Name" },
    [
      { name: "Water Transmission" },
      { name: "Oil & Gas" },
      { name: "Irrigation Systems" },
      { name: "Coating & Protection" },
    ],
    "table",
  ),
}, {
  heading: "The pipes that move the world's energy and water.",
  sub: "From a single integrated complex in Saudi Arabia, we engineer steel pipe systems trusted by the most demanding operators on earth.",
  image: EP_MEDIA.whatWeDo1,
});

/** /what-we-do/products-and-services */
export const productsAndServices = defineSchema("what-we-do-products-and-services", {
  hero_eyebrow: txt("Hero · eyebrow", "Products & Specifications"),
  hsaw_tag: txt("HSAW · tag", "HSAW Pipes"),
  hsaw_title: txt("HSAW · title", "Helical submerged-arc welded pipes"),
  hsaw_intro: txt(
    "HSAW · intro",
    "Four high-capacity production lines with an annual output of up to 500,000 MT, designed for water, oil and gas applications to the most rigorous international standards.",
  ),
  hsaw_specs: rows(
    "HSAW · specifications",
    { k: "Property", v: "Value" },
    [
      { k: "Outer diameter", v: "20 – 100 inches" },
      { k: "Wall thickness", v: "Up to 25.4 mm (1 inch)" },
      { k: "Pipe length", v: "8 – 18 metres" },
      { k: "Annual capacity", v: "Up to 500,000 metric tons" },
      { k: "Standards", v: "API 5L, ASTM, AWWA, EN, ISO, Saudi Aramco & other international standards" },
    ],
    "table",
  ),
  dj_tag: txt("Double Jointing · tag", "Double Jointing"),
  dj_title: txt("Double Jointing · title", "Extended double-jointed pipes"),
  dj_intro: txt(
    "Double Jointing · intro",
    "Our Double Jointing (DJ) service merges individual pipe lengths into extended pipes of up to 26 metres — minimising field joints, reducing installation time and lowering overall project costs, with comprehensive NDT at every stage.",
  ),
  dj_specs: rows(
    "Double Jointing · specifications",
    { k: "Property", v: "Value" },
    [
      { k: "Outer diameter", v: "16 – 60 inches" },
      { k: "Wall thickness", v: "Up to 2 inches" },
      { k: "Jointed length", v: "Up to 26 metres" },
      { k: "Standard", v: "API 5L" },
    ],
    "table",
  ),
  coat_tag: txt("Coating · tag", "Pipe Coating"),
  coat_title: txt("Coating · title", "Protective coatings & linings"),
  coat_intro: txt(
    "Coating · intro",
    "Our dedicated coating facility applies a full range of protective coatings to pipes of all sizes, including those for harsh and corrosive environments, with an annual capacity of 4.5 million square metres.",
  ),
  coat_specs: rows(
    "Coating · specifications",
    { k: "Property", v: "Value" },
    [
      { k: "Outside diameter", v: "2 – 120 inches" },
      { k: "Annual capacity", v: "4.5 million square metres" },
      { k: "Maximum pipe length", v: "Up to 26 metres" },
      { k: "Coating types", v: "3LPE, 3LPP, FBE, DFBE, ARO, Rough Coating" },
      { k: "Standards", v: "Saudi Aramco, SWCC & international standards" },
    ],
    "table",
  ),
  why_eyebrow: txt("Why HSAW · eyebrow", "Why HSAW"),
  why_title: txt("Why HSAW · title", "The technical edge."),
  why_intro: txt("Why HSAW · intro", "Key advantages of our helical submerged-arc welded pipe technology."),
  why_points: rows(
    "Why HSAW · advantages",
    { text: "Advantage" },
    [
      { text: "Dual overlapping inner and outer spiral welds that significantly enhance rigidity and pressure-bearing capacity." },
      { text: "Submerged arc welding process delivering superior impact toughness and structural integrity." },
      { text: "Flexible diameter production from a single strip width, reducing material waste." },
      { text: "Tight dimensional tolerances achieved without post-weld sizing or straightening." },
    ],
  ),
  cta_title: txt("Closing CTA · title", "Need a specific specification?"),
  cta_body: txt("Closing CTA · text", "Our engineers produce to API 5L X-80 — among the highest grades available."),
  cta_button: txt("Closing CTA · button label", "Talk to our team"),
}, {
  heading: "Pipes engineered for the world.",
  sub: "Comprehensive, end-to-end piping solutions — manufacturing, double jointing and coating — produced to the most demanding international standards.",
  image: EP_MEDIA.hsawAlt,
});

/** /what-we-do/products-and-services/double-jointing */
export const doubleJointing = defineSchema("what-we-do-products-and-services-double-jointing", {
  hero_eyebrow: txt("Hero · eyebrow", "Products & Services"),
  hero_cta: txt("Hero · button label", "Request a quote"),
  hero_stats: rows(
    "Hero · stats",
    { value: "Value", label: "Label" },
    [
      { value: "26 m", label: "Jointed length" },
      { value: '16–60"', label: "Outer diameter" },
      { value: '2"', label: "Max wall" },
      { value: "API 5L", label: "Standard" },
    ],
    "table",
  ),
  overview_eyebrow: txt("Overview · eyebrow", "Overview"),
  overview_title: txt("Overview · title", "Longer pipes, lower cost."),
  overview_body: txt(
    "Overview · text",
    "East Pipes offers a Double Jointing solution as a cost-effective way to minimise the number of joints and reduce transportation costs — verifying the quality of every double-joint with sophisticated, state-of-the-art non-destructive testing facilities.",
  ),
  overview_image: img("Overview · Image", EP_MEDIA.doubleJointing),
  callout_value: txt("Overview · highlight value", "Up to 26 m"),
  callout_label: txt("Overview · highlight label", "Double-jointed pipe length"),
  benefits_eyebrow: txt("Benefits · eyebrow", "Why Double Jointing"),
  benefits_title: txt("Benefits · title", "A smarter way to build."),
  benefits: rows(
    "Benefits · cards",
    { title: "Title", desc: "Description" },
    [
      { title: "Fewer field joints", desc: "Merging pipe lengths reduces the number of joints required on site." },
      { title: "Lower transport cost", desc: "A cost-effective solution that reduces transportation and handling." },
      { title: "Faster installation", desc: "Less field welding means shorter project timelines on site." },
      { title: "NDT verified", desc: "Quality verified by sophisticated, state-of-the-art non-destructive testing." },
    ],
  ),
  uses_eyebrow: txt("Uses · eyebrow", "Uses"),
  uses_title: txt("Uses · title", "Where double jointing helps."),
  uses: rows(
    "Uses · list",
    { text: "Use" },
    [
      { text: "Long-distance water and hydrocarbon transmission lines" },
      { text: "Projects where field-joint count drives cost and schedule" },
      { text: "Remote sites with high transportation and handling costs" },
      { text: "Programmes demanding fast, reliable installation" },
    ],
    "table",
  ),
  projects_eyebrow: txt("Notable projects · eyebrow", "Notable Projects"),
  projects_title: txt("Notable projects · title", "Fewer joints, faster builds."),
  projects_label: txt("Notable projects · card label", "Application"),
  projects: rows(
    "Notable projects · cards",
    { client: "Title", scope: "Description" },
    [
      { client: "Water Transmission Programmes", scope: "Double-jointed pipe reducing field welds across long water mains." },
      { client: "Oil & Gas Operators", scope: "Extended joints supporting efficient pipeline installation." },
    ],
  ),
  specs_eyebrow: txt("Specifications · eyebrow", "Specifications"),
  specs_title: txt("Specifications · title", "Double jointing range."),
  specs: rows(
    "Specifications · table",
    { k: "Property", v: "Value" },
    [
      { k: "Outer diameter", v: "16 – 60 inches" },
      { k: "Wall thickness", v: "Up to 2 inches" },
      { k: "Jointed length", v: "Up to 26 metres" },
      { k: "Standard", v: "In line with API 5L" },
    ],
    "table",
  ),
}, {
  heading: "Double Jointing (DJ)",
  sub: "Merging individual pipe lengths into extended double-jointed pipes of up to 26 metres.",
  image: EP_MEDIA.doubleJointing,
});

/** /what-we-do/products-and-services/coating */
export const coating = defineSchema("what-we-do-products-and-services-coating", {
  hero_eyebrow: txt("Hero · eyebrow", "Products & Services"),
  hero_cta: txt("Hero · button label", "Request a quote"),
  hero_stats: rows(
    "Hero · stats",
    { value: "Value", label: "Label" },
    [
      { value: "4.5M m²", label: "Annual capacity" },
      { value: '2–120"', label: "Outside diameter" },
      { value: "26 m", label: "Max length" },
      { value: "6", label: "Coating systems" },
    ],
    "table",
  ),
  overview_eyebrow: txt("Overview · eyebrow", "Overview"),
  overview_title: txt("Overview · title", "Protection engineered to last."),
  overview_body: txt(
    "Overview · text",
    "East Pipes offers coating solutions to most international standards. Our plant is equipped with the latest manufacturing and testing technologies to ensure compliance with customers' specifications and requirements — with coated pipe deployed across a wide range of applications, including severe environmental conditions.",
  ),
  callout_value: txt("Overview · highlight value", "4.5M m² / year"),
  callout_label: txt("Overview · highlight label", "Annual coating capacity"),
  kpis: rows(
    "Overview · key figures",
    { value: "Value", unit: "Unit", label: "Label" },
    [
      { value: "2–120", unit: '"', label: "Outside diameter" },
      { value: "4.5", unit: "M m²", label: "Annual capacity" },
      { value: "26", unit: " m", label: "Max pipe length" },
    ],
    "table",
  ),
  systems_eyebrow: txt("Coating systems · eyebrow", "Coating Systems"),
  systems_title: txt("Coating systems · title", "Six systems for every environment."),
  systems_intro: txt(
    "Coating systems · intro",
    "From buried transmission lines to abrasive, high-temperature service — a coating engineered for the job.",
  ),
  systems: rows(
    "Coating systems · list (Standards / Service temperature columns appear in the comparison table once filled)",
    {
      code: "Code",
      name: "Name",
      desc: "Description",
      standards: "Standards (optional)",
      temperature: "Service temperature (optional)",
    },
    [
      { code: "3LPE", name: "3-Layer Polyethylene", desc: "Robust multi-layer protection for buried pipelines in demanding soils.", standards: "", temperature: "" },
      { code: "3LPP", name: "3-Layer Polypropylene", desc: "High-temperature resistance for elevated-temperature service.", standards: "", temperature: "" },
      { code: "FBE", name: "Fusion Bonded Epoxy", desc: "Single-layer corrosion protection with excellent adhesion.", standards: "", temperature: "" },
      { code: "DFBE", name: "Dual-Layer FBE", desc: "Added abrasion resistance for trenchless and harsh installs.", standards: "", temperature: "" },
      { code: "ARO", name: "Anti-Rust Outer", desc: "Protective outer layer guarding against surface corrosion.", standards: "", temperature: "" },
      { code: "Rough", name: "Rough Coating", desc: "Enhanced surface profile for concrete weight-coat adhesion.", standards: "", temperature: "" },
    ],
  ),
  uses_eyebrow: txt("Uses · eyebrow", "Uses"),
  uses_title: txt("Uses · title", "Where our coatings perform."),
  uses: rows(
    "Uses · list",
    { text: "Use" },
    [
      { text: "Buried oil & gas transmission pipelines" },
      { text: "Potable and bulk water networks" },
      { text: "Harsh, corrosive and high-temperature service" },
      { text: "Trenchless and abrasive installation environments" },
    ],
    "table",
  ),
  projects_eyebrow: txt("Notable projects · eyebrow", "Notable Projects"),
  projects_title: txt("Notable projects · title", "Protection at scale."),
  projects_label: txt("Notable projects · card label", "Client"),
  projects: rows(
    "Notable projects · cards",
    { client: "Title", scope: "Description" },
    [
      { client: "Saudi Aramco", scope: "3LPE/FBE-coated line pipe for sour and corrosive service." },
      { client: "SWCC", scope: "Coated large-diameter pipe for water transmission networks." },
    ],
  ),
  compare_eyebrow: txt("Comparison table · eyebrow", "Compare"),
  compare_title: txt("Comparison table · title", "Six systems at a glance."),
  compare_system: txt("Comparison table · column 1", "System"),
  compare_best: txt("Comparison table · column 2", "Best suited for"),
  compare_standards: txt("Comparison table · column 3", "Standards"),
  compare_temperature: txt("Comparison table · column 4", "Service temperature"),
  environment_eyebrow: txt("Environment · eyebrow", "Environment"),
  environment_title: txt("Environment · title", "Responsible coating operations."),
  environment: rows("Environment · points (section appears once filled)", { text: "Point" }, [], "table"),
  specs_eyebrow: txt("Specifications · eyebrow", "Specifications"),
  specs_title: txt("Specifications · title", "Coating range & standards."),
  specs: rows(
    "Specifications · table",
    { k: "Property", v: "Value" },
    [
      { k: "Outside diameter", v: "2 – 120 inches" },
      { k: "Annual capacity", v: "4.5 million square metres" },
      { k: "Maximum pipe length", v: "Up to 26 metres" },
      { k: "External coating", v: "3LPE, 3LPP, FBE (single & dual layer), ARO, Rough" },
      { k: "Standards", v: "Saudi Aramco, SWCC & most international standards" },
    ],
    "table",
  ),
}, {
  heading: "Pipe Coating",
  sub: "A full range of protective coatings for pipes of all sizes, including those for the harshest and most corrosive environments.",
  image: EP_MEDIA.coating,
});

/** /what-we-do/products-and-services/hsaw-pipes */
export const hsawPipes = defineSchema("what-we-do-products-and-services-hsaw-pipes", {
  hero_eyebrow: txt("Hero · eyebrow", "Products & Services"),
  hero_cta: txt("Hero · button label", "Request a quote"),
  hero_stats: rows(
    "Hero · stats",
    { value: "Value", label: "Label" },
    [
      { value: "500K MT", label: "Annual capacity" },
      { value: "4", label: "Production lines" },
      { value: '100"', label: "Max diameter" },
      { value: "X-80", label: "API 5L grade" },
    ],
    "table",
  ),
  overview_eyebrow: txt("Overview · eyebrow", "Overview"),
  overview_title: txt("Overview · title", "500,000 MT a year, across four lines."),
  overview_body: txt(
    "Overview · text",
    "The factory has an annual production capacity of 500,000 metric tons across four production lines capable of producing steel pipes for water, oil and gas applications, powered by state-of-the-art capabilities to meet our customers' expectations. East Pipes is American Petroleum Institute (API) approved to produce high-grade steel pipes.",
  ),
  callout_value: txt("Overview · highlight value", "500K MT / year"),
  callout_label: txt("Overview · highlight label", "Annual HSAW production capacity"),
  kpis: rows(
    "Overview · key figures",
    { value: "Value", unit: "Unit", label: "Label" },
    [
      { value: "20–100", unit: '"', label: "Outer diameter" },
      { value: "1", unit: '" max', label: "Wall thickness" },
      { value: "8–18", unit: " m", label: "Pipe length" },
      { value: "4", unit: " lines", label: "Production lines" },
    ],
    "table",
  ),
  apps_eyebrow: txt("Applications · eyebrow", "Applications"),
  apps_title: txt("Applications · title", "Built for the Kingdom's critical infrastructure."),
  apps: rows(
    "Applications · cards",
    { name: "Title", desc: "Description" },
    [
      { name: "Water", desc: "Potable water distribution and bulk transmission networks across the Kingdom." },
      { name: "Oil & Gas", desc: "High-pressure transmission pipelines up to API 5L grade X-80." },
      { name: "Industrial", desc: "Structural and process piping engineered to demanding project specifications." },
    ],
  ),
  handling_eyebrow: txt("Handling & installation · eyebrow", "Handling & Installation"),
  handling_title: txt("Handling & installation · title", "Getting the best from HSAW pipe."),
  handling: rows(
    "Handling & installation · cards (section appears once filled)",
    { title: "Title", text: "Text" },
    [],
  ),
  edge_image: img("HSAW edge · Image", EP_MEDIA.hsawAlt),
  edge_eyebrow: txt("HSAW edge · eyebrow", "The HSAW Edge"),
  edge_title: txt("HSAW edge · title", "Engineered to outperform."),
  edge_points: rows(
    "HSAW edge · advantages",
    { text: "Advantage" },
    [
      { text: "Dual overlapping inner and outer spiral welds that significantly enhance rigidity and pressure-bearing capacity." },
      { text: "Submerged arc welding process delivering superior impact toughness and structural integrity." },
      { text: "Flexible diameter production from a single strip width, reducing material waste." },
      { text: "Tight dimensional tolerances achieved without post-weld sizing or straightening." },
    ],
  ),
  specs_eyebrow: txt("Specifications · eyebrow", "Specifications"),
  specs_title: txt("Specifications · title", "Full HSAW range."),
  specs: rows(
    "Specifications · table",
    { k: "Property", v: "Value" },
    [
      { k: "Outer diameter", v: "20 – 100 inches" },
      { k: "Wall thickness", v: "Up to 25.4 mm (1 inch)" },
      { k: "Pipe length", v: "8 – 18 metres" },
      { k: "Annual capacity", v: "Up to 500,000 metric tons" },
      { k: "Grade", v: "API 5L up to X-80" },
    ],
    "table",
  ),
  standards_eyebrow: txt("Standards · eyebrow", "Standards"),
  standards_title: txt("Standards · title", "Certified & compliant."),
  standards: rows(
    "Standards · badges",
    { text: "Standard" },
    [
      { text: "API 5L (to X-80)" },
      { text: "API Spec Q1" },
      { text: "ASTM" },
      { text: "AWWA" },
      { text: "EN" },
      { text: "ISO" },
      { text: "Saudi Aramco" },
    ],
    "table",
  ),
  link_dj: txt("Links · Double Jointing button", "Double Jointing"),
  link_coating: txt("Links · Coating button", "Coating"),
}, {
  heading: "HSAW Pipes",
  sub: "Helical Submerged Arc Welded steel pipes for water, oil and gas — engineered to the world's most demanding standards.",
  image: EP_MEDIA.hsaw,
});

/** /what-we-do/products-and-services/ancillary-services */
export const ancillary = defineSchema("what-we-do-products-and-services-ancillary-services", {
  hero_eyebrow: txt("Hero · eyebrow", "Products & Services"),
  services: rows(
    "Services · Services [Service]",
    { image: sub.img("Image"), tag: "Tag", title: "Title", body: "Text" },
    [
      {
        image: EP_MEDIA.ancillary,
        tag: "Laboratory Services",
        title: "ISO 17025-certified testing.",
        body: "A fully equipped laboratory with ISO 17025 certification for pipe and coating. We provide testing services for product development and quality assurance, promoting confidence through rigorous conformity assessment of materials, dimensions and coating performance.",
      },
      {
        image: EP_MEDIA.techSupport,
        tag: "Technical Support",
        title: "Expertise on call.",
        body: "East Pipes has taken a leadership role in the pipes market by providing technical service support to customers through our qualified and experienced staff — from specification through to delivery, including API 5L X-80 grade.",
      },
      {
        image: EP_MEDIA.costSavings,
        tag: "Cost-Effective Solutions",
        title: "Competitive by design.",
        body: "Saving costs at East Pipes is based on two major components: the cost price of the pipe and overall operational effectiveness — making the production line as effective as possible while protecting quality and margin.",
      },
      {
        image: EP_MEDIA.whatWeDo1,
        tag: "Yard Management System",
        title: "Total visibility & control.",
        body: "East Pipes applies a sophisticated yard management system to gain visibility and control, manage network operations more efficiently, and collaborate effectively with trading partners for timely, accurate order fulfilment.",
      },
    ],
  ),
}, {
  heading: "Ancillary Services",
  sub: "Value-added services that complement our manufacturing and support customers from specification to delivery.",
  image: EP_MEDIA.ancillary,
});
