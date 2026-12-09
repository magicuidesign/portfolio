interface MdastNode {
  type?: string;
  meta?: string | null;
  data?: { hProperties?: Record<string, unknown> };
  children?: MdastNode[];
}

/**
 * Exposes fenced code block metadata (e.g. ```ts title="main.tf") as data
 * attributes so the CodeBlock component can render a filename header.
 */
export function remarkCodeMeta() {
  return (tree: MdastNode) => {
    const walk = (node: MdastNode) => {
      if (node.type === "code" && node.meta) {
        node.data ??= {};
        node.data.hProperties ??= {};
        node.data.hProperties["data-meta"] = node.meta;
        const titleMatch = node.meta.match(/title="([^"]+)"/);
        if (titleMatch?.[1]) {
          node.data.hProperties["data-title"] = titleMatch[1];
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
