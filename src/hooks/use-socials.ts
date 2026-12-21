import { Facebook, Globe, Instagram, Linkedin, Twitter, Youtube, type LucideIcon } from "lucide-react";
import { useCms } from "@/hooks/use-cms";
import { siteSettings } from "@/lib/cms/schemas/site";

export type SocialLink = { label: string; href: string; icon: LucideIcon };

/** Picks an icon from the name an editor typed ("LinkedIn", "X (Twitter)", "YouTube"…). */
function iconFor(label: string, href: string): LucideIcon {
  const key = `${label} ${href}`.toLowerCase();
  if (key.includes("linkedin")) return Linkedin;
  if (key.includes("twitter") || /^x\b/.test(label.trim().toLowerCase()) || key.includes("x.com")) return Twitter;
  if (key.includes("facebook")) return Facebook;
  if (key.includes("instagram")) return Instagram;
  if (key.includes("youtube") || key.includes("youtu.be")) return Youtube;
  return Globe;
}

/**
 * Official social accounts for the footer and the Contact page
 * (WordPress: Pages → Site Settings → Social links).
 */
export function useSocials(): SocialLink[] {
  return useCms(siteSettings)
    .rows("socials")
    .filter((s) => s.url)
    .map((s) => ({ label: s.label || s.url, href: s.url, icon: iconFor(s.label, s.url) }));
}
