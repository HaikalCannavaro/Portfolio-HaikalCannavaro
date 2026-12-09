import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

const profile = read('components/content/profile.ts');
const toolsIn = name => {
  const block = profile.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\n\\] as const;`));
  assert(block, `${name} is defined in profile.ts`);
  return [...block[1].matchAll(/tools: \[([^\]]*)\]/g)].flatMap(([, list]) => [...list.matchAll(/"([^"]+)"/g)].map(([, tool]) => tool));
};

// Both layouts show the same toolbox, only grouped differently.
const desktop = toolsIn('desktopSkillGroups');
const mobile = toolsIn('mobileSkillGroups');
assert.equal(new Set(desktop).size, desktop.length, 'No tool appears twice in the desktop groups');
assert.equal(new Set(mobile).size, mobile.length, 'No tool appears twice in the mobile groups');
assert.deepEqual([...desktop].sort(), [...mobile].sort(), 'Desktop and mobile list exactly the same tools');

// Every tool has an icon.
const icons = read('components/toolbox/ToolCard.tsx');
for (const tool of desktop) {
  const key = /^[A-Za-z]+$/.test(tool) ? `${tool}:` : `"${tool}":`;
  const slug = icons.match(new RegExp(`${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} "([^"]+)"`));
  assert(slug, `${tool} has an icon in ToolCard`);
  assert(fs.existsSync(path.join(root, 'public/tool-icons', `${slug[1]}.svg`)), `${tool} icon file exists`);
}

// The layouts read personal details from profile.ts instead of repeating them.
for (const file of ['components/desktop/DesktopPortfolio.tsx', 'components/mobile/MobilePortfolio.tsx', 'app/projects/page.tsx']) {
  const source = read(file);
  assert(source.includes('../content/profile') || source.includes('components/content/profile'), `${file} imports profile.ts`);
  for (const repeated of ['haikalcannavaro64@gmail.com', 'instagram.com/haikalcnnvr', 'aspiring software developer', 'Telkom University']) {
    assert(!source.includes(repeated), `${file} should take "${repeated}" from profile.ts`);
  }
}

console.log(`PASS: ${desktop.length} tools match across layouts, each with an icon; personal details live in profile.ts.`);
