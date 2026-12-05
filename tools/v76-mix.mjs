// V76 · audio: narration (public/v76/vo.wav) + bouncing for the rules of the band, autumn lofi for the family, tension
// and rain for the storm and the bridge, sunny chiptune for the Danial flashback, rising-hero for the run to the tower,
// happy-dance for mom's flight, you-loved-me-once for grandma. Boings, crack, creak, pop, thud.
// Usage: (esbuild src/v76/Video.tsx → out/v76/vt.cjs) node tools/v76-mix.mjs && node tools/mix.mjs videos/76-kesh/mix.json --out public/v76/mix.wav
import fs from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { S, E, wd, END } = require("../out/v76/vt.cjs");
const LEN = END, K = 0.4;
const sfx = [];
const fx = (id, at, vol = 0.4) => sfx.push({ id, at: +at.toFixed(3), vol: +(vol * K).toFixed(3) });
const fl = (file, at, vol = 0.4, peak = 0.02) => sfx.push({ file, at: +at.toFixed(3), vol: +(vol * K).toFixed(3), peak });
const boing = (t, v = 0.45) => { fx("sfx/misc/spring-07", t, v); fx("sfx/whoosh/soft-short", t + 0.08, v * 0.6); };
boing(2.15);                                                                       // clip 00: yanked off his feet
boing(wd(3, "بویینگ"));
fx("sfx/pop/pop-4", wd(5, "پاره"), 0.45);                                          // snaps at 18
fx("sfx/whoosh/double", S(8) + 2.3, 0.35); fl("public/v75/sfx/crowd.wav", S(8) + 0.4, 0.12); // lawn chair dragged
boing(wd(11, "بویینگ")); fx("sfx/foley/cloth-3", S(11) + 3.0, 0.4); fx("sfx/impact/soft-thump", S(11) + 3.0, 0.3);
fx("sfx/misc/spring-04", S(13) + 1.9, 0.2); fx("sfx/misc/spring-04", S(13) + 2.25, 0.2);     // two tugs
fx("sfx/impact/distant-boom", S(17) + 0.6, 0.45); fx("sfx/ambience/thunder-01", S(18) + 1.2, 0.35);
fx("sfx/break/wood-breaking-01", wd(19, "ترک"), 0.6); fx("sfx/foley/creak-2", wd(19, "قرچ"), 0.5);
fx("sfx/foley/creak-1", S(20) + 0.5, 0.35);
fx("sfx/misc/spring-04", wd(20, "کشم") + 0.5, 0.3); fx("sfx/misc/spring-04", wd(20, "کشم") + 0.85, 0.3);
fx("sfx/foley/creak-3", S(21) + 1.4, 0.4); fx("sfx/foley/creak-3", S(21) + 2.3, 0.4);
fx("sfx/foley/creak-1", S(23) + 2.0, 0.3);
fx("sfx/whoosh/swish-thin", S(24) + 0.9, 0.3); fx("sfx/whoosh/swish-thin", S(24) + 1.6, 0.3);
fx("sfx/whoosh/double", S(29) + 0.9, 0.4); fx("sfx/impact/soft-thump", S(29) + 2.9, 0.45);  // the salon, the sandbox
fx("sfx/impact/metal-medium-002", S(34) + 3.3, 0.5);                                // hugged the tower
fx("sfx/impact/subdrop-short", S(35) + 0.2, 0.35);
fx("sfx/foley/creak-2", wd(37, "قیژژ"), 0.5);
fx("sfx/break/glass-breaking-02", wd(38, "پاپ"), 0.6); fx("sfx/pop/pop-1", wd(38, "پاپ"), 0.5);
fx("sfx/explosion/bang-08", S(38) + 4.6, 0.4); fx("sfx/impact/distant-boom", S(38) + 4.7, 0.3); // the car in the gorge
fx("sfx/whoosh/double", wd(39, "مامان"), 0.4);
fx("sfx/impact/classic-thud", wd(39, "صاف") - 0.15, 0.55); fx("sfx/misc/spring-04", wd(39, "صاف") + 0.1, 0.3);
fx("sfx/magic/sparkle-rise", S(41) + 0.8, 0.3);
fx("sfx/foley/cloth-3", wd(45, "بعد") + 1.2, 0.35);
const M = (file, a, b, gain, fi = 0.6, fo = 0.8) => ({ file: `public/audio/music/${file}.mp3`, at: +a.toFixed(3), from: 0, to: +(b - a).toFixed(3), fadeIn: fi, fadeOut: fo, gain });
const music = [
  M("upbeat/bouncing", 0, S(13) + 0.5, 0.05, 0.3),
  M("lofi/autumn", S(13) - 0.3, S(17) + 0.4, 0.06),
  M("horror/tension-in-the-air", S(17) - 0.2, S(27) + 0.4, 0.05, 1.0, 0.8),
  M("chiptune/sunny-afternoon", S(27) - 0.2, S(31) + 0.3, 0.04, 0.4, 0.6),
  M("chiptune/rising-hero", S(31) - 0.2, S(38) + 0.2, 0.05, 0.5, 0.4),
  M("upbeat/happy-dance", wd(39, "مامان") - 0.3, S(40) + 0.3, 0.05, 0.3, 0.8),
  M("calm/you-loved-me-once", S(40) - 0.2, LEN, 0.06, 1.0, 2.2),
];
const beds = [{ id: "sfx/ambience/rain", from: +(S(17) + 0.4).toFixed(2), to: +(wd(39, "صاف") + 0.5).toFixed(2), vol: 0.12 }];
fs.writeFileSync("videos/76-kesh/mix.json", JSON.stringify({ length: +LEN.toFixed(2), voice: "public/v76/vo.wav", music, beds, sfx }, null, 1));
console.log("videos/76-kesh/mix.json", sfx.length, "sfx", LEN, "s");
