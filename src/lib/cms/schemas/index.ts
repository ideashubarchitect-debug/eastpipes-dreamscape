/**
 * Every CMS-editable page schema. Add a new page's schema here and run
 * `npm run gen:cms` to publish its fields to the WordPress backend.
 */
import type { PageSchema } from "@/lib/cms/define";
import {
  ancillary,
  coating,
  doubleJointing,
  hsawPipes,
  productsAndServices,
  whatWeDo,
} from "@/lib/cms/schemas/what-we-do";

export const ALL_SCHEMAS: PageSchema[] = [
  whatWeDo,
  productsAndServices,
  hsawPipes,
  doubleJointing,
  coating,
  ancillary,
];
