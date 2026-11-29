# Living stills · find the eyes of stickman characters (white round head, solid black oval eyes) in every image of a
# folder, so the video can blink them and move them (src/lib-live/LiveEyes.tsx). OpenCV only, no GPU.
# Usage: python3 tools/eyes-find.py public/v68s/img src/v68s/eyes.json [--debug out/v68s/eyes-debug]
# Output: { "<img id>": [ { cx, cy, rx, ry, head: "#rrggbb", pair } ] } — all in fractions of the image size.
import sys, os, json, cv2, numpy as np
src, out = sys.argv[1], sys.argv[2]
dbg = sys.argv[sys.argv.index("--debug") + 1] if "--debug" in sys.argv else None
if dbg: os.makedirs(dbg, exist_ok=True)
res = {}
for f in sorted(os.listdir(src)):
    if not f.lower().endswith((".jpg", ".png")): continue
    im = cv2.imread(os.path.join(src, f)); H, W = im.shape[:2]; S = min(W, H)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    dark = (g < 70).astype(np.uint8)
    dark = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))  # fill the white highlight
    n, lab, st, cen = cv2.connectedComponentsWithStats(dark, 8)
    cands = []
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if a < (S * 0.006) ** 2 or a > (S * 0.09) ** 2: continue
        if not (0.7 <= h / max(w, 1) <= 2.6): continue
        comp = (lab[y:y + h, x:x + w] == i).astype(np.uint8)
        cnt, _ = cv2.findContours(comp, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        c = max(cnt, key=cv2.contourArea); hull = cv2.contourArea(cv2.convexHull(c))
        if hull <= 0 or cv2.contourArea(c) / hull < 0.88: continue
        if a / (np.pi * w * h / 4) < 0.78: continue          # ellipse-filled, not a glove or a stroke
        # ring around the blob must be (near) white head
        pad = max(3, int(max(w, h) * 0.45))
        x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
        ring = np.ones((y1 - y0, x1 - x0), np.uint8)
        ring[y - y0 - 1:y - y0 + h + 1, x - x0 - 1:x - x0 + w + 1] = 0
        ring &= (lab[y0:y1, x0:x1] != i).astype(np.uint8)
        px = im[y0:y1, x0:x1][ring > 0]
        if len(px) < 10: continue
        bright = (cv2.cvtColor(px.reshape(-1, 1, 3), cv2.COLOR_BGR2GRAY).ravel() > 200).mean()
        if bright < 0.72: continue
        med = np.median(px[(px.sum(1) > 600)], axis=0) if (px.sum(1) > 600).any() else np.array([255, 255, 255])
        cands.append(dict(x=x, y=y, w=w, h=h, cx=x + w / 2, cy=y + h / 2, head="#%02x%02x%02x" % (int(med[2]), int(med[1]), int(med[0])), bright=bright))
    # pairs: similar size, similar height, horizontal gap 1–6 eye widths
    used, eyes, pid = set(), [], 0
    order = sorted(range(len(cands)), key=lambda k: cands[k]["cx"])
    for a_ in order:
        if a_ in used: continue
        A = cands[a_]; best = None
        for b_ in order:
            if b_ == a_ or b_ in used: continue
            B = cands[b_]
            if B["cx"] <= A["cx"]: continue
            dx, dy = B["cx"] - A["cx"], abs(B["cy"] - A["cy"])
            if not (0.9 * A["w"] < dx < 6 * max(A["w"], B["w"])) or dy > max(0.6 * max(A["h"], B["h"]), 0.45 * dx): continue
            if not (0.55 < B["h"] / A["h"] < 1.8): continue
            if best is None or dx < best[0]: best = (dx, b_)
        grp = [a_] + ([best[1]] if best else [])
        if not best and A["bright"] < 0.9: continue           # lone eyes only when the ring is clearly a white face
        for k in grp:
            used.add(k); C = cands[k]
            eyes.append(dict(cx=round(C["cx"] / W, 5), cy=round(C["cy"] / H, 5), rx=round(C["w"] / 2 / W, 5), ry=round(C["h"] / 2 / H, 5), head=C["head"], pair=pid))
        pid += 1
    res[os.path.splitext(f)[0]] = eyes
    if dbg:
        d = im.copy()
        for e in eyes:
            cv2.ellipse(d, (int(e["cx"] * W), int(e["cy"] * H)), (int(e["rx"] * W) + 4, int(e["ry"] * H) + 4), 0, 0, 360, (0, 0, 255) if e["pair"] % 2 else (0, 200, 0), 3)
        cv2.imwrite(os.path.join(dbg, f.rsplit(".", 1)[0] + ".jpg"), cv2.resize(d, (W // 3, H // 3)))
json.dump(res, open(out, "w"), indent=0)
print(out, sum(len(v) for v in res.values()), "eyes in", len(res), "images")
