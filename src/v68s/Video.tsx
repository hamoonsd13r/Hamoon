// V68S · vertical YouTube Short of V68 (same narration and mix, the user's 9:16 stills in public/v68s/img; x1 = 01).
// V68 · «قدت به اندازه‌ی کساییه که دوستت دارن» — Persian version (with the creator's permission, credit in the caption) of
// VoidCast's "Your Height Is How Many People Love You" (Max Mega → ماکان مگا). Built from the user's 30 stills (uploads/v68 →
// public/v68/img; x1 = an extra take; the «OOF!» lettering in 18 removed) on the user's ElevenLabs narration (Mark →
// tools/v68-voice.py → public/v68/vo.wav + src/v68/vo.json). Captions sit low.
import React from "react";
import { AbsoluteFill, Composition, Html5Audio, Img, Sequence, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import vo from "./vo.json";
import EYES from "./eyes.json";
import { LiveEyes, type Eye } from "../lib-live/LiveEyes";

const FPS = 30;
type VO = { total: number; segs: { n: number; start: number; end: number; text: string }[]; words: { w: string; s: number; e: number; line: number }[] };
const V = vo as VO;
export const bare = (x: string) => x.replace(/[ً-ْٰ]/g, "").replace(/[،.؟!?:؛«»…]/g, "");
export const S = (n: number) => V.segs.find((s) => s.n === n)!.start;
export const E = (n: number) => V.segs.find((s) => s.n === n)!.end;
export const wd = (l: number, w: string, occ = 1) => {
  const ws = V.words.filter((x) => x.line === l);
  const h = ws.filter((x) => bare(x.w) === w)[occ - 1] ?? ws.filter((x) => bare(x.w).includes(w))[occ - 1];
  if (!h) throw new Error("v68 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v68 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H68SBlack", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(49) + 2.2).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red">>;
const RAW: [string, number, O?][] = [
  ["01", 0, { z: [1.0, 1.1], f: [0.5, 0.5] }],                                      // L1 height = how many love you
  ["01", cut(S(2)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                            // L2 everyone starts cat-sized
  ["x1", cut(wd(2, "هر")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                    //    each love adds a centimetre
  ["02", cut(S(3)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L3 babies; grandma comes, pop!
  ["03", cut(S(4)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                             // L4 pop stars taller than mountains
  ["04", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L5 Valentine's Day
  ["04", cut(wd(5, "اتوبوس‌ها")), { z: [1.12, 1.22], f: [0.5, 0.42] }],            //    buses pop like popcorn
  ["05", cut(S(6)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L6 aunt Rose and the clock tower
  ["06", cut(S(7)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L7 the chef burns a cake
  ["06", cut(S(8)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L8 shrank into his oven mitt
  ["07", cut(S(9)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L9 just me and mom, new here
  ["07", cut(S(10)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L10 only mom loves me
  ["08", cut(S(11)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L11 I ride in her bag
  ["09", cut(S(12)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L12 «one person is plenty»
  ["10", cut(S(13)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L13 I notice everything
  ["10", cut(wd(13, "واسه")), { z: [1.12, 1.22], f: [0.5, 0.42] }],                //    so I notice
  ["15", cut(S(14)), { z: [1.15, 1.0], f: [0.5, 0.5] }],                           // L14 Makan Mega
  ["11", cut(S(15)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                         // L15 live every night, smiling
  ["12", cut(S(16)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L16 flicks cars off camera
  ["12", cut(S(17)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L17 mean to the small
  ["13", cut(S(18)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L18 bought our street
  ["13", cut(S(19)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L19 one toman for us
  ["14", cut(S(20)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L20 mom tears it up
  ["15", cut(S(21)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L21 Friday, live from our street
  ["15", cut(S(22)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L22 «Makan-land starts now!»
  ["16", cut(S(23)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L23 the foot over our house
  ["16", cut(S(24)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L24 mom inside, looking for the blanket
  ["17", cut(S(25)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L25 «stop!» nobody heard
  ["17", cut(wd(25, "دستم")), { z: [1.12, 1.22], f: [0.5, 0.42] }],                  //    couldn't reach the doorknob
  ["18", cut(S(26)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L26 Captain Bahareh grabs his ankle
  ["18", cut(S(27)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L27 kicked into the bakery
  ["19", cut(S(28)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L28 applause signs
  ["20", cut(S(29)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L29 I looked at the camera
  ["20", cut(S(30)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                            // L30 unless he's on TV
  ["21", cut(S(31)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L31 ran in front of the lens, jumped
  ["22", cut(S(32)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L32 climbed, «my mom's in there!»
  ["23", cut(S(33)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L33 shook his leg, grabbed his sock
  ["24", cut(S(34)), { z: [1.0, 1.12], f: [0.5, 0.5] }],                          // L34 my shirt got tight
  ["24", cut(S(35)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L35 I was growing
  ["25", cut(S(36)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L36 a billion people watching
  ["26", cut(S(37)), { z: [1.15, 1.0], f: [0.5, 0.5] }],                          // L37 taller than the clock tower
  ["26", cut(S(38)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                            // L38 his smile dropped
  ["25", cut(S(39)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L39 live in every home
  ["16", cut(S(40)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L40 he shrank, but the foot fell
  ["27", cut(S(41)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L41 dove under, caught it — boom!
  ["27", cut(S(42)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L42 one centimetre from the chimney
  ["28", cut(S(43)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L43 mom hugs my shoe
  ["29", cut(S(44)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L44 something tugged my lace
  ["29", cut(S(45)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                           // L45 Makan, cat-sized, crying
  ["29", cut(S(46)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                            // L46 never loved up close
  ["30", cut(S(47)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L47 I hugged him
  ["30", cut(S(48)), { z: [1.12, 1.22], f: [0.5, 0.42] }],                          // L48 one centimetre
  ["30", cut(S(49)), { z: [1.2, 1.0], f: [0.5, 0.5] }],                            // L49 mine
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(3, "پاپ"), amp: 6 }, { t: wd(5, "می‌ترکن"), amp: 6 }, { t: wd(27, "لگد"), amp: 10 },
  { t: wd(31, "پریدم"), amp: 5 }, { t: S(35), amp: 4, flash: true }, { t: wd(41, "بوم"), amp: 14, flash: true },
];
const shakeAt = (t: number) => {
  let x = 0, y = 0;
  for (const h of HITS) { const d = t - h.t; if (d < 0 || d > 0.6) continue; const k = h.amp * Math.exp(-d * 7); x += k * Math.sin(d * 83); y += k * Math.cos(d * 61); }
  return [x, y];
};
const flashAt = (t: number) => Math.max(0, ...HITS.filter((h) => h.flash).map((h) => { const d = t - h.t; return d < 0 || d > 0.25 ? 0 : 0.5 * (1 - d / 0.25); }));

const W = 1080, H = 1920;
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
        <Img src={staticFile(`v68s/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />
        <LiveEyes src={staticFile(`v68s/img/${s.img}.jpg`)} eyes={(EYES as Record<string, Eye[]>)[s.img]} vw={vw} vh={vh} t={s.at + f / FPS} seed={s.img} />
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["گربه", "گربه‌ن.", "ماکان", "مگا", "پاپ", "وایسا", "مامانم", "بوم", "دوستت", "سانت", "کافیه", "مالِ"]);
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
    <div style={{ position: "absolute", left: 0, width: W, top: H * 0.83, display: "flex", justifyContent: "center" }}>
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H68SBlack", fontSize: 96, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V68SCompositions: React.FC = () => (
  <>
    <Composition id="V68S" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v68/mix.wav" }} />
    <Composition id="V68S-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
