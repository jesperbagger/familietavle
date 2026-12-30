// Læser en husmodel: en billedfil (PNG) med modellen pakket i en ekstra blok. Selve modellen ligger ikke i dette repo.
// Blokken "huMo" er gzip: [længde][JSON][binære data]. JSON: meta (visninger, placeringer), mats (materialer) og grupper (geometri).
import * as THREE from "three";

export async function readModel(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  if (u8.length < 16 || dv.getUint32(0) !== 0x89504e47) throw new Error("Filen er ikke et billede af typen PNG");
  let z = null;
  for (let p = 8; p + 8 <= u8.length;) {
    const n = dv.getUint32(p);
    if (String.fromCharCode(...u8.subarray(p + 4, p + 8)) === "huMo") { z = u8.subarray(p + 8, p + 8 + n); break; }
    p += n + 12;
  }
  if (!z) throw new Error("Billedet indeholder ingen husmodel. Er det blevet komprimeret eller gemt om undervejs?");
  const raw = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const n = new DataView(raw).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n)));
  if (head.meta.v !== 1) throw new Error("Husmodellen kræver en anden version af tavlen");
  return { ...head, raw, base: 4 + n };
}

// Materialer og geometri laves først, når den visning, der bruger dem, åbnes.
export function makeStore(model) {
  const { raw, base, mats: M, grupper } = model, mats = {}, waits = {};
  const at = (T, o, n) => new T(raw.slice(base + o, base + o + n * T.BYTES_PER_ELEMENT));

  function material(k) {
    if (mats[k]) return mats[k];
    const e = M[k], m = new (e.g ? THREE.MeshPhongMaterial : THREE.MeshLambertMaterial)({ ...(e.g ? { specular: e.g[0], shininess: e.g[1] } : {}), vertexColors: true, side: THREE.DoubleSide, color: e.c, transparent: !!e.t, opacity: e.o, depthWrite: !!e.dw, alphaTest: e.at });
    if (e.tex) {
      const x = e.tex;
      waits[k] = createImageBitmap(new Blob([new Uint8Array(raw, base + x.o, x.n)], { type: x.t }), { imageOrientation: "flipY", premultiplyAlpha: "none" }).then((img) => {
        const t = new THREE.Texture(img);
        t.flipY = false; t.wrapS = t.wrapT = x.ws ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        t.repeat.fromArray(x.r); t.offset.fromArray(x.f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true;
        m.map = t; m.needsUpdate = true;
      });
    }
    return (mats[k] = m);
  }

  function group(name) {
    const g = new THREE.Group(); g.name = name;
    for (const q of grupper[name]) {
      const nv = q.v, geo = new THREE.BufferGeometry(), P = at(Uint16Array, q.o[1], nv * 3), pos = new Float32Array(nv * 3), C = at(Uint8Array, q.o[3], nv * 3), col = new Uint16Array(nv * 3);
      for (let i = 0; i < pos.length; i++) { const a = i % 3; pos[i] = q.lo[a] + (q.hi[a] - q.lo[a]) * P[i] / 65535; const c = C[i] / 255; col[i] = c * c * 65535; }
      geo.setIndex(new THREE.BufferAttribute(at(q.i32 ? Uint32Array : Uint16Array, q.o[0], q.i), 1));
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("normal", new THREE.BufferAttribute(at(Int8Array, q.o[2], nv * 3), 3, true));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3, true));
      if (q.ul) {
        const U = at(Uint16Array, q.o[4], nv * 2), uv = new Float32Array(nv * 2);
        for (let i = 0; i < uv.length; i++) uv[i] = q.ul[i % 2] + (q.uh[i % 2] - q.ul[i % 2]) * U[i] / 65535;
        geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      }
      const me = new THREE.Mesh(geo, material(q.m));
      me.castShadow = !!q.s; me.receiveShadow = true;
      g.add(me);
    }
    return g;
  }
  return { mats, group, names: Object.keys(grupper), ready: () => Promise.all(Object.values(waits)) };
}
