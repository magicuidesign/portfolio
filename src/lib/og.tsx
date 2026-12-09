import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

interface OgImageOptions {
  eyebrow: string;
  title: string;
  description?: string;
}

/**
 * Shared Open Graph image renderer: monochrome, typographic, consistent with
 * the site's visual language. Uses the default bundled font so generation
 * needs no network or font files.
 */
export function renderOgImage({ eyebrow, title, description }: OgImageOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0f0f11",
          color: "#f4f4f5",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 11,
              backgroundColor: "#f4f4f5",
              color: "#0f0f11",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            H
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a1a1aa" }}>
            {profile.name} · {profile.title}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#7cb4ff",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 48 ? 60 : 72,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {description && (
            <div style={{ display: "flex", fontSize: 26, lineHeight: 1.4, color: "#a1a1aa", maxWidth: 960 }}>
              {description}
            </div>
          )}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
