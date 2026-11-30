// V70 · «یه کلمه بالای سرِ هر کسی» — Persian version (with the creator's permission, credit in the caption) of
// cannonanimates' "He Could See One Word Above Everyone's Head" (Noah → نوید, Hello → «سلام»). Built from the user's 18
// stills (uploads/v70 → public/v70/img; NNb = second takes) on the user's ElevenLabs narration (Mark → tools/v70-voice.py →
// public/v70/vo.wav + src/v70/vo.json). The blank glowing labels (found by OpenCV → src/v70/labels.json) are filled with
// Persian words in code; in image 02 and 04 each word appears as the narrator says it. Captions sit low.
import React from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import vo from "./vo.json";
import LABELS from "./labels.json";

const FPS = 30;
type VO = { total: number; segs: { n: number; start: number; end: number; text: string }[]; words: { w: string; s: number; e: number; line: number }[] };
const V = vo as VO;
export const bare = (x: string) => x.replace(/[ً-ْٰ]/g, "").replace(/[،.؟!?:؛«»…]/g, "");
export const S = (n: number) => V.segs.find((s) => s.n === n)!.start;
export const E = (n: number) => V.segs.find((s) => s.n === n)!.end;
export const wd = (l: number, w: string, occ = 1) => {
  const ws = V.words.filter((x) => x.line === l);
  const h = ws.filter((x) => bare(x.w) === w)[occ - 1] ?? ws.filter((x) => bare(x.w).includes(w))[occ - 1];
  if (!h) throw new Error("v70 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v70 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H70Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(18) + 2.4).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red">>;
const RAW: [string, number, O?][] = [
  ["01", 0, { z: [1.0, 1.1], f: [0.5, 0.45] }],                                     // L1 a word above every head
  ["01b", cut(wd(1, "یه")), { z: [1.1, 1.2], f: [0.5, 0.35] }],                    //    floating
  ["02", cut(S(2)), { z: [1.25, 1.25], f: [0.18, 0.35], f2: [0.85, 0.35] }],       // L2 bicycle, window, coffee, Tuesday
  ["03", cut(S(3)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                             // L3 years trying
  ["03b", cut(wd(3, "هیچ")), { z: [1.1, 1.2], f: [0.5, 0.5] }],                    //    nothing matched
  ["04", cut(S(4)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L4 a man whose word was «bridge»
  ["04", cut(wd(4, "پل")), { z: [1.6, 1.7], f: [0.46, 0.3] }],                    //    «پل»
  ["05", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L5 the bridge collapses
  ["05b", cut(wd(5, "کشید")), { z: [1.1, 1.2], f: [0.5, 0.5] }],                   //    pulled her back
  ["06", cut(S(6)), { z: [1.0, 1.12], f: [0.3, 0.45] }],                           // L6 for the first time, meaning
  ["07", cut(S(7)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L7 obsessed
  ["07", cut(wd(7, "هر")), { z: [1.5, 1.6], f: [0.3, 0.55] }],                    //    guessing
  ["08", cut(S(8)), { z: [1.0, 1.06], f: [0.5, 0.5] }],                            // L8 some easy, some took years
  ["09", cut(S(9)), { z: [1.0, 1.08], f: [0.6, 0.5] }],                            // L9 the bus stop
  ["10", cut(wd(9, "بالای")), { z: [1.0, 1.06], f: [0.55, 0.4] }],                //    above her head
  ["10", cut(S(10)), { z: [1.4, 1.5], f: [0.57, 0.2] }],                           // L10 «سلام»
  ["11", cut(S(11)), { z: [1.0, 1.06], f: [0.5, 0.5] }],                           // L11 days passed, alone
  ["12", cut(S(12)), { z: [1.0, 1.1], f: [0.45, 0.5] }],                           // L12 he walked over
  ["13", cut(S(13)), { z: [1.15, 1.25], f: [0.55, 0.45] }],                        // L13 «سلام.»
  ["14", cut(S(14)), { z: [1.0, 1.1], f: [0.6, 0.45] }],                           // L14 her face lit up
  ["14", cut(wd(14, "آروم")), { z: [1.5, 1.6], f: [0.66, 0.4] }],                 //    «thank you»
  ["15", cut(S(15)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L15 he understood
  ["16", cut(S(16)), { z: [1.0, 1.08], f: [0.4, 0.5] }],                           // L16 never predicting
  ["16", cut(S(17)), { z: [1.2, 1.3], f: [0.6, 0.35] }],                           // L17 what each one needs most
  ["17", cut(S(18)), { z: [1.15, 1.0], f: [0.5, 0.45] }],                          // L18 today, maybe «سلام»
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(5, "فرو"), amp: 8 }, { t: S(10), amp: 3, flash: true }, { t: S(13), amp: 3, flash: true },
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


/* ───────── the words on the blank glowing labels (boxes from labels.json, left to right) */
const MIX = ["کتاب", "چتر", "باران", "نان", "گل", "ساعت", "توپ", "کیف", "چای", "نامه", "کلید", "آینه"];
const NEEDS = ["صبر", "لبخند", "کمک", "گوش", "بغل", "امید", "دوست", "آرامش", "راه", "چای", "سلام"];
const WORDS: Record<string, string[] | ((i: number) => string)> = {
  "01": (i) => MIX[i % MIX.length], "01b": (i) => MIX[(i + 3) % MIX.length], "08": (i) => MIX[(i + 5) % MIX.length], "07": ["کیف", "پل", "نامه", "سلام"],
  "02": ["دوچرخه", "پنجره", "قهوه", "سه‌شنبه"], "04": ["پل"], "05": ["پل"],
  "09": ["سلام"], "10": ["سلام"], "11": ["سلام", "سلام", "سلام"], "12": ["سلام"], "13": ["سلام"], "14": ["سلام"], "15": ["سلام"],
  "16": (i) => NEEDS[i % NEEDS.length], "17": ["سلام", "بغل", "لبخند", "دوست", "کمک", "گوش", "امید"],
};
const REVEAL: Record<string, number[]> = {
  "02": [wd(2, "دوچرخه"), wd(2, "پنجره"), wd(2, "قهوه"), wd(2, "سه‌شنبه")].map((x) => x - 0.05),
  "04": [wd(4, "پل") - 0.05],
};
const Words: React.FC<{ img: string; vh: number; t: number }> = ({ img, vh, t }) => {
  const boxes = (LABELS as Record<string, number[][]>)[img], w = WORDS[img];
  if (!boxes?.length || !w) return null;
  return (<>{boxes.map(([x, y, bw, bh], i) => {
    const txt = typeof w === "function" ? w(i) : w[i]; if (!txt) return null;
    const r = REVEAL[img]?.[i], op = r === undefined ? 1 : clamp01((t - r) / 0.25);
    return <div key={i} style={{ position: "absolute", left: `${x * 100}%`, top: `${y * 100}%`, width: `${bw * 100}%`, height: `${bh * 100}%`,
      display: "flex", alignItems: "center", justifyContent: "center", direction: "rtl", fontFamily: "H70Black",
      fontSize: Math.min(bh * vh * 0.62, (bw * vh * 16 / 9) / Math.max(2.2, txt.length * 0.62)), color: "#6a4708", opacity: op,
      transform: `scale(${0.85 + 0.15 * op})`, textShadow: "0 0 6px rgba(255,220,120,0.9)" }}>{txt}</div>;
  })}</>);
};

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
        <Img src={staticFile(`v70/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />
        <Words img={s.img} vh={vh} t={s.at + f / FPS} />
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["«سلام».", "«سلام.»", "«سلام»", "سلام", "«پل»", "کلمه", "«ممنونم.»", "نوید"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H70Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V70Compositions: React.FC = () => (
  <>
    <Composition id="V70" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v70/mix.wav" }} />
    <Composition id="V70-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
