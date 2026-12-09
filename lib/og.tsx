import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { findStory, siteUrl } from "./site";

// Share images (Open Graph / social cards) rendered at build time in the site's own type and colours.
export const ogSize = { width: 1200, height: 630 };
const coverBox = { width: 444, height: 400 };

const paper = "#f2efe6";
const ink = "#22221e";
const blue = "#284be8";
const line = "#22221e30";
const domain = siteUrl.replace(/^https?:\/\//, "");

const root = process.cwd();
const read = (file: string) => readFile(path.join(root, file));

async function fonts() {
  const [copy, copyBold, mono, pixel] = await Promise.all([
    read("lib/og-fonts/BricolageGrotesque-400.ttf"),
    read("lib/og-fonts/BricolageGrotesque-700.ttf"),
    read("lib/og-fonts/IBMPlexMono.ttf"),
    read("lib/og-fonts/PressStart2P.ttf"),
  ]);
  return [
    { name: "Copy", data: copy, weight: 400 as const, style: "normal" as const },
    { name: "Copy", data: copyBold, weight: 700 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 400 as const, style: "normal" as const },
    { name: "Pixel", data: pixel, weight: 400 as const, style: "normal" as const },
  ];
}

// The HC emblem from components/brand/BrandMarks.tsx, inlined so satori can draw it.
const monogram = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 72"><defs><mask id="c"><rect width="80" height="72" fill="white"/><path d="M10 54 70 29 68 33 10 58Z" fill="black"/></mask></defs><g fill="${color}" mask="url(#c)"><path d="M8 58 25 12Q28 6 34 9l2 1-13 28 22-13-7 14-22 22Q6 66 8 58Z"/><path d="M71 17C64 5 50 7 43 18L27 49C22 62 38 65 52 60L68 48 51 51C42 55 36 52 40 44L49 26C53 18 59 17 71 17Z"/></g></svg>`)}`;

// The double-diamond FacetMark from the same file (the fonts have no ◆ glyph).
const facet = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${color}" stroke-width="5"><path d="M50 8 92 50 50 92 8 50Z"/><path d="M50 27 73 50 50 73 27 50Z"/><path d="m8 50 19 0m46 0h19"/></svg>`)}`;

const mono = { fontFamily: "Mono", fontSize: 18, letterSpacing: "0.08em", textTransform: "uppercase" as const };

function TopBar({ left, right }: { left: string; right: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 22, borderBottom: `1px solid ${line}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={monogram(ink)} width={50} height={45} alt="" />
        <span style={{ ...mono, color: ink }}>{left}</span>
      </div>
      <span style={{ ...mono, color: ink, opacity: 0.7 }}>{right}</span>
    </div>
  );
}

export async function siteImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: paper, color: ink, fontFamily: "Copy" }}>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "56px 72px 0" }}>
          <TopBar left="Curious by nature. Developer by design." right="Portfolio — Selected work" />
          <div style={{ display: "flex", flexDirection: "column", marginTop: 58, fontFamily: "Pixel", fontSize: 92, lineHeight: 1.18 }}>
            <span style={{ color: blue }}>HAIKAL</span>
            <span>CANNAVARO</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 34 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 38, lineHeight: 1.2 }}>
              <span>I turn curious ideas into</span>
              <span style={{ fontWeight: 700 }}>working digital experiences.</span>
            </div>
            <span style={{ ...mono, fontSize: 16, color: blue }}>Software engineering student</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 92, marginTop: 36, padding: "0 72px", background: blue, color: paper }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, fontWeight: 700, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
            <span>CODE WITH CURIOSITY</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={facet(paper)} width={26} height={26} alt="" />
            <span>BUILD WITH INTENT</span>
          </div>
          <span style={{ ...mono, fontSize: 15, letterSpacing: "0.04em", color: paper, whiteSpace: "nowrap" }}>{domain}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

export async function storyImage(storyHref: string) {
  const { project, number } = findStory(storyHref);
  const wordmark = "wordmark" in project && project.wordmark;
  const cover = project.image
    ? `data:image/png;base64,${(await read(path.join("public", project.image))).toString("base64")}`
    : undefined;
  const titleSize = project.title.length > 32 ? 52 : 60;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "56px 72px 52px", background: paper, color: ink, fontFamily: "Copy" }}>
        <TopBar left="Haikal Cannavaro" right={`Project notes / ${String(number).padStart(2, "0")}`} />
        <div style={{ display: "flex", flexGrow: 1, gap: 52, marginTop: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", width: 560, flexShrink: 0 }}>
            <span style={{ ...mono, fontSize: 16, color: blue }}>{project.dates}</span>
            <span style={{ marginTop: 18, fontSize: titleSize, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.01em" }}>{project.title}</span>
            <span style={{ marginTop: 22, fontSize: 25, lineHeight: 1.35, opacity: 0.85 }}>{project.summary}</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto" }}>
              {project.tags.slice(0, 3).map(tag => (
                <span key={tag} style={{ ...mono, fontSize: 15, padding: "7px 14px", border: `1px solid ${ink}`, borderRadius: 999 }}>{tag}</span>
              ))}
            </div>
          </div>
          {/* Fixed size: satori would otherwise let a large cover image stretch the card past the edge. */}
          <div style={{ display: "flex", width: coverBox.width, height: coverBox.height, alignItems: "center", justifyContent: "center", borderRadius: 18, overflow: "hidden", border: `1px solid ${line}`, background: wordmark ? ink : "#dedcd3" }}>
            {cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cover} alt="" width={wordmark ? 320 : coverBox.width} height={wordmark ? 175 : coverBox.height} style={wordmark ? { objectFit: "contain" } : { objectFit: "cover" }} />
            )}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
