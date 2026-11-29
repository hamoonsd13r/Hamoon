// V68 · audio: narration (public/v68/vo.wav) + playful music (sunny-afternoon) for the height world, quiet-village for
// mom and me, game-over-3 from Makan's meanness through the rescue, mixed-signals for the ending. Pop, golden grow, smack
// and rumble reused from V62/V66/V65/V63; applause, giant stomp, shrink whistle, camera zoom, the car flick and the paper tear (V62 rip) are
// synthesised for this video (public/v68/sfx, numpy, this session).
// Usage: (esbuild src/v68/Video.tsx → out/v68/vt.cjs) node tools/v68-mix.mjs && node tools/mix.mjs videos/68-ghad/mix.json --out public/v68/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v68/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v68/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
fl("grow", wd(2, "بلند"), 0.25, 0.01); fl("shrink", wd(2, "کوچیک"), 0.25); fl("pop", wd(3, "پاپ"), 0.5, 0.01);
fl("applause", S(4) + 0.3, 0.2); fl("pop", wd(5, "می‌ترکن"), 0.45, 0.01); fl("pop", wd(5, "می‌ترکن") + 0.15, 0.35, 0.01);
fl("shrink", S(8) + 1.2, 0.4);
fl("applause", S(15) + 0.4, 0.2); fl("flick", wd(16, "پرت"), 0.5, 0.05);
fl("tear", wd(20, "پاره‌ش"), 0.4, 0.01); fl("applause", S(22), 0.35);
fl("stomp", S(23) + 1.0, 0.3, 0.1); fl("smack", wd(27, "لگد"), 0.6, 0.01); fx("sfx/impact/soft-thump", wd(27, "نونوایی"), 0.4);
fl("applause", S(28) + 1.0, 0.5); fl("zoom", S(29) + 0.5, 0.35); fl("zoom", S(33), 0.35);
fx("sfx/whoosh/fast-bright", wd(31, "پریدم") - 0.1, 0.4);
fl("grow", S(34) + 0.5, 0.55, 0.01); fl("grow", S(37), 0.6, 0.01); fl("shrink", S(40) + 0.2, 0.45);
fl("stomp", wd(41, "بوم") - 0.05, 0.75, 0.1); fl("rumble", wd(41, "بوم"), 0.4);
fl("grow", wd(48, "قد"), 0.45, 0.01); fx("sfx/magic/sparkle", S(49), 0.25);
const home = S(9) - 0.3, dark = S(16) - 0.3, warm = S(43) - 0.4;
const music = [
  { file: "public/audio/music/chiptune/sunny-afternoon.mp3", at: 0, from: 0, to: +(home + 1).toFixed(3), fadeIn: 0.3, fadeOut: 1.0, gain: 0.05 },
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: +home.toFixed(3), from: 0, to: +(dark - home + 1).toFixed(3), fadeIn: 1.0, fadeOut: 1.0, gain: 0.07 },
  { file: "public/audio/music/dark/game-over-3.mp3", at: +dark.toFixed(3), from: 0, to: +(warm - dark + 1).toFixed(3), fadeIn: 1.0, fadeOut: 1.0, gain: 0.06 },
  { file: "public/audio/music/sad/mixed-signals.mp3", at: +warm.toFixed(3), from: 0, to: +(LEN - warm).toFixed(3), fadeIn: 1.2, fadeOut: 2.2, gain: 0.08 },
];
fs.writeFileSync("videos/68-ghad/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v68/vo.wav", music, beds: [], sfx }, null, 1));
console.log("videos/68-ghad/mix.json", sfx.length, "sfx", LEN, "s");
