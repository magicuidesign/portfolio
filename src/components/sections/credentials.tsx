import { Award, GraduationCap } from "lucide-react";

import { Section } from "@/components/layout/section";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";

export function CredentialsSection() {
  return (
    <Section
      id="credentials"
      index="06"
      eyebrow="Credentials"
      title="Certifications and education."
      tinted
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <Award
              className="size-4 text-muted-foreground"
              strokeWidth={1.75}
              aria-hidden
            />
            Certifications & professional development
          </h3>
          <ul className="mt-5 border-t border-border">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="border-b border-border py-4 text-[15px] font-medium"
              >
                {cert.title}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold">
            <GraduationCap
              className="size-4 text-muted-foreground"
              strokeWidth={1.75}
              aria-hidden
            />
            Education
          </h3>
          <ul className="mt-5 border-t border-border">
            {education.map((entry) => (
              <li key={entry.institution} className="border-b border-border py-4">
                <p className="text-[15px] font-medium">{entry.institution}</p>
                <p className="mt-1 text-sm text-muted-foreground">{entry.degree}</p>
                <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-subtle-foreground">
                  <span className="font-mono text-[13px] text-foreground/80 tabular-nums">
                    {entry.grade}
                  </span>
                  <span>{entry.location}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
