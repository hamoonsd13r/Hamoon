// V71 · audio: narration (public/v71/vo.wav) + warm memory music (mixed-signals) for the memories, quiet-village for the
// cold present, mixed-signals again from the last night to the end. Golden glow, memory swell, door bell and steps from
// V66, shimmer from V65, page turns from V63; rain and sparkles from the library.
// Usage: (esbuild src/v71/Video.tsx → out/v71/vt.cjs) node tools/v71-mix.mjs && node tools/mix.mjs videos/71-khatere/mix.json --out public/v71/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v71/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [], beds = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v71/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
fl("memory", S(3) + 0.8, 0.4); fx("sfx/magic/sparkle-rise", S(3) + 1.2, 0.25);
fl("memory", S(4) - 0.2, 0.25); fl("memory", S(6) - 0.2, 0.2);
fl("memory", S(8) - 0.6, 0.3); fx("sfx/impact/subdrop-long", S(8), 0.2);
fl("shield", S(13) + 2.0, 0.35, 0.15); fl("shield", S(14), 0.3, 0.15);
fl("pages", S(15) + 0.8, 0.35); fl("pages", S(18) + 0.4, 0.3); fl("golden", S(19) + 0.8, 0.35, 0.01);
fl("steps", S(22) + 0.3, 0.3, 0.01); fl("doorbell", wd(23, "همون", 2), 0.3, 0.005);
fl("memory", S(25) - 0.2, 0.3); fl("shield", S(27), 0.35, 0.15);
fl("golden", wd(29, "صدای"), 0.55, 0.01); fx("sfx/magic/sparkle", S(30) + 0.8, 0.25);
const cold = S(8) - 0.4, warm = S(15) - 0.4;
const music = [
  { file: "public/audio/music/sad/mixed-signals.mp3", at: 0, from: 0, to: +(cold + 1.2).toFixed(3), fadeIn: 0.6, fadeOut: 1.2, gain: 0.07 },
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: +cold.toFixed(3), from: 0, to: +(warm - cold + 1).toFixed(3), fadeIn: 1.2, fadeOut: 1.2, gain: 0.05 },
  { file: "public/audio/music/sad/mixed-signals.mp3", at: +warm.toFixed(3), from: 30, to: +(LEN - warm + 30).toFixed(3), fadeIn: 1.5, fadeOut: 2.5, gain: 0.08 },
];
fs.writeFileSync("videos/71-khatere/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v71/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/71-khatere/mix.json", sfx.length, "sfx", LEN, "s");
