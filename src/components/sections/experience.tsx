import { Plus } from "lucide-react";

import { Section } from "@/components/layout/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { experience } from "@/data/experience";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-5 text-[15px] leading-relaxed text-muted-foreground"
        >
          <span
            aria-hidden
            className="absolute top-[0.7em] left-0 h-px w-2.5 bg-border-strong"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Four years operating production infrastructure."
    >
      <ol className="border-t border-border">
        {experience.map((job) => (
          <li
            key={job.company}
            className="grid gap-6 border-b border-border py-10 sm:py-12 md:grid-cols-[13rem_1fr] md:gap-12"
          >
            <div className="space-y-1.5 text-sm">
              <p className="font-mono text-[13px] tracking-tight text-foreground tabular-nums">
                {job.start} — {job.end ?? "Present"}
              </p>
              <p className="text-subtle-foreground">{job.location}</p>
              {!job.end && (
                <p className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-success">
                  <span className="size-1.5 rounded-full bg-success" aria-hidden />
                  Current role
                </p>
              )}
            </div>
            <div className="max-w-3xl">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {job.role}
                <span className="text-muted-foreground"> · {job.company}</span>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">
                {job.summary}
              </p>
              <div className="mt-6">
                <Bullets items={job.highlights} />
              </div>
              {job.details.length > 0 && (
                <Accordion type="single" collapsible className="mt-4">
                  <AccordionItem value="details" className="border-b-0">
                    <AccordionTrigger className="group w-fit flex-none cursor-pointer gap-2 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground hover:no-underline [&[data-state=open]_svg]:rotate-45">
                      <Plus
                        className="size-3.5 transition-transform duration-200"
                        aria-hidden
                      />
                      <span className="group-data-[state=open]:hidden">
                        {job.details.length} more responsibilities
                      </span>
                      <span className="hidden group-data-[state=open]:inline">
                        Show less
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pt-3 pb-0">
                      <Bullets items={job.details} />
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
