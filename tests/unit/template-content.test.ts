import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/** Strings from the original template that must never ship. */
const FORBIDDEN = [
  /dillion/i,
  /buildspace/i,
  /hackathon/i,
  /dub\.sh/i,
  /hello@example\.com/i,
];
const ROOTS = ["src", "content", "public"];

function files(dir: string): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return [];
  }
  return entries.flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

describe("template cleanup", () => {
  it("contains no content from the original template author", () => {
    const offenders = ROOTS.flatMap(files).flatMap((path) => {
      const text = readFileSync(path, "utf8");
      return FORBIDDEN.filter((pattern) => pattern.test(text)).map(
        (pattern) => `${path}: ${pattern}`,
      );
    });
    expect(offenders).toEqual([]);
  });
});
