// V70 · audio: narration (public/v70/vo.wav) + quiet-village while Navid wonders, game-over-3 for the bridge, mixed-signals
// from the bus stop to the end. Word shimmer (V65 shield), golden glow (V66), rumble, pages and pen (V63) reused; city and
// rain from the library.
// Usage: (esbuild src/v70/Video.tsx → out/v70/vt.cjs) node tools/v70-mix.mjs && node tools/mix.mjs videos/70-kalame/mix.json --out public/v70/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v70/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [], beds = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v70/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
fl("word", wd(1, "کلمه"), 0.3, 0.15);
for (const w of ["دوچرخه", "پنجره", "قهوه", "سه‌شنبه"]) fl("word", wd(2, w) - 0.05, 0.25, 0.15);
fl("pages", S(3) + 0.4, 0.3); fl("word", wd(4, "پل") - 0.05, 0.35, 0.15);
fl("rumble", wd(5, "فرو") - 0.3, 0.55); fx("sfx/water/splash-06", wd(5, "فرو") + 0.4, 0.4); fx("sfx/whoosh/fast-bright", wd(5, "کشید") - 0.1, 0.35);
fl("golden", S(6), 0.4, 0.01); fl("quill", S(7) + 0.5, 0.3);
beds.push({ id: "sfx/ambience/rain", from: +S(9).toFixed(3), to: +S(12).toFixed(3), vol: 0.08 });
fl("word", S(10) - 0.05, 0.4, 0.15); fl("golden", S(14), 0.5, 0.01); fx("sfx/magic/sparkle", S(15), 0.25);
fx("sfx/magic/sparkle-rise", S(17), 0.25); fl("word", wd(18, "سلام"), 0.35, 0.15);
const dark = S(5) - 0.3, warm = S(9) - 0.3;
const music = [
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: 0, from: 0, to: +(dark + 0.8).toFixed(3), fadeIn: 0.3, fadeOut: 0.8, gain: 0.06 },
  { file: "public/audio/music/dark/game-over-3.mp3", at: +dark.toFixed(3), from: 0, to: +(S(6) - dark + 0.8).toFixed(3), fadeIn: 0.4, fadeOut: 0.8, gain: 0.06 },
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: +(S(6) - 0.2).toFixed(3), from: 20, to: +(warm - S(6) + 21).toFixed(3), fadeIn: 0.8, fadeOut: 1.0, gain: 0.05 },
  { file: "public/audio/music/sad/mixed-signals.mp3", at: +warm.toFixed(3), from: 0, to: +(LEN - warm).toFixed(3), fadeIn: 1.2, fadeOut: 2.2, gain: 0.08 },
];
fs.writeFileSync("videos/70-kalame/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v70/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/70-kalame/mix.json", sfx.length, "sfx", LEN, "s");
