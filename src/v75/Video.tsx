// V75 · «صد تا جوک» — Persian version (with the creator's permission, credit in the caption) of VoidCast's
// "Every Dad Only Gets 100 Jokes" (Pike → پاکزاد, Pip → نیلی, Persian jokes for the English puns). Built from the user's
// 26 stills (uploads/v75/img → public/v75/img) and 10 four-second clips (uploads/v75/clips → public/v75/clip, upscaled)
// on the ElevenLabs narration (Mard → tools/v75-voice.py). Captions sit low.
import React from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import vo from "./vo.json";

const FPS = 30;
type VO = { total: number; segs: { n: number; start: number; end: number; text: string }[]; words: { w: string; s: number; e: number; line: number }[] };
const V = vo as VO;
export const bare = (x: string) => x.replace(/[ً-ْٰ]/g, "").replace(/[،.؟!?:؛«»…]/g, "");
export const S = (n: number) => V.segs.find((s) => s.n === n)!.start;
export const E = (n: number) => V.segs.find((s) => s.n === n)!.end;
export const wd = (l: number, w: string, occ = 1) => {
  const ws = V.words.filter((x) => x.line === l);
  const h = ws.filter((x) => bare(x.w) === w)[occ - 1] ?? ws.filter((x) => bare(x.w).includes(w))[occ - 1];
  if (!h) throw new Error("v75 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v75 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H75Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; vid?: number };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(44) + 2.6).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "vid">>;
const RAW: [string, number, O?][] = [
  ["00", 0, { vid: 1.3, z: [1, 1], f: [0.5, 0.5] }],                               // L1 every dad gets 100 jokes (clip)
  ["01", cut(S(2)), { z: [1.0, 1.15], f: [0.5, 0.6] }],                            // L2 the number on his tie, beep
  ["02", cut(S(3)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L3 at zero he goes grey
  ["03", cut(S(4)), { z: [1.0, 1.08], f: [0.6, 0.5] }],                            // L4 every grandpa at zero
  ["04", cut(wd(4, "کمدین")), { z: [1.0, 1.08], f: [0.7, 0.4] }],                 //    every comedian is a mom
  ["05", cut(S(5)), { vid: 1.04, z: [1, 1], f: [0.5, 0.5] }],                       // L5 airport joke scanner (clip)
  ["06", cut(S(6)), { z: [1.0, 1.08], f: [0.6, 0.4] }],                            // L6 stadium screen
  ["07", cut(wd(6, "هشتاد")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                 //    80,000 dads on the way home
  ["08", cut(S(7)), { z: [1.0, 1.1], f: [0.75, 0.4] }],                            // L7 Mr. Pakzad
  ["09", cut(wd(7, "الان")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                  //    grey suit at the beach
  ["09", cut(S(8)), { z: [1.6, 1.7], f: [0.5, 0.45] }],                            // L8 his tie went up once
  ["10", cut(S(9)), { vid: 0.8, z: [1, 1], f: [0.5, 0.5] }],                       // L9 the wedding, his mom laughed (clip)
  ["10e", cut(S(9)) + 5.0, { z: [1.0, 1.1], f: [0.5, 0.45] }],                     //    beep, it went up
  ["11", cut(S(10)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L10 my dad is at three
  ["12", cut(S(11)), { z: [1.0, 1.1], f: [0.45, 0.5] }],                           // L11 joke books under the covers
  ["13", cut(S(12)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L12 I say the punchline first
  ["14", cut(S(13)), { vid: 0.7, z: [1, 1], f: [0.5, 0.5] }],                     // L13 Nili laughs at everything (clip)
  ["15", cut(S(14)), { z: [1.0, 1.08], f: [0.45, 0.5] }],                          // L14 pancakes, syrup smile
  ["16", cut(S(15)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L15 straight face, he winks
  ["17", cut(S(16)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L16 talking in his sleep
  ["17", cut(S(17)), { z: [1.4, 1.5], f: [0.35, 0.5] }],                           // L17 «why is the sea salty?»
  ["18", cut(wd(17, "بیپ")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                  //    beep! two
  ["18", cut(S(18)), { z: [1.4, 1.5], f: [0.65, 0.45] }],                          // L18 does it count asleep?
  ["19", cut(S(19)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L19 «I'm hungry»
  ["19", cut(S(20)), { z: [1.5, 1.6], f: [0.75, 0.5] }],                           // L20 «hi hungry, I'm dad»
  ["20", cut(wd(20, "بیپ")), { vid: 1.05, z: [1, 1], f: [0.5, 0.5] }],           //    beep! one — mom drops the coffee (clip)
  ["21", cut(S(22)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L22 tape, book in the freezer
  ["22", cut(S(23)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L23 Nili's birthday
  ["23", cut(S(24)), { vid: 0.98, z: [1, 1], f: [0.5, 0.5] }],                     // L24 bang! splat! (clip)
  ["24", cut(S(25)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L25 the biggest cry
  ["25", cut(S(26)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L26 mom danced, I made a face
  ["26", cut(S(27)), { z: [1.0, 1.1], f: [0.5, 0.55] }],                           // L27 he looked at his tie. one
  ["27", cut(S(28)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L28 «dad, don't!»
  ["27", cut(S(29)), { z: [1.5, 1.6], f: [0.45, 0.3] }],                           // L29 peeled off the tape
  ["28", cut(wd(29, "چوب")), { z: [1.0, 1.08], f: [0.5, 0.45] }],                 //    picked up a stick
  ["29", cut(S(30)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L30 Pakzad's mom; I never laughed
  ["30", cut(S(31)), { z: [1.0, 1.08], f: [0.35, 0.5] }],                          // L31 «brown, long, in my hand?»
  ["12", cut(S(32)), { z: [1.2, 1.3], f: [0.5, 0.5] }],                            // L32 I knew every punchline
  ["30", cut(wd(32, "این")), { z: [1.6, 1.7], f: [0.62, 0.35] }],                 //    never heard this one
  ["30", cut(S(33)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L33 «a stick!» nobody laughed
  ["24", cut(wd(33, "نیلی")), { z: [1.5, 1.6], f: [0.42, 0.45] }],                //    Nili still crying
  ["26", cut(S(34)), { z: [1.5, 1.6], f: [0.55, 0.65] }],                          // L34 the tie blinked
  ["31", cut(S(35)), { vid: 0.95, z: [1, 1], f: [0.5, 0.5] }],                     // L35 shoes going grey (clip)
  ["28", cut(S(35)) + 4.2, { z: [1.4, 1.5], f: [0.6, 0.3] }],                      // L36 the worst joke. a stick.
  ["30", cut(S(37)), { z: [1.6, 1.75], f: [0.62, 0.35] }],                          // L37 something came out of my nose
  ["32", cut(S(37)) + 1.4, { vid: 0.79, z: [1, 1], f: [0.5, 0.5] }],                  //    a snort — fell into the cake (clip)
  ["33", cut(S(39)), { vid: 0.84, z: [1, 1], f: [0.5, 0.5] }],                      // L39 shoes back, he looked at me (clip)
  ["33e", cut(S(40)), { z: [1.3, 1.45], f: [0.5, 0.4] }],                          // L40 «the good one was always yours»
  ["34", cut(S(41)), { vid: 0.74, z: [1, 1], f: [0.5, 0.5] }],                      // L41-42 he told it; we all laughed (clip)
  ["34e", cut(wd(42, "پاکزاد")), { z: [1.6, 1.7], f: [0.8, 0.3] }],               //    Pakzad over the fence
  ["32e", cut(S(43)), { z: [1.3, 1.4], f: [0.5, 0.5] }],                           // L43 I'm not telling you
  ["35", cut(S(44)), { z: [1.0, 1.1], f: [0.45, 0.5] }],                           // L44 «I don't get it»
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(2, "بیپ"), amp: 2, flash: true }, { t: wd(9, "بیپ"), amp: 2, flash: true }, { t: wd(17, "بیپ"), amp: 2 },
  { t: wd(20, "بیپ"), amp: 2 }, { t: wd(24, "بنگ"), amp: 6, flash: true }, { t: wd(24, "شلپ"), amp: 4 },
  { t: wd(38, "بیپ"), amp: 3, flash: true },
];
const shakeAt = (t: number) => {
  let x = 0, y = 0;
  for (const h of HITS) { const d = t - h.t; if (d < 0 || d > 0.6) continue; const k = h.amp * Math.exp(-d * 7); x += k * Math.sin(d * 83); y += k * Math.cos(d * 61); }
  return [x, y];
};
const flashAt = (t: number) => Math.max(0, ...HITS.filter((h) => h.flash).map((h) => { const d = t - h.t; return d < 0 || d > 0.25 ? 0 : 0.5 * (1 - d / 0.25); }));

const W = 1920, H = 1080;
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

const Shot: React.FC<{ s: (typeof SHOTS)[number] }> = ({ s }) => {
  const f = useCurrentFrame();
  const p = clamp01(f / Math.max(1, (s.to - s.at) * FPS));
  const e = ease(p);
  const z = s.z[0] + (s.z[1] - s.z[0]) * e;
  const fx = s.f2 ? s.f[0] + (s.f2[0] - s.f[0]) * e : s.f[0], fy = s.f2 ? s.f[1] + (s.f2[1] - s.f[1]) * e : s.f[1];
  const vw = W * z, vh = H * z;
  let left = W / 2 - fx * vw, top = H / 2 - fy * vh;
  left = Math.min(0, Math.max(W - vw, left)); top = Math.min(0, Math.max(H - vh, top));
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#05060a" }}>
      <div style={{ position: "absolute", left, top, width: vw, height: vh }}>
        {s.vid ? <OffthreadVideo src={staticFile(`v75/clip/${s.img}.mp4`)} playbackRate={s.vid} muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          : <Img src={staticFile(`v75/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["بیپ", "صفر", "خاکستری", "چوب", "خر"]);
type Chunk = { a: number; b: number; ws: VO["words"] };
export const CHUNKS: Chunk[] = (() => {
  const out: Chunk[] = [];
  for (const sg of V.segs) {
    const ws = V.words.filter((w) => w.line === sg.n);
    let cur: VO["words"] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      if (cur.length >= 2 || /[،.؟!?:؛»…]$/.test(w.w) || bare(w.w).length >= 7 || i === ws.length - 1 || /^«/.test(ws[i + 1]?.w ?? "")) { out.push({ a: cur[0].s - 0.04, b: 0, ws: cur }); cur = []; }
    });
  }
  for (let i = 0; i < out.length; i++) { const last = out[i].ws[out[i].ws.length - 1]; out[i].b = Math.min(i + 1 < out.length ? out[i + 1].a : 1e9, last.e + 0.45); }
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CHUNKS.find((x) => t >= x.a && t < x.b);
  if (!c) return null;
  const k = clamp01((t - c.a) / 0.12);
  return (
    <div style={{ position: "absolute", left: 0, width: W, top: H * 0.865, display: "flex", justifyContent: "center" }}>
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H75Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
        textShadow: "0 6px 14px rgba(0,0,0,0.55)", transform: `translateY(-50%) scale(${1.18 - 0.18 * ease(k)})`, opacity: Math.min(1, k * 2) }}>
        {c.ws.map((w, i) => { const b = bare(w.w); return <span key={i} style={{ color: RED.has(b) ? "#FF3B30" : undefined }}>{b}{i < c.ws.length - 1 ? " " : ""}</span>; })}
      </div>
    </div>
  );
};

export const Video: React.FC<{ audio?: string }> = ({ audio }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const [sx, sy] = shakeAt(t);
  const fadeOut = clamp01((END - t) / 1.0);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px) scale(${sx || sy ? 1.02 : 1})` }}>
        {SHOTS.map((s, i) => {
          const from = Math.round(s.at * FPS);
          return <Sequence key={i} from={from} durationInFrames={Math.max(1, Math.round(s.to * FPS) - from)} layout="none"><Shot s={s} /></Sequence>;
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.4) 100%)" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: flashAt(t) }} />
      <Captions t={t} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(1 - fadeOut, 1 - clamp01(t / 0.2)) }} />
      {audio && <Html5Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

export const LOOK = () => SHOTS.map((s) => +(s.at + Math.min(0.9, (s.to - s.at) * 0.5)).toFixed(2));
const DUR = Math.round(END * FPS);
export const V75Compositions: React.FC = () => (
  <>
    <Composition id="V75" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v75/mix.wav" }} />
    <Composition id="V75-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
