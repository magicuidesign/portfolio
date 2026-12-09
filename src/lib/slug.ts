/** URL-safe slug used for headings and anchors. Deterministic and dependency-free. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[`*_~[\]()<>]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

const WORDS_PER_MINUTE = 220;

/** Estimated reading time in whole minutes (minimum one). */
export function readingTime(text: string): number {
  const words = text
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

// A type alias (not an interface) so content-collections can verify it is serializable.
export type Heading = {
  depth: 2 | 3;
  text: string;
  id: string;
};

/** Extracts h2/h3 headings from markdown, ignoring fenced code blocks. */
export function extractHeadings(markdown: string): Heading[] {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "");
  const headings: Heading[] = [];
  for (const line of withoutCode.split("\n")) {
    const match = line.match(/^(##|###)\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const text = match[2]
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[`*_]/g, "")
      .trim();
    headings.push({
      depth: match[1].length as 2 | 3,
      text,
      id: slugify(text),
    });
  }
  return headings;
}
