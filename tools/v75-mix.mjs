// V75 · audio: narration (public/v75/vo.wav) + sunny chiptune for the world of 100 jokes, autumn lofi for the family,
// bouncing for the sleep joke and the birthday chaos, low tension from the tie decision to the grey shoes, silence for
// the snort, you-loved-me-once when dad looks at his son, happy-dance to the end. Beeps down, sparkles up.
// Usage: (esbuild src/v75/Video.tsx → out/v75/vt.cjs) node tools/v75-mix.mjs && node tools/mix.mjs videos/75-shookhi/mix.json --out public/v75/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v75/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v75/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
const down = (t, v = 0.4) => fl("beep", t, v);
const up = (t) => { fx("sfx/magic/sparkle-rise", t - 0.1, 0.4); fx("sfx/ui/beep-15", t, 0.35); };
down(wd(2, "بیپ")); fx("sfx/data/scan", S(5) + 0.3, 0.25); down(wd(5, "بیپ"));
fl("laugh", wd(4, "کمدین") + 0.3, 0.2); fl("crowd", S(6), 0.25);
for (const k of [1, 2, 3]) down(wd(6, "بیپ", k), 0.3);
up(wd(9, "بیپ"));
fl("laugh", S(13) + 1.6, 0.22);
down(wd(17, "بیپ")); down(wd(18, "بیپ")); down(wd(20, "بیپ"));
fx("sfx/water/splash-09", wd(20, "بیپ") + 1.9, 0.4);                             // the coffee
fx("sfx/foley/cloth-2", S(22) + 0.4, 0.3);                                         // tape
fl("pop", wd(24, "بنگ"), 0.5); fl("splat", wd(24, "شلپ"), 0.45);
fx("sfx/foley/cloth-1", S(29) + 0.2, 0.35);                                        // tape off
fx("sfx/ui/beep-15", S(34) + 0.4, 0.2); fx("sfx/ui/beep-15", S(34) + 1.4, 0.2);   // the tie deciding
fx("sfx/impact/subdrop-long", S(35), 0.3);                                         // shoes going grey
fx("sfx/misc/spring-07", wd(37, "خر"), 0.45); fl("splat", S(37) + 5.2, 0.4);       // snort, into the cake
up(wd(38, "بیپ"));
fl("laugh", S(42) + 0.2, 0.3); fl("cheer", wd(42, "پاکزاد") - 0.5, 0.2);
fx("sfx/misc/spring-04", wd(44, "نفهمیدم") + 0.6, 0.3);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("chiptune/sunny-afternoon", 0, S(10) + 0.5, 0.05, 0.3),
  M("lofi/autumn", S(10) - 0.3, S(16) + 0.5, 0.06),
  M("upbeat/bouncing", S(16) - 0.3, S(27) + 0.5, 0.05),
  M("horror/tension-in-the-air", S(27) - 0.3, S(37) + 1.0, 0.05, 1.0, 1.2),
  M("calm/you-loved-me-once", S(39) - 0.3, S(42) + 0.6, 0.06, 1.0, 0.8),
  M("upbeat/happy-dance", S(42) - 0.2, LEN, 0.05, 0.4, 2.2),
];
fs.writeFileSync("videos/75-shookhi/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v75/vo.wav", music, beds: [], sfx }, null, 1));
console.log("videos/75-shookhi/mix.json", sfx.length, "sfx", LEN, "s");
