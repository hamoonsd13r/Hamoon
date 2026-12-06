// V77 · audio: narration (public/v77/vo.wav) + bouncing for the rules of the shouts, autumn lofi for the pizza boy,
// make-money funk for Mr. Ghapzadeh, small-towns for the storm, tension and crickets for the night of the crack,
// rising-hero for the free-pizza shout, a hard cut to the flood, love for «that was your last shout», happy-dance for
// the duck pond, sunny-afternoon for the pizza trucks. Shimmer on every sky shout, knocks, bell, slam, boom, splash.
// Usage: (esbuild src/v77/Video.tsx → out/v77/vt.cjs) node tools/v77-mix.mjs && node tools/mix.mjs videos/77-dad/mix.json --out public/v77/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v77/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (file, at, vol = 0.4, peak = 0.02) => sfx.push({ file, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
const shout = (t, v = 0.35) => { fx("sfx/whoosh/reverse", t - 0.35, v * 0.7); fx("sfx/magic/shimmer-pad", t, v * 0.6); };
const knock = (t, n = 3, gap = 0.22, v = 0.5) => { for (let i = 0; i < n; i++) fx("sfx/impact/wood-hit-01-2", t + i * gap, v); };
const crowd = (t, v = 0.2) => fl("public/v75/sfx/crowd.wav", t, v);
shout(wd(1, "داد"));
fx("sfx/whoosh/soft-medium", S(2) + 1.3, 0.25);                                      // eyes pop open
shout(S(3) + 0.3);
[0.4, 0.85, 1.3].forEach((d) => fx("sfx/pop/pop-1", S(4) + d, 0.35));               // three orbs go dark
fx("sfx/whoosh/swish-thin", S(4) + 2.2, 0.3);                                         // the zipper
shout(wd(5, "دختره")); crowd(wd(5, "دست"), 0.25);
shout(wd(6, "داد"), 0.3);
shout(wd(7, "برو"), 0.3); fx("sfx/explosion/shot-01", wd(7, "برو"), 0.35); crowd(wd(7, "برو") + 0.2, 0.2);
shout(wd(9, "داد")); crowd(S(9) + 3.2, 0.22);                                         // the keys man, laughter
shout(wd(11, "دندونم"), 0.3);
shout(wd(12, "پیتزا"), 0.4);
fx("sfx/impact/soft-thump", S(13) + 2.4, 0.3);                                        // empty pizza box
crowd(S(14) + 0.3, 0.18);
fx("sfx/door/door-05", S(17) + 1.2, 0.35);
fx("sfx/money/cash-register", wd(18, "هزار"), 0.4); shout(wd(18, "نوشابه"), 0.3);
shout(S(19) + 0.4, 0.25); shout(S(19) + 1.6, 0.2);
fx("sfx/impact/bell-heavy-002", S(20) + 0.6, 0.45); fx("sfx/impact/bell-heavy-002", S(20) + 1.6, 0.25);
fx("sfx/ambience/thunder-01", S(22) + 0.1, 0.45); fx("sfx/break/wood-breaking-01", S(22) + 1.3, 0.5);
knock(S(23) + 0.15); fx("sfx/money/coins-handful", S(23) + 1.3, 0.3);
shout(wd(24, "نوشابه"), 0.3); fx("sfx/impact/soft-thump", wd(24, "صفر"), 0.4);
fx("sfx/water/bubble-02", wd(26, "چیک"), 0.45); fx("sfx/water/bubble-02", wd(26, "چیک", 2), 0.45);
fx("sfx/foley/creak-2", wd(27, "ترک"), 0.45);
knock(S(29) + 0.6, 3, 0.2, 0.4); knock(S(29) + 1.8, 3, 0.2, 0.4); knock(S(29) + 3.0, 3, 0.2, 0.35);
knock(S(30) + 0.1, 5, 0.17, 0.55);
fx("sfx/impact/slam-01", wd(31, "شپ"), 0.55);
fx("sfx/break/rock-falling-04", wd(32, "قرررچ") - 0.1, 0.45); fx("sfx/foley/creak-1", wd(32, "قرررچ"), 0.4);
fx("sfx/body/snore", S(34) + 1.0, 0.4); fx("sfx/body/snore", S(34) + 1.7, 0.35);
fx("sfx/magic/sparkle", S(35) + 0.6, 0.35);                                           // the idea
shout(wd(37, "پیتزای"), 0.45);
crowd(S(38) + 1.4, 0.3); crowd(S(38) + 3.4, 0.25);
fx("sfx/riser/tension-4s", wd(39, "بووم") - 3.6, 0.3);
fx("sfx/explosion/low-frequency-explosion-000", wd(39, "بووم"), 0.6); fx("sfx/impact/cinematic-heavy", wd(39, "بووم"), 0.5);
fx("sfx/break/rock-falling-06", S(40) + 0.4, 0.35);
fx("sfx/water/splash-15", wd(41, "وایساد") - 0.2, 0.45);
fx("sfx/whoosh/deep", S(43) + 0.5, 0.35); fx("sfx/water/splash-14", wd(43, "افتاد", 2), 0.55);
shout(wd(44, "کمک"), 0.4); crowd(wd(44, "کمک") + 1.0, 0.3);
shout(wd(45, "حسابش"), 0.3);
crowd(S(46) + 1.2, 0.3);
fx("sfx/magic/sparkle-rise", S(47) + 0.4, 0.3);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("upbeat/bouncing", 0, S(10) + 0.4, 0.05, 0.3),
  M("lofi/autumn", S(10) - 0.3, S(17) + 0.3, 0.06),
  M("funk/make-money", S(17) - 0.2, S(22) + 0.2, 0.05, 0.4, 0.5),
  M("sad/small-towns-smaller-lives", S(22) - 0.1, S(26) + 0.3, 0.05),
  M("horror/tension-in-the-air", S(26) - 0.2, S(35) + 0.2, 0.05, 1.0, 0.6),
  M("chiptune/rising-hero", S(35) - 0.2, wd(39, "بووم"), 0.05, 0.4, 0.15),
  M("horror/between-life-and-death", wd(39, "بووم") + 0.3, S(42) + 0.3, 0.045, 0.8, 0.8),
  M("calm/love", S(42) - 0.2, S(43) + 0.3, 0.06, 0.6, 0.6),
  M("upbeat/happy-dance", S(43) - 0.2, S(46) + 0.2, 0.05, 0.3, 0.6),
  M("chiptune/sunny-afternoon", S(46) - 0.2, LEN, 0.05, 0.4, 2.2),
];
const beds = [
  { id: "sfx/ambience/wind", from: +(S(22)).toFixed(2), to: +(S(23)).toFixed(2), vol: 0.14 },
  { id: "sfx/ambience/rain", from: +(S(22)).toFixed(2), to: +(S(23) + 0.3).toFixed(2), vol: 0.12 },
  { id: "sfx/ambience/night-crickets", from: +(S(26)).toFixed(2), to: +(S(38)).toFixed(2), vol: 0.1 },
  { id: "sfx/ambience/water-02", from: +(wd(39, "بووم") + 0.3).toFixed(2), to: +(S(42)).toFixed(2), vol: 0.22 },
];
fs.writeFileSync("videos/77-dad/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v77/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/77-dad/mix.json", sfx.length, "sfx", LEN, "s");
