import { ogSize, storyImage } from "../../../lib/og";
import { findStory } from "../../../lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${findStory("/blog/foxlogger-internship").project.title}, a project story by Haikal Cannavaro`;

export default function Image() {
  return storyImage("/blog/foxlogger-internship");
}
