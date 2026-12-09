import { describe, expect, it } from "vitest";

import {
  emailHref,
  formatPhone,
  getContactChannels,
  phoneHref,
  whatsappHref,
} from "@/lib/contact";
import { extractHeadings, readingTime, slugify } from "@/lib/slug";
import { getSocialLinks, isValidUrl } from "@/lib/social";

describe("contact links", () => {
  it("builds functional hrefs", () => {
    expect(emailHref("haiderdevops14@gmail.com")).toBe("mailto:haiderdevops14@gmail.com");
    expect(phoneHref("+92 326 6044442")).toBe("tel:+923266044442");
    expect(whatsappHref("+92 326-6044442")).toBe("https://wa.me/923266044442");
  });

  it("formats Pakistani numbers for display and leaves others intact", () => {
    expect(formatPhone("+923266044442")).toBe("+92 326 6044442");
    expect(formatPhone("+15550000000")).toBe("+15550000000");
  });

  it("returns email, phone and WhatsApp channels", () => {
    const channels = getContactChannels({
      email: "a@b.co",
      phone: "+923266044442",
      whatsapp: "923266044442",
    });
    expect(channels.map((c) => [c.id, c.href, c.external])).toEqual([
      ["email", "mailto:a@b.co", false],
      ["phone", "tel:+923266044442", false],
      ["whatsapp", "https://wa.me/923266044442", true],
    ]);
  });
});

describe("social links", () => {
  it("hides missing, empty and malformed URLs", () => {
    expect(getSocialLinks({})).toEqual([]);
    expect(getSocialLinks({ github: "", linkedin: "not a url" })).toEqual([]);
    expect(getSocialLinks({ github: "javascript:alert(1)" })).toEqual([]);
  });

  it("returns configured profiles", () => {
    expect(getSocialLinks({ linkedin: "https://www.linkedin.com/in/example" })).toEqual([
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/example",
      },
    ]);
  });

  it("validates http(s) URLs only", () => {
    expect(isValidUrl("https://example.com")).toBe(true);
    expect(isValidUrl("ftp://example.com")).toBe(false);
    expect(isValidUrl(undefined)).toBe(false);
  });
});

describe("content helpers", () => {
  it("slugifies headings deterministically", () => {
    expect(slugify("Zero-Downtime Rollouts with `Helm` & Argo CD")).toBe(
      "zero-downtime-rollouts-with-helm-and-argo-cd",
    );
  });

  it("estimates reading time, ignoring code blocks", () => {
    expect(readingTime("word ".repeat(440))).toBe(2);
    expect(readingTime("```\n" + "code ".repeat(2000) + "\n```")).toBe(1);
  });

  it("extracts h2/h3 headings outside code fences", () => {
    const md =
      "# Title\n## Setup\ntext\n```bash\n## not a heading\n```\n### Install `kubectl`\n";
    expect(extractHeadings(md)).toEqual([
      { depth: 2, text: "Setup", id: "setup" },
      { depth: 3, text: "Install kubectl", id: "install-kubectl" },
    ]);
  });

  it("uses link text, not the URL, for linked headings", () => {
    expect(extractHeadings("## Read the [Helm docs](https://helm.sh/docs)\n")).toEqual([
      { depth: 2, text: "Read the Helm docs", id: "read-the-helm-docs" },
    ]);
  });
});
