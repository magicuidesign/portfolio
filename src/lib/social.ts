import type { Profile, SocialLink, SocialPlatform } from "@/types/portfolio";

const LABELS: Record<SocialPlatform, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
};

/** Returns true only for absolute http(s) URLs. */
export function isValidUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Social links that are configured with a valid URL. Anything missing or
 * malformed is dropped so the UI never renders a dead or placeholder link.
 */
export function getSocialLinks(social: Profile["social"]): SocialLink[] {
  return (Object.keys(LABELS) as SocialPlatform[]).flatMap((platform) => {
    const href = social[platform];
    return isValidUrl(href) ? [{ platform, label: LABELS[platform], href }] : [];
  });
}
