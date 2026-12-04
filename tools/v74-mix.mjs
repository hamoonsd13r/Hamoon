// V74 · audio: narration (public/v74/vo.wav) + playful chiptune for the vehicle world, sad small-town at the laughter,
// bouncing for the river Saturdays and Kian, tension for the crash, synthwave for the dash to the sea, tragedy while
// she won't move, calm love for the steady pull, warm lofi to the end. Waves and river beds; horns, jets, splashes.
// Usage: (esbuild src/v74/Video.tsx → out/v74/vt.cjs) node tools/v74-mix.mjs && node tools/mix.mjs videos/74-yadak/mix.json --out public/v74/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v74/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (name, at, vol = 0.4, peak = 0.02) => sfx.push({ file: `public/v74/sfx/${name}.wav`, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
fx("sfx/magic/sparkle", 1.2, 0.3); fx("sfx/pop/pop-1", 1.9, 0.35); fx("sfx/pop/pop-2", 3.2, 0.3);   // clip 00: people pop into vehicles
fx("sfx/pop/pop-3", S(3) + 0.4, 0.3);                                         // skateboard kid
fl("horn", S(6) + 0.4, 0.25); fl("horn", S(6) + 1.6, 0.2);                    // rush hour
fl("jet-1", S(8) + 0.3, 0.2);                                                 // mom the jet
fl("crowd", S(9), 0.25);                                                      // the whole street
fx("sfx/magic/sparkle-rise", S(11) - 1.2, 0.35); fx("sfx/pop/pop-4", S(11), 0.5);   // POP! a tugboat
fl("horn", wd(12, "بوق"), 0.15);                                             // toot
fl("laugh", S(13), 0.35);                                                     // everybody laughed
fl("jet-1", S(19) + 0.2, 0.35); fx("sfx/whoosh/fast-bright", S(19) + 1.4, 0.35);   // Kian loops over school
fx("sfx/whoosh/soft-short", S(20) + 0.8, 0.3);
fl("plane", wd(21, "مامان"), 0.3);                                           // mom takes off
fx("sfx/whoosh/double", S(22) + 1.0, 0.35);                                   // Kian loops in front
fx("sfx/explosion/explosion", wd(23, "دود"), 0.45); fx("sfx/whoosh/stutter", wd(23, "دود") + 0.8, 0.3);
fx("sfx/water/splash-06", wd(24, "شلپ"), 0.55); fx("sfx/water/splash-15", wd(24, "شلپ") + 0.15, 0.45);
fl("engine", S(27), 0.15);                                                    // helicopters straining
fl("jet-1", wd(28, "جت"), 0.15);
fx("sfx/magic/sparkle", S(31) + 1.2, 0.3); fx("sfx/water/splash-10", S(31) + 2.2, 0.45);   // jumped in, became a tug
fl("engine", S(32), 0.12);                                                    // chugging downhill
fl("horn", wd(33, "بوق"), 0.25); fl("horn", wd(33, "بوق") + 0.8, 0.2);       // toot toot / beach honking
fx("sfx/scifi/engine-circular-000", S(36) + 0.5, 0.15);                       // engine screams
fx("sfx/water/splash-15", S(38), 0.45);                                       // a wave flips him
fx("sfx/impact/metal-heavy-002", wd(45, "خراشیدن"), 0.35);                    // rocks scrape her tail
fx("sfx/water/splash-09", S(46) + 0.4, 0.3);                                  // Kian bobbing
fl("applause", S(50) + 0.6, 0.35); fl("crowd", S(50) + 0.6, 0.2);             // the beach
fl("laugh", wd(51, "خندیدن"), 0.2);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const B = [0, S(12) - 0.2, S(14) - 0.3, S(23) - 0.3, S(31) - 0.3, S(36) - 0.3, S(39) - 0.3, S(46) - 0.3, LEN];
const T = [["chiptune/adventure-begins-loop", 0.05], ["sad/small-towns-smaller-lives", 0.06], ["upbeat/bouncing", 0.05], ["horror/tension-in-the-air", 0.06],
  ["synthwave/50-over-the-speed-limit", 0.05], ["horror/tragedy-waiting-to-happen", 0.06], ["calm/love", 0.06], ["lofi/autumn", 0.06]];
const music = T.map(([f, g], i) => M(f, B[i], i < T.length - 1 ? B[i + 1] + 0.8 : B[i + 1], g, i ? 0.6 : 0.3, i < T.length - 1 ? 0.8 : 2.2));
const bed = (id, a, b, vol) => ({ file: `public/v74/sfx/${id}.wav`, from: +a.toFixed(3), to: +b.toFixed(3), vol });
const beds = [bed("river", S(14) - 0.3, S(18) - 0.3, 0.12), { id: "sfx/ambience/water-02", from: +(S(24)).toFixed(3), to: +(S(31) - 0.3).toFixed(3), vol: 0.14 },
  { id: "sfx/ambience/water-02", from: +(S(34) - 0.3).toFixed(3), to: +(S(50)).toFixed(3), vol: 0.14 }];
fs.writeFileSync("videos/74-yadak/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v74/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/74-yadak/mix.json", sfx.length, "sfx", LEN, "s");
