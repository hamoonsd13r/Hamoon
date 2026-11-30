// V71 · «مبلی که همه‌چی یادش بود» — the channel's own emotional story for Mobl Baharestan (@baharestanfu, more than two
// decades). Built from the user's 26 stills (uploads/v71 → public/v71/img) on the user's ElevenLabs narration (Mark →
// tools/v71-voice.py → public/v71/vo.wav + src/v71/vo.json). The scenes are kept alive in code (fx): golden memory dust
// and glow, dust motes in the light, breathing lamp light, a cold night tint, and a slow hand-held drift on every shot.
// The store name on the facade sign (17) and the closing card (26) are drawn in code (dec). Captions sit low.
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
  if (!h) throw new Error("v71 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v71 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H71Black", "fonts/Vazirmatn-Black.ttf"], ["Lale71", "fonts/Lalezar-Regular.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; fx?: "gold" | "dust" | "cold" | "night" | "lamp" | "glow"; dec?: "sign17" | "end" };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(30) + 3.4).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "fx" | "dec">>;
const RAW: [string, number, O?][] = [
  ["01", 0, { z: [1.0, 1.08], f: [0.5, 0.5], fx: "gold" }],                         // L1 every sofa remembers
  ["01", cut(S(2)), { z: [1.15, 1.3], f: [0.5, 0.5], f2: [0.55, 0.55], fx: "gold" }], // L2 twenty-some years of memories
  ["01", cut(S(3)), { z: [1.5, 1.6], f: [0.55, 0.55], fx: "gold" }],               // L3 my hand on it
  ["02", cut(S(4)), { z: [1.0, 1.1], f: [0.5, 0.5], fx: "gold" }],                 // L4 the first night here
  ["02", cut(wd(4, "هنوز")), { z: [1.4, 1.5], f: [0.5, 0.45], fx: "gold" }],       //    nothing but this sofa
  ["03", cut(S(5)), { z: [1.0, 1.1], f: [0.45, 0.55], fx: "gold" }],               // L5 my first steps
  ["04", cut(S(6)), { z: [1.0, 1.1], f: [0.45, 0.5], fx: "gold" }],                // L6 dad asleep here
  ["05", cut(S(7)), { z: [1.0, 1.1], f: [0.5, 0.45], fx: "gold" }],                // L7 Friday nights under one blanket
  ["07", cut(S(8)), { z: [1.15, 1.0], f: [0.5, 0.55], fx: "dust" }],               // L8 now the house is quiet
  ["08", cut(S(9)), { z: [1.0, 1.06], f: [0.5, 0.5], fx: "cold" }],                // L9 everyone apart
  ["09", cut(S(10)), { z: [1.0, 1.1], f: [0.5, 0.55], fx: "dust" }],               // L10 torn, alone
  ["10", cut(S(11)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "cold" }],               // L11 «tomorrow it goes»
  ["10", cut(S(12)), { z: [1.5, 1.6], f: [0.6, 0.5], fx: "cold" }],                // L12 nobody said anything
  ["11", cut(S(13)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "night" }],              // L13 that night, the voice
  ["11", cut(S(14)), { z: [1.5, 1.65], f: [0.78, 0.5], fx: "night" }],             // L14 «just one more night»
  ["12", cut(S(15)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "lamp" }],               // L15 the album
  ["13", cut(S(16)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "lamp" }],               // L16 mom sat down
  ["14", cut(S(17)), { z: [1.0, 1.3], f: [0.55, 0.5], f2: [0.25, 0.45], fx: "lamp" }],               // L17 Sara, then dad
  ["15", cut(S(18)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "gold" }],               // L18 till midnight
  ["15", cut(S(19)), { z: [1.25, 1.35], f: [0.5, 0.65], fx: "gold" }],             // L19 the sofa was warm
  ["16", cut(S(20)), { z: [1.0, 1.1], f: [0.5, 0.5], fx: "lamp" }],                // L20 mom stroked the fabric
  ["16", cut(wd(21, "با")), { z: [1.3, 1.4], f: [0.35, 0.4], fx: "lamp" }],        // L21 «with our first salary...»
  ["17", cut(S(22)), { z: [1.0, 1.1], f: [0.5, 0.45], dec: "sign17" }],            // L22 we all went
  ["17", cut(S(23)), { z: [1.3, 1.4], f: [0.5, 0.35], dec: "sign17" }],            // L23 the same white curved building
  ["18", cut(wd(23, "همون", 2)), { z: [1.8, 1.9], f: [0.4, 0.78], fx: "lamp" }],  //    windows full of light (framed below the ceiling)
  ["19", cut(S(24)), { z: [1.3, 1.4], f: [0.5, 0.42] }],                           // L24 the same old salesman
  ["20", cut(S(25)), { z: [1.0, 1.1], f: [0.5, 0.5], fx: "gold" }],                // L25 «you were two back then»
  ["21", cut(S(26)), { z: [1.0, 1.08], f: [0.45, 0.5], fx: "lamp" }],              // L26 a new sofa
  ["22", cut(S(27)), { z: [1.0, 1.1], f: [0.6, 0.5], fx: "glow" }],                // L27 «I'm empty, waiting»
  ["23", cut(S(28)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "lamp" }],               // L28 the new sofa at home
  ["24", cut(S(29)), { z: [1.0, 1.08], f: [0.5, 0.5], fx: "gold" }],               // L29 the first memory
  ["25", cut(wd(29, "صدای")), { z: [1.0, 1.15], f: [0.5, 0.5], fx: "glow" }],      //    laughter, all four
  ["26", cut(S(30)), { z: [1.12, 1.0], f: [0.5, 0.5], dec: "end" }],               // L30 Mobl Baharestan
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: S(14), amp: 2, flash: true }, { t: wd(29, "صدای"), amp: 2, flash: true },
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

/* ───────── living scene, in code: golden memory dust, motes in the light, breathing lamps, a cold night tint */
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const Motes: React.FC<{ t: number; n: number; color: string; size: number; rise: number; seed: number; glow?: boolean }> = ({ t, n, color, size, rise, seed, glow }) => (
  <>{Array.from({ length: n }, (_, i) => {
    const sp = 0.4 + rnd(i, seed) * 0.8, y = (((rnd(i, seed + 1) - t * rise * sp * 0.02) % 1.1) + 1.1) % 1.1 - 0.05;
    const x = rnd(i, seed + 2) + Math.sin(t * 0.6 * sp + i) * 0.015, tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1.5 + rnd(i, seed + 3) * 2) + i));
    const r = size * (0.5 + rnd(i, seed + 4));
    return <div key={i} style={{ position: "absolute", left: x * W, top: y * H, width: r, height: r, borderRadius: "50%", background: color, opacity: tw * 0.85,
      boxShadow: glow ? `0 0 ${r * 3}px ${r}px ${color}` : undefined }} />;
  })}</>
);
const Alive: React.FC<{ kind?: string; t: number; seed: string }> = ({ kind, t, seed }) => {
  if (!kind) return null;
  const sd = parseInt(seed, 10) || 7, br = 0.5 + 0.5 * Math.sin(t * 1.7);
  if (kind === "gold") return (<>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,214,120,0) 45%, rgba(255,190,90,0.38) 100%)", mixBlendMode: "screen", opacity: 0.6 + 0.25 * br }} />
    <Motes t={t} n={38} color="rgba(255,226,150,0.95)" size={7} rise={1.2} seed={sd} glow />
  </>);
  if (kind === "glow") return (<>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(255,210,120,0.35) 0%, rgba(255,210,120,0) 55%)", mixBlendMode: "screen", opacity: 0.5 + 0.5 * br }} />
    <Motes t={t} n={26} color="rgba(255,230,160,0.95)" size={6} rise={1.6} seed={sd} glow />
  </>);
  if (kind === "dust") return <Motes t={t} n={34} color="rgba(235,240,255,0.7)" size={4} rise={0.35} seed={sd} />;
  if (kind === "cold") return <AbsoluteFill style={{ background: "rgba(40,70,120,1)", opacity: 0.08 + 0.03 * br, mixBlendMode: "multiply" }} />;
  if (kind === "night") return (<>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 78% 55%, rgba(120,220,255,0.28) 0%, rgba(120,220,255,0) 40%)", mixBlendMode: "screen", opacity: 0.5 + 0.5 * br }} />
    <Motes t={t} n={22} color="rgba(170,230,255,0.85)" size={4} rise={0.6} seed={sd} glow />
  </>);
  if (kind === "lamp") return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,200,110,0.22) 0%, rgba(255,200,110,0) 60%)", mixBlendMode: "screen", opacity: 0.55 + 0.45 * Math.sin(t * 1.1) ** 2 }} />;
  return null;
};
const EndCard: React.FC<{ t: number }> = ({ t }) => {
  const k = clamp01((t - (E(30) - S(30) + 0.35)) / 0.9);
  return (
    <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(4,8,20,0.88) 72%, rgba(4,8,20,0.95) 100%)", opacity: k }} />
    <div style={{ position: "absolute", left: 0, width: W, top: H * 0.66, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: k, transform: `translateY(${(1 - k) * 20}px)`, direction: "rtl" }}>
      <div style={{ fontFamily: "Lale71", fontSize: 112, color: "#fff", textShadow: "0 0 24px rgba(255,200,90,0.9), 0 6px 20px rgba(0,0,0,0.6)" }}>
        <span style={{ color: "#FFC83D" }}>مبل </span>بهارستان</div>
      <div style={{ fontFamily: "H71Black", fontSize: 48, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.7)" }}>بیش از دو دهه، جای خاطره‌های شما</div>
      <div style={{ fontFamily: "H71Black", fontSize: 40, color: "#FFE3A0", direction: "ltr", marginTop: 6, textShadow: "0 4px 14px rgba(0,0,0,0.7)" }}>@baharestanfu</div>
    </div>
    </>
  );
};

const Shot: React.FC<{ s: (typeof SHOTS)[number] }> = ({ s }) => {
  const f = useCurrentFrame();
  const p = clamp01(f / Math.max(1, (s.to - s.at) * FPS));
  const e = ease(p);
  const z = s.z[0] + (s.z[1] - s.z[0]) * e;
  const fx = s.f2 ? s.f[0] + (s.f2[0] - s.f[0]) * e : s.f[0], fy = s.f2 ? s.f[1] + (s.f2[1] - s.f[1]) * e : s.f[1];
  const vw = W * z, vh = H * z;
  const tt = s.at + f / FPS, dx = Math.sin(tt * 0.55 + s.at) * 0.004 * vw + Math.sin(tt * 1.3) * 0.0015 * vw, dy = Math.cos(tt * 0.47 + s.at) * 0.003 * vh;
  let left = W / 2 - fx * vw + dx, top = H / 2 - fy * vh + dy;
  left = Math.min(0, Math.max(W - vw, left)); top = Math.min(0, Math.max(H - vh, top));
  const t = f / FPS;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#05060a" }}>
      <div style={{ position: "absolute", left, top, width: vw, height: vh }}>
        <Img src={staticFile(`v71/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />
        {s.dec === "sign17" && (
          <div style={{ position: "absolute", left: "41%", width: "20%", top: "33.6%", height: "5.6%", display: "flex", alignItems: "center", justifyContent: "center", gap: vw * 0.004, direction: "rtl" }}>
            <span style={{ fontFamily: "Lale71", fontSize: vh * 0.034, color: "#E3B53A", WebkitTextStroke: `${vh * 0.002}px #2b3a44`, paintOrder: "stroke fill" }}>مبل</span>
            <span style={{ fontFamily: "Lale71", fontSize: vh * 0.042, color: "#2f6f78", WebkitTextStroke: `${vh * 0.002}px #ffffff`, paintOrder: "stroke fill" }}>بهارستان</span>
          </div>
        )}
        {s.dec === "end" && (
          <div style={{ position: "absolute", left: "43%", width: "20%", top: "41.5%", height: "6%", display: "flex", alignItems: "center", justifyContent: "center", gap: vw * 0.004, direction: "rtl" }}>
            <span style={{ fontFamily: "Lale71", fontSize: vh * 0.034, color: "#FFC83D", textShadow: "0 0 10px rgba(255,200,80,0.9)" }}>مبل</span>
            <span style={{ fontFamily: "Lale71", fontSize: vh * 0.042, color: "#ffffff", textShadow: "0 0 12px rgba(255,220,140,0.9)" }}>بهارستان</span>
          </div>
        )}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      <Alive kind={s.fx} t={s.at + f / FPS} seed={s.img} />
      {s.dec === "end" && <EndCard t={f / FPS} />}
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["بهارستان", "خاطره", "خاطره‌های", "خاطره‌ای", "گرم", "گرم‌تر"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H71Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V71Compositions: React.FC = () => (
  <>
    <Composition id="V71" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v71/mix.wav" }} />
    <Composition id="V71-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
