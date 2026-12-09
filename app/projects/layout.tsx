import type { Metadata } from "next";
import { baseOpenGraph } from "../../lib/site";

// page.tsx is a client component (it filters with useState), so its metadata lives here.
const description = "Web experiences, community platforms, and AI experiments by Haikal Cannavaro, 2024 to 2026.";

export const metadata: Metadata = {
  title: "All projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { ...baseOpenGraph, url: "/projects", title: "All projects", description },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
