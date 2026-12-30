// Lys og himmel efter solens højde og vejret. Ren beregning, så den kan testes uden grafik.
const mix = (a, b, t) => a + (b - a) * t;
const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a, b, t) => { const p = hex(a), q = hex(b); return "#" + p.map((v, i) => Math.round(mix(v, q[i], t)).toString(16).padStart(2, "0")).join(""); };

// Hvor meget af himlen der er dækket (0-1), hvad der falder, og om der er tåge.
export function weatherOf(state) {
  const S = {
    sunny: [0], "clear-night": [0], windy: [0.15], partlycloudy: [0.35], "windy-variant": [0.5], cloudy: [0.85], fog: [1, "", 1], hail: [1, "rain"], exceptional: [0.6],
    rainy: [0.95, "rain"], pouring: [1, "rain", 0, 1], lightning: [1], "lightning-rainy": [1, "rain", 0, 1], snowy: [0.95, "snow"], "snowy-rainy": [1, "rain"],
  };
  const [cover, fall = "", fog = 0, heavy = 0] = S[state] || [0.4];
  return { cover, fall, fog, heavy };
}

export function skyOf({ el = 30, az = 180, state = "", nord = 0 }) {
  const w = weatherOf(state), day = step(-7, 6, el), gold = step(-7, 1, el) * (1 - step(4, 14, el)) * (1 - w.cover * 0.75);
  let top = mixHex("#101c33", mixHex("#6ea6d8", "#8a9baa", w.cover), day), low = mixHex("#2b3d5c", mixHex("#d8e8f3", "#cbd3d9", w.cover), day);
  top = mixHex(top, "#5f79ab", gold * 0.45); low = mixHex(low, "#f3b382", gold * 0.75);
  if (w.fog) { top = mixHex(top, low, 0.7); }
  const up = step(-1, 9, el), sunI = up * mix(2.7, 0.5, w.cover), night = 1 - day;
  // Om natten kommer et svagt, køligt lys oppefra, så huset stadig kan ses.
  const moon = up < 0.12, a = ((moon ? 215 : az) - nord) * Math.PI / 180, e = Math.max(moon ? 48 : el, 9) * Math.PI / 180;
  return {
    ...w, day, night, top, low,
    dir: [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)],
    sun: moon ? mix(0.7, 0.4, w.cover) * night + 0.25 * day : sunI,
    sunColor: moon ? "#a9c2ee" : mixHex("#fff4e2", "#ffc58a", gold),
    hemi: mix(1.0, mix(1.75, 2.7, w.cover), day), hemiColor: mixHex("#8fa9d6", "#f1f6ff", day), hemiLow: mixHex("#3f4658", "#a8a497", day),
  };
}

// Løv og græs følger årstiden: tonen ganges på modellens sommerfarver.
export const seasonOf = (month) => ({ 11: ["#d3b58a", "#dfd9b4"], 12: ["#c3b08d", "#d6d0ae"], 1: ["#bba988", "#d2cba9"], 2: ["#bba988", "#d2cba9"], 3: ["#c6bd93", "#dcd8b2"], 4: ["#e4ecb4", "#f0f2cf"], 10: ["#ecc68a", "#efe9c6"] })[month] || ["#ffffff", "#ffffff"];
