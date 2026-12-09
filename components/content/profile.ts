// Personal details shown by both the mobile and the desktop portfolio. Edit them here once.

export const email = "haikalcannavaro64@gmail.com";
export const emailHref = `mailto:${email}`;

export const socials = [
  { label: "GitHub", href: "https://github.com/HaikalCannavaro" },
  { label: "Instagram", href: "https://www.instagram.com/haikalcnnvr" },
] as const;

export const bio = [
  "I’m Haikal, an aspiring software developer exploring the space between thoughtful interfaces and the systems that power them.",
  "I use AI-assisted development to experiment, solve problems, and turn creative ideas into real digital products.",
] as const;

/** `degreeShort` is what the desktop layout shows, where the row is narrower. */
export const education = [
  { years: "2023 — PRESENT", school: "Telkom University Bandung", degree: "Bachelor of Science in Software Engineering", degreeShort: "B.Sc. in Software Engineering" },
  { years: "2020 — 2023", school: "Pius Tegal Senior Highschool", degree: "Science Major", degreeShort: "Science Major" },
] as const;

// The two layouts group the same tools in different ways. tests/shared-content.mjs checks
// that both groupings list exactly the same tools, so a new tool cannot appear on only one.
export const desktopSkillGroups = [
  { title: "Interfaces", note: "The part you see. The details you feel.", tools: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Figma"] },
  { title: "Systems", note: "The logic that makes everything work.", tools: ["Node.js", "Laravel", "MySQL", "Prisma", "Go", "Java", "Postman"] },
  { title: "Experiments", note: "New mediums. New possibilities.", tools: ["Flutter", "Blender", "C++", "C#", "Git", "GitHub"] },
] as const;

export const mobileSkillGroups = [
  { name: "Build", summary: "From the interface to the infrastructure.", tools: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Node.js", "Laravel"] },
  { name: "Connect", summary: "Data, services, and everything in between.", tools: ["MySQL", "Prisma", "Postman", "Go", "Java"] },
  { name: "Create", summary: "Exploring new ways to bring ideas to life.", tools: ["Flutter", "Figma", "Blender", "Git", "GitHub", "C++", "C#"] },
] as const;
