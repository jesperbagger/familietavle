// Et opdigtet hus i to etager. Ligner bevidst ikke noget rigtigt hus; det skal kun belaste skærmen som en færdig model.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const W = 12, D = 8.5, H = 2.6, RIDGE = 6.6, CUT = 1.35; // meter
const LOT = { x0: -7, x1: 19, z0: -7, z1: 16 };
export const FOOT = { x0: 0, x1: W, z0: 0, z1: D };
export const BOUNDS = LOT;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- billeder tegnet i koden, så siden ikke henter noget ---------- */
function tex(size, meters, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / meters, 1 / meters);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 2;
  return t;
}
const noise = (g, s, n, cols, r) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = cols[(rnd() * cols.length) | 0];
    g.fillRect(rnd() * s, rnd() * s, r + rnd() * r, r + rnd() * r);
  }
};
const TEX = {
  brick: () => tex(256, 1.6, (g, s) => {
    g.fillStyle = "#cfc6b8"; g.fillRect(0, 0, s, s);
    const rows = 16, h = s / rows, w = s / 4;
    for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) {
      const l = 74 + rnd() * 10;
      g.fillStyle = `hsl(${32 + rnd() * 8} 24% ${l}%)`;
      g.fillRect(x * w + (y % 2 ? w / 2 : 0) + 2, y * h + 2, w - 4, h - 4);
    }
  }),
  roof: () => tex(256, 2.4, (g, s) => {
    g.fillStyle = "#3d434b"; g.fillRect(0, 0, s, s);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = `hsl(215 10% ${25 + rnd() * 7}%)`;
      g.fillRect(x * 32 + 1, y * 32, 30, 28);
    }
  }),
  grass: () => tex(512, 7, (g, s) => { g.fillStyle = "#6f9150"; g.fillRect(0, 0, s, s); noise(g, s, 9000, ["#7da05a", "#658648", "#88a862", "#5d7d43"], 2); }),
  pave: () => tex(256, 2.4, (g, s) => {
    g.fillStyle = "#8d8f90"; g.fillRect(0, 0, s, s);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { g.fillStyle = `hsl(210 4% ${62 + rnd() * 9}%)`; g.fillRect(x * 64 + (y % 2) * 32 + 1, y * 32 + 1, 62, 30); }
  }),
  wood: () => tex(256, 1.8, (g, s) => {
    for (let x = 0; x < 8; x++) { g.fillStyle = `hsl(31 38% ${58 + rnd() * 9}%)`; g.fillRect(x * 32, 0, 31, s); g.fillStyle = "#8a6a45"; g.fillRect(x * 32 + 31, 0, 1, s); }
  }),
  tile: () => tex(128, 1.2, (g, s) => { g.fillStyle = "#b9c0c4"; g.fillRect(0, 0, s, s); for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = "#e6eaec"; g.fillRect(x * 64 + 1, y * 64 + 1, 62, 62); } }),
  snow: () => tex(256, 5, (g, s) => { g.fillStyle = "#eef3f8"; g.fillRect(0, 0, s, s); noise(g, s, 900, ["#e4ebf3", "#f8fbfe"], 5); }),
};

/* ---------- samler alt med samme materiale i ét stykke, så grafikchippen får få tegnekald ---------- */
class Bin {
  constructor() { this.m = new Map(); }
  add(mat, geo, color = "#ffffff") {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal, c = new THREE.Color(color);
    const uv = new Float32Array(p.count * 2), col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const [u, v] = ay > 0.95 ? [x, z] : ax > az ? [z, y] : [x, ay > 0.3 ? z * 1.25 : y];
      uv[i * 2] = u; uv[i * 2 + 1] = v;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const o = new THREE.BufferGeometry();
    o.setAttribute("position", p); o.setAttribute("normal", n);
    o.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    o.setAttribute("color", new THREE.BufferAttribute(col, 3));
    if (!this.m.has(mat)) this.m.set(mat, []);
    this.m.get(mat).push(o);
  }
  box(mat, x, y, z, w, h, d, color) {
    this.add(mat, new THREE.BoxGeometry(w, h, d).translate(x + w / 2, y + h / 2, z + d / 2), color);
  }
  poly(mat, pts, color) { // trekanter: [[a,b,c], ...]
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts.flat(2)), 3));
    this.add(mat, g, color);
  }
  group(mats, shadow = true) {
    const out = new THREE.Group();
    for (const [k, list] of this.m) {
      const mesh = new THREE.Mesh(mergeGeometries(list), mats[k]);
      list.forEach((g) => g.dispose());
      mesh.castShadow = shadow && k !== "glass" && k !== "grass" && k !== "pave";
      mesh.receiveShadow = shadow;
      out.add(mesh);
    }
    return out;
  }
}

/* ---------- møbler ---------- */
const F = {
  bed(b, x, z, w, d, col) { b.box("plain", x, 0, z, w, .3, d, "#8b6b4a"); b.box("plain", x + .05, .3, z + .05, w - .1, .2, d - .1, "#f4f1ea"); b.box("plain", x + .05, .42, z + .7, w - .1, .13, d - .75, col); b.box("plain", x, 0, z - .06, w, .95, .08, "#7a5c3e"); for (let i = 0; i < Math.round(w); i++) b.box("plain", x + .12 + i * (w / Math.round(w)), .5, z + .12, w / Math.round(w) - .24, .14, .42, "#ffffff"); },
  sofa(b, x, z, w, col) { b.box("plain", x, .08, z, w, .36, .9, col); b.box("plain", x, .08, z, w, .78, .24, col); b.box("plain", x, .08, z, .2, .58, .9, col); b.box("plain", x + w - .2, .08, z, .2, .58, .9, col); for (let i = 0; i < 3; i++) b.box("plain", x + .24 + i * (w - .48) / 3, .44, z + .26, (w - .54) / 3, .1, .6, "#d9dde2"); },
  table(b, x, z, w, d, col, h = .74) { b.box("plain", x, h - .05, z, w, .05, d, col); for (const [a, c] of [[.05, .05], [w - .12, .05], [.05, d - .12], [w - .12, d - .12]]) b.box("plain", x + a, 0, z + c, .07, h - .05, .07, col); },
  chair(b, x, z, back, col) { this.table(b, x, z, .44, .44, col, .46); b.box("plain", x, .46, back > 0 ? z + .4 : z, .44, .45, .04, col); },
  round(b, x, z, r, h, col, y = 0) { b.add("plain", new THREE.CylinderGeometry(r, r, h, 20).translate(x, y + h / 2, z), col); },
  plant(b, x, z, s = 1) { this.round(b, x, z, .16 * s, .3 * s, "#c9c3b8"); b.add("plain", new THREE.IcosahedronGeometry(.34 * s, 1).translate(x, .62 * s, z), "#4f7d4a"); },
  shelf(b, x, z, w, d, h) { b.box("plain", x, 0, z, w, h, d, "#e9e4da"); for (let i = 0; i < w * 9; i++) b.box("plain", x + .04 + i * .11, .5, z + d - .02, .07, .22 + rnd() * .1, .05, `hsl(${rnd() * 360}, 38%, 52%)`); },
};

const wall = "#f3efe8";
// En væg langs x eller z med huller til døre: gaps = [[fra, til], ...]
function run(b, mat, axis, at, from, to, h, t, gaps, color) {
  let p = from;
  const seg = (a, c) => c - a > .01 && (axis === "x" ? b.box(mat, a, 0, at - t / 2, c - a, h, t, color) : b.box(mat, at - t / 2, 0, a, t, h, c - a, color));
  for (const [a, c] of gaps) { seg(p, a); p = c; }
  seg(p, to);
}
const ROOMS0 = [["Køkken", 2, 1.95], ["Spisestue", 5.75, 1.95], ["Stue", 9.8, 1.95], ["Gang", 4, 4.55], ["Baggang", 1.2, 6.9], ["Bad", 3.7, 6.9], ["Entré", 5.9, 6.9], ["Værelse", 8.2, 6.9], ["Legerum", 10.9, 6.9]];
const ROOMS1 = [["Soveværelse", 2.5, 4.2], ["Repos", 6.1, 5.6], ["Toilet", 6.1, 2.6], ["Værelse", 9.6, 4.2]];

function floor0() {
  const b = new Bin();
  b.box("wood", 0, -.1, 0, W, .1, D); // gulv
  b.box("tile", 0, 0, 0, 4, .012, 3.9); b.box("tile", 0, 0, 5.2, 5, .012, D - 5.2);
  run(b, "plain", "x", .15, 0, W, CUT, .3, [], wall); run(b, "plain", "x", D - .15, 0, W, CUT, .3, [[5.4, 6.4]], wall);
  run(b, "plain", "z", .15, 0, D, CUT, .3, [], wall); run(b, "plain", "z", W - .15, 0, D, CUT, .3, [], wall);
  run(b, "plain", "x", 3.9, .3, W - .3, CUT, .1, [[1.6, 2.5], [5.2, 6.4], [8.6, 9.8]], wall);
  run(b, "plain", "x", 5.2, .3, W - .3, CUT, .1, [[.8, 1.6], [3.3, 4.1], [5.3, 6.5], [7.8, 8.6], [10.4, 11.2]], wall);
  for (const [x, g] of [[4, [[1.3, 2.5]]], [7.5, [[1, 2.9]]]]) run(b, "plain", "z", x, .3, 3.9, CUT, .1, g, wall);
  for (const x of [2.4, 5, 6.8, 9.6]) run(b, "plain", "z", x, 5.2, D - .3, CUT, .1, [], wall);
  // vinduer i den skårne ydervæg
  for (const x of [1.2, 4.9, 8.6, 10]) b.box("glass", x, .9, -.02, 1.2, .46, .34);
  for (const x of [2.9, 7.4, 10.2]) b.box("glass", x, .9, D - .32, 1.1, .46, .34);
  b.box("glass", W - .32, .5, 1.1, .34, .86, 1.8);
  // køkken
  b.box("plain", .32, 0, .32, 3.4, .9, .62, "#f7f7f5"); b.box("plain", .32, .9, .32, 3.4, .04, .64, "#4a4d50");
  b.box("plain", .32, 0, .94, .62, .9, 2.2, "#f7f7f5"); b.box("plain", .32, .9, .94, .64, .04, 2.2, "#4a4d50");
  b.box("plain", 1.5, .945, .4, .6, .01, .5, "#15171a"); b.box("plain", 2.6, .945, .42, .5, .012, .4, "#aab0b5"); b.box("plain", 3.1, 0, .32, .62, 1.34, .66, "#c9ced2");
  // spisestue
  F.table(b, 4.75, 1.35, 2, 1, "#a57c4f");
  for (let i = 0; i < 3; i++) { F.chair(b, 4.9 + i * .62, .82, -1, "#33383d"); F.chair(b, 4.9 + i * .62, 2.42, 1, "#33383d"); }
  F.round(b, 5.75, 1.85, .1, .22, "#d8b24a", .74);
  // stue
  b.box("plain", 8.4, .012, 1, 2.7, .015, 2, "#b9c4c9"); F.sofa(b, 8.5, .45, 2.5, "#5d7486"); F.table(b, 9.2, 1.75, 1.2, .6, "#c69c6d", .42);
  b.box("plain", 8.7, 0, 3.4, 2, .42, .38, "#e9e4da"); b.box("plain", 9, .45, 3.58, 1.4, .8, .05, "#101214"); F.plant(b, 11.3, .8, 1.3); F.plant(b, 7.95, 3.4, 1);
  // baggang, bad, entré
  F.round(b, .75, 7.8, .24, .01, "#333", .86); b.box("plain", .4, 0, 7.5, .62, .86, .62, "#ffffff"); b.box("plain", 1.06, 0, 7.5, .62, .86, .62, "#ffffff"); F.shelf(b, .35, 5.35, .4, .35, 1.3);
  b.box("plain", 2.55, 0, 7.2, .95, .05, .95, "#ffffff"); b.box("glass", 3.5, .05, 7.2, .02, 1.3, .95); b.box("plain", 4.4, 0, 5.5, .4, .42, .6, "#ffffff"); b.box("plain", 3.8, .5, 7.75, .9, .35, .42, "#ffffff");
  b.box("plain", 5.1, 0, 7.2, .35, 1, .9, "#d9d2c5"); b.box("plain", 5.55, .012, 7.2, .9, .015, .8, "#6e5a48");
  // værelse og legerum
  F.bed(b, 8.5, 6.2, .95, 2, "#5b9a6a"); F.table(b, 7, 7.4, 1.2, .6, "#d5b48a"); F.chair(b, 7.4, 6.9, -1, "#8a4b3d"); F.shelf(b, 6.95, 5.35, .9, .3, 1.3);
  b.box("plain", 9.95, .012, 5.7, 1.5, .015, 2, "#e0b84c"); for (let i = 0; i < 26; i++) b.box("plain", 10 + rnd() * 1.4, .03, 5.8 + rnd() * 1.8, .1 + rnd() * .12, .1 + rnd() * .1, .12, `hsl(${rnd() * 360}, 65%, 55%)`);
  F.shelf(b, 9.8, 7.8, 1.6, .35, .9);
  // trappe
  for (let i = 0; i < 7; i++) b.box("wood", 7 + i * .27, 0, 4.1, .27, .18 * (i + 1), .95);
  return b;
}

function floor1() {
  const b = new Bin(), z0 = 1.1, z1 = 7.4;
  b.box("wood", 0, -.1, z0, 7.05, .1, z1 - z0); b.box("wood", 7.05, -.1, z0, W - 7.05, .1, z1 - z0);
  b.box("tile", 5.1, 0, z0, 2, .012, 2.7);
  run(b, "plain", "z", .15, z0, z1, CUT, .3, [], wall); run(b, "plain", "z", W - .15, z0, z1, CUT, .3, [], wall);
  // lave skunkvægge og skråvægge
  for (const [z, s] of [[z0, 1], [z1, -1]]) {
    run(b, "plain", "x", z, 0, W, .9, .12, [], wall);
    b.poly("plain", s > 0 ? [[[0, .9, z], [0, CUT, z + .45], [W, .9, z]], [[W, .9, z], [0, CUT, z + .45], [W, CUT, z + .45]]] : [[[0, .9, z], [W, .9, z], [0, CUT, z - .45]], [[W, .9, z], [W, CUT, z - .45], [0, CUT, z - .45]]], "#e7e2d9");
  }
  run(b, "plain", "z", 5.05, z0, z1, CUT, .1, [[5, 5.85]], wall); run(b, "plain", "z", 7.1, z0, z1, CUT, .1, [[5, 5.85]], wall);
  run(b, "plain", "x", 3.8, 5.05, 7.1, CUT, .1, [[5.6, 6.4]], wall);
  b.box("glass", -.02, .8, 3.5, .34, .55, 1.5); b.box("glass", W - .32, .8, 3.5, .34, .55, 1.5);
  F.bed(b, 1.6, 1.9, 1.8, 2.1, "#7d8fa8"); F.table(b, 1, 1.9, .45, .4, "#c69c6d", .5); F.table(b, 3.55, 1.9, .45, .4, "#c69c6d", .5); b.box("plain", 1.2, 0, 6.4, 3, 1.3, .6, "#f1ece2"); F.plant(b, 4.5, 6.8, 1);
  F.bed(b, 10.5, 2, 1, 2, "#a07ac0"); F.table(b, 7.6, 6.2, 1.4, .65, "#e6d3b8"); F.chair(b, 8.1, 5.7, -1, "#a07ac0"); F.shelf(b, 7.4, 1.9, 1.4, .32, 1.2); b.box("plain", 8.4, .012, 3.4, 1.8, .015, 1.8, "#d8c7e6");
  b.box("plain", 5.3, 0, 1.5, .42, .42, .6, "#ffffff"); b.box("plain", 6.2, .5, 1.5, .7, .3, .45, "#ffffff");
  for (let i = 0; i < 9; i++) b.box("plain", 5.3 + i * .2, 0, 6.3, .04, .9, .04, "#ffffff"); b.box("plain", 5.3, .9, 6.28, 1.66, .05, .08, "#a57c4f");
  return b;
}

function outside() {
  const b = new Bin(), e = .45;
  b.box("brick", 0, 0, 0, W, H, D);
  const mid = D / 2;
  for (const [x, s] of [[0, 1], [W, -1]]) b.poly("brick", s > 0 ? [[[x, H, 0], [x, H, D], [x, RIDGE, mid]]] : [[[x, H, D], [x, H, 0], [x, RIDGE, mid]]]);
  // tag med udhæng
  const sl = (RIDGE - H) / mid, y0 = H - e * sl, xa = -e, xb = W + e, t = .14;
  for (const s of [0, 1]) {
    const za = s ? D + e : -e;
    const q = (y) => [[xa, y0 + y, za], [xb, y0 + y, za], [xb, RIDGE + y, mid], [xa, RIDGE + y, mid]];
    const [a, c, d, f] = q(t), [a2, c2, d2, f2] = q(0);
    b.poly("roof", s ? [[a, c, d], [a, d, f]] : [[a, d, c], [a, f, d]]);
    b.poly("plain", s ? [[a2, d2, c2], [a2, f2, d2]] : [[a2, c2, d2], [a2, d2, f2]], "#e8e4dc");
    b.poly("plain", s ? [[a2, c2, c], [a2, c, a]] : [[a2, c, c2], [a2, a, c]], "#f5f5f2");
    for (const [p, p2, r, r2, m] of [[a, a2, f, f2, s], [c, c2, d, d2, !s]]) b.poly("plain", m ? [[p2, p, r], [p2, r, r2]] : [[p2, r, p], [p2, r2, r]], "#f5f5f2");
  }
  b.box("brick", 8.6, 5.4, mid - .3, .6, 1.9, .6); b.box("plain", 8.55, 7.3, mid - .35, .7, .08, .7, "#444a50");
  const win = (x, y, z, w, h, side) => {
    const o = .05;
    if (side === "n" || side === "s") { const zz = side === "s" ? D : -o; b.box("plain", x - .07, y - .07, zz, w + .14, h + .14, o, "#ffffff"); b.box("glass", x, y, side === "s" ? zz + .02 : zz - .02, w / 2 - .03, h, o); b.box("glass", x + w / 2 + .03, y, side === "s" ? zz + .02 : zz - .02, w / 2 - .03, h, o); }
    else { const xx = side === "e" ? W : -o; b.box("plain", xx, y - .07, z - .07, o, h + .14, w + .14, "#ffffff"); b.box("glass", side === "e" ? xx + .02 : xx - .02, y, z, o, h, w / 2 - .03); b.box("glass", side === "e" ? xx + .02 : xx - .02, y, z + w / 2 + .03, o, h, w / 2 - .03); }
  };
  for (const x of [1.2, 4.9, 8.6, 10]) win(x, .95, 0, 1.2, 1.2, "n");
  for (const x of [.7, 2.9, 7.4, 10.2]) win(x, .95, 0, 1.1, 1.2, "s");
  win(0, .3, 1.1, 1.8, 2, "e"); win(0, 3.2, 3.5, 1.5, 1.3, "e"); win(0, 3.2, 3.5, 1.5, 1.3, "w"); win(0, .95, 6.2, 1, 1.1, "w");
  b.box("plain", 5.35, 0, D, 1.1, 2.15, .06, "#ffffff"); b.box("plain", 5.45, .02, D + .03, .9, 2.05, .06, "#37566b"); b.box("pave", 5.1, 0, D, 1.6, .14, 1);
  b.box("plain", -.08, 2.42, -.55, W + .16, .1, .12, "#c9ced2"); b.box("plain", -.08, 2.42, D + .43, W + .16, .1, .12, "#c9ced2");
  for (const x of [.1, W - .2]) for (const z of [-.12, D + .02]) b.box("plain", x, 0, z, .1, 2.45, .1, "#c9ced2");
  return b;
}

function garden() {
  const b = new Bin(), L = LOT;
  b.box("grass", L.x0, -.12, L.z0, L.x1 - L.x0, .1, L.z1 - L.z0);
  b.box("plain", L.x0, -.9, L.z0, L.x1 - L.x0, .78, L.z1 - L.z0, "#6b5a49");
  b.box("pave", 12.8, -.1, 1, 6.2, .12, 15); b.box("pave", 5.1, -.1, D, 1.6, .12, 3.5); b.box("pave", 5.1, -.1, 11.2, 8, .12, 1.4); b.box("wood", 1, -.1, -4, 9, .16, 4);
  // hegn
  for (let x = L.x0 + .1; x < L.x1 - .2; x += .16) b.box("plain", x, -.05, L.z0 + .1, .13, 1.6 + rnd() * .03, .03, `hsl(32, 16%, ${42 + rnd() * 9}%)`);
  for (let z = L.z0 + .1; z < L.z1 - 3; z += .16) b.box("plain", L.x0 + .1, -.05, z, .03, 1.6 + rnd() * .03, .13, `hsl(32, 16%, ${42 + rnd() * 9}%)`);
  // hæk
  for (let x = L.x0 + .3; x < 12; x += .55) b.add("plain", new THREE.IcosahedronGeometry(.55, 1).scale(1, 1.05, .8).translate(x, .45, L.z1 - .7), `hsl(105, 30%, ${27 + rnd() * 9}%)`);
  // bede
  for (let i = 0; i < 90; i++) { const x = .3 + rnd() * 11.2, z = D + .35 + rnd() * .55; if (x > 4.8 && x < 7) continue; b.add("plain", new THREE.IcosahedronGeometry(.1 + rnd() * .1, 0).translate(x, .12 + rnd() * .2, z), rnd() < .5 ? "#4f7d4a" : `hsl(${[340, 50, 285, 15][(rnd() * 4) | 0]}, 65%, 62%)`); }
  // træer
  for (const [x, z, s] of [[-4.6, 11, 1.25], [-4.4, 1, 1], [2, 12.8, .85], [16.4, -4.6, 1.15], [10.5, 14, .7]]) {
    b.add("plain", new THREE.CylinderGeometry(.11 * s, .18 * s, 1.9 * s, 8).translate(x, .85 * s, z), "#6a5138");
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.3, r = Math.sqrt(rnd()) * 1.15 * s; b.add("plain", new THREE.IcosahedronGeometry((.42 + rnd() * .3) * s, 1).translate(x + Math.cos(a) * r, (1.9 + rnd() * 1.7) * s, z + Math.sin(a) * r), `hsl(${92 + rnd() * 18}, 34%, ${32 + rnd() * 14}%)`); }
  }
  // skur, terrassebord, lader
  b.box("plain", 14.6, -.05, -1.8, 3.6, 2.3, 2.6, "#59636b"); b.box("plain", 14.4, 2.25, -2, 4, .12, 3, "#2f353a"); b.box("plain", 15.6, 0, .8, 1.5, 2, .05, "#e8e4dc");
  b.box("plain", W + .02, 1.1, 5.4, .14, .36, .26, "#1d2023"); b.box("plain", W + .16, 1.34, 5.48, .01, .04, .1, "#4fd18b");
  const m = new Bin(); F.table(m, 4, -2.8, 2, 1, "#8b6b4a"); for (let i = 0; i < 3; i++) { F.chair(m, 4.15 + i * .62, -3.35, -1, "#4a4d50"); F.chair(m, 4.15 + i * .62, -1.7, 1, "#4a4d50"); }
  for (const g of m.m.get("plain")) { g.translate(0, .06, 0); b.add("plain", g, "#7b6248"); }
  car(b, 14.1, 7.2, "#e9ecee"); car(b, 16.6, 10.2, "#8e3b38");
  return b;
}

function car(b, x, z, col) {
  const prof = (pts, w, off, mat, c) => {
    const s = new THREE.Shape(pts.map(([a, y]) => new THREE.Vector2(a, y)));
    b.add(mat, new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: mat === "plain", bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 4 }).rotateY(-Math.PI / 2).translate(x + w + off, 0, z), c);
  };
  prof([[0, .35], [.05, .8], [.95, .98], [1.7, 1.02], [4, 1.05], [4.5, .95], [4.6, .4], [4.4, .3], [.2, .3]], 1.7, 0, "plain", col);
  prof([[1.05, .98], [1.85, 1.52], [3.6, 1.55], [4.3, 1.02]], 1.44, .13, "plain", col);
  prof([[1.3, 1.05], [1.92, 1.46], [3.52, 1.48], [4.05, 1.06]], 1.58, .06, "plain", "#1f272e");
  for (const zz of [.85, 3.75]) for (const xx of [.02, 1.68]) { b.add("plain", new THREE.CylinderGeometry(.35, .35, .24, 20).rotateZ(Math.PI / 2).translate(x + xx, .33, z + zz), "#1a1c1e"); b.add("plain", new THREE.CylinderGeometry(.2, .2, .26, 10).rotateZ(Math.PI / 2).translate(x + xx, .33, z + zz), "#b7bdc2"); }
  for (const xx of [.15, 1.2]) { b.box("glass", x + xx, .66, z - .07, .36, .12, .1); b.box("plain", x + xx, .72, z + 4.56, .36, .12, .1, "#b3262a"); }
}

function label(text, x, z) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 64;
  const g = c.getContext("2d"); g.font = "600 34px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  const w = g.measureText(text).width + 36; g.fillStyle = "rgba(20,28,36,.78)"; g.beginPath(); g.roundRect(128 - w / 2, 6, w, 52, 26); g.fill(); g.fillStyle = "#fff"; g.fillText(text, 128, 33);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(1.9, .475, 1); s.position.set(x, 1.75, z); s.renderOrder = 5;
  return s;
}

export function buildHouse(shadows) {
  seed = 7;
  const T = Object.fromEntries(Object.entries(TEX).map(([k, f]) => [k, f()]));
  const L = (o) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  const mats = { plain: L({}), brick: L({ map: T.brick }), roof: L({ map: T.roof }), grass: L({ map: T.grass }), pave: L({ map: T.pave }), wood: L({ map: T.wood }), tile: L({ map: T.tile }), glass: L({ emissive: 0x000000 }) };
  mats.glass.color.set("#5b7c93");
  const groups = { out: outside().group(mats, shadows), f0: floor0().group(mats, shadows), f1: floor1().group(mats, shadows), garden: garden().group(mats, shadows) };
  ROOMS0.forEach((r) => groups.f0.add(label(...r)));
  ROOMS1.forEach((r) => groups.f1.add(label(...r)));
  const root = new THREE.Group();
  Object.values(groups).forEach((g) => root.add(g));
  const setSnow = (on) => { mats.grass.map = on ? T.snow : T.grass; mats.roof.map = on ? T.snow : T.roof; mats.pave.color.set(on ? "#e6ecf2" : "#ffffff"); };
  return { root, groups, mats, setSnow, dispose() { Object.values(T).forEach((t) => t.dispose()); } };
}
