/**
 * Domain types for all portfolio content.
 *
 * Every piece of personal or professional information rendered on the site is
 * declared in `src/data/*` against these types. Components never hardcode
 * content; they receive it from the data layer.
 */

export type SocialPlatform = "github" | "linkedin";

export interface Profile {
  name: string;
  /** Short form used in compact UI such as the header wordmark. */
  shortName: string;
  title: string;
  yearsOfExperience: string;
  location: string;
  specializations: readonly string[];
  headline: string;
  lede: string;
  /** One-sentence summary used for metadata and social previews. */
  description: string;
  about: readonly string[];
  tagline: string;
  contact: ContactDetails;
  /**
   * Optional public profiles. Leave a value empty to hide every UI element
   * that would link to it.
   */
  social: Partial<Record<SocialPlatform, string | undefined>>;
}

export interface ContactDetails {
  email: string;
  /** E.164 format, e.g. +923266044442. */
  phone: string;
  /** Digits only, international format without "+". */
  whatsapp: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface Metric {
  value: string;
  label: string;
  context: string;
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  /** Omit for a current position. */
  end?: string;
  location: string;
  summary: string;
  /** Shown by default. */
  highlights: readonly string[];
  /** Revealed on demand. */
  details: readonly string[];
}

export type DiagramKey =
  | "kubernetes-platform"
  | "terraform-multicloud"
  | "delivery-pipeline"
  | "observability"
  | "hybrid-network"
  | "iac-standardization";

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  /** Short label shown above the title, e.g. "Platform Engineering". */
  discipline: string;
  overview: string;
  challenge: string;
  focus: readonly string[];
  technologies: readonly string[];
  approach: readonly string[];
  decisions: readonly Decision[];
  securityReliability: readonly string[];
  outcome?: string;
  diagram: DiagramKey;
  featured?: boolean;
  repositoryUrl?: string;
  documentationUrl?: string;
}

export interface Decision {
  title: string;
  body: string;
}

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  items: readonly string[];
}

export interface Principle {
  title: string;
  statement: string;
}

export interface Certification {
  title: string;
}

export interface Education {
  institution: string;
  degree: string;
  grade: string;
  location: string;
}

export interface NavItem {
  label: string;
  href: string;
}
