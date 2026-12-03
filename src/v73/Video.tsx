// V73 · «کلیدِ یدکی» — Persian version (with the creator's permission, credit in the caption) of SloppyJoe's
// "The Spare Key" (Jonah → محمدطاها). Built from the user's 37 stills (uploads/v73/img → public/v73/img) on the user's
// ElevenLabs narration (Aran → tools/v73-voice.py → public/v73/vo.wav + src/v73/vo.json). Captions sit low.
import React from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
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
  if (!h) throw new Error("v73 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v73 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H73Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(49) + 2.6).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red">>;
const RAW: [string, number, O?][] = [
  ["00", 0, { z: [1.0, 1.1], f: [0.6, 0.6] }],                                      // L1 spare key under the mat
  ["01", cut(S(2)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L2 every house has one
  ["02", cut(S(3)), { z: [1.0, 1.1], f: [0.45, 0.5] }],                            // L3 pill bugs, gum wrapper
  ["00", cut(wd(3, "بالای")), { z: [1.5, 1.6], f: [0.3, 0.6] }],                  //    the welcome mat above
  ["03", cut(S(4)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L4 welcome to everybody
  ["03", cut(wd(4, "حتی")), { z: [1.7, 1.8], f: [0.52, 0.18] }],                  //    even a raccoon
  ["04", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L5 never needed me
  ["04", cut(wd(5, "حتی")), { z: [1.7, 1.8], f: [0.5, 0.82] }],                //    twelve years
  ["05", cut(S(6)), { z: [1.0, 1.1], f: [0.5, 0.55] }],                            // L6 waiting, shining, ready
  ["06", cut(S(7)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L7 everybody knows
  ["06", cut(S(8)), { z: [1.5, 1.6], f: [0.25, 0.35] }],                           // L8 every burglar checks
  ["07", cut(S(9)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L9 turned ten
  ["08", cut(S(10)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L10 a key on a string
  ["08", cut(wd(10, "دور")), { z: [1.5, 1.6], f: [0.4, 0.45] }],                  //    around his neck — don't lose it
  ["09", cut(S(11)), { z: [1.0, 1.1], f: [0.35, 0.6] }],                           // L11 he lost it
  ["10", cut(S(12)), { z: [1.0, 1.1], f: [0.5, 0.6] }],                            // L12 in the heavy snow
  ["11", cut(S(13)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L13 six o'clock, freezing
  ["12", cut(S(14)), { z: [1.15, 1.0], f: [0.4, 0.5] }],                           // L14 finally!
  ["13", cut(S(15)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L15 someone else came up
  ["13", cut(S(16)), { z: [1.5, 1.6], f: [0.45, 0.35] }],                          // L16 grey coat, box
  ["14", cut(S(17)), { z: [1.0, 1.08], f: [0.4, 0.45] }],                          // L17 stealing packages
  ["15", cut(S(18)), { z: [1.0, 1.08], f: [0.4, 0.5] }],                           // L18 nobody watching
  ["15", cut(S(19)), { z: [1.6, 1.7], f: [0.55, 0.85] }],                          // L19 «welcome!»
  ["16", cut(S(20)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L20 grabbed the corner
  ["16", cut(S(21)), { z: [1.7, 1.8], f: [0.12, 0.72] }],                          // L21 two seconds
  ["17", cut(S(22)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L22 I'm a metal key
  ["17", cut(S(23)), { z: [1.35, 1.45], f: [0.5, 0.55] }],                         // L23 held on tight
  ["18", cut(S(24)), { z: [1.0, 1.08], f: [0.5, 0.6] }],                           // L24 flipped it: no key
  ["19", cut(S(25)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L25 upside down, in front of his face
  ["18", cut(S(26)), { z: [1.6, 1.7], f: [0.5, 0.42] }],                           // L26 nobody looks there
  ["20", cut(S(27)), { z: [1.0, 1.08], f: [0.4, 0.5] }],                           // L27 «no key» — walked away
  ["20", cut(S(28)), { z: [1.4, 1.5], f: [0.55, 0.6] }],                           // L28 «come back any time!»
  ["20", cut(wd(28, "داد")), { z: [1.7, 1.8], f: [0.88, 0.72] }],                 //    «don't say that!»
  ["21", cut(S(29)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L29 little footsteps
  ["21", cut(S(30)), { z: [1.5, 1.6], f: [0.47, 0.3] }],                           // L30 shivering
  ["22", cut(S(31)), { z: [1.0, 1.08], f: [0.55, 0.5] }],                          // L31 locked
  ["23", cut(S(32)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L32 mom's gonna be mad
  ["24", cut(S(33)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L33 for emergencies only
  ["24", cut(wd(33, "فقط")), { z: [1.5, 1.6], f: [0.7, 0.3] }],                   //    the thought bubble
  ["25", cut(S(34)), { z: [1.0, 1.1], f: [0.5, 0.55] }],                           // L34 nothing
  ["25", cut(S(35)), { z: [1.5, 1.6], f: [0.4, 0.3] }],                            // L35 shoulders dropped
  ["26", cut(wd(35, "پادری")), { z: [1.0, 1.08], f: [0.5, 0.6] }],                //    the mat shook
  ["27", cut(S(36)), { z: [1.0, 1.1], f: [0.5, 0.6] }],                            // L36 clink! onto the step
  ["28", cut(S(37)), { z: [1.0, 1.1], f: [0.5, 0.4] }],                            // L37 «you were hiding!»
  ["29", cut(S(38)), { z: [1.0, 1.1], f: [0.6, 0.5] }],                            // L38 click — the door opened
  ["30", cut(S(39)), { z: [1.0, 1.08], f: [0.4, 0.5] }],                           // L39 warm air
  ["31", cut(S(40)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L40 looked out the window
  ["31", cut(S(41)), { z: [1.8, 1.9], f: [0.72, 0.55] }],                          // L41 taking a package
  ["32", cut(S(42)), { z: [1.0, 1.08], f: [0.5, 0.45] }],                          // L42 calls the police
  ["32", cut(wd(42, "سلام")), { z: [1.4, 1.5], f: [0.45, 0.35] }],                //    «hi... a package thief»
  ["33", cut(S(43)), { z: [1.0, 1.08], f: [0.45, 0.5] }],                          // L43 caught, nine boxes
  ["34", cut(S(44)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L44 mom came home
  ["34", cut(S(45)), { z: [1.5, 1.6], f: [0.82, 0.35] }],                          // L45 «you used the spare key?»
  ["35", cut(S(46)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L46 back under the mat
  ["35", cut(S(47)), { z: [1.5, 1.6], f: [0.65, 0.75] }],                          // L47 worth it
  ["36", cut(S(48)), { z: [1.6, 1.7], f: [0.5, 0.82] }],                           // L48 the mat learned a new word
  ["36", cut(S(49)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L49 «nope!»
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: S(14), amp: 3, flash: true }, { t: S(20), amp: 4 }, { t: wd(35, "لرزید"), amp: 7 },
  { t: wd(36, "دیلینگ"), amp: 4, flash: true }, { t: S(38) + 1.2, amp: 2, flash: true }, { t: wd(49, "نه‌خیر"), amp: 6 },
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
        <Img src={staticFile(`v73/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["کلید", "یدکی", "دزدی", "دزد", "اضطراری", "دیلینگ", "تیک", "نه‌خیر", "محمدطاها"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H73Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V73Compositions: React.FC = () => (
  <>
    <Composition id="V73" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v73/mix.wav" }} />
    <Composition id="V73-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
