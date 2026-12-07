export const site = {
  name: "Solinsys Technology",
  shortName: "Solinsys",
  tagline: "Solution & Innovation for Systems",
  domain: "solinsys.com",
  url: "https://solinsys.com",
  description:
    "Solinsys Technology builds intelligent digital solutions — custom software, web and mobile applications, enterprise systems and digital transformation services.",
  headline: "Building Intelligent Digital Solutions for a Smarter Future.",
  support:
    "Solinsys Technology transforms ideas into powerful digital experiences through innovative software engineering, modern web technologies, and intelligent technology solutions.",
} as const;

/**
 * Contact details are intentionally left as configurable placeholders until
 * official information is supplied. Replace the values below (or override them
 * with environment variables) — every component reads from this single source.
 */
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@solinsys.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "[phone number]",
  address:
    process.env.NEXT_PUBLIC_CONTACT_ADDRESS ??
    "F-18, Zakir Hossain Road, Mohammadpur, Dhaka",
  hours: "Sunday – Thursday · 9:00 – 18:00",
  mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL ?? "",
  mapsLinkUrl: process.env.NEXT_PUBLIC_MAPS_LINK_URL ?? "",
} as const;

export const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "X (Twitter)", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "GitHub", href: "#" },
] as const;

/**
 * Evaluated once at build time (module scope) so statically prerendered pages
 * never read the clock during rendering — required by Cache Components.
 */
export const buildYear = new Date().getFullYear();

export const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
] as const;
