// Tung, opdigtet stueetage: samme antal trekanter, tegnekald og materialer som en fuldt møbleret etage.
// Møblerne er tilfældige former på et gitter, så intet her ligner et rigtigt hjem.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const W = 12, D = 8.5, H = 2.5;
export const LOAD = { t1: 42000, t2: 63000 }; // trekanter
const SPLIT = { base: 28500, near: 2000, wall: 2875 }; // fordeling i t1: fast, detaljer tæt på, fire ydervægge med indhold

export function makeHeavy(shadows) {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), pick = (a) => a[(rnd() * a.length) | 0];
  const COL = ["#8a8991", "#25272b", "#9a5334", "#c29a68", "#f3f1ec", "#6b5b57", "#3f5f63", "#b98f45", "#48683a", "#5c7f96"];

  const tex = (size, meters, a, b) => {
    const c = document.createElement("canvas"); c.width = c.height = size;
    const g = c.getContext("2d"), n = 8, s = size / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = a; g.fillRect(x * s, y * s, s, s); g.fillStyle = b; g.globalAlpha = 0.3 + rnd() * 0.7; g.fillRect(x * s + 1, y * s + 1, s - 2, s - 2); g.globalAlpha = 1; }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / meters, 1 / meters); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  const mat = (map) => new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, ...(map ? { map } : {}) });
  const plain = mat(), maps = [[512, 2.4, "#8d8578", "#d8cdbd"], [512, 1.2, "#6f7478", "#3a3b3d"], [256, 1, "#7a5b40", "#a58a68"], [256, 1, "#c9c9c4", "#f4f3ef"], [256, 0.8, "#2f5a7a", "#dfe7ee"], [256, 0.8, "#4a6a45", "#7fa070"], [128, 0.5, "#4b4038", "#8a7460"], [256, 1.5, "#d9d2c6", "#f1ece2"]].map((a) => mat(tex(...a)));

  // Samme lagerform som en rigtig model: ingen indeks, med normal, uv og farve pr. hjørne.
  const prep = (g, color) => {
    g = g.index ? g.toNonIndexed() : g;
    const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2), col = new Float32Array(p.count * 3), c = new THREE.Color(color);
    for (let i = 0; i < p.count; i++) {
      const up = Math.abs(n.getY(i)) > 0.5, side = Math.abs(n.getX(i)) > Math.abs(n.getZ(i));
      uv[i * 2] = up || !side ? p.getX(i) : p.getZ(i); uv[i * 2 + 1] = up ? p.getZ(i) : p.getY(i);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const o = new THREE.BufferGeometry();
    o.setAttribute("position", p); o.setAttribute("normal", n); o.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); o.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return o;
  };
  const SHAPES = [
    () => new RoundedBoxGeometry(0.5 + rnd() * 0.7, 0.3 + rnd() * 0.5, 0.4 + rnd() * 0.4, 2, 0.06),
    () => new THREE.BoxGeometry(0.4 + rnd() * 0.8, 0.5 + rnd() * 1.2, 0.35 + rnd() * 0.3),
    () => new THREE.LatheGeometry([[0, 0], [0.12, 0], [0.2, 0.12], [0.1, 0.3], [0.14, 0.42]].map(([x, y]) => new THREE.Vector2(x, y - 0.2)), 20),
    () => new THREE.CylinderGeometry(0.35, 0.35, 0.05, 28),
    () => new THREE.TorusGeometry(0.16, 0.035, 8, 18),
    () => new THREE.SphereGeometry(0.16, 14, 9),
    () => new THREE.ConeGeometry(0.05, 0.5, 5, 3),
  ];
  const count = (g) => g.attributes.position.count / 3;
  // Fylder et område med former, til antallet passer på få hundrede trekanter nær.
  const fill = (want, spot) => {
    const out = [];
    for (let n = 0; n < want;) {
      const g = prep(pick(SHAPES)(), pick(COL)), [x, y, z] = spot();
      g.rotateY(rnd() * Math.PI); g.computeBoundingBox(); g.translate(x, y - g.boundingBox.min.y, z);
      out.push(g); n += count(g);
    }
    return out;
  };
  const merged = (list, m = plain) => { const o = new THREE.Mesh(mergeGeometries(list), m); o.castShadow = shadows; o.receiveShadow = shadows; list.forEach((g) => g.dispose()); return o; };
  const box = (x0, x1, y0, y1, z0, z1, c) => prep(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), c);
  const floor = () => [0.4 + rnd() * (W - 0.8), rnd() < 0.7 ? 0 : 0.4 + rnd() * 0.5, 0.4 + rnd() * (D - 0.8)];

  const root = new THREE.Group(), base = new THREE.Group(), walls = {};
  base.add(merged([box(0, W, -0.12, 0, 0, D, "#ffffff")], maps[0]), merged([box(4, 8, 0, 0.01, 0.2, 3, "#ffffff")], maps[1]));
  maps.slice(2).forEach((m, i) => base.add(merged([box(0.6 + i * 1.8, 1.8 + i * 1.8, 0.012, 0.03, 3.4, 5, "#ffffff")], m)));
  base.add(merged([box(4, 4.1, 0, 1.6, 0, 3.2, "#f1f0ed"), box(8, 8.1, 0, 1.6, 0, 3.2, "#f1f0ed"), box(3, 6, 0, 1.6, 5.4, 5.5, "#f1f0ed"), ...fill(SPLIT.base, floor)]));
  const near = merged(fill(SPLIT.near, floor)), extra = merged(fill(LOAD.t2 - LOAD.t1, floor));
  for (const [k, b, spot] of [
    ["n", [0, W, 0, H, -0.2, 0], () => [rnd() * W, 0.6 + rnd() * 1.4, 0.25]], ["s", [0, W, 0, H, D, D + 0.2], () => [rnd() * W, 0.6 + rnd() * 1.4, D - 0.25]],
    ["w", [-0.2, 0, 0, H, 0, D], () => [0.25, 0.6 + rnd() * 1.4, rnd() * D]], ["e", [W, W + 0.2, 0, H, 0, D], () => [W - 0.25, 0.6 + rnd() * 1.4, rnd() * D]],
  ]) { walls[k] = merged([box(...b, "#f1f0ed"), ...fill(SPLIT.wall, spot)]); root.add(walls[k]); }
  root.add(base, near, extra);

  let last = "";
  return {
    root,
    show(view) { root.visible = view[0] === "t"; extra.visible = view === "t2"; last = ""; },
    // Væggen mod kameraet skjules, og detaljer tegnes kun tæt på. Sandt = skyggerne skal regnes om.
    follow(c) {
      walls.n.visible = c.z > 0; walls.s.visible = c.z < D; walls.w.visible = c.x > 0; walls.e.visible = c.x < W; near.visible = Math.hypot(c.x - 6, c.y, c.z - 4.2) < 12;
      const now = [walls.n, walls.s, walls.w, walls.e, near].map((o) => +o.visible).join(""), changed = now !== last;
      last = now;
      return changed;
    },
  };
}
