import { ogSize, siteImage } from "../lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Haikal Cannavaro. I turn curious ideas into working digital experiences.";

export default function Image() {
  return siteImage();
}
