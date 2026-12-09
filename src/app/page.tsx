import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { CredentialsSection } from "@/components/sections/credentials";
import { ExperienceSection } from "@/components/sections/experience";
import { HeroSection } from "@/components/sections/hero";
import { ImpactSection } from "@/components/sections/impact";
import { PhilosophySection } from "@/components/sections/philosophy";
import { TechnologySection } from "@/components/sections/technology";
import { WorkSection } from "@/components/sections/work";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactSection />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <TechnologySection />
      <PhilosophySection />
      <CredentialsSection />
      <ContactSection />
    </>
  );
}
