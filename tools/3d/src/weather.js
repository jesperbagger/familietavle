// Regn og sne. Bevægelsen regnes på grafikchippen, så processoren ikke skal flytte hver dråbe.
import * as THREE from "three";
import { BOUNDS, FOOT } from "./house.js";

const TOP = 11;
const gl = (v) => v.toFixed(3); // GLSL skal have decimaltal
const head = (F) => `attribute vec3 a; attribute float e; uniform float t; uniform float inside; varying float vA;
  bool hide(vec3 p) { return inside > .5 && p.x > ${gl(F.x0 - 0.4)} && p.x < ${gl(F.x1 + 0.4)} && p.z > ${gl(F.z0 - 0.4)} && p.z < ${gl(F.z1 + 0.4)}; }`;

function seeds(n, per, B) {
  const a = new Float32Array(n * per * 3), e = new Float32Array(n * per);
  for (let i = 0; i < n; i++) {
    const x = B.x0 + Math.random() * (B.x1 - B.x0), z = B.z0 + Math.random() * (B.z1 - B.z0), y = Math.random() * TOP;
    for (let k = 0; k < per; k++) { a.set([x, y, z], (i * per + k) * 3); e[i * per + k] = k; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(a, 3)); // three kræver position
  g.setAttribute("a", new THREE.BufferAttribute(a, 3));
  g.setAttribute("e", new THREE.BufferAttribute(e, 1));
  return g;
}

export function makeWeather(B = BOUNDS, F = FOOT, nr = 1600, ns = 1500) {
  const HEAD = head(F);
  const u = { t: { value: 0 }, inside: { value: 0 }, px: { value: 1 }, dim: { value: 1 } };
  const rain = new THREE.LineSegments(seeds(nr, 2, B), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `${HEAD}
      void main() { vec3 p = a; p.y = mod(a.y - t * 9.5, ${TOP}.0) + e * .42; p.x += e * .05; vA = .2 + e * .4;
        gl_Position = hide(p) ? vec4(2., 2., 2., 1.) : projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `varying float vA; uniform float dim; void main() { gl_FragColor = vec4(vec3(.72, .82, .92) * dim, vA); }`,
  }));
  const snow = new THREE.Points(seeds(ns, 1, B), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `${HEAD} uniform float px;
      void main() { vec3 p = a; p.y = mod(a.y - t * 1.15, ${TOP}.0); p.x += sin(t * .8 + a.z * 3.) * .35; p.z += cos(t * .6 + a.x * 2.) * .3; vA = .92;
        vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = hide(p) ? vec4(2., 2., 2., 1.) : projectionMatrix * m; gl_PointSize = px * 95. / -m.z; }`,
    fragmentShader: `varying float vA; uniform float dim; void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vec3(dim), vA * smoothstep(.5, .25, d)); }`,
  }));
  rain.frustumCulled = snow.frustumCulled = false;
  rain.visible = snow.visible = false;
  return { rain, snow, u };
}
