/**
 * Generates branded placeholder images into public/images/.
 * Replace these files with Gtation's real photography (keep the same names or update src/content).
 * Run: node scripts/generate-placeholders.mjs
 */
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = join(process.cwd(), "public/images");

// Dark theme: primary green #8EC33D and logo green #56B437 on deep green-black backgrounds
const palettes = [
  ["#070b09", "#13241a", "#8ec33d"],
  ["#080c0a", "#16261c", "#56b437"],
  ["#090e0b", "#1a2e1f", "#a3d35a"],
  ["#060a08", "#122219", "#7ccf5e"],
  ["#0a0f0c", "#172a1d", "#8ec33d"],
  ["#050806", "#142619", "#6fb43a"],
];

function scene({ w, h, seed, label, kind }) {
  const [a, b, c] = palettes[seed % palettes.length];
  const cx = (seed * 37) % 100;
  const cy = (seed * 53) % 100;
  const lines = Array.from({ length: 14 }, (_, i) => {
    const x = (i / 14) * w;
    return `<line x1="${x}" y1="0" x2="${x + w * 0.3}" y2="${h}" stroke="white" stroke-opacity="0.04" stroke-width="1"/>`;
  }).join("");
  const person =
    kind === "portrait"
      ? `<circle cx="${w / 2}" cy="${h * 0.38}" r="${w * 0.17}" fill="white" fill-opacity="0.14"/>
         <path d="M ${w * 0.18} ${h} Q ${w * 0.2} ${h * 0.62} ${w / 2} ${h * 0.6} Q ${w * 0.8} ${h * 0.62} ${w * 0.82} ${h} Z" fill="white" fill-opacity="0.14"/>`
      : `<rect x="${w * 0.12}" y="${h * 0.2}" width="${w * 0.5}" height="${h * 0.42}" rx="${Math.min(w, h) * 0.03}" fill="white" fill-opacity="0.06" stroke="white" stroke-opacity="0.12"/>
         <rect x="${w * 0.42}" y="${h * 0.42}" width="${w * 0.44}" height="${h * 0.36}" rx="${Math.min(w, h) * 0.03}" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-opacity="0.5"/>
         <circle cx="${w * 0.78}" cy="${h * 0.26}" r="${Math.min(w, h) * 0.08}" fill="none" stroke="white" stroke-opacity="0.15" stroke-width="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
    </linearGradient>
    <radialGradient id="r" cx="${cx}%" cy="${cy}%" r="70%">
      <stop offset="0" stop-color="${c}" stop-opacity="0.55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#r)"/>
  ${lines}
  ${person}
  <text x="${w - 24}" y="${h - 24}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="${Math.max(14, Math.round(w / 48))}" fill="white" fill-opacity="0.45">${label}</text>
</svg>`;
}

async function jpg(path, opts) {
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  await sharp(Buffer.from(scene(opts)))
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(file);
}

async function avatar(path, seed, initials) {
  const [a, , c] = palettes[seed % palettes.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" fill="${a}"/><circle cx="64" cy="64" r="64" fill="${c}" fill-opacity="0.35"/><text x="64" y="76" text-anchor="middle" font-family="Arial" font-weight="700" font-size="40" fill="white">${initials}</text></svg>`;
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).png().toFile(file);
}

const tasks = [];
tasks.push(
  jpg("hero/hero.jpg", { w: 1052, h: 1204, seed: 0, label: "Gtation · hero image", kind: "scene" }),
);
tasks.push(
  jpg("about/about.jpg", {
    w: 832,
    h: 1000,
    seed: 1,
    label: "Gtation · about image",
    kind: "scene",
  }),
);
for (let i = 1; i <= 6; i++) {
  tasks.push(
    jpg(`projects/project-${i}.jpg`, {
      w: 1040,
      h: 1000,
      seed: i,
      label: `Project ${i} · placeholder`,
      kind: "scene",
    }),
  );
  tasks.push(
    jpg(`services/service-${i}.jpg`, {
      w: 1600,
      h: 700,
      seed: i + 2,
      label: `Service ${i} · placeholder`,
      kind: "scene",
    }),
  );
  tasks.push(
    jpg(`news/post-${i}.jpg`, {
      w: 1200,
      h: 800,
      seed: i + 4,
      label: `Blog post ${i} · placeholder`,
      kind: "scene",
    }),
  );
}
for (let i = 1; i <= 6; i++) {
  tasks.push(
    jpg(`gallery/gallery-${i}.jpg`, {
      w: 1000,
      h: 700,
      seed: i + 1,
      label: `Gallery ${i} · placeholder`,
      kind: "scene",
    }),
  );
}
for (let i = 1; i <= 8; i++) {
  tasks.push(
    jpg(`team/member-${i}.jpg`, {
      w: 640,
      h: 760,
      seed: i,
      label: `Team member ${i}`,
      kind: "portrait",
    }),
  );
}
const initials = ["RH", "SM", "AR", "TJ", "RA", "PA"];
initials.forEach((ini, i) => tasks.push(avatar(`avatars/avatar-${i + 1}.png`, i, ini)));

const clientNames = [
  "Travel Jai",
  "Rich Apparel",
  "Point Apparel",
  "Nesh Foundation",
  "Marinara",
  "Lumii",
  "K2",
  "Fabriklo",
  "Colaz Aesthetics",
  "Chambray Sourcing",
  "Chambray Fashion",
  "Canvas",
];
mkdirSync(join(OUT, "clients"), { recursive: true });
clientNames.forEach((name) => {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="40" viewBox="0 0 200 40"><text x="100" y="27" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${name.length > 14 ? 16 : 20}" font-weight="700" fill="#0B0D17">${name}</text></svg>`;
  writeFileSync(join(OUT, "clients", `${slug}.svg`), svg);
});

await Promise.all(tasks);
console.log(`Generated ${tasks.length} placeholder images in public/images`);
