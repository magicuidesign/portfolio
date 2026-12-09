import AxeBuilder from "@axe-core/playwright";

import { expect, test } from "./fixtures";

const ROUTES = ["/", "/projects/production-kubernetes-platform", "/blog"];
const VIEWPORTS = [375, 390, 768, 1280, 1440, 1920];
const THEMES = ["light", "dark"] as const;

for (const theme of THEMES) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const width of VIEWPORTS) {
      test(`no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        for (const route of ROUTES) {
          await page.goto(route);
          const overflow = await page.evaluate(
            () =>
              document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow, `${route} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
        }
      });
    }

    for (const route of ROUTES) {
      test(`no serious accessibility violations on ${route}`, async ({ page }) => {
        await page.goto(route);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        const serious = results.violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map(
            (v) =>
              `${v.id}: ${v.nodes
                .map((n) => n.target.join(" "))
                .slice(0, 5)
                .join(", ")}`,
          );
        expect(serious).toEqual([]);
      });
    }
  });
}
