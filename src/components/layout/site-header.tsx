import Link from "next/link";

import { Container } from "@/components/layout/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { ModeToggle } from "@/components/mode-toggle";
import { LogoMark } from "@/components/shared/logo-mark";
import { profile } from "@/data/profile";
import type { NavItem } from "@/types/portfolio";

export function SiteHeader({ items }: { items: readonly NavItem[] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/70">
      <Container className="relative flex h-14 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md"
          aria-label={`${profile.name}, home`}
        >
          <LogoMark className="size-6" />
          <span className="text-[15px] font-semibold tracking-tight">
            {profile.shortName}
          </span>
        </Link>
        <div className="flex items-center gap-1 md:gap-6">
          <nav aria-label="Primary" className="hidden md:block">
            <NavLinks
              items={items}
              className="flex items-center gap-7 text-[13px]"
            />
          </nav>
          <ModeToggle />
          <MobileNav items={items} />
        </div>
      </Container>
    </header>
  );
}
