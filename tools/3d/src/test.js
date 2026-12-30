/* Familietavle 3D-test. Viser et opdigtet hus og måler, om skærmen kan tegne det flydende. Indeholder three.js (MIT). */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildHouse } from "./house.js";
import { LOAD, makeHeavy } from "./heavy.js";
import { makeWeather } from "./weather.js";

const GOAL = 30;
const PROFILES = [
  { id: "hoej", name: "Høj", sub: "fuld opløsning, skygger, glatte kanter", scale: 1, shadows: true, aa: true },
  { id: "mellem", name: "Mellem", sub: "75 % opløsning, skygger", scale: 0.75, shadows: true, aa: false },
  { id: "lav", name: "Lav", sub: "50 % opløsning, ingen skygger", scale: 0.5, shadows: false, aa: false },
];
const n0 = (x) => x.toLocaleString("da-DK");
const VIEWS = { out: "Udefra", f0: "Stueetage", f1: "1. sal", t1: "Møbleret", t1n: "Møbleret tæt på", t2: "Ekstra tung" };
const WEATHER = { clear: "Klart", rain: "Regn", snow: "Sne" };
// 1. sal med regn er samme måling som i v1.75 (sammenligning); resten er den tunge, opdigtede etage.
const RUNS = [["f1", "rain"], ["t1", "clear"], ["t1", "rain"], ["t1n", "clear"], ["t2", "clear"]];
const WARM = 1500, MEASURE = 6000, IDLE = 4 * 60000;

const CSS = `
:host { all: initial; }
.t { position: fixed; inset: 0; z-index: 2147482000; font: 500 16px/1.35 Inter, system-ui, -apple-system, "Segoe UI", sans-serif; color: #fff; user-select: none; -webkit-user-select: none; background: linear-gradient(#7fb0da, #dbe9f2); }
.t.dull { background: linear-gradient(#7f8f9e, #c3ccd4); } .t.night { background: linear-gradient(#0b1524, #22344c); }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
.p { position: absolute; background: rgba(18, 27, 38, .84); border-radius: 18px; padding: 12px; }
.head { left: 16px; top: 16px; padding: 12px 18px; max-width: 420px; } .head b { font-size: 20px; } .head small { display: block; font-size: 15px; color: #c6d2de; }
.fps { right: 88px; top: 16px; min-width: 128px; text-align: right; padding: 10px 18px; } .fps b { font-size: 32px; font-variant-numeric: tabular-nums; } .fps small { font-size: 15px; color: #c6d2de; display: block; }
button { font: inherit; color: #fff; background: rgba(255, 255, 255, .13); border: 0; border-radius: 12px; min-height: 48px; padding: 0 16px; cursor: pointer; white-space: nowrap; }
button[aria-pressed=true], button.go { background: #fff; color: #14202c; font-weight: 650; } button:focus-visible { outline: 3px solid #ffd257; outline-offset: 2px; }
.x { position: absolute; right: 16px; top: 16px; width: 56px; height: 56px; border-radius: 18px; font-size: 28px; padding: 0; background: rgba(18, 27, 38, .84); }
.bar { left: 50%; bottom: 16px; transform: translateX(-50%); display: flex; gap: 8px 20px; flex-wrap: wrap; justify-content: center; width: max-content; max-width: calc(100% - 56px); } .g { display: flex; gap: 6px; }
.res { left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(640px, calc(100% - 32px)); max-height: calc(100% - 32px); overflow: auto; box-sizing: border-box; padding: 24px; background: rgba(18, 27, 38, .96); }
.res h2 { margin: 0 0 4px; font-size: 24px; } .res p { margin: 0 0 14px; color: #d5dee7; } table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; margin-bottom: 14px; } th, td { text-align: right; padding: 7px 6px; border-top: 1px solid rgba(255, 255, 255, .16); } th { font-weight: 500; color: #c6d2de; border: 0; } th:first-child, td:first-child { text-align: left; }
.low { color: #ffb4a4; } .ok { color: #9be8b8; } .meta { font-size: 15px; color: #c6d2de; overflow-wrap: anywhere; } .acts { display: flex; gap: 8px; margin-top: 16px; }
[hidden] { display: none !important; }
@media (max-width: 700px) { .g { flex-wrap: wrap; justify-content: center; } .head { max-width: 36%; padding: 10px 12px; } .head small { display: none; } .head b { font-size: 16px; } .fps { min-width: 0; padding: 8px 12px; } .fps b { font-size: 22px; } .bar { gap: 6px; padding: 8px; max-width: none; width: auto; left: 16px; right: 16px; transform: none; } button { padding: 0 11px; } }
`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Åbner testen oven på tavlen. Returnerer en funktion, der lukker den og frigiver grafikhukommelsen.
export function open3dTest({ version = "", onClose } = {}) {
  const host = document.createElement("div");
  host.setAttribute("data-familietavle-3d", "");
  const sr = host.attachShadow({ mode: "open" });
  const seg = (k, o) => `<div class="g">${Object.entries(o).map(([v, n]) => `<button data-${k}="${v}">${n}</button>`).join("")}</div>`;
  sr.innerHTML = `<style>${CSS}</style><div class="t"><div class="stage"></div>
    <div class="p head"><b class="ti">3D-test med opdigtet hus</b><small class="su">Træk for at dreje, knib for at zoome.</small></div>
    <div class="p fps"><b>–</b><small>billeder/s</small></div><button class="x" aria-label="Luk 3D-test">×</button>
    <div class="p bar">${seg("view", VIEWS)}${seg("w", WEATHER)}${seg("night", { 0: "Dag", 1: "Nat" })}${seg("prof", Object.fromEntries(PROFILES.map((p) => [p.id, p.name])))}<div class="g"><button data-run class="go">Start måling</button></div></div>
    <div class="p res" hidden></div></div>`;
  document.body.appendChild(host);
  const $ = (q) => sr.querySelector(q);
  const S = { view: "out", w: "clear", night: 0, prof: "hoej" };
  let R = null, raf = 0, dead = false, dirty = true, test = null, lastTouch = performance.now(), clock = 0, prev = 0;
  let frames = [];

  function build() {
    teardown();
    const prof = PROFILES.find((p) => p.id === S.prof);
    const canvas = document.createElement("canvas");
    $(".stage").replaceChildren(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: prof.aa, alpha: true, powerPreference: "high-performance" });
    renderer.shadowMap.enabled = prof.shadows;
    renderer.shadowMap.autoUpdate = false; // skygger regnes kun om, når noget ændrer sig
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(38, 1, 1, 120);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8f7c, 1.5);
    const sun = new THREE.DirectionalLight(0xfff1d8, 2.6);
    sun.position.set(-10, 20, 24); sun.target.position.set(6, 0, 4.5);
    sun.castShadow = prof.shadows; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = 0.06;
    Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 17, bottom: -17, near: 1, far: 60 });
    const house = buildHouse(prof.shadows), heavy = makeHeavy(prof.shadows), wx = makeWeather();
    scene.add(hemi, sun, sun.target, house.root, heavy.root, wx.rain, wx.snow);
    const ctl = new OrbitControls(cam, canvas);
    ctl.enablePan = false; ctl.minDistance = 5; ctl.maxDistance = 60; ctl.maxPolarAngle = 1.45;
    ctl.addEventListener("change", () => (dirty = true));
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (R && R.canvas === canvas) fail("Skærmens grafik løb tør for hukommelse eller genstartede under testen."); });
    R = { prof, canvas, renderer, scene, cam, hemi, sun, house, heavy, wx, ctl };
    size();
    camera();
    apply();
  }

  function teardown() {
    if (!R) return;
    const r = R; R = null;
    r.ctl.dispose();
    r.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (m.map) m.map.dispose(); m.dispose(); } });
    r.house.dispose(); r.sun.shadow.dispose(); r.renderer.dispose(); r.renderer.forceContextLoss();
  }

  function size() {
    if (!R) return;
    const w = innerWidth, h = innerHeight;
    // Skærme med mange pixels (telefoner) holdes på højst 1,5, ellers måles noget andet end tavlen.
    const pr = Math.min(devicePixelRatio || 1, 1.5) * R.prof.scale;
    R.renderer.setPixelRatio(pr); R.renderer.setSize(w, h, false);
    R.cam.aspect = w / h; R.cam.fov = w < h ? 62 : 38; R.cam.updateProjectionMatrix();
    R.wx.u.px.value = pr * h / 900;
    dirty = true;
  }

  function camera() {
    const inside = S.view !== "out";
    R.ctl.target.set(6, inside ? 0 : 1.6, inside ? 4.2 : 4.6);
    R.cam.position.set(...(S.view === "t1n" ? [8, 5, 11.2] : inside ? [8.5, 17, 15.5] : [-13, 13, 28]));
    R.ctl.update();
  }

  function apply() {
    for (const [k, v] of Object.entries(S)) sr.querySelectorAll(`[data-${k}]`).forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute(`data-${k}`) === String(v))));
    $(".t").className = `t${S.night ? " night" : S.w !== "clear" ? " dull" : ""}`;
    if (!R) return;
    const { house, heavy, wx, hemi, sun } = R, inside = S.view !== "out", wet = S.w !== "clear";
    house.groups.out.visible = !inside; house.groups.f0.visible = S.view === "f0"; house.groups.f1.visible = S.view === "f1"; heavy.show(S.view);
    house.setSnow(S.w === "snow");
    wx.rain.visible = S.w === "rain"; wx.snow.visible = S.w === "snow";
    wx.u.inside.value = inside ? 1 : 0; wx.u.dim.value = S.night ? 0.6 : 1;
    hemi.intensity = S.night ? 0.55 : wet ? 2 : 1.5; hemi.color.set(S.night ? "#7f9ccc" : "#ffffff");
    sun.intensity = S.night ? 0.35 : wet ? 0.8 : 2.6; sun.color.set(S.night ? "#9db8ea" : "#fff1d8");
    house.mats.glass.emissive.set(S.night ? "#ffc56b" : "#000000");
    R.renderer.shadowMap.needsUpdate = true;
    dirty = true;
  }

  const fps = (list) => (list.length > 1 ? (1000 * (list.length - 1)) / (list[list.length - 1] - list[0]) : 0);

  function loop(now) {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    if (!R) return;
    const dt = Math.min(now - prev, 100); prev = now;
    if (test) step(now);
    if (!R || dead) return;
    const moving = S.w !== "clear" || test;
    if (moving) { clock += dt / 1000; R.wx.u.t.value = clock; }
    if (test) { R.ctl.autoRotate = true; R.ctl.autoRotateSpeed = 6; R.ctl.update(dt / 1000); }
    if (moving || dirty) {
      dirty = false;
      if (S.view[0] === "t" && R.heavy.follow(R.cam.position)) R.renderer.shadowMap.needsUpdate = true;
      try { R.renderer.render(R.scene, R.cam); } catch (e) { return fail(`3D kunne ikke tegnes: ${e.message}`); }
      frames.push(now);
      while (frames.length && now - frames[0] > 1000) frames.shift();
    } else frames = [];
    if (!loop.t || now - loop.t > 400) { loop.t = now; $(".fps b").textContent = moving && frames.length > 2 ? Math.round(fps(frames)) : "–"; }
    if (!test && now - lastTouch > IDLE) close();
  }

  /* ---------- måling ---------- */
  function start() {
    test = { p: 0, i: -1, rows: [], t0: 0, list: [] };
    $(".res").hidden = true; $(".bar").hidden = true;
    S.night = 0;
    profile();
  }
  function profile() {
    const p = PROFILES[test.p];
    if (S.prof !== p.id || !R) { S.prof = p.id; if (!safeBuild()) return; }
    test.i = -1; next();
  }
  function next() {
    test.i++;
    test.t0 = 0; test.list = [];
    if (test.i < RUNS.length) {
      const v = S.view;
      [S.view, S.w] = RUNS[test.i];
      if (v !== S.view || !test.i) camera();
      apply();
      $(".ti").textContent = `Måler ${test.i + 1} af ${RUNS.length}`;
      $(".su").textContent = `${PROFILES[test.p].name} kvalitet: ${VIEWS[S.view]}, ${WEATHER[S.w].toLowerCase()}`;
      return;
    }
    const mine = test.rows.filter((r) => r.p === test.p);
    if (mine.some((r) => r.avg < GOAL) && test.p < PROFILES.length - 1) { test.p++; return profile(); }
    finish();
  }
  function step(now) {
    if (!test.t0) { test.t0 = now; return; }
    const t = now - test.t0;
    if (t < WARM) return;
    test.list.push(now);
    if (t < WARM + MEASURE) return;
    const l = test.list, gaps = l.slice(1).map((x, i) => x - l[i]).sort((a, b) => a - b);
    // "Langsomst": det billede, 95 % af de øvrige er hurtigere end.
    test.rows.push({ p: test.p, view: S.view, w: S.w, avg: fps(l), p95: gaps[Math.floor(gaps.length * 0.95)] || t });
    next();
  }
  function gpu() {
    try { const g = R.renderer.getContext(), x = g.getExtension("WEBGL_debug_renderer_info"); return g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { return "ukendt"; }
  }
  function finish() {
    const { rows, p } = test, name = gpu();
    stopTest();
    const mine = rows.filter((r) => r.p === p), pass = mine.every((r) => r.avg >= GOAL), P = PROFILES[p];
    const soft = /swiftshader|llvmpipe|softpipe|software/i.test(name);
    const mem = performance.memory ? `${Math.round(performance.memory.usedJSHeapSize / 1048576)} MB` : "ukendt";
    const n = (x) => x.toFixed(0);
    show(`<h2>${pass ? `Bestået på ${P.name.toLowerCase()} kvalitet` : "Ikke bestået"}</h2>
      <p>${pass ? `Mindst ${GOAL} billeder pr. sekund i alle fem visninger (${P.sub}).` : `Under ${GOAL} billeder pr. sekund, selv på laveste kvalitet.`}${soft ? " Browseren bruger ikke grafikchippen, så tallene er for lave." : ""}</p>
      <table><tr><th>Visning</th>${PROFILES.slice(0, p + 1).map((q) => `<th>${q.name}</th>`).join("")}<th>Langsomst</th></tr>${RUNS.map(([v, w], i) => `<tr><td>${VIEWS[v]}, ${WEATHER[w].toLowerCase()}</td>${PROFILES.slice(0, p + 1).map((q, j) => { const r = rows.find((x) => x.p === j && x.view === v && x.w === w); return `<td class="${r.avg < GOAL ? "low" : "ok"}">${n(r.avg)}</td>`; }).join("")}<td>${n(mine[i].p95)} ms</td></tr>`).join("")}</table>
      <div class="meta">Skærm ${innerWidth}×${innerHeight}, pixelforhold ${devicePixelRatio}. Grafik: ${esc(name)}. Browserens hukommelse: ${mem}. Møbleret: ca. ${n0(LOAD.t1)} trekanter. Ekstra tung: ca. ${n0(LOAD.t2)}.${version ? ` Version ${esc(version)}.` : ""}</div>
      <div class="acts"><button class="go" data-hide>Se huset selv</button><button data-run>Mål igen</button></div>`);
  }
  function stopTest() {
    test = null;
    if (R) R.ctl.autoRotate = false;
    $(".ti").textContent = "3D-test med opdigtet hus"; $(".su").textContent = "Træk for at dreje, knib for at zoome.";
    $(".bar").hidden = false; lastTouch = performance.now();
    S.w = "clear"; apply();
  }
  function show(html) { $(".res").innerHTML = html; $(".res").hidden = false; $(".bar").hidden = true; }
  function fail(msg) {
    if (test) test = null;
    teardown();
    $(".fps b").textContent = "–";
    show(`<h2>3D kan ikke vises her</h2><p>${esc(msg)}</p><div class="acts"><button class="go" data-run>Prøv igen</button><button data-close>Luk</button></div>`);
  }
  function safeBuild() {
    try { build(); return true; } catch (e) { fail(`Browseren kunne ikke starte 3D (WebGL): ${e.message}`); return false; }
  }

  const onVis = () => { if (document.hidden && test) { stopTest(); show(`<h2>Målingen blev afbrudt</h2><p>Siden var skjult undervejs, så tallene kan ikke bruges.</p><div class="acts"><button class="go" data-run>Mål igen</button><button data-hide>Se huset selv</button></div>`); } };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  function close() {
    if (dead) return;
    dead = true; test = null;
    cancelAnimationFrame(raf);
    removeEventListener("resize", size); removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onVis);
    teardown();
    host.remove();
    if (onClose) onClose();
  }
  sr.addEventListener("pointerdown", () => (lastTouch = performance.now()));
  sr.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.matches(".x, [data-close]")) return close();
    if (b.hasAttribute("data-run")) return start();
    if (b.hasAttribute("data-hide")) { $(".res").hidden = true; $(".bar").hidden = false; return; }
    for (const k of Object.keys(S)) {
      const v = b.getAttribute(`data-${k}`);
      if (v == null) continue;
      const old = S[k];
      S[k] = k === "night" ? Number(v) : v;
      if (k === "prof") return void (old !== v && safeBuild());
      if (k === "view" && R && old !== v) camera();
      return apply();
    }
  });
  addEventListener("resize", size); addEventListener("keydown", onKey); document.addEventListener("visibilitychange", onVis);
  if (safeBuild()) start();
  raf = requestAnimationFrame(loop);
  return close;
}
