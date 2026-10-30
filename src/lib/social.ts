import { Linkedin, Twitter, type LucideIcon } from "lucide-react";

/**
 * Official East Pipes social accounts. Only accounts that are confirmed are
 * listed (EPIC feedback V2, item 10). Add YouTube / Instagram / Facebook here
 * once East Pipes confirms the official URLs — footer and Contact update together.
 */
export const SOCIALS: { label: string; href: string; icon: LucideIcon }[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/east-pipes-integrated-company-for-industry/",
    icon: Linkedin,
  },
  { label: "X (Twitter)", href: "https://twitter.com/EastPipes", icon: Twitter },
];
