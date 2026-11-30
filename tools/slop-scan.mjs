#!/usr/bin/env node
// Counts common AI-UI tells in source files. A diagnostic for a human to read,
// never a grade: a hit can be a deliberate choice, and a clean scan can still look generated.
// Usage: node slop-scan.mjs <dir>
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const root = process.argv[2] || ".";
const EXTS = new Set([
  ".tsx",
  ".jsx",
  ".ts",
  ".js",
  ".css",
  ".scss",
  ".html",
  ".vue",
  ".svelte",
  ".swift",
  ".kt",
  ".dart",
]);
const SKIP = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "Pods",
  "DerivedData",
  ".expo",
  ".claude",
  ".agents",
]);

const TELLS = [
  ["gradient text", /bg-clip-text|background-clip:\s*text/],
  [
    "purple or violet gradient",
    /from-(indigo|violet|purple|fuchsia)-\d+[^"'`]*to-(purple|pink|violet|fuchsia|blue)-\d+|linear-gradient\([^)]*(#8b5cf6|#7c3aed|#a855f7|#6366f1)/i,
  ],
  [
    "colored glow",
    /shadow-\[0_0_\d+px_rgba|drop-shadow-\[0_0|box-shadow:\s*0\s+0\s+\d+px\s+rgba\((?!0,\s*0,\s*0)/,
  ],
  [
    "uppercase tracked label (eyebrow)",
    /uppercase[^"'`\n]*tracking-(wide|wider|widest)|tracking-(wide|wider|widest)[^"'`\n]*uppercase|\.textCase\(\.uppercase\)/,
  ],
  [
    "thick colored side border",
    /border-l-(2|4|8)\b|border-left:\s*([2-9]|\d{2,})px/,
  ],
  [
    "hard offset shadow",
    /shadow-\[\d+px_\d+px_0|box-shadow:\s*\d+px\s+\d+px\s+0(px)?\s/,
  ],
  ["glass blur", /backdrop-blur|backdrop-filter|\.ultraThinMaterial/],
  ["emoji in UI text", /[\u{1F300}-\u{1FAFF}\u{2728}\u{1F680}]/u],
  [
    "arbitrary off-grid value",
    /-\[(1|2|3|5|6|7|9|10|11|13|14|15|17|18|19)px\]/,
  ],
  [
    "pure black or white",
    /\bbg-black\b|\bbg-white\b|#000000\b|#ffffff\b|Color\.black\b|Color\.white\b/i,
  ],
  [
    "hype copy",
    /\b(seamless|effortless|supercharge|unlock|revolutioni[sz]e|game.changing)\b/i,
  ],
  ["placeholder data", /John Doe|Jane Doe|Lorem ipsum|123 Main St|\+1 ?555/i],
  [
    "bold-heavy heading",
    /font-(extrabold|black)\b|font-weight:\s*(800|900)|weight:\s*\.(black|heavy)|\.fontWeight\(\.(black|heavy)\)|\.(black|heavy)\(\)/,
  ],
];

const hits = new Map(TELLS.map(([name]) => [name, []]));
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    if (name === "design" && dir === root) continue; // the kit's own folder, not app code in src/design
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p);
    else if (EXTS.has(extname(name)) && st.size < 500000) {
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((line, i) => {
          for (const [tname, re] of TELLS)
            if (re.test(line))
              hits.get(tname).push(`${relative(root, p)}:${i + 1}`);
        });
    }
  }
}
walk(root);

let total = 0;
for (const [name, where] of hits) {
  if (!where.length) continue;
  total += where.length;
  console.log(`\n${name}: ${where.length}`);
  where.slice(0, 8).forEach((w) => console.log(`  ${w}`));
  if (where.length > 8) console.log(`  ...and ${where.length - 8} more`);
}
console.log(
  `\n${total} hits. Read them as questions ("did someone choose this?"), not as errors.`,
);
