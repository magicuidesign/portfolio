import type { ComponentProps, ReactNode } from "react";

import { CodeBlock } from "@/components/mdx/code-block";
import { MediaContainer } from "@/components/mdx/media-container";
import { slugify } from "@/lib/slug";

type CodeProps = ComponentProps<"code"> & {
  "data-language"?: string;
};

/** Flattens React children to plain text so heading ids match the TOC. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node.props as { children?: ReactNode }).children);
  }
  return "";
}

function anchoredHeading(Tag: "h2" | "h3") {
  function Heading({ children, ...props }: ComponentProps<"h2">) {
    const id = slugify(textOf(children));
    return (
      <Tag id={id} className="group scroll-mt-24" {...props}>
        <a href={`#${id}`} className="text-inherit! no-underline!">
          {children}
        </a>
      </Tag>
    );
  }
  Heading.displayName = `Mdx${Tag.toUpperCase()}`;
  return Heading;
}

export const mdxComponents = {
  MediaContainer,
  h2: anchoredHeading("h2"),
  h3: anchoredHeading("h3"),
  pre: (props: ComponentProps<"pre">) => <CodeBlock {...props} />,
  hr: () => <hr className="my-12 border-border" />,
  table: (props: ComponentProps<"table">) => (
    <div className="my-6 overflow-hidden rounded-xl border border-border">
      <div className="w-full overflow-x-auto">
        <table
          className="m-0! w-full min-w-full border-separate border-spacing-0"
          {...props}
        />
      </div>
    </div>
  ),
  code: ({ children, ...props }: CodeProps) => <code {...props}>{children}</code>,
} as const;
