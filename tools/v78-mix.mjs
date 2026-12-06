// V78 · audio: narration (public/v78/vo.wav) + carnival-of-souls for the costume town, tension for Kian, abducted for the
// old costumes and the ghost girl, between-life-and-death for the night with the bear, floor-4 for the costume shop,
// tragedy-waiting-to-happen for the reflection. Scratches, tray, heartbeat, footsteps, stingers, slam, zipper.
// Usage: (esbuild src/v78/Video.tsx → out/v78/vt.cjs) node tools/v78-mix.mjs && node tools/mix.mjs videos/78-halloween/mix.json --out public/v78/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v78/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const steps = (t, n, gap, v = 0.35, kind = "concrete") => { for (let i = 0; i < n; i++) fx(`sfx/footsteps/${kind}-00${i % 4}`, t + i * gap, v); };
const stinger = (t, v = 0.45) => { fx("sfx/impact/cinematic-heavy", t, v); fx("sfx/impact/subdrop-short", t, v * 0.7); };
fx("sfx/foley/cloth-2", wd(4, "سریع"), 0.45);
fx("sfx/foley/cloth-3", S(3) + 0.6, 0.3);                                                 // the zip-up
fx("sfx/break/metal-falling-03", S(10) + 0.4, 0.5); fx("sfx/creature/scream-02", wd(10, "جیغ") + 0.1, 0.18);
fx("sfx/glitch/short-1", wd(11, "چراغا"), 0.3); fx("sfx/glitch/short-2", wd(11, "چراغا") + 0.45, 0.25);
[0, 0.35, 0.6, 1.0, 1.3].forEach((d) => fx("sfx/ui/scratch-004", wd(11, "خراشیدن") + d, 0.45));
fx("sfx/impact/wood-hit-01-2", S(12) + 1.6, 0.35);
fx("sfx/whoosh/reverse", S(13) + 0.1, 0.35); stinger(wd(13, "نبود") - 0.05, 0.4);
fx("sfx/body/heartbeat", S(15) - 0.2, 0.35);
fx("sfx/foley/creak-1", S(18) + 0.2, 0.4);
fx("sfx/magic/shimmer-pad", wd(21, "نپوشیدم"), 0.2);
fx("sfx/body/heartbeat", wd(23, "دلم"), 0.45);
fx("sfx/body/snore", S(25) + 1.2, 0.3); fx("sfx/body/snore", S(25) + 2.2, 0.25);
steps(S(26) + 0.4, 4, 0.55, 0.25); fx("sfx/ui/click-soft", S(26) + 2.6, 0.5);           // tiptoe, flashlight click
fx("sfx/water/slime-04", S(27) + 0.2, 0.35); fx("sfx/foley/creak-2", S(27) + 0.7, 0.3);
fx("sfx/whoosh/fast-bright", wd(28, "یهو") - 0.1, 0.4); fx("sfx/impact/punchy-short", wd(28, "یهو"), 0.45);
steps(S(29) + 0.2, 8, 0.2, 0.35); fx("sfx/body/heartbeat-fast", S(29) + 0.3, 0.35);
steps(S(29) + 1.0, 4, 0.45, 0.45, "snow");                                                  // his heavy steps behind
fx("sfx/impact/subdrop-long", wd(30, "وایساده"), 0.4);
fx("sfx/foley/creak-3", S(31) + 0.4, 0.35); stinger(wd(31, "صورت"), 0.5);
fx("sfx/mechanical/lock-open-01", S(33) + 0.4, 0.45); fx("sfx/ui/beep-07", S(33) + 2.0, 0.2);
fx("sfx/foley/creak-1", wd(33, "گفت") + 0.3, 0.3);
fx("sfx/paper/book-open", S(34) + 2.2, 0.5); fx("sfx/paper/page-flip", S(35) + 0.3, 0.4); fx("sfx/paper/page-flip", S(35) + 2.4, 0.35);
fx("sfx/riser/downlifter-dark", wd(36, "خودمو"), 0.4); stinger(wd(36, "خودمو") + 0.3, 0.35);
fx("sfx/water/slime-02", S(39) + 1.6, 0.3); fx("sfx/foley/creak-2", S(39) + 2.0, 0.3);
fx("sfx/impact/slam-06", wd(40, "بسته") - 0.05, 0.6); fx("sfx/explosion/low-frequency-explosion-001", wd(40, "بسته"), 0.3);
fx("sfx/whoosh/stutter", wd(40, "بسته") + 1.4, 0.35);
fx("sfx/impact/subdrop-short", S(41) + 1.5, 0.35);
fx("sfx/magic/shimmer-pad", S(43) + 0.2, 0.25); fx("sfx/riser/downlifter-dark", S(43) + 1.2, 0.3);
fx("sfx/paper/slide", wd(44, "زیپ") + 0.3, 0.55); fx("sfx/paper/slide", wd(44, "زیپ") + 0.7, 0.45); // the zipper
stinger(E(44) + 0.6, 0.55);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("horror/carnival-of-souls", 0, S(6) + 0.4, 0.06, 0.3),
  M("horror/tension-in-the-air", S(6) - 0.2, S(16) + 0.3, 0.055, 0.6, 0.6),
  M("horror/abducted", S(16) - 0.2, S(26) + 0.3, 0.05),
  M("horror/between-life-and-death", S(26) - 0.2, S(33) + 0.3, 0.05, 0.8, 0.6),
  M("horror/floor-4", S(33) - 0.2, S(42) + 0.3, 0.055),
  M("horror/tragedy-waiting-to-happen", S(42) - 0.2, LEN, 0.06, 0.6, 1.8),
];
const beds = [
  { id: "sfx/ambience/night-crickets", from: +(S(25)).toFixed(2), to: +(S(33)).toFixed(2), vol: 0.08 },
  { id: "sfx/ambience/wind", from: +(wd(33, "گفت")).toFixed(2), to: +(LEN).toFixed(2), vol: 0.1 },
];
fs.writeFileSync("videos/78-halloween/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v78/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/78-halloween/mix.json", sfx.length, "sfx", LEN, "s");
