// V77 · «آخرین داد» — Persian version (with the creator's permission, credit in the caption) of VoidCast's
// "Everyone Gets 3 Shouts The Whole World Hears" (Tito → آرین, Mr. Grabbe → آقای قاپ‌زاده). Built entirely from the
// user's 42 four-second clips (uploads/v77/clips → public/v77/clip, upscaled from 360p; NNe.jpg = last frame) on the
// ElevenLabs narration (Mard → tools/v77-voice.py). Captions sit low. vid: -1 = fit the clip to the shot.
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
  if (!h) throw new Error("v77 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v77 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H77Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · vid = playbackRate of a 4 s clip (public/v77/clip) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; vid?: number; trim?: number };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(47) + 2.0).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "vid" | "trim">>;
const RAW: [string, number, O?][] = [
  ["00", 0, { vid: -1 }],                                                       // L1 three shouts, the whole world hears
  ["01", cut(S(2)), { vid: 0.65 }],                                             // L2 everyone hears, even sleepers
  ["02", cut(S(3)), { vid: -1 }],                                               // L3 your face in the sky
  ["03", cut(S(4)), { vid: 1.3 }],                                              // L4 use all three, done forever
  ["04", cut(S(5)), { vid: -1 }],                                               // L5 «it's a girl!»
  ["05", cut(S(6)), { vid: 1.2 }],                                              // L6 the news is a man who shouts
  ["06", cut(S(7)), { vid: 1.4 }],                                              // L7 the Olympics, «go!»
  ["07", cut(S(8)), { vid: -1 }],                                               // L8-9 wasting one: the Brazil keys man
  ["08", cut(wd(9, "کلیدامو")), { vid: -1 }],                                  //    keys in his hand
  ["09", cut(S(10)), { vid: 1.2 }],                                             // L10 me? one shout left
  ["10", cut(S(11)), { vid: 1.3 }],                                             // L11 «my tooth fell out!»
  ["11", cut(S(12)), { vid: -1 }],                                              // L12 «pizza!»
  ["12", cut(S(13)), { vid: -1 }],                                              // L13 the whole world wanted pizza
  ["13", cut(S(14)), { vid: 1.4 }],                                             // L14 «pizza boy»
  ["14", cut(S(15)), { vid: -1 }],                                              // L15-16 Arin saving his last one
  ["15", cut(S(17)), { vid: 1.4 }],                                             // L17 Mr. Ghapzadeh came to town
  ["16", cut(S(18)), { vid: -1 }],                                              // L18 he bought shouts
  ["17", cut(S(19)), { vid: -1 }],                                              // L19 the sky full of soda ads
  ["18", cut(S(20)), { vid: -1 }],                                              // L20 took the dam's warning bell
  ["19", cut(wd(20, "عمارتشو")), { vid: -1 }],                                 //    built his mansion up there (L21)
  ["20", cut(S(22)), { vid: 1.3 }],                                             // L22 a storm tore off Arin's roof
  ["21", cut(S(23)), { vid: 1.4 }],                                             // L23 Ghapzadeh knocked
  ["22", cut(S(24)), { vid: -1 }],                                              // L24 Arin shouted «Ghap soda!»
  ["23", cut(S(25)), { vid: -1 }],                                              // L25 «who'd buy from pizza boy?»
  ["24", cut(S(26)), { vid: -1 }],                                              // L26 3 AM, drip… drip…
  ["25", cut(S(27)), { vid: 0.7 }],                                             // L27 a crack in the dam (before it bursts)
  ["26", cut(S(28)), { vid: -1 }],                                              // L28 the town asleep below
  ["27", cut(S(29)), { vid: -1 }],                                              // L29 knocked on every door
  ["28", cut(S(30)), { vid: -1, trim: 1.0 }],                                   // L30 pounded on Ghapzadeh's door
  ["29", cut(S(31)), { vid: -1 }],                                              // L31 yawn, slam
  ["30", cut(S(32)), { vid: -1 }],                                              // L32 the crack zigzags wider
  ["09", cut(S(33)), { vid: -1 }],                                             // L33 one shout left
  ["31", cut(wd(33, "صورت")), { vid: -1 }],                                    //    just another face; they'd roll over (L34)
  ["32", cut(S(35)), { vid: 1.2 }],                                             // L35 nobody sleeps through free stuff
  ["12", cut(S(36)), { vid: 1.3 }],                                             // L36 the night the world craved pizza
  ["33", cut(S(37)), { vid: -1 }],                                              // L37 «free pizza on the hill!»
  ["34", cut(S(38)), { vid: -1 }],                                              // L38 lights on, forks, Arin's dad in a towel
  ["35", cut(S(39)), { vid: -1 }],                                              // L39-40 boom, a wall of water
  ["36", cut(wd(40, "آرین")), { vid: 0.75 }],                                  //    Arin tripped, I pulled him up
  ["36e", cut(wd(41, "وایساد")), { z: [1.0, 1.1], f: [0.5, 0.55] }],          // L41 …and stopped. everyone saved
  ["37", cut(S(42)), { vid: -1 }],                                              // L42 «that was your last shout»
  ["38", cut(S(43)), { vid: -1 }],                                              // L43 the mansion into the duck pond
  ["39", cut(S(44)), { vid: -1 }],                                              // L44 «help!» in duck pajamas
  ["33", cut(S(45)), { vid: -1, trim: 1.2 }],                                    // L45 the world heard me too
  ["40", cut(S(46)), { vid: -1 }],                                              // L46 pizza trucks lined up
  ["41", cut(S(47)), { vid: -1 }],                                              // L47 I finally got my pizza
];
export const SHOTS = RAW.map(([img, at, o], i) => {
  const to = i + 1 < RAW.length ? RAW[i + 1][1] : END;
  const s = { img, at, to, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number };
  if (s.vid === -1) s.vid = +Math.min(1.25, (3.95 - (s.trim ?? 0)) / (to - at)).toFixed(3);
  if (s.vid) { s.z = o?.z ?? [1, 1]; }
  return s;
});

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(7, "برو"), amp: 3 }, { t: wd(31, "شپ"), amp: 5 }, { t: wd(32, "قرررچ"), amp: 4 },
  { t: wd(39, "بووم"), amp: 7, flash: true }, { t: wd(43, "افتاد", 2), amp: 3 },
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
        {s.vid ? <OffthreadVideo src={staticFile(`v77/clip/${s.img}.mp4`)} playbackRate={s.vid} trimBefore={s.trim ? Math.round(s.trim * FPS) : undefined} muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          : <Img src={staticFile(`v77/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["برو", "پیتزا", "صفر", "ترک", "شپ", "قرررچ", "مجانی", "بووم", "کمک"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H77Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V77Compositions: React.FC = () => (
  <>
    <Composition id="V77" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v77/mix.wav" }} />
    <Composition id="V77-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
