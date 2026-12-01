// V72 · audio: narration (public/v72/vo.wav) + playful music (sunny-afternoon) while the power is fun, happy-dance for the
// fame, quiet-village into the hall, game-over-3 from the forfeit to the end. Absorb shimmer (V65), applause and shrink (V68),
// pen (V63 quill), a chess-piece tap (V63 stamp) and the low drone (V67) reused; sparkles from the library.
// Usage: (esbuild src/v72/Video.tsx → out/v72/vt.cjs) node tools/v72-mix.mjs && node tools/mix.mjs videos/72-esteedad/mix.json --out public/v72/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v72/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v72/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
for (const n of [2, 3, 4, 5]) fl("absorb", S(n) + 0.4, 0.35, 0.15);
fx("sfx/magic/sparkle-rise", S(6), 0.3); fl("absorb", wd(7, "دست"), 0.35, 0.15);
fl("applause", S(11) + 0.3, 0.4); fl("quill", S(13) + 0.6, 0.3);
fl("absorb", S(15) + 0.4, 0.4, 0.15); fx("sfx/magic/shimmer-pad", S(16), 0.2);
fl("chess", S(17) + 1.5, 0.3, 0.01); fl("shrink", S(18) + 0.2, 0.25); fx("sfx/impact/subdrop-long", S(19), 0.3);
fl("drone", S(23) - 0.2, 0.45, 0.5); fl("drone", S(26) - 0.2, 0.5, 0.5);
const fame = S(8) - 0.3, hall = S(12) - 0.3, dark = S(17) - 0.3;
const music = [
  { file: "public/audio/music/chiptune/sunny-afternoon.mp3", at: 0, from: 0, to: +(fame + 0.8).toFixed(3), fadeIn: 0.3, fadeOut: 0.8, gain: 0.05 },
  { file: "public/audio/music/upbeat/happy-dance.mp3", at: +fame.toFixed(3), from: 0, to: +(hall - fame + 0.8).toFixed(3), fadeIn: 0.5, fadeOut: 0.8, gain: 0.05 },
  { file: "public/audio/music/ambient/quiet-village-4.mp3", at: +hall.toFixed(3), from: 0, to: +(dark - hall + 0.8).toFixed(3), fadeIn: 0.8, fadeOut: 0.8, gain: 0.06 },
  { file: "public/audio/music/dark/game-over-3.mp3", at: +dark.toFixed(3), from: 0, to: +(LEN - dark).toFixed(3), fadeIn: 1.0, fadeOut: 2.2, gain: 0.06 },
];
fs.writeFileSync("videos/72-esteedad/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v72/vo.wav", music, beds: [], sfx }, null, 1));
console.log("videos/72-esteedad/mix.json", sfx.length, "sfx", LEN, "s");
