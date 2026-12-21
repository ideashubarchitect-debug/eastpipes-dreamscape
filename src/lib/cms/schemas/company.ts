import { defineSchema, plain, rows, sub, txt } from "@/lib/cms/define";
import { EP_MEDIA } from "@/lib/media";

/** /contact */
export const contact = defineSchema(
  "contact",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Contact Us"),
    call_title: txt("Call card · title", "Call us"),
    phones: rows(
      "Call card · phone numbers",
      { text: sub.plain("Phone number") },
      [{ text: "+966 13 8616801" }, { text: "+966 13 8616808" }],
      "table",
    ),
    email_title: txt("Email card · title", "Email us"),
    emails: rows(
      "Email card · addresses",
      { text: sub.plain("Email address") },
      [{ text: "sales@eastpipes.com" }, { text: "info@eastpipes.com" }],
      "table",
    ),
    visit_title: txt("Visit card · title", "Visit us"),
    visit_address: txt(
      "Visit card · address (one line per row)",
      "P.O. Box 12943, Postal Code 31483\nStreet No 89, 2nd Industrial City\nDammam, Kingdom of Saudi Arabia",
    ),
    dept_eyebrow: txt("Departments · eyebrow", "Department-wise Email"),
    dept_title: txt("Departments · title", "Reach the right team."),
    departments: rows(
      "Departments · list",
      { dept: "Department", email: sub.plain("Email") },
      [
        { dept: "Sales & Enquiries", email: "sales@eastpipes.com" },
        { dept: "General Information", email: "info@eastpipes.com" },
        { dept: "Investor Relations", email: "IR@eastpipes.com" },
        { dept: "Careers", email: "careers@eastpipes.com" },
      ],
      "table",
    ),
    social_eyebrow: txt("Logistics & social · eyebrow", "Logistics & Social"),
    social_title: txt("Logistics & social · title", "Find & follow us."),
    logistics_text: txt(
      "Logistics & social · text",
      "Near King Abdulaziz Port (Dammam) & Jubail Commercial Port — excellent access to regional and export routes.",
    ),
    locations_eyebrow: txt("Locations · eyebrow", "Our Locations"),
    locations_title: txt("Locations · title", "Find us on the map."),
    locations_intro: txt(
      "Locations · intro",
      "Our head office and manufacturing plants in Dammam. Select any location to open it directly in Google Maps.",
    ),
    locations_cta: txt("Locations · card link", "Open in Google Maps"),
    form_title: txt("Message form · title", "Send us a message"),
    ph_name: txt("Message form · name placeholder", "Full name"),
    ph_email: txt("Message form · email placeholder", "Email"),
    ph_company: txt("Message form · company placeholder", "Company / organisation"),
    ph_message: txt("Message form · message placeholder", "How can we help?"),
    submit: txt("Message form · button", "Send message"),
    submitted: txt("Message form · button after sending", "Thank you — we'll be in touch"),
    submitted_note: txt(
      "Message form · note after sending",
      "Demo form — connect to your CRM or email service to receive submissions.",
    ),
    map_cta: txt("Locations · Head office map link", "Open Head Office in Google Maps"),
  },
  {
    heading: "Let's build together.",
    sub: "Whether it's a project enquiry, a partnership or an investor question, our team is ready to help.",
    image: EP_MEDIA.glance1,
  },
);

/** /career */
export const career = defineSchema(
  "career",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Careers"),
    intro: txt(
      "Introduction · Paragraph",
      "East Pipes invests in its people through continuous training, a strong safety culture and clear development pathways. We bring together engineers, operators and specialists who take pride in manufacturing excellence.",
    ),
    benefits: rows(
      "Introduction · Benefit cards [Benefit]",
      { t: "Title", d: "Description" },
      [
        { t: "Training & development", d: "Regular internal and external programmes to grow your technical and professional skills." },
        { t: "World-class safety", d: "An uncompromising commitment to a safe and healthy workplace for everyone." },
        { t: "Diverse team", d: "A workforce of 480+ professionals from diverse backgrounds and disciplines." },
        { t: "Purposeful work", d: "Build the infrastructure that powers the Kingdom's water, oil and gas." },
      ],
    ),
    form_eyebrow: txt("Application form · eyebrow", "Job Application Form"),
    form_title: txt("Application form · title", "Apply to join East Pipes."),
    form_intro: txt(
      "Application form · intro",
      "Complete the form below and attach your CV. Our HR team reviews every application and will be in touch about suitable openings.",
    ),
    h_personal: txt("Form · section heading 1", "Personal details"),
    l_first_name: txt("Form · First name label", "First name"),
    l_father_name: txt("Form · Father name label", "Father name"),
    l_last_name: txt("Form · Last name label", "Last name"),
    l_dob: txt("Form · Date of birth label", "Date of birth"),
    l_nationality: txt("Form · Nationality label", "Nationality"),
    p_nationality: txt("Form · Nationality placeholder", "Select nationality"),
    l_gender: txt("Form · Gender label", "Gender"),
    p_gender: txt("Form · Gender placeholder", "Select gender"),
    o_male: txt("Form · Gender option 1", "Male"),
    o_female: txt("Form · Gender option 2", "Female"),
    l_phone: txt("Form · Phone label", "Phone number"),
    l_email: txt("Form · Email label", "Email address"),
    l_location: txt("Form · Location label", "Current location"),
    h_education: txt("Form · section heading 2", "Education"),
    l_qualification: txt("Form · Qualification label", "Highest qualification"),
    p_qualification: txt("Form · Qualification placeholder", "Select qualification"),
    l_university: txt("Form · University label", "University / College name"),
    l_major: txt("Form · Major label", "Degree / Major"),
    l_grad_year: txt("Form · Graduation year label", "Graduation year"),
    h_employment: txt("Form · section heading 3", "Employment history"),
    l_company: txt("Form · Company label", "Current company"),
    l_job_title: txt("Form · Job title label", "Job title"),
    l_experience: txt("Form · Experience label", "Years of experience"),
    l_notice: txt("Form · Notice period label", "Notice period"),
    l_salary: txt("Form · Salary label", "Current salary"),
    l_optional: txt("Form · “optional” tag", "(optional)"),
    h_cv: txt("Form · section heading 4", "Upload CV"),
    cv_text: txt("Form · CV upload text", "Attach your CV (PDF, DOC or DOCX)"),
    submit: txt("Form · submit button", "Submit application"),
    submitted: txt("Form · button after submitting", "Application submitted — thank you"),
    submitted_note: txt(
      "Form · note after submitting",
      "Thank you for applying. Our HR team will review your details and contact you if there's a match.",
    ),
    nationalities: rows(
      "Form options · Nationality options [Country]",
      { text: "Country" },
      [
        { text: "Saudi Arabia" },
        { text: "Bahrain" },
        { text: "Kuwait" },
        { text: "Oman" },
        { text: "Qatar" },
        { text: "United Arab Emirates" },
        { text: "Egypt" },
        { text: "Jordan" },
        { text: "India" },
        { text: "Pakistan" },
        { text: "Philippines" },
        { text: "United Kingdom" },
        { text: "United States" },
        { text: "Other" },
      ],
      "table",
    ),
    qualifications: rows(
      "Form options · Qualification options [Qualification]",
      { text: "Qualification" },
      [
        { text: "High School" },
        { text: "Diploma" },
        { text: "Bachelor's" },
        { text: "Master's" },
        { text: "PhD" },
      ],
      "table",
    ),
  },
  {
    heading: "Build your career with us",
    sub: "Our people are our greatest asset. Join a team engineering the arteries of the Kingdom's growth.",
    image: "asset:welding-sparks.jpg",
  },
);

/** /get-quote */
export const getQuote = defineSchema(
  "get-quote",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Get a Quote"),
    intro_eyebrow: txt("Intro · eyebrow", "Project Enquiry"),
    intro_title: txt("Intro · title", "Let's scope your requirement."),
    intro_body: txt(
      "Intro · text",
      "Share your specification — diameter, wall thickness, grade, coating and quantity — and we'll prepare a tailored quote.",
    ),
    ph_name: txt("Form · name placeholder", "Full name"),
    ph_email: txt("Form · email placeholder", "Email"),
    ph_company: txt("Form · company placeholder", "Company"),
    ph_product: txt("Form · product dropdown placeholder", "Product / service"),
    products: rows(
      "Form · product options",
      { text: "Product / service" },
      [
        { text: "HSAW Pipes" },
        { text: "Double Jointing" },
        { text: "Coating" },
        { text: "Ancillary Services" },
      ],
      "table",
    ),
    ph_details: txt("Form · details placeholder", "Project details & specifications"),
    submit: txt("Form · submit button", "Request quote"),
    submitted: txt("Form · button after sending", "Thank you — we'll be in touch"),
    note_prefix: txt("Form · note · start", "Your request will be routed to"),
    note_email: plain("Form · note · email", "sales@eastpipes.com"),
    note_suffix: txt(
      "Form · note · end",
      ". This is a demo form — connect it to your CRM or email service to receive enquiries automatically.",
    ),
  },
  {
    heading: "Request a quote",
    sub: "Tell us about your project and our engineers will respond with the right piping solution.",
    image: "asset:pipe-interior.jpg",
  },
);

/** /media */
export const media = defineSchema(
  "media",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Media Center"),
    hero_stats: rows(
      "Hero · stats (the 4th links to the Saudi Exchange)",
      { value: "Value", label: "Label" },
      [
        { value: "Press", label: "Releases" },
        { value: "Events", label: "Calendar" },
        { value: "Media", label: "Resources" },
        { value: "Tadawul 1321", label: "Disclosures" },
      ],
      "table",
    ),
    press_eyebrow: txt("Press · eyebrow", "Press & News"),
    press_title: txt("Press · title", "Latest from East Pipes."),
    press_link: txt("Press · “view all” link", "View all news"),
    calendar_eyebrow: txt("Calendar · eyebrow", "Upcoming Calendar"),
    calendar_title: txt("Calendar · title", "Dates for your diary."),
    calendar: rows(
      "Calendar · events",
      { date: "Date", event: "Event", type: "Type" },
      [
        { date: "Q1 2026", event: "First-quarter results announcement", type: "Earnings" },
        { date: "Q2 2026", event: "Annual General Meeting (AGM)", type: "Governance" },
        { date: "Q2 2026", event: "Half-year results announcement", type: "Earnings" },
        { date: "Q3 2026", event: "Investor & analyst briefing", type: "Investor" },
      ],
      "table",
    ),
    calendar_note: txt("Calendar · note", "Indicative calendar — confirm dates via official disclosures."),
    resources_eyebrow: txt("Resources · eyebrow", "Media Resources"),
    resources_title: txt("Resources · title", "For journalists & partners."),
    resources: rows(
      "Resources · cards (links stay fixed, in this order)",
      { t: "Title", d: "Description" },
      [
        { t: "Press kit", d: "Company fact sheet, boilerplate and approved messaging." },
        { t: "Logo & brand assets", d: "Official East Pipes logos and brand guidelines." },
        { t: "Media enquiries", d: "Reach our communications team for interviews and statements." },
      ],
    ),
  },
  {
    heading: "News, stories and momentum.",
    sub: "Press releases, company news, media resources and our upcoming events — the running record of East Pipes.",
    image: EP_MEDIA.story1,
  },
);

/**
 * /vendors — the 13 official form fields mirror the approved procurement document
 * (EPC/PROC/F/09, Rev. 2) and its email, so their labels stay fixed in code. The
 * page copy around the form is editable here.
 */
export const vendors = defineSchema(
  "vendors",
  {
    hero_eyebrow: txt("Hero · eyebrow", "Vendors"),
    hero_stats: rows(
      "Hero · stats",
      { value: "Value", label: "Label" },
      [
        { value: "Transparent", label: "Procurement" },
        { value: "Local content", label: "Prioritised" },
        { value: "API · ISO", label: "Quality-driven" },
        { value: "Long-term", label: "Partnerships" },
      ],
      "table",
    ),
    why_eyebrow: txt("Why partner · eyebrow", "Why Partner With Us"),
    why_title: txt("Why partner · title", "A dependable, growing customer."),
    why: rows(
      "Why partner · cards",
      { t: "Title", d: "Description" },
      [
        { t: "Long-term relationships", d: "We value reliable partners and build lasting supply relationships." },
        { t: "Clear, fair process", d: "Transparent procurement aligned to quality and compliance standards." },
        { t: "Local content focus", d: "Active supporter of the Kingdom's local-content programmes." },
      ],
    ),
    form_eyebrow: txt("Form · eyebrow", "Vendor Approval"),
    form_title: txt("Form · title", "Register as a supplier."),
    form_intro: txt(
      "Form · intro",
      "Complete the form below (Vendor Approval for Spares, Consumables and Lab Items — EPC/PROC/F/09). On submission it is sent to our procurement team for review.",
    ),
    form_heading: txt("Form · section heading", "General Information"),
    submit: txt("Form · submit button", "Submit to procurement"),
    submitting: txt("Form · button while sending", "Submitting…"),
    submitted: txt("Form · button after sending", "Submitted — thank you"),
    sent_note: txt(
      "Form · note after sending",
      "Thank you — your details have been sent to our procurement team. We'll be in touch.",
    ),
    mailto_prefix: txt(
      "Form · email-fallback note · start",
      "Your email client should open with the completed details addressed to our procurement team. If it doesn't, please email",
    ),
    mailto_suffix: txt("Form · email-fallback note · end", "directly."),
  },
  {
    heading: "Partner with East Pipes.",
    sub: "We work with suppliers who share our commitment to quality, safety and reliable delivery. Complete the vendor approval form below to register your company with our procurement team.",
    image: EP_MEDIA.whatWeDo2,
  },
);
