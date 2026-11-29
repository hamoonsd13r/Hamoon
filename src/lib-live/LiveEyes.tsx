// Living stills · blinking and glancing eyes on a still image (stickman style: solid black oval eyes on a white head).
// The eyes come from tools/eyes-find.py ({ cx, cy, rx, ry, head, pair } in fractions of the image). Each eye is covered
// with its head colour, then redrawn from the same image, masked to the eye, so it can glance (move a few px) and blink
// (squash to a line). Every pair blinks and glances together on its own deterministic, natural, irregular rhythm.
// Use inside the box that holds the full image (width vw × height vh px, the camera moves that box):
//   <LiveEyes src={staticFile("v68s/img/03.jpg")} eyes={EYES["03"]} vw={vw} vh={vh} t={globalSeconds} seed="03" />
import React from "react";
import { Img } from "remotion";

export type Eye = { cx: number; cy: number; rx: number; ry: number; head: string; pair: number };

const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rnd = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x ^= x + Math.imul(x ^ (x >>> 7), 61 | x); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

/** eyelid openness 1 → 0.08 → 1 around each blink; blinks every 2.4–5.4 s, sometimes a double blink */
const lid = (t: number, key: string) => {
  const r = rnd(hash("b" + key)); let at = 0.3 + r() * 2.2;
  while (at < t + 1) {
    const d = t - at;
    if (d >= 0 && d < 0.2) return d < 0.07 ? 1 - (d / 0.07) * 0.92 : 0.08 + ((d - 0.07) / 0.13) * 0.92;
    if (r() < 0.18) { const d2 = t - (at + 0.32); if (d2 >= 0 && d2 < 0.2) return d2 < 0.07 ? 1 - (d2 / 0.07) * 0.92 : 0.08 + ((d2 - 0.07) / 0.13) * 0.92; }
    at += 2.4 + r() * 3.0;
  }
  return 1;
};
/** gaze offset in eye-radius units: holds, then darts (0.1 s) to a new spot every 1.2–3.4 s */
const gaze = (t: number, key: string) => {
  const r = rnd(hash("g" + key)); let at = 0, gx = 0, gy = 0, px = 0, py = 0;
  while (true) {
    const next = at + 1.2 + r() * 2.2, nx = r() < 0.35 ? 0 : (r() - 0.5) * 0.55, ny = (r() - 0.5) * 0.22;
    if (t < next) { const k = Math.min(1, Math.max(0, (t - at) / 0.1)); const e = k * k * (3 - 2 * k); return [px + (gx - px) * e, py + (gy - py) * e]; }
    px = gx; py = gy; gx = nx; gy = ny; at = next;
  }
};

export const LiveEyes: React.FC<{ src: string; eyes?: Eye[]; vw: number; vh: number; t: number; seed: string }> = ({ src, eyes, vw, vh, t, seed }) => {
  if (!eyes?.length) return null;
  return (
    <>
      {eyes.map((e, i) => {
        const key = seed + ":" + e.pair, s = lid(t, key), [gx, gy] = gaze(t, key);
        const ex = e.cx * vw, ey = e.cy * vh, rx = e.rx * vw, ry = e.ry * vh;
        const C = 1.42, M = 1.08;                                   // cover (solid to 1.14 eye radii, feathered to 1.42) / mask radius
        const bx = ex - rx * 1.6, by = ey - ry * 1.6, bw = rx * 3.2, bh = ry * 3.2;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: ex - rx * C, top: ey - ry * C, width: 2 * rx * C, height: 2 * ry * C,
              background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${e.head} 0%, ${e.head} 80%, ${e.head}00 100%)` }} />
            <div style={{ position: "absolute", left: bx, top: by, width: bw, height: bh, overflow: "hidden",
              transform: `translate(${gx * rx}px, ${gy * ry}px) scaleY(${s})`, transformOrigin: "50% 50%",
              WebkitMaskImage: `radial-gradient(ellipse ${rx * M}px ${ry * M}px at 50% 50%, #000 92%, transparent 100%)`,
              maskImage: `radial-gradient(ellipse ${rx * M}px ${ry * M}px at 50% 50%, #000 92%, transparent 100%)` }}>
              <Img src={src} style={{ position: "absolute", left: -bx, top: -by, width: vw, height: vh, maxWidth: "none", maxHeight: "none" }} />
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};
