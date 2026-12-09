import { Container } from "@/components/layout/container";
import { SocialIcon } from "@/components/shared/social-icon";
import { profile } from "@/data/profile";
import { emailHref } from "@/lib/contact";
import { getSocialLinks } from "@/lib/social";

export function SiteFooter() {
  const socials = getSocialLinks(profile.social);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-10 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-tight">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.title}</p>
          <p className="pt-2 text-sm text-subtle-foreground italic">
            “{profile.tagline}”
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                href={emailHref(profile.contact.email)}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {profile.contact.email}
              </a>
            </li>
            {socials.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <SocialIcon platform={link.platform} className="size-3.5" />
                  {link.label}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-subtle-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
