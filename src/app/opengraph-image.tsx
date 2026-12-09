import { profile } from "@/data/profile";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `${profile.name} · ${profile.title}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Kubernetes · Terraform · GitOps · DevSecOps",
    title: profile.headline,
    description: profile.lede,
  });
}
