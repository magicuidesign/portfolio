import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SocialIcon } from "@/components/shared/social-icon";
import { profile } from "@/data/profile";
import { type ContactChannel, getContactChannels } from "@/lib/contact";
import { getSocialLinks } from "@/lib/social";

const CHANNEL_ICONS: Record<ContactChannel["id"], typeof Mail> = {
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
};

export function ContactSection() {
  const channels = getContactChannels(profile.contact);
  const socials = getSocialLinks(profile.social);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">
              <span className="text-foreground/70">07</span>
              <span aria-hidden> — </span>Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl sm:leading-[1.02]"
            >
              Let’s build something reliable.
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted-foreground">
              Interested in discussing cloud infrastructure, Kubernetes, platform
              engineering, or DevOps opportunities? Feel free to get in touch.
            </p>
          </div>
          <div className="lg:pt-10">
            <ul className="border-t border-border">
              {channels.map((channel) => {
                const Icon = CHANNEL_ICONS[channel.id];
                return (
                  <li key={channel.id} className="border-b border-border">
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 py-5"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-border-strong">
                        <Icon
                          className="size-[18px] text-muted-foreground group-hover:text-foreground"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-subtle-foreground">
                          {channel.label}
                        </span>
                        <span className="block truncate text-[15px] font-medium sm:text-base">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-subtle-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden
                      />
                      {channel.external && (
                        <span className="sr-only">(opens in a new tab)</span>
                      )}
                    </a>
                  </li>
                );
              })}
              {socials.map((link) => (
                <li key={link.platform} className="border-b border-border">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                      <SocialIcon
                        platform={link.platform}
                        className="size-4 text-muted-foreground group-hover:text-foreground"
                      />
                    </span>
                    <span className="flex-1 text-[15px] font-medium sm:text-base">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-subtle-foreground group-hover:text-foreground"
                      aria-hidden
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
