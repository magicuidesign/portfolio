import type { Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Haider",
  shortName: "Haider",
  title: "Senior DevOps & Platform Engineer",
  yearsOfExperience: "4+",
  location: "Pakistan",
  specializations: [
    "Cloud Infrastructure",
    "Kubernetes",
    "GitOps",
    "DevSecOps",
  ],
  headline: "Engineering the infrastructure behind modern software.",
  lede: "I design, automate, and operate secure, scalable cloud infrastructure. My work focuses on Kubernetes, infrastructure as code, GitOps, and production reliability across multi-cloud environments.",
  description:
    "Senior DevOps & Platform Engineer with 4+ years of experience in Kubernetes, Terraform, GitOps, CI/CD, and production reliability across AWS, Azure, and Google Cloud.",
  about: [
    "I am a Senior DevOps and Platform Engineer with over four years of hands-on experience designing, deploying, securing, and maintaining cloud infrastructure across AWS, Azure, and Google Cloud.",
    "My expertise includes Kubernetes orchestration, infrastructure as code, automated CI/CD pipelines, GitOps, secure hybrid networking, and production observability.",
    "I focus on building reliable infrastructure that reduces operational complexity, improves deployment confidence, and enables engineering teams to deliver software efficiently.",
    "My engineering philosophy is centered on automation, reproducibility, security, simplicity, and operational reliability.",
  ],
  tagline: "Automate the predictable. Engineer for the unexpected.",
  contact: {
    email: "haiderdevops14@gmail.com",
    phone: "+923266044442",
    whatsapp: "923266044442",
  },
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  },
};
