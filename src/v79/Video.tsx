// V79 · «سه تا قدم» — Persian version (with the creator's permission, credit in the caption) of TeamDeam's
// "He Offered His Steps To Save The Girl". First half cut from the user's 90 s film (public/v79/p1.mp4), second half
// from the user's 4 s Flow clips (public/v79/clip/30-49), each shot a source range [in, out] retimed to its narration
// line, on the ElevenLabs narration (Mard → tools/v79-voice.py). Captions sit low.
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
  if (!h) throw new Error("v79 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v79 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H79Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · vid = playbackRate of a 4 s clip (public/v79/clip) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; sep?: boolean; vid?: number; trim?: number; in?: number; out?: number };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(46) + 2.0).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "sep" | "vid" | "trim" | "in" | "out">>;
const RAW: [string, number, O?][] = [
  ["p1", 0, { in: 0, out: 2.9 }],
  ["p1", cut(S(2)), { in: 3, out: 6.9 }],
  ["p1", cut(S(3)), { in: 49, out: 51.2, z: [1.1, 1.2] }],
  ["p1", cut(S(4)), { in: 7, out: 10.9 }],
  ["p1", cut(S(5)), { in: 10.9, out: 15.4 }],
  ["p1", cut(S(6)), { in: 15.5, out: 18.9 }],
  ["p1", cut(S(7)), { in: 0.3, out: 2.9, z: [1.5, 1.7], f: [0.12, 0.8] }],
  ["p1", cut(S(8)), { in: 19, out: 21.5 }],
  ["p1", cut(wd(8, "پرستارا")), { in: 21.5, out: 23.3 }],
  ["p1", cut(S(9)), { in: 23.4, out: 27.3 }],
  ["p1", cut(S(10)), { in: 31.5, out: 33.5 }],
  ["p1", cut(wd(10, "از")), { in: 34, out: 38.9 }],
  ["p1", cut(S(11)), { in: 39, out: 46 }],
  ["p1", cut(S(12)), { in: 46, out: 49 }],
  ["p1", cut(S(13)), { in: 49.2, out: 51.4 }],
  ["p1", cut(wd(13, "هیچ‌کس")), { in: 52, out: 55 }],
  ["p1", cut(S(14)), { in: 55.3, out: 59.5 }],
  ["p1", cut(S(15)), { in: 59, out: 62 }],
  ["p1", cut(S(16)), { in: 62, out: 64.8 }],
  ["p1", cut(S(17)), { in: 65, out: 67, z: [1.6, 1.8], f: [0.32, 0.85] }],
  ["p1", cut(S(18)), { in: 68, out: 74 }],
  ["p1", cut(S(19)), { in: 80, out: 84.5 }],
  ["clip/30", cut(S(20)), { in: 0, out: 4 }],
  ["clip/32", cut(S(21)), { in: 0.6, out: 4 }],
  ["clip/33", cut(S(22)), { in: 0.5, out: 3.3 }],
  ["clip/34", cut(S(23)), { in: 0, out: 4 }],
  ["clip/31", cut(S(24)), { in: 1, out: 4, z: [1.05, 1.25], f: [0.4, 0.75] }],
  ["clip/38", cut(wd(24, "خشک")), { in: 0, out: 2.2, red: true }],
  ["clip/35", cut(S(25)), { in: 0, out: 4 }],
  ["clip/36", cut(S(26)), { in: 0, out: 1.6 }],
  ["clip/36", cut(S(27)), { in: 1.6, out: 4 }],
  ["clip/37", cut(S(28)), { in: 0, out: 4, red: true }],
  ["clip/38", cut(S(29)), { in: 1.6, out: 4 }],
  ["clip/39", cut(S(30)), { in: 0.4, out: 4 }],
  ["clip/40", cut(S(31)), { in: 0, out: 2.2, z: [1.35, 1.45], f: [0.42, 0.45] }],
  ["clip/41", cut(S(32)), { in: 0, out: 1.8 }],
  ["clip/41", cut(S(33)), { in: 1.8, out: 4 }],
  ["clip/42", cut(wd(33, "به")), { in: 0.6, out: 3.8 }],
  ["clip/43", cut(S(34)), { in: 0, out: 4 }],
  ["clip/44", cut(S(35)), { in: 0, out: 1.2, z: [1.6, 1.7], f: [0.72, 0.5] }],
  ["clip/44", cut(S(36)), { in: 1, out: 4, z: [1.4, 1.3], f: [0.22, 0.45] }],
  ["clip/45", cut(S(37)), { in: 0, out: 4, z: [1.5, 1.6], f: [0.3, 0.38] }],
  ["clip/45", cut(S(38)), { in: 0, out: 4, z: [1.5, 1.6], f: [0.72, 0.36] }],
  ["p1", cut(S(39)), { in: 74.5, out: 80 }],
  ["clip/46", cut(S(40)), { in: 0, out: 4, sep: true }],
  ["p1", cut(wd(40, "تا")), { in: 62, out: 64.5, z: [1.6, 1.75], f: [0.32, 0.85], sep: true }],
  ["clip/44", cut(S(41)), { in: 2.2, out: 4, z: [1.05, 1.2], f: [0.6, 0.5] }],
  ["clip/47", cut(S(42)), { in: 0, out: 4 }],
  ["clip/48", cut(S(43)), { in: 0, out: 4 }],
  ["clip/48", cut(S(44)), { in: 1.8, out: 4, z: [1.35, 1.45], f: [0.5, 0.45] }],
  ["p1", cut(S(45)), { in: 65, out: 67.5, z: [1.6, 1.8], f: [0.32, 0.85] }],
  ["clip/49", cut(S(46)), { in: 0, out: 4, z: [1.12, 1] }],
];
export const SHOTS = RAW.map(([img, at, o], i) => {
  const to = i + 1 < RAW.length ? RAW[i + 1][1] : END;
  const s = { img, at, to, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number };
  if (s.out !== undefined) { s.trim = s.in; s.vid = +((s.out - (s.in ?? 0)) / (to - at)).toFixed(4); }
  if (s.vid) { s.z = o?.z ?? [1, 1]; }
  return s;
});

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(26, "دویدم"), amp: 2 }, { t: wd(30, "گرفتم"), amp: 3 }, { t: S(32), amp: 6, flash: true },
  { t: wd(33, "افتادیم"), amp: 3 }, { t: S(25) + 0.2, amp: 2 },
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
      <div style={{ position: "absolute", left, top, width: vw, height: vh, filter: s.sep ? "sepia(0.75) contrast(1.05) brightness(0.95)" : undefined }}>
        {s.vid ? <OffthreadVideo src={staticFile(`v79/${s.img}.mp4`)} playbackRate={s.vid} trimBefore={s.trim ? Math.round(s.trim * FPS) : undefined} key={s.img + s.trim} muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          : <Img src={staticFile(`v79/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["صفر", "سه", "پونصد", "دویدم", "یک", "دو", "هشت", "ده", "پنجاه", "صد", "دویست", "کم‌قدم", "هیچ‌وقت", "نکن", "چرا"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H79Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V79Compositions: React.FC = () => (
  <>
    <Composition id="V79" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v79/mix.wav" }} />
    <Composition id="V79-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
