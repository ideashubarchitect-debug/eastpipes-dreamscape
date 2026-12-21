import { defineSchema, img, rows, sub, txt } from "@/lib/cms/define";
import { EP_MEDIA } from "@/lib/media";

/** /our-projects */
export const ourProjects = defineSchema(
  "our-projects",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Projects & Impact"),
    impact: rows(
      "Impact numbers · Numbers [Number]",
      { value: "Value", label: "Label" },
      [
        { value: "75+", label: "Projects completed" },
        { value: "2M+ MT", label: "HSAW pipe supplied" },
        { value: "16M+ m²", label: "Coating supplied" },
        { value: "50%+", label: "Saudi market share" },
      ],
      "table",
    ),
    cases_eyebrow: txt("Case studies · eyebrow", "Case Studies"),
    cases_title: txt("Case studies · title", "Landmark projects, delivered."),
    cases_intro: txt(
      "Case studies · intro",
      "A selection of the energy, water and infrastructure programmes we are proud to have supplied.",
    ),
    cases: rows(
      "Case studies · Case studies [Case study]",
      { image: sub.img("Image"), sector: "Sector", location: "Location", title: "Title", desc: "Description", metric: "Metric" },
      [
        {
          image: "asset:hero-facility.png",
          sector: "Water Transmission",
          location: "Kingdom of Saudi Arabia",
          title: "Potable water distribution networks",
          desc: "Large-diameter HSAW pipe supplying potable water distribution networks for the Saline Water Conversion Corporation (SWCC) and national water programmes.",
          metric: 'HSAW · up to 100" dia',
        },
        {
          image: "asset:spiral-mill.jpg",
          sector: "Oil & Gas",
          location: "Eastern Province, KSA",
          title: "Hydrocarbon transmission pipelines",
          desc: "High-pressure line pipe up to API 5L X-80 supplied to Saudi Aramco for oil and gas transmission across the Kingdom.",
          metric: "API 5L up to X-80",
        },
        {
          image: "asset:pipe-interior.jpg",
          sector: "Irrigation",
          location: "Kingdom of Saudi Arabia",
          title: "Irrigation infrastructure",
          desc: "Durable, coated pipe systems supporting large-scale irrigation and agricultural water networks in line with Vision 2030.",
          metric: "Coated HSAW",
        },
        {
          image: "asset:hero-banner.png",
          sector: "Coating",
          location: "Dammam, KSA",
          title: "Corrosion protection at scale",
          desc: "3LPE, 3LPP and FBE coating applied to pipe for harsh and corrosive service, with up to 4.5M m² of annual coating capacity.",
          metric: "4.5M m²/yr capacity",
        },
      ],
    ),
    cta_title: txt("Closing CTA · title", "Planning a project at scale?"),
    cta_body: txt(
      "Closing CTA · text",
      "Our engineering team partners with operators from concept to commissioning.",
    ),
    cta_button: txt("Closing CTA · button label", "Talk to our team"),
  },
  {
    heading: "Execution you can measure in kilometres.",
    sub: "Behind every statistic is critical infrastructure delivered on time, to specification, in some of the most demanding environments on earth.",
    image: "asset:welding-sparks.jpg",
  },
);

/** /our-projects/oil-and-gas */
export const oilAndGas = defineSchema(
  "our-projects-oil-and-gas",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Projects · Oil & Gas"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "X-80", label: "Max API 5L grade" },
        { value: '100"', label: "Max diameter" },
        { value: "API", label: "Approved manufacturer" },
        { value: "Aramco", label: "Trusted by" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "East Pipes supplies high-quality HSAW pipe to leading oil and gas organisations, supporting the transmission pipelines that move hydrocarbons safely across long distances.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "Our production capability extends to API 5L grade X-80 — among the highest available — and our status as an API-approved direct manufacturer makes us a preferred supplier for major clients including Saudi Aramco.",
    ),
    uses_eyebrow: txt("Uses · eyebrow", "Uses"),
    uses_title: txt("Uses · title", "Engineered for demanding service."),
    uses: rows(
      "Uses · list",
      { text: "Use" },
      [
        { text: "High-pressure hydrocarbon transmission pipelines" },
        { text: "Cross-country oil and gas networks" },
        { text: "Sour and corrosive service with protective coatings" },
        { text: "Gathering and export line pipe" },
      ],
      "table",
    ),
    capabilities: rows(
      "Capabilities · cards",
      { t: "Title", d: "Description" },
      [
        { t: "API 5L up to X-80", d: "Among the highest grades available for oil & gas service." },
        { t: "Sour-service ready", d: "3LPE, 3LPP and FBE coatings for corrosive environments." },
        { t: "API approved", d: "An API-approved direct manufacturer trusted by major operators." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story2),
    banner_eyebrow: txt("Banner · eyebrow", "Proven at Scale"),
    banner_title: txt("Banner · title", "Trusted by the largest operators."),
    banner_body: txt(
      "Banner · text",
      "An API-approved manufacturer able to fulfil large orders without subcontracting — the partner of choice for critical energy infrastructure.",
    ),
    projects_eyebrow: txt("Notable projects · eyebrow", "Notable Projects"),
    projects_title: txt("Notable projects · title", "Where our pipe performs."),
    projects_label: txt("Notable projects · card label", "Client"),
    projects: rows(
      "Notable projects · cards",
      { client: "Title", scope: "Description", metric: "Metric" },
      [
        { client: "Saudi Aramco", scope: "API 5L line pipe for oil & gas transmission across the Kingdom.", metric: "Up to X-80" },
        { client: "Regional Operators", scope: "Heavy-wall HSAW line pipe for high-pressure transmission.", metric: '20–100" dia' },
        { client: "Energy Infrastructure", scope: "Coated pipe engineered for demanding, long-distance service.", metric: "3LPE / FBE" },
      ],
    ),
    link_hsaw: txt("Buttons · HSAW specifications", "HSAW pipe specifications"),
    link_other: txt("Buttons · Potable water projects", "Potable water projects"),
  },
  {
    heading: "Pipe that moves the Kingdom's energy.",
    sub: "High-pressure HSAW line pipe up to API 5L grade X-80, engineered for the most demanding hydrocarbon transmission projects.",
    image: EP_MEDIA.whatWeDo1,
  },
);

/** /our-projects/potable-water */
export const potableWater = defineSchema(
  "our-projects-potable-water",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Projects · Potable Water"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: '100"', label: "Max diameter" },
        { value: "SWCC", label: "Trusted by" },
        { value: "26 m", label: "Double-jointed" },
        { value: "Vision 2030", label: "Aligned" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "In alignment with Vision 2030, East Pipes plays a key role in supplying high-quality HSAW pipe for potable water distribution networks and irrigation systems across the Kingdom.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "Key clients include the Saline Water Conversion Corporation (SWCC), among other leading organisations in the water sector — supporting the Kingdom's water-security ambitions with reliable, certified pipe.",
    ),
    uses_eyebrow: txt("Uses · eyebrow", "Uses"),
    uses_title: txt("Uses · title", "Built for water security."),
    uses: rows(
      "Uses · list",
      { text: "Use" },
      [
        { text: "Potable water distribution networks" },
        { text: "Bulk and strategic water transmission" },
        { text: "Irrigation and agricultural water systems" },
        { text: "Desalinated water conveyance" },
      ],
      "table",
    ),
    capabilities: rows(
      "Capabilities · cards",
      { t: "Title", d: "Description" },
      [
        { t: 'Up to 100" diameter', d: "Large-diameter HSAW for bulk water transmission." },
        { t: "Certified coatings", d: "Cement-compatible and protective coatings to SWCC standards." },
        { t: "Double jointing", d: "Joints up to 26 m to cut field welds and speed installation." },
      ],
    ),
    banner_image: img("Banner · Background image", EP_MEDIA.story1),
    banner_eyebrow: txt("Banner · eyebrow", "National Impact"),
    banner_title: txt("Banner · title", "Water security, engineered."),
    banner_body: txt(
      "Banner · text",
      "From desalination plants to communities — our pipe forms the arteries of the Kingdom's strategic water networks.",
    ),
    projects_eyebrow: txt("Notable projects · eyebrow", "Notable Projects"),
    projects_title: txt("Notable projects · title", "Where our pipe performs."),
    projects_label: txt("Notable projects · card label", "Client"),
    projects: rows(
      "Notable projects · cards",
      { client: "Title", scope: "Description", metric: "Metric" },
      [
        { client: "Saline Water Conversion Corporation (SWCC)", scope: "Large-diameter HSAW pipe for potable water transmission networks.", metric: 'Up to 100" dia' },
        { client: "National Water Programmes", scope: "Coated pipe supporting the Kingdom's water-security agenda.", metric: "Vision 2030" },
        { client: "Irrigation Infrastructure", scope: "Durable pipe systems for large-scale agricultural water networks.", metric: "Coated HSAW" },
      ],
    ),
    link_hsaw: txt("Buttons · HSAW specifications", "HSAW pipe specifications"),
    link_other: txt("Buttons · Oil & gas projects", "Oil & gas projects"),
  },
  {
    heading: "Carrying water to communities.",
    sub: "Large-diameter HSAW pipe for the strategic water networks and irrigation systems that serve the Kingdom.",
    image: EP_MEDIA.glance2,
  },
);
