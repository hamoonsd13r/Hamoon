// V73 · audio: narration (public/v73/vo.wav) + playful chiptune for the key's world, a sad small-town theme for the lost
// key in the snow, low tension for the thief, mixed-signals for the cold boy on the steps, bouncing from the mat's shake
// to the police, cozy lofi at home. Winter wind under the outdoor scenes; snow footsteps, clink, lock, door, phone, boing.
// Usage: (esbuild src/v73/Video.tsx → out/v73/vt.cjs) node tools/v73-mix.mjs && node tools/mix.mjs videos/73-kelid/mix.json --out public/v73/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v73/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const steps = (t0, n, gap, vol) => { for (let i = 0; i < n; i++) fx(`sfx/footsteps/snow-00${i % 5}`, t0 + i * gap, vol); };
fx("sfx/magic/sparkle", S(6) + 0.6, 0.3);                                    // shining, ready
fx("sfx/foley/cloth-3", S(7) + 1.0, 0.3);                                     // burglar lifts a mat
fx("sfx/money/handle-coins-2", wd(10, "دور"), 0.35);                          // key on a string
fx("sfx/money/coin-drop", S(11) + 0.8, 0.25);                                 // it fell off
fx("sfx/magic/sparkle-rise", S(14), 0.35);                                    // finally!
steps(S(15) + 0.3, 6, 0.45, 0.35);                                            // the thief up the steps
fx("sfx/foley/cloth-1", S(20) + 0.2, 0.45); fx("sfx/whoosh/soft-short", S(20) + 0.9, 0.3);   // grabs the mat
fx("sfx/foley/cloth-4", S(23) + 2.6, 0.35);                                   // presses into the rubber
fx("sfx/whoosh/soft-short", S(24), 0.35);                                     // flips the mat
fx("sfx/foley/cloth-2", wd(27, "انداخت"), 0.4); steps(wd(27, "انداخت") + 0.5, 4, 0.5, 0.25);   // drops it, walks off
steps(S(29) + 1.4, 6, 0.42, 0.3);                                             // little footsteps
fx("sfx/door/door-05", S(31) + 0.4, 0.35);                                    // locked
fx("sfx/whoosh/soft-short", S(34), 0.3);                                      // flips the mat: nothing
fx("sfx/misc/spring-07", wd(35, "لرزید"), 0.4); fx("sfx/misc/spring-04", wd(35, "لرزید") + 0.7, 0.35);  // the mat shakes
fx("sfx/impact/metallic", wd(36, "دیلینگ"), 0.25);                            // clink!
fx("sfx/mechanical/lock-open-01", wd(38, "تیک"), 0.5); fx("sfx/door/door-01-2", wd(38, "تیک") + 0.5, 0.4);
fx("sfx/ui/button-press", S(42) + 1.6, 0.3); fx("sfx/ui/button-press", S(42) + 1.9, 0.3); fx("sfx/ui/button-press", S(42) + 2.2, 0.3);  // dials 110
fx("sfx/door/door-02-2", S(44) + 0.3, 0.35);                                  // mom comes in
fx("sfx/foley/cloth-3", S(46) + 0.5, 0.3);                                    // back under the mat
steps(S(49) + 0.8, 4, 0.45, 0.3); fx("sfx/misc/spring-09", wd(49, "نه‌خیر"), 0.45);   // «nope!»
const sad = S(11) - 0.3, thief = S(15) - 0.3, cold = S(29) - 0.3, joy = wd(35, "لرزید") - 0.2, home = S(44) - 0.3;
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("chiptune/sunny-afternoon", 0, sad + 0.8, 0.05, 0.3),
  M("sad/small-towns-smaller-lives", sad, thief + 0.8, 0.06),
  M("horror/tension-in-the-air", thief, cold + 0.8, 0.06, 0.8),
  M("sad/mixed-signals", cold, joy + 0.5, 0.06, 0.8, 0.5),
  M("upbeat/bouncing", joy, home + 0.8, 0.05, 0.3),
  M("lofi/autumn", home, LEN, 0.06, 0.8, 2.2),
];
const beds = [
  { id: "sfx/ambience/wind", from: +(S(11) - 0.3).toFixed(3), to: +(S(14) - 0.3).toFixed(3), vol: 0.1 },
  { id: "sfx/ambience/wind", from: +(S(29) - 0.3).toFixed(3), to: +(wd(38, "تیک") + 1.0).toFixed(3), vol: 0.1 },
];
fs.writeFileSync("videos/73-kelid/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v73/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/73-kelid/mix.json", sfx.length, "sfx", LEN, "s");
