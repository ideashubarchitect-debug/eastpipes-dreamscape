import { defineSchema, img, plain, rows, sub, txt } from "@/lib/cms/define";
import { CEO, EP_MEDIA } from "@/lib/media";

const CDN = "https://www.eastpipes.com/wp-content/uploads";

/** /our-story/at-a-glance */
export const atAGlance = defineSchema(
  "our-story-at-a-glance",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Story"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "2010", label: "Established" },
        { value: "500K MT", label: "Annual capacity" },
        { value: "223K m²", label: "Campus" },
        { value: "50%+", label: "Saudi market share" },
      ],
      "table",
    ),
    who_eyebrow: txt("Who we are · eyebrow", "Who We Are"),
    who_title: txt("Who we are · title", "Integrated pipe solutions from a single facility."),
    who_image: img("Who we are · Image", EP_MEDIA.glance2),
    who_body: txt(
      "Who we are · text",
      "With over a decade of engineering excellence and a production capacity of up to 500,000 metric tons per annum, East Pipes is one of the largest and most fully integrated pipe manufacturers in the region. Our 223,000 m² campus houses three core production units, enabling comprehensive end-to-end piping solutions.",
    ),
    numbers_eyebrow: txt("Numbers · eyebrow", "By the Numbers"),
    numbers_title: txt("Numbers · title", "Scale & track record."),
    numbers: rows(
      "Numbers · facts",
      { value: "Value", label: "Label" },
      [
        { value: "2010", label: "Established" },
        { value: "500K MT", label: "Annual capacity" },
        { value: "223K m²", label: "Manufacturing campus" },
        { value: "50%+", label: "Saudi market share" },
        { value: "75+", label: "Projects completed" },
        { value: "480+", label: "Skilled workforce" },
        { value: "2M+ MT", label: "HSAW pipe supplied" },
        { value: "16M+ m²", label: "Coating supplied" },
      ],
      "table",
    ),
    units_eyebrow: txt("Core units · eyebrow", "Three Core Units"),
    units_title: txt("Core units · title", "One integrated campus."),
    units: rows(
      "Core units · cards",
      { name: "Title", desc: "Description" },
      [
        { name: "HSAW Pipe Manufacturing", desc: "Four high-capacity lines producing up to 500,000 MT/year." },
        { name: "Double Jointing", desc: "Extended double-jointed pipes of up to 26 metres." },
        { name: "Pipe Coating", desc: "Up to 4.5M m²/year of protective coatings." },
      ],
    ),
    location_title: txt("Location banner · title", "Strategically located for the world."),
    location_body: txt(
      "Location banner · text",
      "Near King Abdulaziz Port in Dammam and Jubail Commercial Port — giving us exceptional logistical access to customers, suppliers and export routes across the region and beyond.",
    ),
  },
  {
    heading: "At a Glance",
    sub: "A state-of-the-art manufacturer of Helical Submerged Arc Welded (HSAW) pipes, founded in 2010 in the Second Industrial City of Dammam, Kingdom of Saudi Arabia.",
    image: EP_MEDIA.glance1,
  },
);

/** /our-story/ceo-message */
export const ceoMessage = defineSchema(
  "our-story-ceo-message",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Story"),
    quote: txt(
      "Opening quote · Quote",
      "“Since its inception in 2010, East Pipes has adopted a customer-centric model to become the preferred pipe solutions supplier in the Kingdom and the wider region.”",
    ),
    ceo_photo: img("CEO · Photo", EP_MEDIA.ceo),
    ceo_name: txt("CEO · name", CEO.name),
    ceo_role: txt("CEO · role", CEO.role),
    ceo_note: txt("CEO · recognition line", CEO.recognition),
    ceo_note_url: plain("CEO · recognition link (URL)", CEO.recognitionUrl),
    ceo_org: txt("CEO · organisation line", "East Pipes Integrated Company"),
    paragraphs: rows(
      "Message · Paragraphs (the last one is shown larger) [Paragraph]",
      { text: "Paragraph" },
      [
        { text: "Today's world is fast-paced and rapidly evolving. The Kingdom's market continues to transform in response to national initiatives under Vision 2030, as well as new infrastructure growth opportunities and advanced manufacturing trends that place innovation, excellence and sustainability at the forefront." },
        { text: "For a business to thrive in an increasingly competitive landscape, it must learn to capitalise on these opportunities. Since its inception in 2010, East Pipes has adopted a customer-centric model to become the preferred pipe solutions supplier in the Kingdom and the wider region." },
        { text: "Today, we are one of the largest fully integrated manufacturers of HSAW pipes in the region, holding a market share of over 50% in Saudi Arabia over the past three years. We take pride in our state-of-the-art facilities, robust corporate governance, strong delivery track record and experienced workforce." },
        { text: "As a responsible and ethical business, we are committed to protecting the environment, ensuring a safe and healthy workplace for our people, and contributing meaningfully to the communities in which we operate." },
        { text: "Building on our success, we look forward to opening a new chapter of growth — one defined by continued manufacturing excellence, sustainable long-term shareholder returns, and expanding our footprint across new markets." },
      ],
    ),
    proof_eyebrow: txt("Proof points · eyebrow", "A New Chapter of Growth"),
    proof_title: txt("Proof points · title", "Backed by scale and a record of delivery."),
    proof_stats: rows(
      "Proof points · stats",
      { value: "Value", label: "Label" },
      [
        { value: "2010", label: "Founded in Dammam" },
        { value: "50%+", label: "Saudi market share" },
        { value: "500K MT", label: "Annual capacity" },
        { value: "480+", label: "Skilled workforce" },
      ],
      "table",
    ),
    proof_button: txt("Proof points · button label", "Explore our strategy"),
  },
  { heading: "Message from the CEO", sub: "", image: EP_MEDIA.glance1 },
);

/** /our-story/mission-and-vision */
export const missionVision = defineSchema(
  "our-story-mission-and-vision",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Story"),
    vision_label: txt("Vision · label", "Our Vision"),
    vision_text: txt(
      "Vision · text",
      "To become a global leader in pipe manufacturing technology — recognised among the world's foremost manufacturing companies for our quality, reliability and innovation.",
    ),
    mission_label: txt("Mission · label", "Our Mission"),
    mission_text: txt(
      "Mission · text",
      "To invest our expertise and capabilities to provide customers with a wide selection of premium products, best-in-class service, and integrated piping solutions that consistently exceed expectations.",
    ),
    values_eyebrow: txt("Values · eyebrow", "Our Values"),
    values_title: txt("Values · title", "What we stand for."),
    values: rows(
      "Values · cards",
      { t: "Title", d: "Description" },
      [
        { t: "Accountability", d: "We take ownership of our commitments and deliver on our promises." },
        { t: "Integrity", d: "We uphold the highest ethical standards in all our business dealings." },
        { t: "Excellence", d: "We pursue quality and continuous improvement in everything we do." },
        { t: "Leadership", d: "We set the standard in pipe manufacturing and industry best practice." },
        { t: "Teamwork", d: "We collaborate to achieve shared goals and deliver for our customers." },
        { t: "Diversity", d: "We value and respect our people's diverse backgrounds and perspectives." },
      ],
    ),
  },
  { heading: "Mission, Vision & Values", sub: "", image: "asset:lab-quality.jpg" },
);

/** /our-story/our-milestone */
export const milestones = defineSchema(
  "our-story-our-milestone",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Story"),
    journey_eyebrow: txt("Timeline · eyebrow", "Our Journey"),
    journey_title: txt("Timeline · title", "Milestones that define us."),
    journey: rows(
      "Timeline · milestones",
      { year: "Year", text: "Text" },
      [
        { year: "2010", text: "Established as Welspun Middle East Pipes LLC — three spiral pipe lines commissioned." },
        { year: "2011", text: "Three additional spiral pipe plants installed; pipe coating plant commissioned." },
        { year: "2014", text: "Double Jointing plant installed, expanding end-to-end solution capabilities." },
        { year: "2019", text: "Fourth spiral mill commissioned; annual capacity expanded from 350,000 to 500,000 metric tons." },
        { year: "2020", text: "Rebranded as East Pipes Integrated Company for Industry; converted to a Closed Joint Stock Company." },
        { year: "2025", text: "Initiated Board of Directors nominations for the 2025–2029 term following public listing on Tadawul." },
      ],
    ),
  },
  {
    heading: "Our Milestone",
    sub: "From our founding in 2010 to becoming a publicly listed regional leader.",
    image: "asset:spiral-mill.jpg",
  },
);

/** /our-story/our-strategy */
export const strategy = defineSchema(
  "our-story-our-strategy",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Our Story"),
    approach_eyebrow: txt("Approach · eyebrow", "The Approach"),
    approach_title: txt("Approach · title", "Built to be the preferred supplier in the region."),
    approach_intro: txt(
      "Approach · intro",
      "East Pipes' strategy rests on maintaining its competitive features — manufacturing capacity, business development and price competitiveness — through the following pillars.",
    ),
    pillars: rows(
      "Approach · Strategy pillars [Pillar]",
      { tag: "Tag", title: "Title", body: "Text" },
      [
        {
          tag: "Plants",
          title: "Investing in manufacturing capacity.",
          body: "East Pipes regularly invests in its integrated capabilities — pipe manufacturing, double jointing and coating — to deliver complete pipe solutions. In 2019 we expanded annual capacity from 350,000 to 500,000 metric tons, working with leading OEMs and installing the latest machinery, including digital X-ray inspection and advanced welding systems with automatic seam control.",
        },
        {
          tag: "Processes",
          title: "Documented, audited, ERP-linked.",
          body: "Comprehensive production procedures are regularly reviewed and audited to improve safety, productivity and efficiency. Each function is well defined, documented and integrated into our SAP ERP system, with clearly defined KPIs monitored on an ongoing basis — driving the highest standards in steel yield, coating consumption, plant operation and safety.",
        },
        {
          tag: "People",
          title: "A highly qualified workforce.",
          body: "Our people are central to our success. East Pipes trains employees regularly — internally and through external providers — to enhance skills and keep pace with the latest engineering developments. Training is tracked through our Human Resources department, aligned to both functional needs and individual development goals.",
        },
      ],
    ),
    quality_eyebrow: txt("Quality foundation · eyebrow", "Quality Foundation"),
    quality_title: txt("Quality foundation · title", "Certified to international standards."),
    quality_intro: txt(
      "Quality foundation · intro",
      "Our factories hold an extensive portfolio of certifications that demand the highest degree of manufacturing capability and process control.",
    ),
    certs: rows(
      "Quality foundation · certifications",
      { text: "Certification" },
      [
        { text: "API 5L" },
        { text: "API Spec Q1" },
        { text: "ISO 9001:2015" },
        { text: "ISO 45001:2018" },
        { text: "ISO 14001:2015" },
        { text: "ISO/IEC 17025:2017" },
      ],
      "table",
    ),
    button: txt("Quality foundation · Button label", "Company governance"),
  },
  {
    heading: "Our Strategy",
    sub: "Preserving and strengthening our competitive advantage through manufacturing leadership, disciplined cost management and proactive business development.",
    image: EP_MEDIA.whatWeDo1,
  },
);

/** /our-story/company-governance */
export const governance = defineSchema(
  "our-story-company-governance",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Governance"),
    trust: rows(
      "Trust strip · Items (icons stay with each position) [Item]",
      { text: "Text" },
      [
        { text: "Listed on Tadawul (1321)" },
        { text: "API-approved manufacturer" },
        { text: "ISO 9001 · 45001 · 14001 certified" },
        { text: "Board term 2025–2029" },
      ],
      "table",
    ),
    leadership_eyebrow: txt("Leadership · eyebrow", "Leadership"),
    leadership_title: txt("Leadership · title", "Experienced stewardship."),
    leadership_intro: txt(
      "Leadership · intro",
      "Our board and executive team bring deep industrial, financial and capital-markets expertise.",
    ),
    leadership: rows(
      "Leadership · cards",
      { name: "Title", role: "Role", initials: "Initials" },
      [
        { name: "Chairman of the Board", role: "Non-Executive Chairman", initials: "CB" },
        { name: "Chief Executive Officer", role: "Executive Director", initials: "CE" },
        { name: "Chief Financial Officer", role: "Executive Management", initials: "CF" },
        { name: "Chief Operating Officer", role: "Executive Management", initials: "CO" },
      ],
    ),
    committees_eyebrow: txt("Committees · eyebrow", "Board Committees"),
    committees_title: txt("Committees · title", "Structured oversight."),
    committees: rows(
      "Committees · cards",
      { name: "Title", desc: "Description" },
      [
        { name: "Audit Committee", desc: "Oversight of financial reporting, internal controls and external audit." },
        { name: "Nomination & Remuneration", desc: "Board composition, succession and executive compensation policy." },
        { name: "Risk Committee", desc: "Enterprise risk framework, compliance and cybersecurity posture." },
      ],
    ),
    certs_eyebrow: txt("Certifications · eyebrow", "Compliance & Certifications"),
    certs_title: txt("Certifications · title", "Audited, certified, accountable."),
    certs_intro: txt(
      "Certifications · intro",
      "Our quality, environmental and safety systems are independently certified to international standards.",
    ),
    certs: rows(
      "Certifications · cards",
      { code: "Code", label: "Description" },
      [
        { code: "API 5L", label: "Line pipe standard" },
        { code: "API Spec Q1", label: "Quality management systems" },
        { code: "ISO 9001:2015", label: "Quality management" },
        { code: "ISO 45001:2018", label: "Occupational health & safety" },
        { code: "ISO 14001:2015", label: "Environmental management" },
        { code: "ISO/IEC 17025:2017", label: "Laboratory testing competence" },
      ],
      "table",
    ),
    esg_eyebrow: txt("ESG · eyebrow", "ESG Commitments"),
    esg_title: txt("ESG · title", "Building responsibly, for the long term."),
    esg: rows(
      "ESG · Pillars (one point per line) [Pillar]",
      { letter: "Letter", title: "Title", points: "Points (one per line)" },
      [
        { letter: "E", title: "Environment", points: "Emissions reduction roadmap\nWater recycling & efficiency\nResponsible steel sourcing" },
        { letter: "S", title: "Social", points: "Saudization & local talent\nWorld-class HSE record\nCommunity investment" },
        { letter: "G", title: "Governance", points: "Independent board majority\nTransparent disclosure\nRobust risk controls" },
      ],
    ),
    esg_button: txt("ESG · button label", "Explore our sustainability strategy"),
  },
  {
    heading: "Institutional-grade trust, by design.",
    sub: "As a publicly listed company, accountability and transparency are built into how we operate — from boardroom to shop floor.",
    image: "asset:facility-flag.jpg",
  },
);

/** /our-story/leadership/bod */
export const boardOfDirectors = defineSchema(
  "our-story-leadership-bod",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Leadership · Board of Directors"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "8", label: "Board members" },
        { value: "2025–2029", label: "Board term" },
        { value: "Independent", label: "Director representation" },
        { value: "Tadawul 1321", label: "Publicly listed" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "Our Board brings together deep industrial, financial and capital-markets expertise to guide East Pipes with discipline, independence and a long-term view.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "As a publicly listed company, robust corporate governance is central to how we operate. The Board sets strategy, oversees performance and risk, and safeguards the interests of all shareholders through its committees and a clear separation of responsibilities.",
    ),
    members_eyebrow: txt("Members · eyebrow", "Meet the Board"),
    members_title: txt("Members · title", "The Board of Directors."),
    members: rows(
      "Members · Board members [Member]",
      { img: sub.img("Photo"), name: "Name", role: "Role", tag: "Tag" },
      [
        { name: "Vipul Shiv Sahai Mathur", role: "Chairman", tag: "Non-Executive", img: `${CDN}/2025/11/vipul.webp` },
        { name: "Yazeed Abdulrahman Nasser Altoaimi", role: "Vice Chairman", tag: "Non-Executive", img: `${CDN}/2025/11/yazed.webp` },
        { name: "Fahad Mohammed Saleh Al-Hammadi", role: "Board Member", tag: "Non-Executive", img: `${CDN}/2025/11/fahad-267x300.webp` },
        { name: "Aziz Mohammed Mubarak Alqahtani", role: "Board Member", tag: "Non-Executive", img: `${CDN}/2025/11/aziz-267x300.webp` },
        { name: "Walid Abdullah Suliman Al-Zakri", role: "Board Member", tag: "Independent", img: `${CDN}/2025/11/walid-267x300.webp` },
        { name: "Faris Abdulrahman Ibrahim Alfaris", role: "Board Member", tag: "Non-Executive", img: `${CDN}/2025/11/faris-261x300.webp` },
        { name: "Suhail Amin Nathani", role: "Board Member", tag: "Non-Executive", img: `${CDN}/2025/11/suhail-267x300.webp` },
        { name: "Viswanathan Hariharan Kollengode", role: "Board Member", tag: "Non-Executive", img: `${CDN}/2025/11/khv-267x300.webp` },
      ],
    ),
    gov_image: img("Governance banner · Background image", EP_MEDIA.story2),
    gov_eyebrow: txt("Governance banner · eyebrow", "Corporate Governance"),
    gov_title: txt("Governance banner · title", "Governance that earns confidence."),
    gov_body: txt(
      "Governance banner · text",
      "A framework of board committees, transparent disclosure and disciplined oversight — the foundation of a trusted, listed enterprise.",
    ),
    gov_button: txt("Governance banner · button label", "Company governance"),
    committees_eyebrow: txt("Committees · eyebrow", "Board Committees"),
    committees_title: txt("Committees · title", "Structured oversight."),
    committees: rows(
      "Committees · cards",
      { name: "Title", desc: "Description" },
      [
        { name: "Audit Committee", desc: "Oversight of financial reporting, internal controls, audit and compliance." },
        { name: "Nomination & Remuneration", desc: "Board composition, succession planning and executive compensation policy." },
        { name: "Risk Committee", desc: "Enterprise risk framework, governance and the company's risk appetite." },
      ],
    ),
    principles_eyebrow: txt("Principles · eyebrow", "How the Board Works"),
    principles_title: txt("Principles · title", "Principles of good governance."),
    principles: rows(
      "Principles · items",
      { k: "Title", v: "Description" },
      [
        { k: "Independent voice", v: "Independent directors safeguarding the interests of all shareholders." },
        { k: "Clear separation", v: "A non-executive Chairman, distinct from executive management." },
        { k: "Defined mandate", v: "A board term of 2025–2029 following the company's public listing." },
        { k: "Transparent disclosure", v: "Governance aligned with the standards expected of a listed company." },
      ],
    ),
    link_exec: txt("Buttons · Executive leadership", "Executive leadership"),
    link_ir: txt("Buttons · Investor relations", "Investor relations"),
  },
  {
    heading: "Stewardship you can trust.",
    sub: "An experienced board guiding East Pipes through its 2025–2029 term following the company's public listing on the Saudi Exchange.",
    image: EP_MEDIA.glance1,
  },
);

/** /our-story/leadership/executive-leadership */
export const executiveLeadership = defineSchema(
  "our-story-leadership-executive-leadership",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Leadership · Executive Team"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "500K MT", label: "Annual capacity led" },
        { value: "480+", label: "Workforce" },
        { value: "3", label: "Production units" },
        { value: "ISO 17025", label: "Certified lab" },
      ],
      "table",
    ),
    lede_main: txt(
      "Intro · main",
      "Our executive team brings decades of combined experience across manufacturing, quality, supply chain and finance — driving performance every single day.",
    ),
    lede_secondary: txt(
      "Intro · secondary",
      "From the shop floor to the boardroom, our leaders are united by a customer-centric model and a commitment to operational excellence, safety and sustainable growth.",
    ),
    team_eyebrow: txt("Team · eyebrow", "Meet the Team"),
    team_title: txt("Team · title", "Executive Leadership."),
    team: rows(
      "Team · Team members (the note and its link are optional) [Team member]",
      { img: sub.img("Photo"), name: "Name", role: "Role", note: "Note (optional)", note_url: sub.plain("Note link (optional)") },
      [
        { name: CEO.name, role: CEO.role, img: `${CDN}/2025/11/Darweesh-1.webp`, note: CEO.recognition, note_url: CEO.recognitionUrl },
        { name: "Mr. Sanjay K Shrivastava", role: "VP Operation", img: `${CDN}/2021/12/01-2Sanjay-Shrivastava-VP-Operations-1024x1024.jpg`, note: "", note_url: "" },
        { name: "Mr. Khalid Babakri", role: "VP QHSE", img: `${CDN}/2021/12/01-2Khalid-Babakri-VP-QHSE-400x400.jpg`, note: "", note_url: "" },
        { name: "Mr. Yashwant Kr. Gautam", role: "GM Coating", img: `${CDN}/2021/12/01-2-Yashwant-Gautam-Coating-Plant-GM-400x400.jpg`, note: "", note_url: "" },
        { name: "Mr. Abdullah Abusharifa", role: "Head HCGA", img: `${CDN}/2021/12/01-Abdullah-Abu-Sharifa-HCGA-Head-400x400.jpg`, note: "", note_url: "" },
        { name: "Mr. Santosh Dhimate", role: "Head SCM", img: `${CDN}/2021/12/01-2-Santosh-Dhimate-Supply-Chain-Head-400x400.jpg`, note: "", note_url: "" },
      ],
    ),
    op_image: img("Operations banner · Background image", EP_MEDIA.whatWeDo1),
    op_eyebrow: txt("Operations banner · eyebrow", "How We Operate"),
    op_title: txt("Operations banner · title", "Strategy, executed daily."),
    op_body: txt(
      "Operations banner · text",
      "Documented processes, SAP ERP integration and clear KPIs translate ambition into consistent, world-class output.",
    ),
    focus_eyebrow: txt("Leadership focus · eyebrow", "Leadership Focus"),
    focus_title: txt("Leadership focus · title", "Where our leaders drive value."),
    focus: rows(
      "Leadership focus · cards",
      { k: "Title", v: "Description" },
      [
        { k: "Operational excellence", v: "Running four production lines and integrated double-jointing and coating at world-class standards." },
        { k: "Quality, health & safety", v: "An uncompromising QHSE culture across every process and site." },
        { k: "Reliable supply chain", v: "Disciplined procurement and a yard management system for on-time delivery." },
        { k: "People & capability", v: "Developing a 480-strong workforce through continuous training." },
      ],
    ),
    button: txt("Leadership focus · Button label", "Meet the Board of Directors"),
  },
  {
    heading: "Leading day-to-day excellence.",
    sub: "An experienced management team translating strategy into manufacturing excellence, quality and growth.",
    image: EP_MEDIA.glance2,
  },
);
