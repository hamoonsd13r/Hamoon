// V79 · audio: narration (public/v79/vo.wav) + mixed-signals for the world of steps, seasons-change for Tarane,
// tension-in-the-air for the run and the countdown, small-towns-smaller-lives after zero, night-driving for the ending.
// Footsteps, ticks on every number, zaps from the wrist, heartbeat, the fall, the book, stingers.
// Usage: (esbuild src/v79/Video.tsx → out/v79/vt.cjs) node tools/v79-mix.mjs && node tools/mix.mjs videos/79-ghadam/mix.json --out public/v79/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v79/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const steps = (t, n, gap, v = 0.35, kind = "concrete") => { for (let i = 0; i < n; i++) fx(`sfx/footsteps/${kind}-00${i % 4}`, t + i * gap, v); };
const stinger = (t, v = 0.45) => { fx("sfx/impact/cinematic-heavy", t, v); fx("sfx/impact/subdrop-short", t, v * 0.7); };
const tick = (t, v = 0.45) => { fx("sfx/ui/beep-15", t, v); fx("sfx/ui/tick-004", t, v * 0.8); };
// world of steps
fx("sfx/magic/sparkle", S(1) + 0.3, 0.25);
steps(S(2) + 0.3, 6, 0.42, 0.25); fx("sfx/ui/tick-004", wd(2, "یکی"), 0.4);
steps(S(4) + 0.4, 6, 0.38, 0.22, "grass");
steps(S(5) + 0.3, 8, 0.3, 0.22, "snow"); fx("sfx/camera/shutter-dslr", wd(5, "عکس"), 0.45);
fx("sfx/impact/soft-thump", wd(7, "پونصد"), 0.45); fx("sfx/riser/downlifter-dark", wd(7, "پونصد") + 0.1, 0.25);
fx("sfx/body/heartbeat", S(8) + 0.2, 0.3);
steps(S(9) + 0.3, 5, 0.6, 0.3); [0, 0.6, 1.2].forEach((d) => fx("sfx/ui/tick-004", S(9) + 0.32 + d, 0.35));
fx("sfx/ui/beep-15", wd(12, "سیصد"), 0.35);
fx("sfx/impact/soft-thump", wd(16, "سه"), 0.4); stinger(S(17) + 0.05, 0.3); fx("sfx/body/heartbeat", S(17) + 0.4, 0.35);
// the book, her steps, the stairs
fx("sfx/paper/book-close", wd(20, "افتاد") + 0.1, 0.55); fx("sfx/paper/slide", wd(20, "سر"), 0.5); fx("sfx/paper/slide", wd(20, "سر") + 0.4, 0.4);
fx("sfx/foley/creak-1", S(21) + 0.3, 0.3);
steps(wd(22, "قدم"), 1, 0.5, 0.45); steps(wd(22, "دو"), 1, 0.5, 0.45);
fx("sfx/body/heartbeat", S(23) + 0.2, 0.4); fx("sfx/body/heartbeat", S(24) + 0.6, 0.45);
fx("sfx/riser/downlifter-dark", wd(24, "خشک"), 0.35);
fx("sfx/magic/shimmer-pad", S(25) + 0.1, 0.22);
// the run + countdown
fx("sfx/whoosh/fast-bright", wd(26, "دویدم") - 0.15, 0.45); fx("sfx/body/heartbeat-fast", wd(26, "دویدم"), 0.4);
steps(wd(26, "دویدم") + 0.2, 22, 0.22, 0.35);
fx("sfx/body/heartbeat-fast", S(28), 0.4); fx("sfx/body/heartbeat-fast", S(29) + 0.4, 0.4);
for (const [l, w] of [[27, "سیصد"], [27, "دویست"], [27, "صد"], [27, "پنجاه"], [28, "ده"], [28, "نه"], [28, "هشت"], [30, "سه"], [30, "دو"], [31, "یک"]]) tick(wd(l, w), 0.45);
[0, 0.9, 1.8, 2.7].forEach((d) => fx("sfx/scifi/zap-1", S(28) + 0.1 + d, 0.3));
fx("sfx/scifi/zap-two-tone-2", wd(30, "سه"), 0.25);
fx("sfx/impact/punchy-short", wd(30, "گرفتم") + 0.05, 0.5);
fx("sfx/whoosh/soft-short", wd(31, "کشیدمش"), 0.45);
stinger(S(32) - 0.03, 0.6); fx("sfx/impact/classic-thud", S(32) + 0.05, 0.6); fx("sfx/impact/slam-01", S(32) + 0.1, 0.35);
fx("sfx/paper/book-close", S(32) + 0.7, 0.45); fx("sfx/paper/page-flip", S(32) + 1.0, 0.35);
fx("sfx/glitch/short-1", wd(33, "صفر"), 0.3); fx("sfx/riser/downlifter-long", wd(33, "صفر") + 0.1, 0.3);
fx("sfx/foley/cloth-2", S(34) + 0.6, 0.35); fx("sfx/foley/cloth-3", S(34) + 1.6, 0.3);
// after
fx("sfx/magic/shimmer-pad", S(39) + 3.2, 0.25);
fx("sfx/whoosh/reverse", S(40) - 0.3, 0.35); fx("sfx/mechanical/car-horn", S(40) + 2.4, 0);
steps(S(40) + 3.0, 6, 0.2, 0.3);
fx("sfx/magic/sparkle", S(43) + 2.2, 0.25);
fx("sfx/magic/sparkle-rise", S(46) + 0.4, 0.2);
const keep = sfx.filter((x) => x.vol > 0 && fs.existsSync(`public/audio/${x.id}.wav`));
const miss = sfx.filter((x) => x.vol > 0 && !fs.existsSync(`public/audio/${x.id}.wav`)).map((x) => x.id);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8, from = 0) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from, to: +(from + b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("sad/mixed-signals", 0, S(14) + 0.3, 0.06, 0.4, 1.0),
  M("sad/seasons-change", S(14) - 0.3, S(20) + 0.3, 0.055, 1.0, 0.6),
  M("horror/tension-in-the-air", S(20) - 0.2, S(32) + 0.05, 0.06, 0.6, 0.1),
  M("sad/small-towns-smaller-lives", S(33) - 0.2, S(41) + 0.4, 0.055, 1.5, 0.8),
  M("calm/night-driving", S(41) - 0.2, LEN, 0.06, 0.8, 2.0),
];
const beds = [
  { id: "sfx/ambience/room-tone", from: +S(20).toFixed(2), to: +S(41).toFixed(2), vol: 0.06 },
];
fs.writeFileSync("videos/79-ghadam/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v79/vo.wav", music, beds, sfx: keep }, null, 1));
console.log("videos/79-ghadam/mix.json", keep.length, "sfx", LEN, "s", miss.length ? "MISSING " + [...new Set(miss)].join(" ") : "");
