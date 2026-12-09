import type { MetadataRoute } from "next";
import { projects } from "../components/work/projects";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map(project => ({ url: `${siteUrl}${project.storyHref}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
