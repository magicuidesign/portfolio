import { projects } from "../../src/data/projects";
import { expect, test } from "./fixtures";

test.describe("case studies", () => {
  for (const project of projects) {
    test(`${project.slug} renders with its diagram`, async ({ page }) => {
      const response = await page.goto(`/projects/${project.slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
      await expect(page.locator("figure").first()).toContainText("Representative");
      await expect(
        page.getByRole("heading", { name: "Decisions & trade-offs" }),
      ).toBeVisible();
      if (project.outcome) {
        await expect(page.locator("#outcome")).toContainText(project.outcome);
      } else {
        await expect(page.locator("#outcome")).toHaveCount(0);
      }
    });
  }

  test("home cards link to every case study", async ({ page }) => {
    await page.goto("/");
    for (const project of projects) {
      await expect(
        page.locator(`#work a[href="/projects/${project.slug}"]`).first(),
      ).toBeVisible();
    }
  });

  test("unknown case study returns 404", async ({ page, consoleErrors }) => {
    const response = await page.goto("/projects/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByText("This route doesn’t resolve.")).toBeVisible();
    // The browser logs the expected 404 document response; nothing else is allowed.
    expect(consoleErrors).toEqual([expect.stringContaining("404")]);
    consoleErrors.length = 0;
  });
});

test.describe("blog", () => {
  test("shows an empty state and is excluded from indexing while empty", async ({
    page,
  }) => {
    const response = await page.goto("/blog");
    expect(response?.status()).toBe(200);
    await expect(page.getByText("No articles published yet.")).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });
});

test.describe("platform endpoints", () => {
  test("health check reports ok without caching", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBe(true);
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(await response.json()).toMatchObject({ status: "ok" });
  });

  test("sitemap lists home and case studies only", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const project of projects) expect(xml).toContain(`/projects/${project.slug}`);
    expect(xml).not.toContain("/blog");
  });

  test("robots.txt references the sitemap", async ({ request }) => {
    const text = await (await request.get("/robots.txt")).text();
    expect(text).toContain("Sitemap:");
    expect(text).toContain("Disallow: /api/");
  });

  test("metadata, structured data and security headers are present", async ({ page }) => {
    const response = await page.goto("/");
    const headers = response!.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-powered-by"]).toBeUndefined();
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /Haider/,
    );
    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const types = jsonLd.map((text) => JSON.parse(text)["@type"]);
    expect(types).toEqual(expect.arrayContaining(["Person", "WebSite"]));
  });
});
