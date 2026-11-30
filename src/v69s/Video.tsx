// V69S · vertical YouTube Short of V69 (same narration and mix, the user's 9:16 stills in public/v69s/img).
// V69 · «مدادشمعیِ سفید» — Persian version (with the creator's permission, credit in the caption) of SloppyJoe's
// "The White Crayon" (Mia → مینا). Built from the user's stills (uploads/v69 → public/v69/img; x20/x22 = off-model takes,
// unused) on the user's ElevenLabs narration (Mark → tools/v69-voice.py → public/v69/vo.wav + src/v69/vo.json). The message
// «ما هنوز تموم نشدیم.» is written in code into the blank space of the watercolour sheet (image 25, dec "msg"). Captions sit low.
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
  if (!h) throw new Error("v69 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v69 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H69SBlack", "fonts/Vazirmatn-Black.ttf"], ["Lale69S", "fonts/Lalezar-Regular.ttf"], ["Naskh69S", "fonts/NotoNaskhArabic.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · sign: draw «زنگِ مدرسه» on the blank board (image 22) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; dec?: "msg" | "msg2" };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(50) + 2.0).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "dec">>;
const RAW: [string, number, O?][] = [
  ["01", 0, { z: [1.0, 1.1], f: [0.5, 0.5] }],                                     // L1 I'm the white crayon
  ["02", cut(S(2)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L2 a box of sixty on a shelf
  ["03", cut(S(3)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L3 red, a stub
  ["04", cut(S(4)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L4 blue skies, yellow suns
  ["05", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L5 orange and pink, 400 flowers
  ["06", cut(S(6)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L6 white on white paper
  ["07", cut(S(7)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L7 a perfect point
  ["07", cut(S(8)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L8 the loneliest thing
  ["08", cut(S(9)), { z: [1.0, 1.06], f: [0.5, 0.5] }],                            // L9 the worst part
  ["08", cut(S(10)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L10 the sharpener
  ["09", cut(S(11)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L11 into the bin, ground to dust
  ["09", cut(S(12)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L12 dull, short, broken
  ["10", cut(S(13)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L13 everyone is terrified
  ["11", cut(S(14)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L14 Thursday, the announcement
  ["11", cut(S(15)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L15 the box went quiet
  ["12", cut(S(16)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L16 shorter than a thumb
  ["13", cut(S(17)), { z: [1.0, 1.2], f: [0.5, 0.5], f2: [0.5, 0.45] }],                           // L17 «a third of us»
  ["14", cut(wd(18, "ولی")), { z: [1.0, 1.08], f: [0.5, 0.5] }],                  //    the plan
  ["14", cut(S(19)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L19 a weird white-crayon plan
  ["15", cut(S(20)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L20 every spring, a trick
  ["06", cut(S(21)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                            // L21 white on white, invisible
  ["15", cut(S(22)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L22 paint over it
  ["15", cut(S(23)), { z: [1.15, 1.0], f: [0.5, 0.5] }],                         // L23 like magic
  ["16", cut(S(24)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L24 that night, I rolled out
  ["17", cut(S(25)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L25 red: «what are you doing?»
  ["18", cut(S(26)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L26 boost me up
  ["19", cut(S(27)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                          // L27 a fresh sheet at Mina's desk
  ["19", cut(S(28)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L28 she likes drawing ghosts
  ["06", cut(S(29)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L29 I started to write
  ["06", cut(S(30)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L30 our handwriting isn't great
  ["21", cut(S(31)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L31 brown held, green kept watch
  ["19", cut(S(32)), { z: [1.15, 1.0], f: [0.5, 0.5] }],                         // L32 all night; still blank
  ["23", cut(S(33)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L33 morning, watercolors
  ["24", cut(S(34)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L34 Mina paints a sky
  ["24", cut(S(35)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L35 right in the middle of the sky
  ["25", cut(wd(35, "چند")), { z: [1.0, 1.06], f: [0.5, 0.42], dec: "msg" }],    //    words appeared
  ["25", cut(S(37)), { z: [1.12, 1.22], f: [0.5, 0.45] , dec: "msg2" }],                          // L37 tiny letters underneath
  ["25", cut(S(38)), { z: [1.12, 1.22], f: [0.5, 0.45] , dec: "msg2" }],                           // L38 sixty tiny drawings
  ["26", cut(S(39)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L39 she stared
  ["26", cut(S(40)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L40 the shelf, the box, the bin
  ["27", cut(wd(40, "دستش")), { z: [1.15, 1.0], f: [0.5, 0.5] }],               //    she raised her hand
  ["27", cut(S(41)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L41 «can we keep them?»
  ["27", cut(S(42)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L42 the class crowded around
  ["02", cut(S(43)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L43 nobody threw anything away
  ["28", cut(S(44)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L44 melted into a rainbow crayon
  ["28", cut(S(45)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L45 the sharpener, silent
  ["07", cut(S(46)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                          // L46 still white, still perfect
  ["29", cut(S(47)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                         // L47 Mina picked me
  ["29", cut(wd(47, "از")), { z: [1.12, 1.22], f: [0.5, 0.45] }],                //    out of all sixty
  ["30", cut(S(48)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L48 a tiny white ghost
  ["30", cut(S(49)), { z: [1.12, 1.22], f: [0.5, 0.45] }],                           // L49 worn down, a little
  ["30", cut(S(50)), { z: [1.1, 1.0], f: [0.5, 0.5] }],                            // L50 the best picture in the room
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: S(10), amp: 6 }, ...V.words.filter((x) => x.line === 12).map((x) => ({ t: x.s, amp: 4 })),
  { t: wd(35, "چند"), amp: 3, flash: true }, { t: S(36), amp: 4 },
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
        <Img src={staticFile(`v69s/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />
        {(s.dec === "msg" || s.dec === "msg2") && (
          // the blank white space in the watercolour sheet (image 25) spans ≈ x 18–82 %, y 25–56 % (vertical take), tilted with the paper
          <div style={{ position: "absolute", left: "19%", width: "62%", top: "27%", height: "28%", display: "flex", alignItems: "center", justifyContent: "center",
            transform: "rotate(-2deg)", direction: "rtl", textAlign: "center", lineHeight: 1.3, flexWrap: "wrap", fontFamily: "Lale69S", fontSize: vh * 0.048, color: "#2a6fb8",
            textShadow: "0 0 2px rgba(42,111,184,0.5), 0 0 14px rgba(120,180,240,0.55)",
            opacity: s.dec === "msg2" ? 1 : clamp01((f / FPS - 0.25) / 0.9), filter: `blur(${s.dec === "msg2" ? 0 : (1 - clamp01((f / FPS - 0.25) / 0.9)) * 6}px)` }}>ما هنوز تموم نشدیم.</div>
        )}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["سفید", "سفیدم", "مدادتراش", "مدادتراشه", "قرمز", "نقشه", "مینا", "سطل", "کوتاه", "شکسته", "کند", "جادو", "رنگین‌کمونیِ", "شصت", "تموم"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H69SBlack", fontSize: 96, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V69SCompositions: React.FC = () => (
  <>
    <Composition id="V69S" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v69/mix.wav" }} />
    <Composition id="V69S-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
