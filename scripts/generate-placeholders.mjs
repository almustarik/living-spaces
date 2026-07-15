/**
 * MOSS & MORTAR — placeholder art generator.
 *
 * Generates the full set of placeholder images as hand-tuned generative SVGs
 * (architectural scenes + isolated ornamental plants) so the layout, art
 * direction and animation choreography can be built and reviewed before the
 * final photography is collected. See README-images.md for the photo specs
 * that will replace each file.
 *
 * Run: npm run placeholders
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "public", "images");

/* ------------------------------------------------------------------ */
/* utilities                                                           */
/* ------------------------------------------------------------------ */

// Deterministic PRNG so regenerated art is stable across runs.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PAL = {
  concrete: "#d8d3c8",
  stone: "#aaa396",
  charcoal: "#171a17",
  offWhite: "#f1efe7",
  soil: "#4d3527",
  moss: "#384f36",
  fern: "#66815c",
  leaf: "#8ca578",
  lime: "#cbd5a8",
  water: "#a9c5bd",
  deep: "#243122",
  wood: "#8a6b4f",
  woodDark: "#6d5340",
  gold: "#d9b07a",
};

const GREENS = [PAL.deep, PAL.moss, PAL.fern, PAL.leaf, PAL.lime];

function doc(w, h, body, { bg = null } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.06"/></feComponentTransfer><feComposite operator="over" in2="SourceGraphic"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}
${body}
<rect width="${w}" height="${h}" fill="#808080" opacity="0.05" filter="url(#grain)"/>
</svg>`;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function gradient(id, from, to, angle = 90) {
  const rad = ((angle - 90) * Math.PI) / 180;
  const x2 = 0.5 + Math.cos(rad) * 0.5;
  const y2 = 0.5 + Math.sin(rad) * 0.5;
  return `<linearGradient id="${id}" x1="${1 - x2}" y1="${1 - y2}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
}

/** Tapered leaf: pointed at base and tip, curved by `bow`. */
function leaf(x, y, angle, len, width, fill, opacity = 1, bow = 0.25) {
  const rad = (angle * Math.PI) / 180;
  const tx = x + Math.cos(rad) * len;
  const ty = y + Math.sin(rad) * len;
  const mx = (x + tx) / 2;
  const my = (y + ty) / 2;
  const px = -Math.sin(rad);
  const py = Math.cos(rad);
  const w = len * width;
  const b = len * bow * 0;
  const c1x = mx + px * w + Math.cos(rad) * b;
  const c1y = my + py * w + Math.sin(rad) * b;
  const c2x = mx - px * w;
  const c2y = my - py * w;
  return `<path d="M ${x.toFixed(1)} ${y.toFixed(1)} Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="${fill}" opacity="${opacity}"/>`;
}

function stem(x1, y1, x2, y2, bend, width, color, opacity = 1) {
  const mx = (x1 + x2) / 2 + bend;
  const my = (y1 + y2) / 2;
  return `<path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" opacity="${opacity}"/>`;
}

function pot(cx, baseY, w, h, color = "#b8ada0", rim = true) {
  const topW = w;
  const botW = w * 0.72;
  const y0 = baseY - h;
  return `<g>
<path d="M ${cx - topW / 2} ${y0} L ${cx + topW / 2} ${y0} L ${cx + botW / 2} ${baseY} L ${cx - botW / 2} ${baseY} Z" fill="${color}"/>
<path d="M ${cx - topW / 2} ${y0} L ${cx} ${y0} L ${cx - botW / 2 + (cx - cx)} ${baseY} L ${cx - botW / 2} ${baseY} Z" fill="#000" opacity="0.12"/>
${rim ? `<rect x="${cx - topW / 2 - 6}" y="${y0 - 14}" width="${topW + 12}" height="18" rx="4" fill="${color}"/><rect x="${cx - topW / 2 - 6}" y="${y0 - 14}" width="${topW + 12}" height="18" rx="4" fill="#000" opacity="0.08"/>` : ""}
<ellipse cx="${cx}" cy="${baseY + 6}" rx="${botW * 0.7}" ry="10" fill="#000" opacity="0.14"/>
</g>`;
}

/* ------------------------------------------------------------------ */
/* plant species                                                       */
/* ------------------------------------------------------------------ */

function quad(p0, p1, p2, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

/** Palm frond: curved rachis with leaflets fanned along it. */
function frond(x, y, angle, len, color, rnd, leafletLen = 0.28) {
  const rad = (angle * Math.PI) / 180;
  const droop = len * 0.45;
  const p0 = [x, y];
  const p2 = [x + Math.cos(rad) * len, y + Math.sin(rad) * len + droop * 0.4];
  const p1 = [x + Math.cos(rad) * len * 0.55, y + Math.sin(rad) * len * 0.55 - droop * 0.35];
  let s = `<path d="M ${p0[0]} ${p0[1]} Q ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}" stroke="${color}" stroke-width="4" fill="none"/>`;
  const n = 11;
  for (let i = 2; i <= n; i++) {
    const t = i / n;
    const [px, py] = quad(p0, p1, p2, t);
    const [qx, qy] = quad(p0, p1, p2, Math.min(1, t + 0.03));
    const dirDeg = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
    const ll = len * leafletLen * (1 - t * 0.55) * (0.85 + rnd() * 0.3);
    s += leaf(px, py, dirDeg - 52 - rnd() * 14, ll, 0.16, color, 0.92);
    s += leaf(px, py, dirDeg + 52 + rnd() * 14, ll, 0.16, color, 0.92);
  }
  return s;
}

function plantArecaPalm(cx, baseY, scale, rnd) {
  let s = "";
  for (let i = 0; i < 7; i++) {
    const a = -90 + (i - 3) * 26 + (rnd() - 0.5) * 10;
    const c = GREENS[1 + ((i + 1) % 3)];
    s += frond(cx + (rnd() - 0.5) * 30, baseY - 60 * scale, a, (300 + rnd() * 130) * scale, c, rnd);
  }
  return s;
}

function plantMonstera(cx, baseY, scale, rnd) {
  let s = "";
  for (let i = 0; i < 6; i++) {
    const a = -90 + (i - 2.5) * 30 + (rnd() - 0.5) * 12;
    const len = (230 + rnd() * 120) * scale;
    const rad = (a * Math.PI) / 180;
    const tipX = cx + Math.cos(rad) * len;
    const tipY = baseY - 40 + Math.sin(rad) * len;
    const c = GREENS[1 + (i % 2)];
    s += stem(cx, baseY - 20, tipX, tipY, (rnd() - 0.5) * 60, 6 * scale, PAL.moss);
    // big lobed leaf drawn as overlapping tapered lobes around the tip
    const leafAng = a + (rnd() - 0.5) * 20;
    const L = (150 + rnd() * 60) * scale;
    for (let k = -2; k <= 2; k++) {
      s += leaf(tipX, tipY, leafAng + k * 16, L * (1 - Math.abs(k) * 0.16), 0.3, c, 1);
    }
    // fenestration slits
    for (let k = -1; k <= 1; k++) {
      const sr = ((leafAng + k * 18) * Math.PI) / 180;
      s += `<line x1="${tipX + Math.cos(sr) * L * 0.25}" y1="${tipY + Math.sin(sr) * L * 0.25}" x2="${tipX + Math.cos(sr) * L * 0.8}" y2="${tipY + Math.sin(sr) * L * 0.8}" stroke="${PAL.deep}" stroke-width="${5 * scale}" opacity="0.5" stroke-linecap="round"/>`;
    }
  }
  return s;
}

function plantSnake(cx, baseY, scale, rnd) {
  let s = "";
  for (let i = 0; i < 9; i++) {
    const off = (i - 4) * 26 * scale;
    const a = -90 + (i - 4) * 7 + (rnd() - 0.5) * 6;
    const len = (260 + rnd() * 160) * scale;
    s += leaf(cx + off, baseY - 10, a, len, 0.09, i % 2 ? PAL.moss : PAL.fern);
    s += leaf(cx + off, baseY - 10, a, len * 0.9, 0.045, PAL.lime, 0.65);
  }
  return s;
}

function plantFern(cx, baseY, scale, rnd) {
  let s = "";
  for (let i = 0; i < 10; i++) {
    const a = -90 + (i - 4.5) * 21 + (rnd() - 0.5) * 8;
    s += frond(cx, baseY - 30, a, (200 + rnd() * 90) * scale, GREENS[1 + (i % 3)], rnd, 0.2);
  }
  return s;
}

function bigLeafPlant(cx, baseY, scale, rnd, { color = PAL.moss, w = 0.34, count = 7, spread = 26, len = 200 } = {}) {
  let s = "";
  for (let i = 0; i < count; i++) {
    const a = -90 + (i - (count - 1) / 2) * spread + (rnd() - 0.5) * 10;
    const L = (len * 0.7 + rnd() * len * 0.6) * scale;
    const rad = (a * Math.PI) / 180;
    const sx = cx + (rnd() - 0.5) * 20;
    const tipX = sx + Math.cos(rad) * L;
    const tipY = baseY - 30 + Math.sin(rad) * L;
    s += stem(sx, baseY - 10, tipX, tipY, (rnd() - 0.5) * 40, 5 * scale, color);
    s += leaf(tipX, tipY, a + (rnd() - 0.5) * 16, L * 0.75, w, i % 2 ? color : GREENS[2], 1);
    s += leaf(tipX, tipY, a + (rnd() - 0.5) * 16, L * 0.55, w * 0.4, PAL.lime, 0.25);
  }
  return s;
}

function plantCalathea(cx, baseY, scale, rnd) {
  let s = "";
  for (let i = 0; i < 8; i++) {
    const a = -90 + (i - 3.5) * 24 + (rnd() - 0.5) * 8;
    const L = (150 + rnd() * 90) * scale;
    const rad = (a * Math.PI) / 180;
    const tipX = cx + Math.cos(rad) * L;
    const tipY = baseY - 30 + Math.sin(rad) * L;
    s += stem(cx, baseY - 10, tipX, tipY, (rnd() - 0.5) * 30, 4 * scale, PAL.fern);
    const c = i % 2 ? PAL.moss : PAL.fern;
    s += `<ellipse cx="${tipX}" cy="${tipY}" rx="${L * 0.32}" ry="${L * 0.45}" fill="${c}" transform="rotate(${a + 90} ${tipX} ${tipY})"/>`;
    for (let k = 1; k <= 3; k++) {
      s += `<ellipse cx="${tipX}" cy="${tipY}" rx="${L * 0.32 * (1 - k * 0.26)}" ry="${L * 0.45 * (1 - k * 0.26)}" fill="none" stroke="${PAL.lime}" stroke-width="2.5" opacity="0.5" transform="rotate(${a + 90} ${tipX} ${tipY})"/>`;
    }
  }
  return s;
}

function plantPothos(cx, baseY, scale, rnd) {
  // trailing vine — grows downward from a hanging point
  let s = "";
  for (let i = 0; i < 6; i++) {
    const sx = cx + (i - 2.5) * 34 * scale;
    const len = (260 + rnd() * 200) * scale;
    const bend = (rnd() - 0.5) * 120;
    s += stem(sx, baseY, sx + bend * 0.4, baseY + len, bend, 3.5, PAL.fern);
    const steps = 5;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const px = sx + bend * 0.4 * t + bend * t * (1 - t);
      const py = baseY + len * t;
      const c = GREENS[1 + ((i + k) % 3)];
      s += leaf(px, py, 150 + rnd() * 60 + (k % 2 ? 0 : 120), (46 + rnd() * 26) * scale, 0.42, c);
    }
  }
  return s;
}

function plantBougainvillea(cx, baseY, scale, rnd) {
  let s = "";
  const magenta = "#a34d6e";
  for (let i = 0; i < 9; i++) {
    const a = -90 + (i - 4) * 22 + (rnd() - 0.5) * 14;
    const L = (200 + rnd() * 140) * scale;
    const rad = (a * Math.PI) / 180;
    const tipX = cx + Math.cos(rad) * L;
    const tipY = baseY - 20 + Math.sin(rad) * L;
    s += stem(cx, baseY, tipX, tipY, (rnd() - 0.5) * 70, 3.5, PAL.moss);
    for (let k = 0; k < 6; k++) {
      const t = 0.3 + (k / 6) * 0.7;
      const px = cx + (tipX - cx) * t + (rnd() - 0.5) * 24;
      const py = baseY - 20 + (tipY - baseY + 20) * t + (rnd() - 0.5) * 24;
      s += leaf(px, py, rnd() * 360, (26 + rnd() * 16) * scale, 0.4, GREENS[1 + (k % 2)]);
      if (t > 0.55)
        s += leaf(px + 8, py - 8, rnd() * 360, (22 + rnd() * 14) * scale, 0.44, magenta, 0.9);
    }
  }
  return s;
}

function plantPeaceLily(cx, baseY, scale, rnd) {
  let s = bigLeafPlant(cx, baseY, scale, rnd, { color: PAL.deep, w: 0.26, count: 8, spread: 22, len: 190 });
  for (let i = 0; i < 3; i++) {
    const a = -90 + (i - 1) * 18;
    const L = (250 + rnd() * 60) * scale;
    const rad = (a * Math.PI) / 180;
    const tipX = cx + Math.cos(rad) * L;
    const tipY = baseY - 20 + Math.sin(rad) * L;
    s += stem(cx, baseY - 10, tipX, tipY, (rnd() - 0.5) * 20, 4, PAL.fern);
    s += leaf(tipX, tipY, a, L * 0.35, 0.3, PAL.offWhite, 0.96);
    s += `<circle cx="${tipX + Math.cos(rad) * 14}" cy="${tipY + Math.sin(rad) * 14}" r="${5 * scale}" fill="${PAL.gold}"/>`;
  }
  return s;
}

const SPECIES = {
  "monstera": { draw: plantMonstera, potW: 190 },
  "areca-palm": { draw: plantArecaPalm, potW: 200 },
  "bird-of-paradise": {
    draw: (cx, y, sc, r) => bigLeafPlant(cx, y, sc, r, { color: PAL.moss, w: 0.24, count: 6, spread: 24, len: 300 }),
    potW: 190,
  },
  "snake-plant": { draw: plantSnake, potW: 180 },
  "fiddle-leaf-fig": {
    draw: (cx, y, sc, r) => bigLeafPlant(cx, y, sc, r, { color: PAL.fern, w: 0.4, count: 9, spread: 20, len: 230 }),
    potW: 180,
  },
  "rubber-plant": {
    draw: (cx, y, sc, r) => bigLeafPlant(cx, y, sc, r, { color: PAL.deep, w: 0.38, count: 8, spread: 22, len: 210 }),
    potW: 180,
  },
  "calathea": { draw: plantCalathea, potW: 170 },
  "boston-fern": { draw: plantFern, potW: 190 },
  "pothos": { draw: plantPothos, potW: 170, hanging: true },
  "bougainvillea": { draw: plantBougainvillea, potW: 190 },
  "philodendron": {
    draw: (cx, y, sc, r) => bigLeafPlant(cx, y, sc, r, { color: PAL.moss, w: 0.44, count: 8, spread: 26, len: 180 }),
    potW: 180,
  },
  "peace-lily": { draw: plantPeaceLily, potW: 180 },
};

function plantFile(slug, seed) {
  const rnd = mulberry32(seed);
  const sp = SPECIES[slug];
  const W = 800;
  const H = 1000;
  let body = "";
  if (sp.hanging) {
    body += pot(W / 2, 300, sp.potW, 130, "#b8ada0");
    body += sp.draw(W / 2, 290, 1.1, rnd);
  } else {
    const baseY = H - 160;
    body += sp.draw(W / 2, baseY - 120, 1.15, rnd);
    body += pot(W / 2, baseY, sp.potW, 150, "#b8ada0");
  }
  return doc(W, H, body); // transparent background
}

/* ------------------------------------------------------------------ */
/* architectural scenes                                                */
/* ------------------------------------------------------------------ */

function citySkyline(w, y, color, rnd, opacity = 1) {
  let s = `<g opacity="${opacity}">`;
  let x = -20;
  while (x < w + 20) {
    const bw = 60 + rnd() * 140;
    const bh = 60 + rnd() * 180;
    s += `<rect x="${x}" y="${y - bh}" width="${bw}" height="${bh}" fill="${color}"/>`;
    x += bw + rnd() * 30;
  }
  return s + "</g>";
}

function deckPlanks(w, yTop, yBot, tone = PAL.wood) {
  let s = `<rect x="0" y="${yTop}" width="${w}" height="${yBot - yTop}" fill="${tone}"/>`;
  const n = 9;
  for (let i = 1; i < n; i++) {
    const y = yTop + ((yBot - yTop) / n) * i;
    s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${PAL.woodDark}" stroke-width="3" opacity="0.55"/>`;
  }
  return s;
}

function planterBox(x, y, w, h, tone = PAL.woodDark) {
  return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="6" fill="${tone}"/><rect x="${x}" y="${y - h}" width="${w}" height="12" rx="6" fill="#000" opacity="0.15"/>`;
}

function lightHaze(w, h, cx, cy, r, color, opacity) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}" filter="url(#soft)"/>`;
}

function sceneHeroEmpty() {
  const W = 1920;
  const H = 1200;
  const rnd = mulberry32(7);
  let s = `<defs>${gradient("wall", "#e2ddd2", "#c9c3b6", 100)}${gradient("floor", "#cfc9bc", "#b5aea0", 90)}${gradient("win", "#f4f1e6", "#ddd8c8", 90)}</defs>`;
  s += `<rect width="${W}" height="820" fill="url(#wall)"/>`;
  s += `<rect y="820" width="${W}" height="${H - 820}" fill="url(#floor)"/>`;
  // large window, right side
  s += `<rect x="1210" y="130" width="520" height="700" fill="url(#win)"/>`;
  s += `<rect x="1210" y="130" width="520" height="700" fill="none" stroke="#8f897c" stroke-width="10"/>`;
  s += `<line x1="1470" y1="130" x2="1470" y2="830" stroke="#8f897c" stroke-width="8"/>`;
  s += `<line x1="1210" y1="480" x2="1730" y2="480" stroke="#8f897c" stroke-width="8"/>`;
  // light beam from window across the floor
  s += `<path d="M 1210 830 L 1730 830 L 1350 1200 L 520 1200 Z" fill="#f4ead2" opacity="0.5" filter="url(#soft)"/>`;
  s += lightHaze(W, H, 1460, 460, 420, "#f7efdb", 0.5);
  // wall seams — cast concrete panels
  for (let i = 1; i < 5; i++) {
    s += `<line x1="${i * 300}" y1="0" x2="${i * 300}" y2="820" stroke="#b5aea0" stroke-width="2" opacity="0.6"/>`;
  }
  s += `<line x1="0" y1="820" x2="${W}" y2="820" stroke="#9d968a" stroke-width="3" opacity="0.7"/>`;
  // minimal bench silhouette
  s += `<rect x="330" y="740" width="420" height="26" rx="4" fill="#4a453c"/><rect x="360" y="766" width="18" height="64" fill="#4a453c"/><rect x="690" y="766" width="18" height="64" fill="#4a453c"/>`;
  s += `<ellipse cx="540" cy="842" rx="240" ry="16" fill="#000" opacity="0.1"/>`;
  // faint leaf shadow on the wall — the first hint of life
  const g = mulberry32(21);
  let shadow = "";
  for (let i = 0; i < 14; i++) {
    shadow += leaf(240 + g() * 420, 240 + g() * 300, g() * 360, 60 + g() * 90, 0.35, "#8f897c", 0.16);
  }
  s += `<g filter="url(#soft)">${shadow}</g>`;
  return doc(W, H, s, { bg: "#d8d3c8" });
}

function sceneRooftop(alive) {
  const W = 1920;
  const H = 1200;
  const rnd = mulberry32(alive ? 40 : 41);
  const sky = alive ? gradient("sky", "#f2dfb8", "#dcd3bd", 90) : gradient("sky", "#dcd8cc", "#c6c1b3", 90);
  let s = `<defs>${sky}${gradient("par", "#c9c3b6", "#a8a294", 90)}</defs>`;
  s += `<rect width="${W}" height="760" fill="url(#sky)"/>`;
  if (alive) s += `<circle cx="1560" cy="240" r="150" fill="#f6e3ae" opacity="0.9" filter="url(#soft)"/>`;
  s += citySkyline(W, 700, alive ? "#b3a893" : "#a8a294", rnd, 0.7);
  s += citySkyline(W, 740, alive ? "#96896f" : "#8f897c", mulberry32(9), 0.85);
  // parapet wall + floor
  s += `<rect y="700" width="${W}" height="140" fill="url(#par)"/>`;
  s += `<rect y="700" width="${W}" height="14" fill="#f1efe7" opacity="0.6"/>`;
  if (alive) {
    s += deckPlanks(W, 840, H);
    // planters along the parapet
    for (let i = 0; i < 5; i++) {
      const x = 90 + i * 380;
      s += planterBox(x, 850, 260, 90);
      const g = mulberry32(60 + i);
      if (i % 2 === 0) s += plantFern(x + 130, 775, 0.55, g);
      else s += plantSnake(x + 130, 775, 0.6, g);
    }
    // hero plants
    s += plantArecaPalm(360, 900, 0.95, mulberry32(70));
    s += pot(360, 1060, 210, 150, "#9a8f80");
    s += plantMonstera(1560, 930, 0.85, mulberry32(71));
    s += pot(1560, 1070, 200, 140, "#9a8f80");
    s += plantBougainvillea(1080, 880, 0.7, mulberry32(72));
    s += pot(1080, 1000, 170, 120, "#9a8f80");
    // low seating
    s += `<rect x="700" y="1010" width="360" height="30" rx="8" fill="#6d5340"/><rect x="720" y="1040" width="20" height="50" fill="#6d5340"/><rect x="1020" y="1040" width="20" height="50" fill="#6d5340"/>`;
    // golden wash
    s += `<rect width="${W}" height="${H}" fill="#e8b96a" opacity="0.1"/>`;
  } else {
    s += `<rect y="840" width="${W}" height="${H - 840}" fill="#bdb7a9"/>`;
    for (let i = 1; i < 7; i++) {
      s += `<line x1="${(W / 7) * i}" y1="840" x2="${(W / 7) * i - 120}" y2="${H}" stroke="#a8a294" stroke-width="2" opacity="0.7"/>`;
    }
    // a lone abandoned pot, a coiled hose — the "before" story
    s += pot(1500, 1080, 130, 100, "#a09585");
    s += `<ellipse cx="420" cy="1080" rx="110" ry="34" fill="none" stroke="#8f897c" stroke-width="14" opacity="0.8"/>`;
    s += `<ellipse cx="420" cy="1072" rx="80" ry="24" fill="none" stroke="#8f897c" stroke-width="12" opacity="0.8"/>`;
  }
  return doc(W, H, s, { bg: alive ? "#e5d9be" : "#d3cec1" });
}

function overlayDeck() {
  const W = 1920;
  const H = 1200;
  return doc(W, H, deckPlanks(W, 840, H));
}

function overlayPlanters() {
  const W = 1920;
  const H = 1200;
  let s = "";
  for (let i = 0; i < 5; i++) {
    s += planterBox(90 + i * 380, 850, 260, 90);
  }
  s += `<rect x="700" y="1010" width="360" height="30" rx="8" fill="#6d5340"/><rect x="720" y="1040" width="20" height="50" fill="#6d5340"/><rect x="1020" y="1040" width="20" height="50" fill="#6d5340"/>`;
  s += pot(360, 1060, 210, 150, "#9a8f80");
  s += pot(1560, 1070, 200, 140, "#9a8f80");
  s += pot(1080, 1000, 170, 120, "#9a8f80");
  return doc(W, H, s);
}

function overlayGreen() {
  const W = 1920;
  const H = 1200;
  let s = "";
  for (let i = 0; i < 5; i++) {
    const x = 90 + i * 380;
    const g = mulberry32(60 + i);
    if (i % 2 === 0) s += plantFern(x + 130, 775, 0.55, g);
    else s += plantSnake(x + 130, 775, 0.6, g);
  }
  s += plantArecaPalm(360, 900, 0.95, mulberry32(70));
  s += plantMonstera(1560, 930, 0.85, mulberry32(71));
  s += plantBougainvillea(1080, 880, 0.7, mulberry32(72));
  return doc(W, H, s);
}

function greenWallPanel(x, y, w, h, seed) {
  const rnd = mulberry32(seed);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${PAL.deep}"/>`;
  const n = Math.floor((w * h) / 2600);
  for (let i = 0; i < n; i++) {
    const px = x + 20 + rnd() * (w - 40);
    const py = y + 20 + rnd() * (h - 40);
    s += leaf(px, py, rnd() * 360, 26 + rnd() * 42, 0.42, GREENS[1 + Math.floor(rnd() * 3)], 0.9);
  }
  return s;
}

function sceneLivingWall() {
  const W = 1920;
  const H = 1200;
  let s = `<defs>${gradient("wall2", "#eae5da", "#cfc9bc", 100)}</defs>`;
  s += `<rect width="${W}" height="960" fill="url(#wall2)"/>`;
  s += `<rect y="960" width="${W}" height="${H - 960}" fill="#b5aea0"/>`;
  s += greenWallPanel(430, 120, 1060, 780, 5);
  s += lightHaze(W, H, 500, 200, 380, "#f7efdb", 0.35);
  s += `<rect x="700" y="900" width="520" height="24" rx="4" fill="#5b5348"/><rect x="730" y="924" width="16" height="60" fill="#5b5348"/><rect x="1174" y="924" width="16" height="60" fill="#5b5348"/>`;
  s += `<ellipse cx="960" cy="1000" rx="320" ry="18" fill="#000" opacity="0.1"/>`;
  s += pot(280, 1060, 170, 130, "#9a8f80");
  s += plantFern(280, 940, 0.8, mulberry32(31));
  s += pot(1660, 1050, 160, 120, "#9a8f80");
  s += plantSnake(1660, 940, 0.85, mulberry32(32));
  return doc(W, H, s, { bg: "#ddd8cc" });
}

function sceneBalcony() {
  const W = 1920;
  const H = 1200;
  const rnd = mulberry32(13);
  let s = `<defs>${gradient("sky3", "#efe4c8", "#d8d3c8", 90)}</defs>`;
  s += `<rect width="${W}" height="900" fill="url(#sky3)"/>`;
  s += citySkyline(W, 860, "#b3a893", rnd, 0.55);
  s += `<rect y="900" width="${W}" height="${H - 900}" fill="#c2bcae"/>`;
  // railing
  s += `<rect x="0" y="620" width="${W}" height="16" fill="#4a453c"/>`;
  for (let i = 0; i < 26; i++) {
    s += `<rect x="${40 + i * 74}" y="636" width="8" height="270" fill="#4a453c"/>`;
  }
  // hanging pothos from railing
  s += plantPothos(420, 640, 0.8, mulberry32(51));
  s += plantPothos(1500, 640, 0.75, mulberry32(52));
  // floor plants
  s += plantCalathea(320, 980, 0.8, mulberry32(53));
  s += pot(320, 1100, 170, 120, "#9a8f80");
  s += plantArecaPalm(1620, 950, 0.75, mulberry32(54));
  s += pot(1620, 1090, 180, 130, "#9a8f80");
  s += plantFern(1000, 1000, 0.7, mulberry32(55));
  s += pot(1000, 1110, 160, 110, "#9a8f80");
  // small stool + cup: someone lives here
  s += `<rect x="760" y="1030" width="120" height="16" rx="6" fill="#6d5340"/><rect x="775" y="1046" width="12" height="58" fill="#6d5340"/><rect x="853" y="1046" width="12" height="58" fill="#6d5340"/>`;
  s += `<rect x="800" y="1006" width="34" height="26" rx="4" fill="#f1efe7"/>`;
  s += `<rect width="${W}" height="${H}" fill="#e8c97a" opacity="0.07"/>`;
  return doc(W, H, s, { bg: "#e3ddcd" });
}

function sceneInnerForest() {
  const W = 1920;
  const H = 1200;
  let s = `<defs>${gradient("wall4", "#3b423a", "#242b24", 100)}</defs>`;
  s += `<rect width="${W}" height="940" fill="url(#wall4)"/>`;
  s += `<rect y="940" width="${W}" height="${H - 940}" fill="#57503f"/>`;
  // tall window with warm light
  s += `<rect x="820" y="100" width="300" height="840" fill="#f2e2b6" opacity="0.9"/>`;
  s += `<rect x="820" y="100" width="300" height="840" fill="none" stroke="#171a17" stroke-width="10"/>`;
  s += `<path d="M 820 940 L 1120 940 L 1420 1200 L 560 1200 Z" fill="#f2e2b6" opacity="0.28" filter="url(#soft)"/>`;
  s += plantArecaPalm(360, 860, 1.1, mulberry32(81));
  s += pot(360, 1040, 230, 160, "#4d3527");
  s += plantMonstera(1560, 880, 1, mulberry32(82));
  s += pot(1560, 1050, 210, 150, "#4d3527");
  s += bigLeafPlant(1180, 900, 0.9, mulberry32(83), { color: PAL.fern, w: 0.3, count: 6, spread: 24, len: 280 });
  s += pot(1180, 1030, 180, 130, "#4d3527");
  s += plantFern(700, 960, 0.8, mulberry32(84));
  s += pot(700, 1070, 170, 120, "#4d3527");
  s += lightHaze(W, H, 970, 400, 460, "#f2e2b6", 0.22);
  return doc(W, H, s, { bg: "#242b24" });
}

function sceneCourtyard() {
  // featured rooftop project — evening warmth
  const W = 1920;
  const H = 1200;
  const rnd = mulberry32(90);
  let s = `<defs>${gradient("sky5", "#e8c48f", "#cbb999", 90)}</defs>`;
  s += `<rect width="${W}" height="720" fill="url(#sky5)"/>`;
  s += `<circle cx="420" cy="300" r="130" fill="#f6dfa2" opacity="0.95" filter="url(#soft)"/>`;
  s += citySkyline(W, 680, "#9c8a68", rnd, 0.65);
  s += `<rect y="680" width="${W}" height="120" fill="#b3a288"/>`;
  s += deckPlanks(W, 800, H, "#96755a");
  for (let i = 0; i < 4; i++) {
    const x = 140 + i * 460;
    s += planterBox(x, 810, 300, 100, "#5d4736");
    const g = mulberry32(91 + i);
    s += (i % 2 ? plantSnake : plantFern)(x + 150, 730, 0.6, g);
  }
  s += plantArecaPalm(300, 880, 1, mulberry32(95));
  s += pot(300, 1050, 220, 150, "#5d4736");
  s += plantBougainvillea(1660, 860, 0.85, mulberry32(96));
  s += pot(1660, 1010, 190, 130, "#5d4736");
  // conversation corner
  s += `<rect x="820" y="990" width="420" height="34" rx="10" fill="#5d4736"/><rect x="850" y="1024" width="22" height="60" fill="#5d4736"/><rect x="1190" y="1024" width="22" height="60" fill="#5d4736"/>`;
  s += `<circle cx="1030" cy="940" r="26" fill="#f6dfa2" opacity="0.9"/><rect x="1024" y="962" width="12" height="34" fill="#4a453c"/>`;
  s += `<rect width="${W}" height="${H}" fill="#d98e4a" opacity="0.1"/>`;
  return doc(W, H, s, { bg: "#dfc9a2" });
}

function textureLeafShadow() {
  const W = 1200;
  const H = 800;
  const rnd = mulberry32(3);
  let s = `<g filter="url(#soft)">`;
  for (let i = 0; i < 26; i++) {
    s += leaf(rnd() * W, rnd() * H, rnd() * 360, 80 + rnd() * 140, 0.34, "#171a17", 0.35);
  }
  s += "</g>";
  return doc(W, H, s);
}

/* ------------------------------------------------------------------ */
/* write everything                                                    */
/* ------------------------------------------------------------------ */

const files = {
  "hero/empty-space.svg": sceneHeroEmpty(),
  "gardens/transformation-empty.svg": sceneRooftop(false),
  "gardens/transformation-alive.svg": sceneRooftop(true),
  "gardens/overlay-deck.svg": overlayDeck(),
  "gardens/overlay-planters.svg": overlayPlanters(),
  "gardens/overlay-green.svg": overlayGreen(),
  "gardens/floating-courtyard.svg": sceneCourtyard(),
  "gardens/quiet-balcony.svg": sceneBalcony(),
  "gardens/living-wall.svg": sceneLivingWall(),
  "gardens/inner-forest.svg": sceneInnerForest(),
  "textures/leaf-shadow.svg": textureLeafShadow(),
};

let seed = 100;
for (const slug of Object.keys(SPECIES)) {
  files[`plants/${slug}.svg`] = plantFile(slug, seed++);
}

for (const [rel, content] of Object.entries(files)) {
  const path = join(OUT, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
  console.log("wrote", rel);
}
console.log(`\n${Object.keys(files).length} placeholder images generated in public/images/`);
