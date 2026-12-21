/**
 * Every CMS-editable page schema. Add a new page's schema here and run
 * `npm run gen:cms` to publish its fields to the WordPress backend.
 */
import type { PageSchema } from "@/lib/cms/define";
import { home, ourStory, siteSettings } from "@/lib/cms/schemas/site";
import { career, contact, getQuote, media, vendors } from "@/lib/cms/schemas/company";
import {
  analystCoverage,
  disclaimer,
  faqs,
  investorRelations,
  irResources,
  nominations,
  stockInformation,
} from "@/lib/cms/schemas/investor-relations";
import { oilAndGas, ourProjects, potableWater } from "@/lib/cms/schemas/our-projects";
import {
  csr,
  energyManagement,
  ourApproach,
  qhse,
  sustainability,
} from "@/lib/cms/schemas/sustainability";
import {
  ancillary,
  coating,
  doubleJointing,
  hsawPipes,
  productsAndServices,
  whatWeDo,
} from "@/lib/cms/schemas/what-we-do";
import {
  atAGlance,
  boardOfDirectors,
  ceoMessage,
  executiveLeadership,
  governance,
  milestones,
  missionVision,
  strategy,
} from "@/lib/cms/schemas/our-story";

export const ALL_SCHEMAS: PageSchema[] = [
  // Global + Home
  siteSettings,
  home,
  // Our Story
  ourStory,
  atAGlance,
  ceoMessage,
  missionVision,
  milestones,
  strategy,
  governance,
  boardOfDirectors,
  executiveLeadership,
  // What We Do
  whatWeDo,
  productsAndServices,
  hsawPipes,
  doubleJointing,
  coating,
  ancillary,
  // Our Projects
  ourProjects,
  oilAndGas,
  potableWater,
  // Sustainability
  sustainability,
  ourApproach,
  csr,
  energyManagement,
  qhse,
  // Investor Relations
  investorRelations,
  stockInformation,
  irResources,
  analystCoverage,
  faqs,
  nominations,
  disclaimer,
  // Company pages
  contact,
  career,
  getQuote,
  media,
  vendors,
];
