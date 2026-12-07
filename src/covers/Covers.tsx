// Reel covers (1080×1920) for V54 «ناقوس شب», V55 «بستنی‌فروشی»، V56 «مدرسه»، V57 «مترسک»، V58 «نامه‌رسون»، V59 «دوست غلط‌املایی» and V60 «دردِ مشترک».
// The key art and text sit inside the centre 1080×1440 so the profile grid's 3:4 crop keeps them.
// Render: npx remotion still V54-Cover videos/54-naghus/cover.jpg · npx remotion still V55-Cover videos/55-bastani/cover.jpg
import React from "react";
import { AbsoluteFill, Composition, Img, continueRender, delayRender, staticFile } from "remotion";

const fh = typeof document !== "undefined" ? delayRender("cover fonts") : 0;
if (typeof document !== "undefined") {
  Promise.all([["CovBlack", "fonts/Vazirmatn-Black.ttf"], ["CovLale", "fonts/Lalezar-Regular.ttf"], ["CovBold", "fonts/Vazirmatn-Bold.ttf"]]
    .map(([f, u]) => new FontFace(f, `url('${staticFile(u)}')`).load().then((x) => document.fonts.add(x)))).then(() => continueRender(fh));
}

const W = 1080, H = 1920;
type P = { img: string; ar: number; h: number; fx: number; fy: number; top: string; hook: string; title: string; big?: string; tint: string; label?: [number, number, number, number, string] };

const T: React.FC<{ size: number; color?: string; stroke?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ size, color = "#fff", stroke = 14, children, style }) => (
  <div style={{ fontFamily: "CovBlack", fontSize: size, lineHeight: 1.15, color, direction: "rtl", textAlign: "center", WebkitTextStroke: `${stroke}px #000`, paintOrder: "stroke fill",
    textShadow: "0 8px 22px rgba(0,0,0,0.7)", ...style }}>{children}</div>
);

const Cover: React.FC<P> = ({ img, ar, h, fx, fy, top, hook, title, big, tint, label }) => {
  const w = h * ar;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w));
  const topPx = (H - h) / 2 + (0.5 - fy) * h * 0.3;
  return (
    <AbsoluteFill style={{ background: "#05060a", overflow: "hidden" }}>
      {/* blurred fill for the top / bottom bands */}
      <Img src={staticFile(img)} style={{ position: "absolute", left: -W * 0.6, top: -60, width: W * 2.2, height: H + 120, objectFit: "cover", filter: "blur(38px) brightness(0.45) saturate(1.1)", maxWidth: "none" }} />
      <Img src={staticFile(img)} style={{ position: "absolute", left, top: topPx, width: w, height: h, maxWidth: "none",
        WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 12%, #000 86%, transparent 100%)", maskImage: "linear-gradient(180deg, transparent 0%, #000 12%, #000 86%, transparent 100%)" }} />
      {label && <div style={{ position: "absolute", left: left + label[0] * w, top: topPx + label[1] * h, width: label[2] * w, height: label[3] * h, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: "CovBlack", fontSize: label[3] * h * 0.62, color: "#6a4708", direction: "rtl", textShadow: "0 0 6px rgba(255,220,120,0.9)" }}>{label[4]}</div>}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, ${tint} 100%)` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.8) 92%)" }} />
      {big && <div style={{ position: "absolute", left: 0, width: W, top: 300, display: "flex", justifyContent: "center" }}><T size={300} color="#FF3B30" stroke={22}>{big}</T></div>}
      <div style={{ position: "absolute", left: 40, width: W - 80, top: big ? 640 : 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <T size={64}>{top}</T>
        <T size={118} color="#FF3B30" stroke={18}>{hook}</T>
      </div>
      <div style={{ position: "absolute", left: 40, width: W - 80, bottom: 300, display: "flex", justifyContent: "center" }}>
        <T size={112} stroke={18}>{title}</T>
      </div>
    </AbsoluteFill>
  );
};


// ── Pro cover (V73+): tight hero crop, kicker pill, Lalezar hook with a marker-highlighted phrase, title plate, grain.
type PP = { img: string; fx: number; fy?: number; zoom?: number; kicker: string; hook: string; hl: string; title: string; emoji?: string; accent: string; deep: string };
const grain = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
const CoverPro: React.FC<PP> = ({ img, fx, fy = 0.5, zoom = 1, kicker, hook, hl, title, emoji, accent, deep }) => {
  const h = 1300 * zoom, w = h * 16 / 9;
  const left = Math.min(0, Math.max(W - w, W / 2 - fx * w));
  const imgTop = 400 - (h - 1300) * fy;
  const [a, b] = hook.includes(hl) ? [hook.slice(0, hook.indexOf(hl)), hook.slice(hook.indexOf(hl) + hl.length)] : [hook, ""];
  const sh = "0 4px 0 rgba(0,0,0,0.35), 0 10px 30px rgba(0,0,0,0.55)";
  return (
    <AbsoluteFill style={{ background: deep, overflow: "hidden" }}>
      <Img src={staticFile(img)} style={{ position: "absolute", left, top: imgTop, width: w, height: h, maxWidth: "none", filter: "contrast(1.08) saturate(1.18)",
        WebkitMaskImage: "linear-gradient(180deg, #000 82%, transparent 100%)", maskImage: "linear-gradient(180deg, #000 82%, transparent 100%)" }} />
      {/* top: solid colour melting into the picture */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${deep} 0%, ${deep} ${(imgTop / H) * 100 + 2}%, ${deep}cc ${(imgTop / H) * 100 + 9}%, ${deep}00 ${(imgTop / H) * 100 + 22}%)` }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 40% at 50% 12%, ${accent}38 0%, ${accent}00 70%)` }} />
      {/* bottom plate fade + vignette */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 78%, rgba(0,0,0,0.92) 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 58%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)" }} />
      <AbsoluteFill style={{ backgroundImage: grain, opacity: 0.35, mixBlendMode: "overlay" }} />
      {/* text block inside the 3:4 grid-safe zone (y 240‥1680) */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 262, display: "flex", flexDirection: "column", alignItems: "center", direction: "rtl" }}>
        <div style={{ fontFamily: "CovBold", fontSize: 44, color: deep, background: accent, padding: "10px 34px 14px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.35)" }}>{kicker}</div>
        <div style={{ fontFamily: "CovLale", fontSize: 132, lineHeight: 1.22, color: "#fff", textAlign: "center", marginTop: 26, textShadow: sh }}>
          {a}<span style={{ display: "inline-block", color: deep, background: accent, padding: "0 22px 6px", margin: "0 6px", borderRadius: 18, transform: "rotate(-2.5deg)", textShadow: "none", boxShadow: "0 10px 26px rgba(0,0,0,0.45)" }}>{hl}</span>{b}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 268, display: "flex", flexDirection: "column", alignItems: "center", direction: "rtl" }}>
        <div style={{ fontFamily: "CovLale", fontSize: 120, color: "#fff", lineHeight: 1.1, textShadow: sh, display: "flex", alignItems: "center", gap: 22 }}>
          <span>{title}</span>{emoji && <span style={{ fontSize: 92 }}>{emoji}</span>}
        </div>
        <div style={{ width: 170, height: 10, borderRadius: 5, background: accent, marginTop: 10, boxShadow: `0 0 24px ${accent}aa` }} />
      </div>
    </AbsoluteFill>
  );
};

export const CoversCompositions: React.FC = () => (
  <>
    <Composition id="V54-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "covers/v54-watcher.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.45, top: "اگه نگهبان ببینه…", hook: "تکون نخور!", title: "ناقوسِ شب", tint: "rgba(4,8,24,0.85)" }} />
    <Composition id="V55-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "covers/v55-truck.jpg", ar: 2576 / 1438, h: 1250, fx: 0.47, fy: 0.5, big: "۶۰", top: "ثانیه وقت داری…", hook: "سمتش ندو!", title: "بستنی‌فروشیِ شب", tint: "rgba(20,4,18,0.85)" }} />
    <Composition id="V56-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v56/img/17.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.42, big: "۱۰۰", top: "ساله زنگ نخورده…", hook: "توی راهرو نرو!", title: "مدرسه‌ی بی‌انتها", tint: "rgba(30,4,8,0.85)" }} />
    <Composition id="V57-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v57/img/17.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.45, big: "۲۱", top: "اگه بشمره…", hook: "یکی رو می‌بره!", title: "مترسکِ روستا", tint: "rgba(4,10,28,0.85)" }} />
    <Composition id="V58-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v58/img/14.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.5, top: "اگه پاکتِ سیاه اومد…", hook: "صندوق نذار!", title: "نامه‌رسونِ شب", tint: "rgba(4,6,20,0.85)" }} />
    <Composition id="V59-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v59/img/01.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.42, big: "حافز؟", top: "اگه غلط بنویسی…", hook: "غیبش می‌زنه!", title: "دوست غلط‌املایی", tint: "rgba(30,14,4,0.8)" }} />
    <Composition id="V60-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v60/img/20.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: 0.25, big: "آخ!", top: "اگه خواهرت زمین بخوره…", hook: "تو حسش می‌کنی!", title: "دردِ مشترک", tint: "rgba(4,14,30,0.8)" }} />
    <Composition id="V61-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v61/img/15.jpg", ar: 16 / 9, h: 1250, fx: 0.42, fy: -0.2, big: "۱۰", top: "فقط ۱۰ بار می‌تونی بگی…", hook: "ببخشید!", title: "ببخشیدِ آخر", tint: "rgba(4,10,24,0.85)" }} />
    <Composition id="V62-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v62/img/04c.jpg", ar: 16 / 9, h: 1250, fx: 0.42, fy: 0.45, big: "پاپ!", top: "هر اسمی بهش بدی…", hook: "همون می‌شه!", title: "فحشِ واقعی", tint: "rgba(30,6,24,0.8)" }} />
    <Composition id="V63-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v63/img/10.jpg", ar: 16 / 9, h: 1250, fx: 0.52, fy: 0.45, big: "نه!", top: "سی ساله به همه می‌گه…", hook: "تا امروز!", title: "قانونِ سلطانی", tint: "rgba(30,10,4,0.82)" }} />
    <Composition id="V65-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v65/img/27.jpg", ar: 16 / 9, h: 1250, fx: 0.62, fy: 0.45, top: "هیچ‌کس هیچ‌وقت بهش نگفته بود…", hook: "«مواظب باش»", title: "روزت مبارک مامان 💛", tint: "rgba(30,18,4,0.8)" }} />
    <Composition id="V64-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v64/img/01.jpg", ar: 16 / 9, h: 1250, fx: 0.72, fy: 0.45, top: "از هر چیزی رد می‌شد…", hook: "ولی چرا؟ 👻", title: "پسری که رد می‌شد", tint: "rgba(4,14,26,0.82)" }} />
    <Composition id="V66-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v66/img/28.jpg", ar: 16 / 9, h: 1250, fx: 0.55, fy: -0.25, top: "سپرِ مامانم داشت خاموش می‌شد…", hook: "۱۰ دقیقه وقت داشتم!", title: "مواظب باش ۲ 💛", tint: "rgba(30,18,4,0.8)" }} />
    <Composition id="V67-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v67/img/22.jpg", ar: 16 / 9, h: 1250, fx: 0.45, fy: -0.3, big: "هاپچه!", top: "هر عطسه = یه کم اژدها…", hook: "من الان نُه تا زدم!", title: "۱۰ تا عطسه 🐉", tint: "rgba(6,24,10,0.82)" }} />
    <Composition id="V68-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v68/img/26.jpg", ar: 16 / 9, h: 1250, fx: 0.6, fy: -0.25, top: "قدت = تعدادِ کسایی که دوستت دارن…", hook: "من فقط مامانم رو دارم!", title: "قدِ عشق 📏", tint: "rgba(30,14,4,0.82)" }} />
    <Composition id="V69-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v69/img/01.jpg", ar: 16 / 9, h: 1250, fx: 0.8, fy: -0.25, top: "هیچ‌کس هیچ‌وقت منو برنداشته…", hook: "ولی همه رو نجات دادم!", title: "مدادشمعیِ سفید 🖍️", tint: "rgba(30,20,4,0.8)" }} />
    <Composition id="V70-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v70/img/14.jpg", ar: 16 / 9, h: 1250, fx: 0.62, fy: -0.25, label: [0.5969, 0.0639, 0.2276, 0.0972, "سلام"], top: "بالای سرِ هر کسی یه کلمه بود…", hook: "مالِ اون: «سلام»", title: "یه کلمه 🏷", tint: "rgba(10,14,30,0.8)" }} />
    <Composition id="V71-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v71/img/15.jpg", ar: 16 / 9, h: 1250, fx: 0.5, fy: -0.25, top: "مبلِ ما بیست‌وچند سال خاطره داشت…", hook: "فقط یه شبِ دیگه!", title: "مبل بهارستان 🛋", tint: "rgba(30,18,4,0.8)" }} />
    <Composition id="V72-Cover" component={Cover} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v72/img/17.jpg", ar: 16 / 9, h: 1250, fx: 0.55, fy: -0.25, top: "با یه دست دادن، استعدادت مالِ اون بود…", hook: "قرض نبود… دزدی بود!", title: "ایلیا 🎸", tint: "rgba(20,8,4,0.85)" }} />
    <Composition id="V73-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v73/img/18.jpg", fx: 0.5, kicker: "۱۲ ساله زیرِ پادری منتظرم…", hook: "دزد درست بالای سرم بود… ولی ندید!", hl: "ندید!", title: "کلیدِ یدکی", emoji: "🔑", accent: "#FFC531", deep: "#140c06" }} />
    <Composition id="V74-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v74/img/29.jpg", fx: 0.42, kicker: "مامانم بزرگ‌ترین جتِ دنیاست…", hook: "من فقط یه یدک‌کشِ کوچولوام!", hl: "کوچولوام!", title: "یدک‌کش", emoji: "🚤", accent: "#3FD0FF", deep: "#041427" }} />
    <Composition id="V75-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v75/img/11.jpg", fx: 0.53, zoom: 0.92, kicker: "هر بابایی فقط صد تا جوک داره…", hook: "بابای من فقط ۳ تا جوک مونده!", hl: "۳ تا", title: "صد تا جوک", emoji: "👔", accent: "#9BE33B", deep: "#0d1606" }} />
    <Composition id="V76-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v76/img/31.jpg", fx: 0.6, zoom: 0.92, kicker: "ماشینِ مامان لبِ دره گیر کرد…", hook: "و من برعکس دویدم!", hl: "برعکس", title: "کِشِ مامان", emoji: "🏠", accent: "#FF4A4A", deep: "#1a0707" }} />
    <Composition id="V77-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v77/img/cover.jpg", fx: 0.42, zoom: 0.95, kicker: "هر کی فقط ۳ تا داد داره، کلِ دنیا می‌شنوه…", hook: "سرِ پیتزا حرومش کردم!", hl: "پیتزا", title: "آخرین داد", emoji: "📢", accent: "#FF8A1F", deep: "#160b04" }} />
    <Composition id="V78-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v78/img/cover.jpg", fx: 0.6, zoom: 0.82, kicker: "تو این شهر هیچ‌وقت نباید لباستو دربیاری…", hook: "زیرش یه خرسِ دیگه بود!", hl: "دیگه", title: "لباسِ هالووین", emoji: "🎃", accent: "#FF7A1A", deep: "#06121a" }} />
    <Composition id="V79-Cover" component={CoverPro} durationInFrames={1} fps={30} width={W} height={H}
      defaultProps={{ img: "v79/img/cover.jpg", fx: 0.5, zoom: 0.9, kicker: "فقط پونصد تا قدم داشتم…", hook: "همه‌شو خرج کردم!", hl: "همه‌شو", title: "سه تا قدم", emoji: "👣", accent: "#FFC21A", deep: "#0b1220" }} />
  </>
);
