/**
 * Central demo configuration for ENZO GYM.
 * Customize brand, contact, hours, and social here for a real gym client.
 * All values below are SAMPLE DEMO DATA for Radefy Systems portfolio use.
 */

export const site = {
  /** Marks the project as a Radefy Systems demonstration website. */
  isDemo: true,
  name: "ENZO GYM",
  taglineKey: "site.tagline",
  copyrightYear: 2026,
  /**
   * Canonical site URL. Override with NEXT_PUBLIC_SITE_URL when deploying.
   * Default targets a typical Vercel demo host until a custom domain exists.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://enzo-gym.vercel.app",
  email: "demo@enzo-gym.example",
  phone: "+1 (555) 014-2000",
  whatsapp: "+15550142000",
  address: {
    line1: "100 Demo Strength Avenue",
    line2: "Sample City, Demo Region",
  },
  hours: {
    weekdays: "06:00 – 23:00",
    weekend: "08:00 – 22:00",
  },
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
  /** Leave empty to hide the map embed on contact surfaces. */
  mapEmbedUrl: "",
  /** Toggle homepage + page testimonials section. */
  showTestimonials: true,
} as const;

export type SiteSocialKey = keyof typeof site.social;

/** True when a string is present and is not a staging placeholder. */
export function isConfigured(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !trimmed.toUpperCase().startsWith("PLACEHOLDER");
}

export function hasAddress(): boolean {
  return isConfigured(site.address.line1) || isConfigured(site.address.line2);
}

export function hasHours(): boolean {
  return isConfigured(site.hours.weekdays) || isConfigured(site.hours.weekend);
}

export function configuredSocial(): Array<{ key: SiteSocialKey; href: string }> {
  return (Object.keys(site.social) as SiteSocialKey[])
    .map((key) => ({ key, href: site.social[key] }))
    .filter((item) => isConfigured(item.href));
}

export function getSiteUrl(): string {
  return site.url;
}
