import { expect, test } from "./fixtures";

test.describe("homepage", () => {
  test("renders identity and every section", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Haider · Senior DevOps & Platform Engineer");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Engineering the infrastructure behind modern software.",
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    for (const id of [
      "about",
      "work",
      "experience",
      "technology",
      "philosophy",
      "credentials",
      "contact",
    ]) {
      await expect(page.locator(`section#${id}`)).toBeVisible();
    }
    await expect(page.getByText("Let’s build something reliable.")).toBeVisible();
  });

  test("primary navigation targets existing sections and hides the empty blog", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    const hrefs = await nav
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    expect(hrefs).toEqual([
      "/#about",
      "/#work",
      "/#experience",
      "/#technology",
      "/#contact",
    ]);
    for (const href of hrefs) {
      await expect(page.locator(href!.replace("/", ""))).toHaveCount(1);
    }
    await expect(page.getByRole("link", { name: "Blog" })).toHaveCount(0);
  });

  test("hero calls to action scroll to work and contact", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore my work" }).click();
    await expect(page).toHaveURL(/#work$/);
    await expect(page.locator("#work-heading")).toBeInViewport();
    await page.goto("/");
    await page.getByRole("link", { name: "Get in touch" }).click();
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });

  test("contact actions use functional links", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    await expect(
      contact.locator('a[href="mailto:haiderdevops14@gmail.com"]'),
    ).toBeVisible();
    await expect(contact.locator('a[href="tel:+923266044442"]')).toBeVisible();
    const whatsapp = contact.locator('a[href="https://wa.me/923266044442"]');
    await expect(whatsapp).toHaveAttribute("target", "_blank");
    await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.locator("form")).toHaveCount(0);
  });

  test("optional social links are hidden when not configured", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
    await expect(page.locator('a[href*="linkedin.com"]')).toHaveCount(0);
  });

  test("experience details expand on demand", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: /more responsibilities/ }).first();
    await expect(page.getByText("Mentored junior engineers")).toBeHidden();
    await trigger.click();
    await expect(page.getByText("Mentored junior engineers")).toBeVisible();
  });

  test("theme toggle switches and persists", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens, navigates and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu", exact: true });
    await toggle.click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile" });
    await expect(mobileNav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await mobileNav.getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(mobileNav).toBeHidden();
  });
});
