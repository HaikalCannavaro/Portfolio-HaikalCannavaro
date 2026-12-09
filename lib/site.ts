import type { Metadata } from "next";
import { projects } from "../components/work/projects";

export const siteUrl = "https://portfolio-haikal.unlessrabbit.my.id";
export const siteName = "Portfolio Haikal Cannavaro";
export const siteDescription =
  "Haikal Cannavaro is a software engineering student at Telkom University who turns curious ideas into working digital experiences across web, mobile and AI.";

/** Shared Open Graph fields. A page that sets its own openGraph replaces the parent's, so every page spreads these in. */
export const baseOpenGraph = {
  type: "website",
  siteName,
  locale: "en_US",
} as const;

export function findStory(storyHref: string) {
  const index = projects.findIndex(project => project.storyHref === storyHref);
  if (index < 0) throw new Error(`No project in components/work/projects.ts links to ${storyHref}`);
  return { project: projects[index], number: index + 1 };
}

/** Title, description and share card for a project story, taken from its entry in projects.ts. */
export function storyMetadata(storyHref: string): Metadata {
  const { project } = findStory(storyHref);
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: storyHref },
    openGraph: { ...baseOpenGraph, type: "article", url: storyHref, title: project.title, description: project.summary },
  };
}
