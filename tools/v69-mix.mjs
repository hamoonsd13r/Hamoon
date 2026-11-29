// V69 · audio: narration (public/v69/vo.wav) + light music (sunny-afternoon) in the crayon box, game-over-3 from the
// sharpener to the plan, quiet-village for the night work, mixed-signals from the watercolour reveal to the end. Scribble
// (V63 quill), rumble (V63), reveal shimmer (V65 shield) and pop (V62) reused; sharpener grind, brush sweep, crayon roll
// and the hush are synthesised for this video (public/v69/sfx, numpy, this session).
// Usage: (esbuild src/v69/Video.tsx → out/v69/vt.cjs) node tools/v69-mix.mjs && node tools/mix.mjs videos/69-medad/mix.json --out public/v69/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v69/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v69/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
fl("scribble", S(4) + 0.3, 0.3); fl("scribble", S(5) + 1.5, 0.25); fl("scribble", S(6) + 2.0, 0.2);
fl("rumble", S(10) - 0.1, 0.35); fl("grind", S(11) + 2.5, 0.55, 0.05); fl("grind", S(12), 0.4, 0.05);
fl("hush", S(15), 0.4); fx("sfx/impact/subdrop-long", S(16), 0.25);
fx("sfx/magic/sparkle-rise", S(18) + 1.2, 0.3); fl("brush", S(22), 0.4); fx("sfx/magic/sparkle", S(23), 0.35);
fl("roll", S(24) + 1.2, 0.45, 0.005); fx("sfx/impact/soft-thump", S(26) + 1.0, 0.3);
fl("scribble", S(29) + 0.6, 0.4); fl("scribble", S(30) + 0.4, 0.35); fl("scribble", S(31) + 1.2, 0.3);
fl("brush", S(34) + 0.8, 0.45); fl("brush", S(35), 0.4); fl("reveal", wd(35, "چند"), 0.55, 0.15); fx("sfx/magic/shimmer-pad", wd(35, "چند"), 0.3);
fx("sfx/magic/sparkle", S(38), 0.3); fl("pop", S(44) + 3.5, 0.35, 0.01); fx("sfx/magic/sparkle-rise", S(44) + 3.6, 0.3);
fl("pop", wd(47, "برداشت"), 0.3, 0.01); fl("brush", S(48) + 1.5, 0.35); fx("sfx/magic/sparkle", S(50) + 1.0, 0.25);
const dark = S(9) - 0.3, night = S(24) - 0.3, warm = S(34) - 0.3;
const music = [
  { file: "public/audio/music/chiptune/sunny-afternoon.mp3", at: 0, from: 0, to: +(dark + 1).toFixed(3), fadeIn: 0.3, fadeOut: 1.0, gain: 0.05 },
  { file: "public/audio/music/dark/game-over-3.mp3", at: +dark.toFixed(3), from: 0, to: +(night - dark + 1).toFixed(3), fadeIn: 1.0, fadeOut: 1.0, gain: 0.06 },
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: +night.toFixed(3), from: 0, to: +(warm - night + 1).toFixed(3), fadeIn: 1.0, fadeOut: 1.0, gain: 0.06 },
  { file: "public/audio/music/sad/mixed-signals.mp3", at: +warm.toFixed(3), from: 0, to: +(LEN - warm).toFixed(3), fadeIn: 1.2, fadeOut: 2.2, gain: 0.08 },
];
fs.writeFileSync("videos/69-medad/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v69/vo.wav", music, beds: [], sfx }, null, 1));
console.log("videos/69-medad/mix.json", sfx.length, "sfx", LEN, "s");
