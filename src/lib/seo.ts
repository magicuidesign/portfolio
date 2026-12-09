import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { getSocialLinks } from "@/lib/social";

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/** Serializes JSON-LD safely for inline <script> injection. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absoluteUrl("/#person"),
    name: profile.name,
    jobTitle: profile.title,
    description: profile.description,
    url: site.url,
    email: `mailto:${profile.contact.email}`,
    telephone: profile.contact.phone,
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    knowsAbout: [
      "Kubernetes",
      "Terraform",
      "GitOps",
      "CI/CD",
      "Amazon Web Services",
      "Microsoft Azure",
      "Google Cloud",
      "Observability",
      "DevSecOps",
    ],
    sameAs: getSocialLinks(profile.social).map((link) => link.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: `${profile.name} · ${profile.title}`,
    url: site.url,
    inLanguage: site.language,
    author: { "@id": absoluteUrl("/#person") },
  };
}
