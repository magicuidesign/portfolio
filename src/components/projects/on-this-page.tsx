interface TocItem {
  id: string;
  label: string;
  depth?: 2 | 3;
}

export function OnThisPage({ items }: { items: readonly TocItem[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="eyebrow">On this page</p>
      <ul className="mt-4 space-y-2.5 border-l border-border">
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? "pl-7" : "pl-4"}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l border-transparent pl-0 text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
