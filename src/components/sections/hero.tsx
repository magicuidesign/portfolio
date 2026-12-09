import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroIllustration } from "@/components/architecture/hero-illustration";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <Container className="grid items-center gap-14 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-28">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full rounded-full bg-success" />
            </span>
            {profile.title}
          </p>
          <h1
            id="hero-heading"
            className="mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="sr-only">
              {profile.name}, {profile.title}.{" "}
            </span>
            {profile.headline}
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {profile.lede}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/#work">
                Explore my work
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#contact">Get in touch</Link>
            </Button>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="text-subtle-foreground">Based in</dt>
              <dd className="font-medium">{profile.location}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-subtle-foreground">Experience</dt>
              <dd className="font-medium">{profile.yearsOfExperience} years</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-subtle-foreground">Focus</dt>
              <dd className="font-medium">{profile.specializations.join(" · ")}</dd>
            </div>
          </dl>
        </div>
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroIllustration />
        </div>
      </Container>
    </section>
  );
}
