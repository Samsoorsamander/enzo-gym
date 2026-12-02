/**
 * Business details — leave empty until real Enzo Gym information is provided.
 * Use `isConfigured()` before rendering contact, hours, social, or map data.
 */

export const site = {
  name: "ENZO GYM",
  taglineKey: "site.tagline",
  /** Stable copyright year — avoid `new Date()` in render trees. */
  copyrightYear: 2026,
  url: "https://enzo-gym.example",
  email: "",
  phone: "",
  whatsapp: "",
  address: {
    line1: "",
    line2: "",
  },
  hours: {
    weekdays: "",
    weekend: "",
  },
  social: {
    instagram: "",
    facebook: "",
    youtube: "",
  },
  mapEmbedUrl: "",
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
