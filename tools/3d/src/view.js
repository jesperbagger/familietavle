// Husets side på tavlen: viser den private husmodel med vejr, lys og enhedernes tilstand. Kender ingen navne eller entiteter selv.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { readModel, makeStore } from "./model.js";
import { makeWeather } from "./weather.js";
import { seasonOf, skyOf } from "./sky.js";

const PIN = 46, HIT = 30; // mærkernes højde og trykradius i pixels
const white = new THREE.Color("#ffffff");
const V3 = (a) => new THREE.Vector3(...a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LAND = [-8.9, 38.3, -1.9, 16]; // så langt kan man flytte sig udenfor, hvis modellen ikke selv siger det

function paint(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const glowTex = () => paint(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [p, a] of [[0, 1], [0.12, 0.72], [0.35, 0.28], [0.7, 0.06], [1, 0]]) r.addColorStop(p, `rgba(255,255,255,${a})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
// Lyskegle på en væg: smal ved lampen og bredere længere væk. Lampen er i bunden af billedet.
const coneTex = () => paint(96, 128, (g, w, h) => {
  const d = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = (h - 1 - y) / (h - 1), u = Math.abs(x / (w - 1) * 2 - 1), b = 0.1 + 0.75 * Math.sqrt(t), i = (y * w + x) * 4;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; d.data[i + 3] = 255 * Math.exp(-1.7 * (u / b) ** 2) * (1 - t) ** 0.95 * Math.min(1, (1 - u) * 5);
  }
  g.putImageData(d, 0, 0);
});
const curtainTex = () => paint(128, 128, (g, w, h) => { for (let x = 4; x < w; x += 9) for (let y = 3 + (x % 7); y < h; y += 8) { const r = g.createRadialGradient(x, y, 0, x, y, 5); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(x - 5, y - 5, 10, 10); } });
// Skær fra et skjult lysbånd ned ad en flade: kraftigst øverst, blødt ud mod venstre (den frie ende).
const washTex = () => paint(128, 128, (g, w, h) => {
  const d = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = y / (h - 1), i = (y * w + x) * 4, f = Math.min(1, x / 24), e = f * f * (3 - 2 * f);
    d.data[i] = d.data[i + 1] = d.data[i + 2] = 255; d.data[i + 3] = 255 * e * (0.6 * Math.exp(-8 * t) + 0.22 * Math.exp(-2 * t)) * Math.min(1, (1 - t) * 3);
  }
  g.putImageData(d, 0, 0);
});
const screenTex = () => paint(64, 36, (g, w, h) => { const r = g.createLinearGradient(0, 0, w, h); r.addColorStop(0, "#9fd0ff"); r.addColorStop(0.5, "#5d8fe0"); r.addColorStop(1, "#c59be8"); g.fillStyle = r; g.fillRect(0, 0, w, h); });

/* ---- mærker ---- */
const ICON = {
  lyd: (g) => { g.beginPath(); g.roundRect(-9, -14, 18, 28, 4); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(0, 5, 5.5, 0, 7); g.arc(0, -7, 2.6, 0, 7); g.fill(); },
  tv: (g) => { g.beginPath(); g.roundRect(-15, -11, 30, 19, 3); g.fill(); g.fillRect(-7, 10, 14, 3); g.globalCompositeOperation = "destination-out"; g.fillRect(-12, -8, 24, 13); },
  lys: (g) => { g.beginPath(); g.arc(0, -4, 10, 0, 7); g.fill(); g.fillRect(-5, 4, 10, 5); g.beginPath(); g.roundRect(-4, 10.5, 8, 4, 2); g.fill(); },
  maskine: (g) => { g.beginPath(); g.roundRect(-12, -14, 24, 28, 3.5); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(0, 3, 7.5, 0, 7); g.fill(); g.fillRect(-9, -11, 7, 3); g.globalCompositeOperation = "source-over"; g.beginPath(); g.arc(0, 3, 4, 0, 7); g.fill(); },
  robot: (g) => { g.beginPath(); g.arc(0, 0, 13.5, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(0, -3, 5, 0, 7); g.fill(); g.fillRect(-7, 6, 14, 2.6); g.globalCompositeOperation = "source-over"; g.beginPath(); g.arc(0, -3, 2.6, 0, 7); g.fill(); },
  klipper: (g) => { g.beginPath(); g.moveTo(-15, 6); g.lineTo(-15, -1); g.quadraticCurveTo(-14, -8, -6, -8.5); g.lineTo(5, -7); g.quadraticCurveTo(14, -5, 15, 2); g.lineTo(15, 6); g.closePath(); g.fill(); for (const [x, r] of [[-7, 6.4], [9.5, 3.6]]) { g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(x, 9.6 - r + 2, r + 1.4, 0, 7); g.fill(); g.globalCompositeOperation = "source-over"; g.beginPath(); g.arc(x, 9.6 - r + 2, r, 0, 7); g.fill(); } },
  bil: (g) => { g.beginPath(); g.moveTo(-15, 5); g.lineTo(-15, -1); g.quadraticCurveTo(-14, -3, -11, -3.5); g.lineTo(-7, -9.5); g.quadraticCurveTo(-6, -11, -4, -11); g.lineTo(6, -11); g.quadraticCurveTo(8, -11, 9.5, -9); g.lineTo(13, -3.5); g.quadraticCurveTo(15.5, -3, 15.5, 0); g.lineTo(15.5, 5); g.closePath(); g.fill(); for (const x of [-8.5, 8.5]) { g.beginPath(); g.arc(x, 6, 4.4, 0, 7); g.fill(); } },
};
function pinTex({ type, text, color, on, na, sel }) {
  const S = 2.5;
  return paint(56 * S, 66 * S, (g) => {
    g.scale(S, S); g.translate(28, 27);
    const fill = on ? color : "#ffffff", ink = on ? "#ffffff" : na ? "#a7afb8" : "#4a5663";
    g.shadowColor = "rgba(10,20,35,.45)"; g.shadowBlur = 5 * S; g.shadowOffsetY = 1.5 * S;
    g.fillStyle = sel ? "#132130" : fill; g.globalAlpha = na && !sel ? 0.85 : 1;
    g.beginPath(); g.arc(0, 0, 22, Math.PI * 0.72, Math.PI * 2.28); g.lineTo(0, 34); g.closePath(); g.fill();
    g.shadowColor = "transparent"; g.globalAlpha = 1;
    g.beginPath(); g.arc(0, 0, sel ? 18.5 : 22, 0, 7); g.fillStyle = fill; g.fill();
    if (text) { g.fillStyle = "#fff"; g.font = "700 24px Inter, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 0, 1.5); return; }
    // ikonet tegnes for sig, så udskæringer ikke går igennem mærket
    const c = document.createElement("canvas"); c.width = c.height = 40 * S; const k = c.getContext("2d"); k.scale(S, S); k.translate(20, 20); k.scale(0.86, 0.86); k.fillStyle = ink; (ICON[type] || ICON.maskine)(k);
    g.drawImage(c, -20, -20, 40, 40);
  });
}

// fladen fra modellens liste: [midte, halv bredde, halv højde]
function quad([c, x, y], mat) {
  const C = V3(c), X = V3(x), Y = V3(y), g = new THREE.BufferGeometry(), p = [];
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(...C.clone().addScaledVector(X, a).addScaledVector(Y, b).toArray());
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const m = new THREE.Mesh(g, mat); m.renderOrder = 2; return m;
}
const WHITE = new THREE.Color("#ffffff");
const adds = (map, color = "#ffd9a0") => new THREE.MeshBasicMaterial({ map, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });

export const parseHouse = readModel;

// opt: { model, quality: "hoej" | "mellem" | "lav", onPick(id), onDrag(bool), onFail(tekst) }
export function openHouse(box, opt) {
  const { model } = opt, { meta } = model, biler = meta.biler || [meta.bil], high = opt.quality === "hoej";
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none";
  box.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 400), store = makeStore(model);
  scene.fog = new THREE.Fog("#ffffff", 200, 900);
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight();
  sun.castShadow = true; sun.shadow.mapSize.setScalar(high ? 2048 : opt.quality === "lav" ? 1024 : 1536);
  hemi.layers.enable(1); sun.layers.enable(1); // lyset gælder også det, der kører (lag 1)
  scene.add(hemi, sun, sun.target); renderer.localClippingEnabled = true;
  cam.layers.enable(1); // lag 1: regn, sne og mærker
  const ctl = new OrbitControls(cam, canvas);
  ctl.maxPolarAngle = 1.47; ctl.screenSpacePanning = false; ctl.rotateSpeed = 0.8;
  const tex = { glow: glowTex(), cone: coneTex(), curtain: curtainTex(), wash: washTex(), screen: screenTex() }, pins = {}, groups = {}, extra = {}, disp = [];
  let S = { klipper: "", slots: {}, cable: -1, el: 30, az: 180, weather: "", month: 6, on: {}, color: {}, marks: [], cars: [], robot: null, sel: null };
  let view = null, dead = false, dirty = true, raf = 0, prev = 0, clock = 0, sky = null, wx = null, near = [], wxView = "", robotAt = null, shadowKey = "", token = 0, W = 1, H = 1;

  /* ---- visninger ---- */
  const viewOf = (g) => g.split(".")[0];
  function ensure(v) {
    if (groups[v]) return;
    groups[v] = new THREE.Group(); groups[v].visible = false;
    for (const n of store.names) if (viewOf(n) === v) { const g = store.group(n); groups[n] = g; groups[v].add(g); }
    extras(v); scene.add(groups[v]);
  }
  function extras(v) {
    const put = (o, id, k = {}) => { o.visible = false; groups[v].add(o); (extra[v] ??= []).push({ o, id, ...k }); return o; };
    for (const s of meta.skaerme.filter((s) => s.view === v)) put(quad(s.q, new THREE.MeshBasicMaterial({ map: tex.screen, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), s.id);
    for (const l of meta.lamper.filter((l) => l.view === v)) {
      if (l.p) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex.glow, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); s.position.set(...l.p); s.scale.setScalar(l.r); put(s, l.id, { tint: 1, k: 1 }); }
      if (l.baand) put(quad(l.baand, adds(tex.curtain)), l.id, { tint: 1, k: 1 });
      const wall = (q, m, k) => { const o = put(quad(q, m), l.id, { farve: l.farve, ...k }); if (l.gruppe && groups[l.gruppe]) groups[l.gruppe].add(o); }; // skjules sammen med væggen, det sidder på
      for (const q of l.vask || []) wall(q, adds(tex.wash), { tint: 1, k: 1 });
      for (const q of l.streg || []) wall(q, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), { tint: 1, k: 1, hvid: 0.7 });
      for (const [c, x, z, k] of l.puljer || []) put(quad([c, [x, 0, 0], [0, 0, z]], adds(tex.glow)), l.id, { tint: 1, k, dark: 0.6, farve: l.farve });
      if (l.gulv) put(quad([[l.gulv[0], 0.03, l.gulv[1]], [l.gulv[2], 0, 0], [0, 0, l.gulv[2]]], adds(tex.glow)), l.id, { tint: 1, k: 0.45, dark: 1 });
    }
    if (v !== "ude") return;
    for (const q of meta.vinduer) put(quad(q.q, new THREE.MeshBasicMaterial({ color: "#ffc877", transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })), q.id, { tint: 1, k: 0.85, dark: 1 });
    const L = meta.vaeglamper, cone = adds(tex.cone, "#ffc987"), pool = adds(tex.glow, "#ffc987");
    for (const l of L.l) {
      const [x, y, z] = l.p, [nx, nz] = l.n, o = 0.05, c = [x + nx * o, y, z + nz * o], t = [-nz, 0, nx], up = l.op || 0.7, dn = y - l.g, wide = (h) => 0.55 + h * 0.42;
      for (const [h, s] of [[up, 1], [dn, -1]]) put(quad([[c[0], y + s * (h / 2 + 0.02), c[2]], t.map((q) => q * wide(h)), [0, s * h / 2, 0]], cone), L.id, { k: 1, dark: 1 });
      put(quad([[x + nx * 0.75, l.g + 0.07, z + nz * 0.75], [t[0] * 1.35, 0, t[2] * 1.35], [nx * 0.8, 0, nz * 0.8]], pool), L.id, { k: 0.6, dark: 1 });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(meta.kaede.p.flat(), 3));
    put(new THREE.Points(g, new THREE.PointsMaterial({ map: tex.glow, color: "#ffd48a", size: 0.34, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })), meta.kaede.id, { k: 1, dark: 0.4 });
    biler.forEach(garage);
    if (meta.klipper) { const g = groups[meta.klipper.gruppe]; g.add(blob(0.8, 0.62)); lane(g, 1, false); }
  }

  /* ---- det, der kører ----
     Biler og klipper tegnes i lag 1 oven på det stille billede, mens de kører. Så skal huset ikke tegnes igen for hver bevægelse. */
  const KX = meta.koer || null, EDGE = KX ? KX[0][0] : LAND[0] + 0.05, cut = [new THREE.Plane(new THREE.Vector3(1, 0, 0), -EDGE - 0.005)], drives = [], FADE = 1.8;
  function lane(g, n, shadow) { g.traverse((o) => { if (o.userData.lys) return; o.layers.set(n); if (o.userData.deep) { o.visible = n === 1; return; } if (o.isMesh && !o.userData.blob) { o.userData.cs ??= o.castShadow; o.castShadow = shadow && o.userData.cs; } }); }
  function blob(l, w, clip) { // blød skygge under det, der kører; den rigtige skygge regnes kun, når det holder stille
    const m = quad([[0, 0.025, 0], [l / 2, 0, 0], [0, 0, w / 2]], new THREE.MeshBasicMaterial({ map: tex.glow, color: "#000000", transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, clippingPlanes: clip || null }));
    m.userData.blob = 1; m.layers.set(1); return m;
  }
  function garage(c, i) {
    const g = groups[c.gruppe], own = new Map();
    for (const h of c.hjul || []) { const w = groups[h.gruppe]; w.position.set(h.x, h.r, 0); g.add(w); }
    // Bilen kører ud over modellens kant og toner ud derefter. Dybden tegnes først, så man ikke ser ind i den, mens den toner. Egne materialer,
    // så resten af huset ikke bliver dyrere at tegne.
    const fade = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("void main() {", "varying float vEdge;\nvoid main() {").replace("#include <project_vertex>", "#include <project_vertex>\nvEdge = (modelMatrix * vec4(transformed, 1.)).x;");
      sh.fragmentShader = sh.fragmentShader.replace("void main() {", "varying float vEdge;\nvoid main() {").replace("#include <opaque_fragment>", `#include <opaque_fragment>\ngl_FragColor.a *= smoothstep(${(EDGE - FADE).toFixed(2)}, ${EDGE.toFixed(2)}, vEdge);`);
    };
    const deep = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }), all = []; g.traverse((o) => o.isMesh && all.push(o));
    for (const o of all) {
      if (!own.has(o.material)) { const m = o.material.clone(); m.transparent = true; m.depthWrite = true; m.onBeforeCompile = fade; m.customProgramCacheKey = () => "kant"; own.set(o.material, m); }
      o.material = own.get(o.material); const d = new THREE.Mesh(o.geometry, deep); d.userData.deep = 1; d.visible = false; o.parent.add(d);
    }
    const l = c.l || 4.5, b = blob(l * 1.22, 2.7, cut); b.visible = false; g.add(b);
    const lys = [-0.66, 0.66].map((z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex.glow, color: "#fff3d6", blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); s.position.set(-l / 2 - 0.06, 0.68, z); s.scale.setScalar(1.1); s.layers.set(1); s.userData.lys = 1; s.visible = false; g.add(s); return s; });
    c = { ...c }; drives[i] = { c, g, b, lys, l, s: 0, to: 0, t: 1, from: 0 }; pose(drives[i]);
  }
  const high2 = (x) => { let i = 0; while (i < KX.length - 2 && x > KX[i + 1][0]) i++; const [a, b] = KX[i], [c, d] = KX[i + 1]; return b + (d - b) * clamp((x - a) / (c - a), 0, 1); };
  function pose(D) { // s = meter kørt væk fra pladsen
    const { c, g, s } = D, A = 1.38, x = c.p[0] - s;
    g.position.set(x, c.p[1], c.p[2]); g.rotation.z = c.haeld;
    if (s && KX) { const h = (q) => [high2(q - A), high2(q + A)], [a, b] = h(x), [a0, b0] = h(c.p[0]); g.position.y += (a + b - a0 - b0) / 2; g.rotation.z += (b - a - b0 + a0) / (2 * A); }
    else if (s) g.position.y -= Math.tan(c.haeld) * Math.min(s, 3);
    for (const l of D.lys) l.material.opacity = clamp((x - D.l / 2 - EDGE + FADE) / FADE, 0, 1);
    for (const w of c.hjul || []) groups[w.gruppe].rotation.z = s / w.r;
  }
  function park(D, home) { Object.assign(D, { s: 0, to: home ? 0 : 1, t: 1 }); pose(D); D.g.visible = home; D.b.visible = false; for (const l of D.lys) l.visible = false; lane(D.g, 0, true); D.b.layers.set(1); shade(); }
  function cable() { // kablet sidder i bilen, når den holder stille på pladsen; ellers hænger det på væggen
    const L = meta.lader; if (!L || !groups.ude) return; let used = false;
    const show = (n, on) => { const g = groups[n]; if (g && g.visible !== on) { g.visible = on; shade(); } };
    L.biler.forEach((b, i) => { const D = drives[i], on = S.cable === i && !!D && D.t >= 1 && D.g.visible; used ||= on; if (b?.gruppe) show(b.gruppe, on); });
    show(L.gruppe, !used);
  }
  const gone = (D) => D.c.p[0] + D.l / 2 - EDGE + FADE; // så langt skal den køre for at være helt ude over kanten
  function drive(D, home) {
    const L = gone(D); if (D.t >= 1) D.s = home ? L : 0;
    Object.assign(D, { from: D.s, to: home ? 0 : L, t: 0, sec: Math.max(1.5, (home ? 6.5 : 5) * Math.abs((home ? 0 : L) - D.s) / L) });
    D.g.visible = true; lane(D.g, 1, false); D.b.visible = true; for (const l of D.lys) l.visible = sky.night > 0.35; shade();
  }
  function roll(dt) {
    let on = false;
    for (const D of drives) {
      if (D.t >= 1) continue;
      D.t = Math.min(1, D.t + dt / D.sec); const t = D.t;
      D.s = D.from + (D.to - D.from) * (D.to ? t * t * (1.6 - 0.6 * t) : 1 - (1 - t) ** 2 * (1 + 0.6 * t)); // ud: tager fart på. Ind: bremser blødt op
      pose(D); on = true; if (D.t >= 1) { park(D, !D.to); cable(); }
    }
    return on;
  }

  // Robotklipperen melder ikke, hvor den er. Når den klipper, følger den en opdigtet rute med lige stræk som en rigtig robotklipper.
  const mow = { mode: "", x: 0, z: 0, a: 0, k: 0, way: [] };
  function mower(force) {
    const K = meta.klipper, g = K && groups[K.gruppe]; if (!g) return;
    const mode = S.klipper || "", was = mow.mode; g.visible = !!mode; if (!mode) { mow.mode = ""; return; }
    if (mode === was && !force) return;
    const face = Math.atan2(-(K.ud[1] - K.dok[1]), K.ud[0] - K.dok[0]), dock = () => Object.assign(mow, { x: K.dok[0], z: K.dok[1], a: face + Math.PI, way: [] });
    if (force || !was) {
      if (mode === "dock") dock();
      else if (!mow.x || was === "dock") { mow.k = Math.floor(Date.now() / 20000) % K.bane.length; const a = K.bane[mow.k], b = K.bane[(mow.k + 1) % K.bane.length]; mow.x = (a[0] + b[0]) / 2; mow.z = (a[1] + b[1]) / 2; mow.a = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); mow.k = (mow.k + 1) % K.bane.length; mow.way = []; }
      if (mode === "home") mow.way = [K.ind, K.ud, K.dok];
    } else if (mode === "mow") mow.way = was === "dock" ? [[...K.ud, 1], K.ind] : [];
    else if (mode === "home" || mode === "dock") mow.way = Math.hypot(mow.x - K.dok[0], mow.z - K.dok[1]) < 0.05 ? [] : [K.ind, K.ud, K.dok];
    mow.mode = mode; put();
  }
  function put() { const g = groups[meta.klipper.gruppe]; g.position.set(mow.x, G ? ground(mow.x, mow.z) + 0.004 : 0.42, mow.z); g.rotation.y = mow.a; for (const { o, m } of near) if (m.klipper) o.position.set(mow.x, g.position.y + 0.55, mow.z); }
  const mowing = () => !!mow.mode && mow.mode !== "stop" && (mow.mode === "mow" || mow.way.length > 0);
  function step(dt) {
    const K = meta.klipper, w = mow.way[0] || K.bane[mow.k], dx = w[0] - mow.x, dz = w[1] - mow.z, d = Math.hypot(dx, dz);
    if (d < 0.03) { if (mow.way.length) mow.way.shift(); else mow.k = (mow.k + 1) % K.bane.length; return; }
    let da = Math.atan2(-dz, dx) + (w[2] ? Math.PI : 0) - mow.a; da = Math.atan2(Math.sin(da), Math.cos(da));
    if (Math.abs(da) > 0.02) mow.a += Math.sign(da) * Math.min(Math.abs(da), 1.7 * dt);
    else { const q = Math.min(d, (w[2] ? 0.3 : 0.5) * dt); mow.x += dx / d * q; mow.z += dz / d * q; }
    put();
  }

  // Grundens højde i et net på 1 m, regnet af græsset. Bruges, så blikket følger bakken, og kameraet ikke kommer ned under den.
  let G = null, crisp = false, drawn = 0, calm = 0;
  function land() {
    if (G) return;
    const [x0, x1, z0, z1] = [-14, 44, -8, 24], n = x1 - x0 + 1, h = new Float32Array(n * (z1 - z0 + 1)), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    groups.ude.updateMatrixWorld(true);
    groups.ude.traverse((o) => {
      if (!o.isMesh || !store.mats.graes || o.material !== store.mats.graes) return;
      const p = o.geometry.attributes.position, ix = o.geometry.index;
      for (let i = 0; i < ix.count; i += 3) {
        [a, b, c].forEach((v, k) => v.fromBufferAttribute(p, ix.getX(i + k)).applyMatrix4(o.matrixWorld));
        const d = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); if (Math.abs(d) < 1e-6) continue;
        for (let x = Math.max(x0, Math.ceil(Math.min(a.x, b.x, c.x))); x <= Math.min(x1, Math.max(a.x, b.x, c.x)); x++) for (let z = Math.max(z0, Math.ceil(Math.min(a.z, b.z, c.z))); z <= Math.min(z1, Math.max(a.z, b.z, c.z)); z++) {
          const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / d, v = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / d; if (u < -1e-4 || v < -1e-4 || u + v > 1.0001) continue;
          const j = (z - z0) * n + x - x0; h[j] = Math.max(h[j], u * a.y + v * b.y + (1 - u - v) * c.y);
        }
      }
    });
    G = { x0, x1, z0, z1, n, h };
  }
  function ground(x, z) {
    const { x0, x1, z0, z1, n, h } = G, u = clamp(x, x0, x1 - 0.001) - x0, v = clamp(z, z0, z1 - 0.001) - z0, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, q = j * n + i;
    return (h[q] * (1 - f) + h[q + 1] * f) * (1 - g) + (h[q + n] * (1 - f) + h[q + n + 1] * f) * g;
  }

  function setView(v) {
    const same = v === view;
    ensure(v);
    for (const k of Object.keys(meta.views)) if (groups[k]) groups[k].visible = k === v;
    view = v;
    const q = meta.views[v];
    cam.fov = q.fov; ctl.minDistance = q.min; ctl.maxDistance = q.max; if (v === "ude") land();
    home(); apply(true);
    if (same) return Promise.resolve();
    // tegn først, når billederne til fladerne er læst, og grafikchippen er klar
    const t = ++token; canvas.style.visibility = "hidden";
    return store.ready().then(() => (renderer.compileAsync ? renderer.compileAsync(scene, cam).catch(() => {}) : 0)).then(() => { if (dead || t !== token) return; canvas.style.visibility = ""; calm = performance.now() + 60; dirty = true; }); // første billede med det samme, de glatte bagefter
  }
  function home() {
    const q = meta.views[view], [p, t] = q.cam, aim = W < H * 1.25 ? Math.max(1, (view === "ude" ? 1.35 : 1.05) * H / W) : 1;
    ctl.target.set(...t); cam.position.set(...p).sub(ctl.target).multiplyScalar(aim).add(ctl.target);
    ctl.maxDistance = Math.max(q.max, cam.position.distanceTo(ctl.target)); project(); ctl.update();
  }
  function project() { cam.aspect = W / H; cam.updateProjectionMatrix(); }

  /* ---- tilstand ---- */
  let sunAt = null, seen = "";
  // Tavlen sender tilstanden tit. Er der ikke sket noget nyt, skal billedet ikke tegnes om.
  function update(s) { S = { ...S, ...s }; if (!view) return; const k = JSON.stringify(S); if (k === seen) return; seen = k; apply(false); }
  function apply(force) {
    const inside = view !== "ude", q = meta.views[view];
    sky = skyOf({ el: S.el, az: S.az, state: S.weather, nord: meta.nord || 0 });
    const bg = `linear-gradient(${sky.top}, ${sky.low})`; if (box.style.background !== bg) box.style.background = bg;
    hemi.color.set(sky.hemiColor); hemi.groundColor.set(sky.hemiLow);
    // Indenfor er lyset roligere: rummene skal kunne ses på alle tider af døgnet.
    hemi.intensity = inside ? 1.75 + 0.5 * sky.day : sky.hemi; if (inside) { hemi.color.lerp(white, 0.55); hemi.groundColor.lerp(white, 0.35); }
    sun.intensity = inside ? 0.5 + 1.3 * sky.day * (1 - sky.cover * 0.5) : sky.sun; sun.color.set(inside && sky.night > 0.5 ? "#c4d3f2" : sky.sunColor);
    const d = inside ? [-0.3, 0.72, 0.62] : sky.dir, m = V3(q.midt), key = view + d.map((v) => v.toFixed(2)).join();
    sunAt = { m, d: V3(d).normalize() }; aimSun(0);
    if (key !== shadowKey) {
      const c = sun.shadow.camera, [a, b] = q.sk;
      Object.assign(c, { left: -a, right: a, top: b, bottom: -b, near: 1, far: 90 }); c.updateProjectionMatrix(); sun.shadow.normalBias = inside ? 0.03 : 0.06;
      shadowKey = key; shade();
    }
    scene.fog.color.set(sky.low); [scene.fog.near, scene.fog.far] = inside ? [200, 900] : sky.fog ? [16, 78] : sky.fall ? [45, 260] : [120, 700];
    const [leaf, grass] = seasonOf(S.month), M = store.mats, frost = sky.fall === "snow" && !inside ? 1 : 0;
    if (M.blad) M.blad.color.set(leaf); if (M.graes) M.graes.color.set(grass);
    for (const [k, v] of [["graes", 0.34], ["tagb", 0.26], ["tag", 0.2], ["sten", 0.2], ["flis", 0.2], ["blad", 0.14], ["asfalt", 0.08]]) if (M[k]) M[k].emissive.setScalar(frost * v * (0.25 + 0.75 * sky.day)); // let drys af sne, mens det sner
    /* lamper, skærme, vinduer */
    for (const x of extra[view] || []) {
      const on = !!S.on[x.id]; x.o.visible = on; if (!on) continue;
      if (x.k) { const f = x.k * (x.dark ? 1 - x.dark * 0.9 * sky.day : 1); x.o.material.opacity = f * (x.tint ? 0.55 + 0.45 * (S.level?.[x.id] ?? 1) : 1); x.o.material.transparent = true; }
      if (x.tint) x.o.material.color.set(S.color[x.id] || x.farve || "#ffd9a0"); if (x.hvid) x.o.material.color.lerp(WHITE, x.hvid);
    }
    if (groups.ude) drives.forEach((D, i) => {
      const spot = S.slots?.[i], P = spot != null && D.c.plads?.[spot]; // bilen med kablet i holder ved laderen
      if (P && D.spot !== spot) { D.spot = spot; Object.assign(D.c, P); pose(D); shade(); }
      const home = !!S.cars[i], was = D.t < 1 ? !D.to : D.g.visible; if (!force && home === was) return;
      if (force || view !== "ude" || canvas.style.visibility) park(D, home); else drive(D, home);
    });
    cable(); mower(force); robot(force); marks(); weather(inside); dirty = true;
  }
  const shade = () => { renderer.shadowMap.needsUpdate = true; dirty = true; };

  function robot(force) {
    const R = meta.robot, g = groups[R.gruppe]; if (!g) return;
    const r = S.robot || {}, p = r.out && R.rum[r.room] ? R.rum[r.room] : R.dok, to = [p[0] - R.dok[0], p[1] - R.dok[1]];
    if (robotAt && robotAt.to[0] === to[0] && robotAt.to[1] === to[1] && !force) return;
    robotAt = { to, from: [g.position.x, g.position.z], t: force ? 1 : 0 };
    if (force) { g.position.set(to[0], 0, to[1]); if (view === "f0") shade(); }
  }

  function marks() {
    for (const m of near) scene.remove(m.o);
    near = [];
    for (const m of S.marks) {
      if (m.view !== view || m.hide) continue;
      const k = [m.type, m.text, m.color, m.on, m.na, S.sel === m.id].join("|");
      const mat = (pins[k] ??= new THREE.SpriteMaterial({ map: pinTex({ ...m, sel: S.sel === m.id }), depthTest: false, depthWrite: false, sizeAttenuation: false, transparent: true, fog: false }));
      const o = new THREE.Sprite(mat); o.center.set(0.5 - (m.dx || 0), 0.06); o.renderOrder = S.sel === m.id ? 12 : 10; o.layers.set(1);
      const p = V3(m.p); if (m.robot && groups[meta.robot.gruppe]) p.add(groups[meta.robot.gruppe].position); if (m.klipper && mow.mode && G) p.set(mow.x, ground(mow.x, mow.z) + 0.55, mow.z);
      o.position.copy(p); scene.add(o); near.push({ o, m });
    }
    scalePins();
  }
  function scalePins() { const h = PIN * 1.2 / H * 2 * Math.tan(cam.fov * Math.PI / 360); for (const { o } of near) o.scale.set(h * 56 / 66, h, 1); }

  function weather(inside) {
    if (sky.fall && wxView !== view) {
      drop(); const q = meta.views[view], [x0, x1, z0, z1] = q.fod, B = inside ? { x0: x0 - 7, x1: x1 + 7, z0: z0 - 7, z1: z1 + 7 } : { x0: -13, x1: 31, z0: -1.8, z1: 15.6 };
      wx = makeWeather(B, inside ? { x0, x1, z0, z1 } : { x0: 0, x1: 0, z0: 0, z1: 0 }, 2200, 2000); wx.rain.layers.set(1); wx.snow.layers.set(1); scene.add(wx.rain, wx.snow); wxView = view; size();
      wx.u.inside.value = inside ? 1 : 0;
    }
    if (!wx) return;
    wx.rain.visible = sky.fall === "rain"; wx.snow.visible = sky.fall === "snow"; wx.u.dim.value = 0.5 + 0.5 * sky.day;
    wx.rain.geometry.setDrawRange(0, sky.heavy ? 4400 : 2400);
  }
  function drop() { if (!wx) return; for (const o of [wx.rain, wx.snow]) { scene.remove(o); o.geometry.dispose(); o.material.dispose(); } wx = null; wxView = ""; }

  // Mærker, der dækker hinanden på skærmen, skubbes glidende fra hinanden til siden.
  const pv = new THREE.Vector3();
  function spread() {
    const P = near.map((n) => { pv.copy(n.o.position).project(cam); n.x = (pv.x + 1) / 2 * W + (n.m.dx || 0) * PIN; n.y = (1 - pv.y) / 2 * H; n.s = 0; return n; }).sort((a, b) => a.x - b.x);
    for (let k = 0; k < 3; k++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], dx = b.x + b.s - a.x - a.s, dy = Math.abs(a.y - b.y); if (dx > 42 || dy > 40) continue;
      const q = (42 - dx) / 2 * Math.min(1, (40 - dy) / 14); a.s -= q; b.s += q;
    }
    for (const n of P) n.o.center.x = 0.5 - (n.x + n.s - (n.x - (n.m.dx || 0) * PIN)) / (PIN * 1.2 * 56 / 66);
  }

  /* ---- vægge, der står i vejen for kameraet ---- */
  function cull() {
    const c = cam.position; let ch = false;
    for (const [n, r] of Object.entries(meta.skjul)) {
      if (viewOf(n) !== view || !groups[n]) continue;
      let v = true;
      if (r.h) v = r.h[0] * c.x + r.h[1] * c.y + r.h[2] * c.z > r.h[3];
      else if (r.near) v = Math.hypot(c.x - r.near[0], c.y - r.near[1], c.z - r.near[2]) < r.near[3];
      else if (r.top) { const [x0, x1, z0, z1, k] = r.top; v = c.y > k * Math.hypot(Math.max(x0 - c.x, c.x - x1, 0), Math.max(z0 - c.z, c.z - z1, 0)); }
      if (groups[n].visible !== v) { groups[n].visible = v; ch = true; }
    }
    if (ch) renderer.shadowMap.needsUpdate = true;
  }

  function size() {
    const r = box.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    const w = Math.round(r.width), h = Math.round(r.height), pr = Math.min(devicePixelRatio || 1, opt.quality === "lav" ? 1 : 2);
    if (w !== W || h !== H || renderer.getPixelRatio() !== pr) { const first = W === 1; W = w; H = h; renderer.setPixelRatio(pr); renderer.setSize(w, h, false); if (view && first) home(); else project(); scalePins(); calm = performance.now() + 60; }
    dirty = true;
  }

  /* ---- glatte kanter ----
     Mens man drejer, tegnes huset med kantudjævning (MSAA), som slås fra, hvis skærmen ikke kan følge med.
     Står kameraet stille, tegnes huset SAMPLES gange, hver gang forskudt en brøkdel af en pixel og med solen flyttet en anelse, og billederne
     lægges sammen. Det giver glatte kanter og bløde skyggekanter, og hvert billede koster kun som et almindeligt.
     Regn, sne og mærker (lag 1) lægges ovenpå, så huset ikke skal tegnes igen for hver dråbe. */
  let SAMPLES = opt.quality === "lav" ? 1 : 16, msaa = opt.quality === "lav" ? 0 : 4;
  let n = 0, t0 = 0, sunOff = false, gap = 0, gaps = 0, moved = 0, post = null;
  const halton = (i, b) => { let f = 1, r = 0; while (i) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, buf = new THREE.Vector2(), ax = new THREE.Vector3(), ay = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  function aimSun(i) {
    const { m, d } = sunAt, c = sun.shadow.camera; sun.target.position.copy(m); sun.position.copy(m).addScaledVector(d, 42); sunOff = i > 0;
    if (!i) return;
    ax.crossVectors(UP, d).normalize(); ay.crossVectors(d, ax);
    // solskivens bredde gør skyggekanten blød; en halv skyggepixel til siden fjerner takkerne
    const r = (view === "ude" ? 1.4 : 0.8) * Math.sqrt((i + 0.5) / SAMPLES), a = i * 2.399963, q = (c.right - c.left) / sun.shadow.mapSize.x, x = (halton(i, 5) - 0.5) * q, y = (halton(i, 7) - 0.5) * q;
    sun.target.position.addScaledVector(ax, x).addScaledVector(ay, y); sun.position.addScaledVector(ax, x + r * Math.cos(a)).addScaledVector(ay, y + r * Math.sin(a));
  }
  function target(w, h, samples, depth) {
    const rt = new THREE.WebGLRenderTarget(w, h, { samples, depthTexture: depth ? new THREE.DepthTexture(w, h) : null });
    // farverne skal gemmes præcis, som de ville stå på skærmen, så billedet ikke skifter tone, når man slipper
    rt.isXRRenderTarget = true; rt.texture.colorSpace = THREE.SRGBColorSpace; rt.texture.internalFormat = "RGBA8"; return rt;
  }
  const free = (rt) => { rt?.depthTexture?.dispose(); rt?.dispose(); };
  function setup() {
    const vertexShader = "varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0., 1.); }", geo = new THREE.PlaneGeometry(2, 2), cam2 = new THREE.Camera();
    const pass = (fragmentShader, more) => { const m = new THREE.ShaderMaterial({ uniforms: { c: { value: null }, d: { value: null } }, vertexShader, fragmentShader: "varying vec2 u; uniform sampler2D c, d; " + fragmentShader, blending: THREE.NoBlending, ...more }), q = new THREE.Mesh(geo, m), sc = new THREE.Scene(); q.frustumCulled = false; sc.add(q); return { m, sc }; };
    post = { geo, cam: cam2, one: null, sum: null, move: null,
      add: pass("void main() { gl_FragColor = texture2D(c, u); }", { depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ConstantAlphaFactor, blendDst: THREE.OneMinusConstantAlphaFactor }),
      show: pass("void main() { gl_FragColor = texture2D(c, u); gl_FragDepth = texture2D(d, u).r; }", { depthFunc: THREE.AlwaysDepth }),
      copy: pass("void main() { gl_FragColor = texture2D(c, u); }", { depthTest: false, depthWrite: false }) };
  }
  function draw(p, c, d, to) { p.m.uniforms.c.value = c; p.m.uniforms.d.value = d || null; renderer.setRenderTarget(to || null); renderer.render(p.sc, post.cam); renderer.setRenderTarget(null); }
  const pixels = (h) => { if (wx) wx.u.px.value = h / 900; };

  // billedet, mens noget bevæger sig
  function turn() {
    if (sunOff) { aimSun(0); renderer.shadowMap.needsUpdate = true; }
    n = 0; renderer.getDrawingBufferSize(buf);
    const k = high ? 1 : Math.min(1, 1 / renderer.getPixelRatio()), w = Math.round(buf.x * k), h = Math.round(buf.y * k); pixels(h);
    if (!msaa && k === 1) { renderer.render(scene, cam); return; }
    if (!post) setup();
    if (post.move?.width !== w || post.move.height !== h || post.move.samples !== msaa) { free(post.move); post.move = target(w, h, msaa, false); }
    renderer.setRenderTarget(post.move); renderer.clear(); renderer.render(scene, cam);
    renderer.autoClear = true; draw(post.copy, post.move.texture);
  }
  // endnu et billede lægges til det stille; det vises, når kanterne er glatte nok til at afløse det forrige
  function still(fresh) {
    if (!post) setup();
    renderer.getDrawingBufferSize(buf); const w = buf.x, h = buf.y; pixels(h);
    if (post.one?.width !== w || post.one.height !== h) {
      free(post.one); free(post.sum); post.one = target(w, h, 0, true); fresh = true;
      post.sum = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, type: renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float") ? THREE.HalfFloatType : THREE.UnsignedByteType });
    }
    if (fresh) n = 0;
    if (n < SAMPLES) {
      if (n || sunOff) { aimSun(n); renderer.shadowMap.needsUpdate = true; }
      cam.setViewOffset(w, h, halton(n + 1, 2) - 0.5, halton(n + 1, 3) - 0.5, w, h); cam.layers.set(0);
      renderer.setRenderTarget(post.one); renderer.clear(); renderer.render(scene, cam); cam.clearViewOffset(); cam.layers.enable(1);
      post.add.m.blendAlpha = 1 / ++n; renderer.autoClear = false; draw(post.add, post.one.texture, null, post.sum); renderer.autoClear = true;
    }
    if (n < Math.min(4, SAMPLES)) return;
    draw(post.show, post.sum.texture, post.one.depthTexture);
    renderer.autoClear = false; cam.layers.set(1); renderer.render(scene, cam); renderer.autoClear = true; cam.layers.enable(0);
  }
  function blur() { if (!post) return; free(post.one); free(post.sum); free(post.move); post.geo.dispose(); for (const k of ["add", "show", "copy"]) post[k].m.dispose(); post = null; n = 0; }

  function loop(now) {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(now - prev, 100) / 1000; prev = now;
    if (!view || !canvas.isConnected || document.hidden || opt.paused?.()) return;
    const cars = view === "ude" && roll(dt), mows = view === "ude" && mowing(); if (mows) step(dt);
    const falling = wx && (wx.rain.visible || wx.snow.visible);
    if (falling) { clock += dt; wx.u.t.value = clock; }
    if (robotAt && robotAt.t < 1 && view === "f0") {
      robotAt.t = Math.min(1, robotAt.t + dt / 2.5); const t = robotAt.t * robotAt.t * (3 - 2 * robotAt.t), g = groups[meta.robot.gruppe], f = robotAt.from, e = robotAt.to;
      g.position.set(f[0] + (e[0] - f[0]) * t, 0, f[1] + (e[1] - f[1]) * t); for (const { o, m } of near) if (m.robot) o.position.copy(V3(m.p)).add(g.position); calm = now + 220; shade();
    }
    const rest = SAMPLES > 1 && now > calm && !fingers.size, fresh = dirty || !crisp, live = falling || cars || mows;
    if (!live && !dirty && !(rest && (fresh || n < SAMPLES))) return;
    if (crisp && rest && !fresh && n >= SAMPLES && !cars && !falling && now - drawn < 30) return; // klipperen alene behøver ikke fuld fart
    // kan skærmen ikke følge med, spares der på kantudjævningen
    if (!rest && msaa && now - moved < 400) { gap += now - moved; if (++gaps === 15) { if (gap / gaps > 42) msaa = 0; gap = gaps = 0; } }
    if (!rest) moved = now;
    drawn = now; if (dirty) cull(); if (dirty || mows) spread();
    dirty = false;
    if (rest) {
      if (fresh) t0 = now; else if (n === 5 && now - t0 > 1500 && SAMPLES > 6) SAMPLES = 6;
      still(fresh);
    } else turn();
    crisp = rest; api.frames++;
  }

  /* ---- fingre ---- */
  let down = null;
  const fingers = new Set();
  ctl.addEventListener("change", () => {
    const out = view === "ude", q = meta.views[view], t = ctl.target, p = cam.position, [x0, x1, z0, z1] = out ? meta.grund || LAND : q.fod, x = clamp(t.x, x0, x1), z = clamp(t.z, z0, z1);
    if (x !== t.x || z !== t.z) { p.x += x - t.x; p.z += z - t.z; t.x = x; t.z = z; }
    if (out && G) {
      const y = Math.max(q.cam[1][1], ground(x, z) + 0.6), low = ground(p.x, p.z) + 1.2;
      if (Math.abs(y - t.y) > 1e-4) { p.y += y - t.y; t.y = y; }
      if (p.y < low) { p.y = low; cam.lookAt(t); }
    }
    calm = performance.now() + 220; dirty = true;
  });
  const on = (t, e, f) => { t.addEventListener(e, f); disp.push(() => t.removeEventListener(e, f)); };
  on(canvas, "pointerdown", (e) => { fingers.add(e.pointerId); down = fingers.size === 1 ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; opt.onDrag?.(true); });
  const up = (e) => {
    if (!fingers.delete(e.pointerId)) return;
    if (!fingers.size) opt.onDrag?.(false);
    if (e.type === "pointerup" && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 10 && performance.now() - down.t < 700) { const id = hit(e.clientX, e.clientY); if (id || S.sel) opt.onPick?.(id); }
    down = null;
  };
  on(window, "pointerup", up); on(window, "pointercancel", up);
  on(canvas, "webglcontextlost", (e) => { e.preventDefault(); if (!dead) opt.onFail?.("Skærmens grafik løb tør for hukommelse eller genstartede."); });
  function spots() {
    const r = canvas.getBoundingClientRect(), v = new THREE.Vector3();
    return near.map(({ o, m, s = 0 }) => { v.copy(o.position).project(cam); return { id: m.id, x: r.left + (v.x + 1) / 2 * r.width + (m.dx || 0) * PIN + s, y: r.top + (1 - v.y) / 2 * r.height - PIN * 0.72 }; });
  }
  function hit(x, y) { let b = null, d = HIT; for (const s of spots()) { const q = Math.hypot(s.x - x, s.y - y); if (q < d) { d = q; b = s.id; } } return b; }

  const ro = new ResizeObserver(size); ro.observe(box); disp.push(() => ro.disconnect());
  const api = {
    frames: 0, setView, update, home, spots, get view() { return view; }, get size() { return [W, H]; }, get sharp() { return crisp && n >= SAMPLES ? 2 : 1; }, get moving() { return drives.some((D) => D.t < 1) || mowing(); }, get mower() { return { ...mow }; }, get target() { return ctl.target.toArray(); }, info: () => renderer.info.render, get smooth() { return { n, SAMPLES, msaa }; },
    look: (p, t) => { cam.position.set(...p); ctl.target.set(...t); ctl.update(); dirty = true; },
    fit: size,
    // Alt lægges klar på grafikchippen, før siden åbnes: et billede tegnes, uden at det kan ses.
    warm() {
      if (dead || !view) return;
      const all = []; groups[view].traverse((o) => { if (o.isMesh && o.frustumCulled) { o.frustumCulled = false; all.push(o); } });
      cull(); turn(); if (SAMPLES > 1) for (let i = 0; i < 4; i++) still(!i);
      for (const o of all) o.frustumCulled = true;
      dirty = true; crisp = false;
    },
    rest() { fingers.clear(); blur(); crisp = false; dirty = true; }, // siden er lukket: det store billede fylder mest og laves igen på et øjeblik
    destroy() {
      if (dead) return;
      dead = true; cancelAnimationFrame(raf); disp.forEach((f) => f()); ctl.dispose(); drop(); blur();
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (m.map) { m.map.image?.close?.(); m.map.dispose(); } m.dispose(); } });
      for (const m of [...Object.values(pins), ...Object.values(store.mats)]) { m.map?.dispose(); m.dispose(); } for (const t of Object.values(tex)) t.dispose();
      sun.shadow.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    },
  };
  size(); raf = requestAnimationFrame(loop);
  return api;
}
