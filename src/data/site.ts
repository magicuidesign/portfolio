/**
 * Deployment-level configuration. The production URL is never hardcoded:
 * set NEXT_PUBLIC_SITE_URL in the deployment environment.
 */
const FALLBACK_SITE_URL = "http://localhost:3000";

function resolveSiteUrl(value: string | undefined): string {
  if (!value) return FALLBACK_SITE_URL;
  try {
    const url = new URL(value);
    return url.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const site = {
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "en_US",
  language: "en",
} as const;
