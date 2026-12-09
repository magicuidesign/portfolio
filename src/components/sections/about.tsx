import { Section } from "@/components/layout/section";
import { TechIcon } from "@/components/shared/tech-icon";
import { profile } from "@/data/profile";

const CORE_STACK = [
  "Kubernetes",
  "Terraform",
  "Argo CD",
  "Helm",
  "Docker",
  "GitHub Actions",
  "Prometheus",
  "Grafana",
] as const;

const CLOUDS = ["AWS", "Microsoft Azure", "Google Cloud Platform"] as const;

export function AboutSection() {
  const [lead, ...rest] = profile.about;
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Reliable infrastructure, by design."
    >
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <div className="max-w-2xl space-y-6 text-[17px] leading-[1.75] text-pretty text-muted-foreground">
          <p className="text-xl leading-relaxed text-foreground sm:text-[22px]">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="space-y-8 border-border text-sm lg:border-l lg:pl-10">
          <div>
            <dt className="eyebrow">Specialization</dt>
            <dd className="mt-3 space-y-1.5">
              {profile.specializations.map((item) => (
                <p key={item} className="font-medium">
                  {item}
                </p>
              ))}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Clouds</dt>
            <dd className="mt-3 space-y-2">
              {CLOUDS.map((name) => (
                <p key={name} className="flex items-center gap-2.5 font-medium">
                  <TechIcon name={name} />
                  {name === "Google Cloud Platform"
                    ? "Google Cloud"
                    : name === "Microsoft Azure"
                      ? "Azure"
                      : name}
                </p>
              ))}
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Core stack</dt>
            <dd className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {CORE_STACK.map((name) => (
                <p key={name} className="flex items-center gap-2.5 font-medium">
                  <TechIcon name={name} />
                  {name}
                </p>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
