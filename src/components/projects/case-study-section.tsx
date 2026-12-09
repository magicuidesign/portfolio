export function CaseStudySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-border py-10 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-heading`}
        className="text-xl font-semibold tracking-tight sm:text-2xl"
      >
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
