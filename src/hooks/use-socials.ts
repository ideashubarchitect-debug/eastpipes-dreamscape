import { Facebook, Globe, Instagram, Linkedin, Twitter, Youtube, type LucideIcon } from "lucide-react";
import { SOCIALS } from "@/lib/social";
import { useSiteContent } from "@/hooks/use-site-content";

export type SocialLink = { label: string; href: string; icon: LucideIcon };

/** Picks an icon from the label an editor typed ("LinkedIn", "X (Twitter)", "YouTube"…). */
function iconFor(label: string, href: string): LucideIcon {
  const key = `${label} ${href}`.toLowerCase();
  if (key.includes("linkedin")) return Linkedin;
  if (key.includes("twitter") || /\bx\b/.test(label.toLowerCase()) || key.includes("x.com")) return Twitter;
  if (key.includes("facebook")) return Facebook;
  if (key.includes("instagram")) return Instagram;
  if (key.includes("youtube") || key.includes("youtu.be")) return Youtube;
  return Globe;
}

/**
 * Official social accounts for the footer and the Contact page.
 * Editors manage them under Site Settings → Social links in WordPress; until
 * that list is filled in, the confirmed built-in accounts are used.
 */
export function useSocials(): SocialLink[] {
  const site = useSiteContent();
  if (site.socials.length > 0) {
    return site.socials.map((s) => ({
      label: s.label || s.url,
      href: s.url,
      icon: iconFor(s.label, s.url),
    }));
  }
  return SOCIALS;
}
