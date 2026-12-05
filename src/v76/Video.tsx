// V76 · «کِشِ مامان» — Persian version (with the creator's permission, credit in the caption) of VoidCast's
// "Go Too Far, You Bounce Back To Mom" (Ortiz → رضایی, Bea → بیتا, Danny Pell → دانیال, block → کوچه). Built from the
// user's 31 stills (uploads/v76/img → public/v76/img) and 10 four-second clips (uploads/v76/clips → public/v76/clip,
// upscaled from 360p) on the ElevenLabs narration (Mard → tools/v76-voice.py). Captions sit low.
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
  if (!h) throw new Error("v76 word " + l + " " + w);
  return h.s;
};

const fh = typeof document !== "undefined" ? delayRender("v76 fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["H76Black", "fonts/Vazirmatn-Black.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

/* ───────── shots: img · at · zoom [a,b] · focus from f to f2 · vid = playbackRate of a 4 s clip (public/v76/clip) */
type Sh = { img: string; at: number; z: [number, number]; f: [number, number]; f2?: [number, number]; red?: boolean; vid?: number };
const cut = (t: number) => +(t - 0.07).toFixed(3);
export const END = +(E(45) + 2.0).toFixed(2);
type O = Partial<Pick<Sh, "z" | "f" | "f2" | "red" | "vid">>;
const RAW: [string, number, O?][] = [
  ["00", 0, { vid: 1.05, z: [1, 1], f: [0.5, 0.5] }],                              // L1 go too far, you bounce back (clip)
  ["01", cut(S(2)), { z: [1.0, 1.15], f: [0.6, 0.6] }],                            // L2 every kid tied to mom by a band
  ["02", cut(wd(2, "برای")), { z: [1.0, 1.1], f: [0.5, 0.5] }],                   //    one block for every year
  ["09", cut(S(3)), { z: [1.0, 1.12], f: [0.55, 0.5] }],                           // L3 one step further…
  ["04", cut(wd(3, "بویینگ")), { z: [1.15, 1.25], f: [0.25, 0.45] }],             //    boing! you fly back
  ["03", cut(S(4)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                             // L4 tight band glows red
  ["04", cut(wd(4, "فقط")), { z: [1.2, 1.3], f: [0.78, 0.45] }],                  //    moms are too heavy
  ["05", cut(S(5)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                            // L5 it snaps at 18
  ["06", cut(S(6)), { z: [1.0, 1.1], f: [0.6, 0.6] }],                             // L6 babies can't leave the yard
  ["07", cut(wd(6, "قایم‌باشک")), { z: [1.0, 1.08], f: [0.4, 0.5] }],            //    hide and seek, five minutes
  ["07", cut(S(7)), { z: [1.35, 1.45], f: [0.25, 0.45] }],                         // L7 the Rezaei family, seven kids
  ["08", cut(S(8)), { vid: 0.85, z: [1, 1], f: [0.5, 0.5] }],                      // L8 the ice-cream truck, mom in her lawn chair (clip)
  ["08e", cut(S(8)) + 4.6, { z: [1.1, 1.2], f: [0.3, 0.55] }],                    //    dragged down the street
  ["09", cut(S(9)), { z: [1.25, 1.4], f: [0.62, 0.4] }],                           // L9 I'm 11, 312 times
  ["10", cut(S(10)), { z: [1.0, 1.1], f: [0.6, 0.45] }],                           // L10 the water tower
  ["11", cut(S(11)), { vid: 0.88, z: [1, 1], f: [0.5, 0.5] }],                     // L11 touch it, boing, laundry basket (clip)
  ["11e", cut(S(11)) + 4.5, { z: [1.0, 1.1], f: [0.6, 0.5] }],                    // L12 «hi honey», keeps folding
  ["12", cut(S(13)), { z: [1.0, 1.12], f: [0.55, 0.55] }],                         // L13 when mom gets scared, two tugs
  ["13", cut(S(14)), { z: [1.0, 1.1], f: [0.6, 0.5] }],                            // L14 Bita only gets to the bakery
  ["14", cut(S(15)), { z: [1.0, 1.1], f: [0.4, 0.5] }],                            // L15 «what's past the tower?»
  ["15", cut(S(16)), { z: [1.0, 1.05], f: [0.5, 0.5] }],                           // L16 grandma calls the second mom gets upset
  ["15", cut(S(16)) + 3.4, { z: [1.4, 1.5], f: [0.78, 0.45] }],                    //    she just knows things
  ["16", cut(S(17)), { z: [1.0, 1.1], f: [0.6, 0.5] }],                            // L17 one Saturday, a storm
  ["17", cut(S(18)), { z: [1.15, 1.3], f: [0.72, 0.6] }],                          // L18 the old gorge bridge
  ["18", cut(S(19)), { vid: 0.8, z: [1, 1], f: [0.5, 0.5] }],                      // L19-20 crack! the car slides to the edge (clip)
  ["19", cut(wd(20, "کشم")), { z: [1.0, 1.1], f: [0.4, 0.5] }],                  //    my band tugged twice, hard
  ["18e", cut(S(21)), { z: [1.2, 1.35], f: [0.6, 0.6] }],                          // L21 one wheel off, then two
  ["20", cut(S(22)), { z: [1.0, 1.1], f: [0.6, 0.5] }],                            // L22 fire trucks stuck on the far side
  ["21", cut(S(23)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                            // L23 door jammed, the car tipped
  ["22", cut(S(24)), { vid: 1.25, z: [1, 1], f: [0.5, 0.5] }],                     // L24 ropes fall short (clip)
  ["23", cut(S(25)), { z: [1.0, 1.12], f: [0.45, 0.45] }],                         // L25 she waved so we wouldn't be scared
  ["24", cut(S(26)), { z: [1.0, 1.1], f: [0.6, 0.45] }],                           // L26 «Mommy!»
  ["25", cut(S(27)), { z: [1.0, 1.06], f: [0.5, 0.5] }],                           // L27 Danial
  ["25", cut(S(28)), { z: [1.3, 1.4], f: [0.35, 0.4] }],                           // L28 grabbed the monkey bars
  ["26", cut(S(29)), { vid: 1.0, z: [1, 1], f: [0.5, 0.5] }],                      // L29 his mom flew out of the salon (clip)
  ["26e", cut(S(29)) + 3.95, { z: [1.2, 1.3], f: [0.5, 0.45] }],                  //    still won't talk about it
  ["01", cut(S(30)), { z: [1.3, 1.45], f: [0.6, 0.6] }],                           // L30 if a kid won't let go, mom comes
  ["27", cut(S(31)), { z: [1.0, 1.15], f: [0.5, 0.4] }],                           // L31 so I ran. the wrong way
  ["28", cut(S(32)), { z: [1.0, 1.08], f: [0.5, 0.5] }],                           // L32 «Bita, hug the bakery sign!»
  ["28", cut(S(33)), { z: [1.3, 1.4], f: [0.68, 0.5] }],                           // L33 five blocks, eight, nine
  ["29", cut(wd(33, "پشت")), { z: [1.0, 1.1], f: [0.55, 0.5] }],                 //    Bita grabbed the sign
  ["30", cut(S(34)), { vid: 0.92, z: [1, 1], f: [0.5, 0.5] }],                     // L34 ten, eleven, the tower (clip)
  ["31", cut(S(35)), { z: [1.0, 1.1], f: [0.6, 0.45] }],                           // L35 tight, red, burning, feet off the ground
  ["21", cut(wd(35, "ولی")), { z: [1.25, 1.35], f: [0.45, 0.45] }],               //    but the car door held her
  ["08e", cut(S(36)), { z: [1.0, 1.1], f: [0.5, 0.5] }],                           // L36 seven Rezaei kids to drag one mom
  ["31", cut(wd(36, "مامان")), { z: [1.3, 1.4], f: [0.15, 0.55] }],             //    she only had two
  ["32", cut(S(37)), { z: [1.0, 1.12], f: [0.5, 0.5] }],                           // L37 fingers slid, one rung, two
  ["18e", cut(wd(37, "ماشین")), { z: [1.3, 1.45], f: [0.6, 0.55] }],             //    creak, the car tipped
  ["33", cut(S(38)), { vid: 0.77, z: [1, 1], f: [0.5, 0.5] }],                      // L38 pop! mom shot out, the car fell (clip)
  ["34", cut(wd(39, "مامان")), { vid: 0.87, z: [1, 1], f: [0.5, 0.5] }],          // L39 over the bakery, the salon, Danial (clip)
  ["35", cut(S(39)) + 5.85, { z: [1.0, 1.12], f: [0.5, 0.55] }],                   //    landed on me. flat.
  ["35", cut(S(40)), { z: [1.35, 1.5], f: [0.72, 0.55] }],                         // L40 something else was pulling
  ["36", cut(S(41)), { z: [1.0, 1.12], f: [0.5, 0.5] }],                           // L41 a second band, old and thin
  ["37", cut(S(42)), { z: [1.0, 1.15], f: [0.5, 0.5], f2: [0.75, 0.45] }],         // L42 past the tower, to the town sign
  ["38", cut(S(43)), { z: [1.0, 1.12], f: [0.4, 0.45] }],                          // L43 grandma hugging the sign, in curlers
  ["05", cut(S(44)), { z: [1.25, 1.35], f: [0.5, 0.35] }],                         // L44 it never snaps at 18
  ["15", cut(wd(44, "واسه")), { z: [1.4, 1.55], f: [0.78, 0.45] }],               //    that's how grandma always knows
  ["39", cut(S(45)), { z: [1.0, 1.12], f: [0.45, 0.45] }],                         // L45 grandma waved. «hi honey»
  ["40", cut(wd(45, "بعد")), { vid: 0.95, z: [1, 1], f: [0.5, 0.5] }],           //    then went home to fold (clip)
];
export const SHOTS = RAW.map(([img, at, o], i) => ({ img, at, to: i + 1 < RAW.length ? RAW[i + 1][1] : END, z: [1, 1.06] as [number, number], f: [0.5, 0.5] as [number, number], ...(o ?? {}) } as Sh & { to: number }));

/* ───────── hits: shake + flash */
export const HITS: { t: number; amp: number; flash?: boolean }[] = [
  { t: wd(3, "بویینگ"), amp: 3 }, { t: wd(19, "ترک"), amp: 5, flash: true }, { t: wd(19, "قرچ"), amp: 4 },
  { t: wd(37, "قیژژ"), amp: 2 }, { t: wd(38, "پاپ"), amp: 6, flash: true }, { t: wd(39, "صاف"), amp: 4 },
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
        {s.vid ? <OffthreadVideo src={staticFile(`v76/clip/${s.img}.mp4`)} playbackRate={s.vid} muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} />
          : <Img src={staticFile(`v76/img/${s.img}.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }} />}
      </div>
      <AbsoluteFill style={{ background: "rgba(14,20,52,1)", opacity: 0.1, mixBlendMode: "soft-light" }} />
      {s.red && <AbsoluteFill style={{ background: "#ff1a1a", opacity: 0.07 + 0.05 * Math.max(0, Math.sin(t * 6)), mixBlendMode: "overlay" }} />}
    </AbsoluteFill>
  );
};

/* ───────── captions (V54 look) */
const RED = new Set(["بویینگ", "قرمز", "ترک", "قرچ", "پاپ", "صاف", "بیگودی"]);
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
      <div style={{ direction: "rtl", textAlign: "center", fontFamily: "H76Black", fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", WebkitTextStroke: "14px #000", paintOrder: "stroke fill",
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
export const V76Compositions: React.FC = () => (
  <>
    <Composition id="V76" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{ audio: "v76/mix.wav" }} />
    <Composition id="V76-Silent" component={Video} durationInFrames={DUR} fps={FPS} width={W} height={H} defaultProps={{}} />
  </>
);
