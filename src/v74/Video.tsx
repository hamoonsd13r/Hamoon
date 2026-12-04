// V74 · «یدک‌کش» — Persian version (with the creator's permission, credit in the caption) of VoidCast's
// "Everyone Can Turn Into A Vehicle" (Ace → کیان). Built from the user's 32 stills (uploads/v74/img → public/v74/img)
// and 7 four-second clips (uploads/v74/clips → public/v74/clip) on the ElevenLabs narration (Aran → tools/v74-voice.py).
// Captions sit low.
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
  if (!h) throw new Error("v74 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v74 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H74Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; vid?: number };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(53) + 2.6).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "vid">>;
const RAW: [string, number, O?][] = [
  ["00", 0, { vid: 1, z: [1, 1], f: [0.5, 0.5] }],                                 // L1 everyone can become a vehicle (clip)
  ["01", cut(S(2)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L2 at ten you find out
  ["02", cut(S(3)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                             // L3 a skateboard
  ["03", cut(S(4)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L4 people are the cars
  ["04", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L5 school-bus moms
  ["05", cut(S(6)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                             // L6 rush hour = yelling
  ["06", cut(S(7)), { z: [1.0, 1.08], f: [0.6, 0.5] }],                            // L7 Uncle Gholam, cruise ship
  ["07", cut(S(8)), { z: [1.0, 1.08], f: [0.4, 0.5] }],                            // L8 mom, the biggest jet
  ["08", cut(S(9)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L9 tenth birthday
  ["08", cut(S(10)), { z: [1.4, 1.5], f: [0.3, 0.4] }],                            // L10 «something big»
  ["09", cut(S(11) - 1.7), { vid: 1, z: [1, 1], f: [0.5, 0.5] }],                  // L11 POP! a tugboat (clip)
  ["09e", cut(S(11) - 1.7) + 4.0, { z: [1.0, 1.1], f: [0.5, 0.6] }],               // L12 on the grass. toot!
  ["10", cut(S(13)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L13 everybody laughed
  ["11", cut(S(14)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L14 the river behind school
  ["12", cut(S(15)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L15 dad, cement truck in his sleep
  ["12", cut(S(16)), { z: [1.3, 1.4], f: [0.5, 0.7] }],                            // L16 the pink float
  ["13", cut(S(17)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L17 I pull him
  ["14", cut(S(18)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L18 Kian, racing jet
  ["15", cut(S(19)), { vid: 0.96, z: [1, 1], f: [0.5, 0.5] }],                        // L19 loops over school (clip)
  ["16", cut(S(20)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L20 «hey, bathtub toy!»
  ["13", cut(S(21)), { z: [1.3, 1.4], f: [0.3, 0.6] }],                            // L21 pulling dad one Saturday
  ["17", cut(wd(21, "مامان")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                //    mom took off
  ["18", cut(S(22)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L22 Kian shows off
  ["19", cut(S(23)), { vid: 0.92, z: [1, 1], f: [0.5, 0.5] }],                        // L23 wing hits engine (clip)
  ["20", cut(S(24)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L24 lands on the ocean
  ["21", cut(S(25)), { z: [1.0, 1.08], f: [0.6, 0.5] }],                           // L25 toward the rocks
  ["23", cut(S(26)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L26 the whole world watching
  ["22", cut(S(27)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L27 helicopters, too heavy
  ["06", cut(S(28)), { z: [1.3, 1.4], f: [0.8, 0.4] }],                            // L28 Gholam far away
  ["24", cut(wd(28, "جت")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                   //    jets circling
  ["21", cut(S(29)), { z: [1.4, 1.5], f: [0.45, 0.4] }],                           // L29 nobody big could get there
  ["13", cut(S(30)), { z: [1.6, 1.7], f: [0.2, 0.6] }],                            // L30 but I'm not big
  ["25", cut(S(31)), { vid: 1.15, z: [1, 1], f: [0.5, 0.5] }],                     // L31 let go, jumped in (clip)
  ["26", cut(S(32)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L32 downhill to the sea
  ["26", cut(S(33)), { z: [1.3, 1.4], f: [0.5, 0.45] }],                           // L33 through the city
  ["27", cut(wd(33, "کنار")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                 //    the beach of honking cars
  ["28", cut(S(34)), { z: [1.08, 1.0], f: [0.5, 0.5] }],                           // L34 a mountain and a bath toy
  ["29", cut(S(35)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L35 «go home, you're too small»
  ["30", cut(S(36)), { vid: 0.86, z: [1, 1], f: [0.5, 0.5] }],                      // L36-37 pulled, she didn't move (clip)
  ["31", cut(S(38)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L38 a wave, the rocks
  ["32", cut(S(39)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L39 Saturdays
  ["12", cut(S(40)), { z: [1.4, 1.5], f: [0.55, 0.45] }],                          // L40 twelve tons
  ["32", cut(S(41)), { z: [1.0, 1.15], f: [0.3, 0.5] }],                           // L41 100 times their size
  ["13", cut(S(42)), { z: [1.2, 1.3], f: [0.4, 0.55] }],                           // L42 just don't yank
  ["33", cut(S(43)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L43 slow and steady
  ["33", cut(S(44)), { z: [1.3, 1.4], f: [0.65, 0.45] }],                          // L44 she moved
  ["33", cut(S(45)), { z: [1.5, 1.6], f: [0.95, 0.5] }],                           // L45 the rocks scraped her tail
  ["34", cut(S(46)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L46 Kian bobbing
  ["34", cut(S(47)), { z: [1.5, 1.6], f: [0.25, 0.55] }],                          // L47-48 out of gas. «pull me too?»
  ["35", cut(S(49)), { vid: 1.2, z: [1, 1], f: [0.5, 0.5] }],                  // L49 towed him home (clip)
  ["36", cut(S(49)) + 3.3, { z: [1.0, 1.08], f: [0.45, 0.5] }],                // L50 mom hugged me
  ["37", cut(S(51)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L51 a paper-airplane jet
  ["36", cut(S(52)), { z: [1.4, 1.5], f: [0.35, 0.5] }],                           // L52 «you'd DO something big»
  ["38", cut(S(53)), { z: [1.0, 1.12], f: [0.45, 0.55] }],                         // L53 dad, halfway to Oman
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: S(11), amp: 3, flash: true }, { t: wd(23, "دود"), amp: 6, flash: true }, { t: wd(24, "شلپ"), amp: 6 },
  { t: S(38), amp: 4 }, { t: wd(45, "خراشیدن"), amp: 3 },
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
        {s.vid ? <OffthreadVideo src={staticFile(`v74/clip/${s.img}.mp4`)} playbackRate={s.vid} muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          : <Img src={staticFile(`v74/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["یدک‌کش", "کیان", "دود", "شلپ", "پاپ", "بزرگ"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H74Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V74Compositions: React.FC = () => (
  <>
    <Composition id="V74" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v74/mix.wav" }} />
    <Composition id="V74-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
