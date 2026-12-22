"""Subtítulos palabra a palabra (bloques de hasta 3 palabras) en ASS, dentro de la zona segura de Facebook y TikTok.
Uso: python3 motor/subs.py videos/<id> [pantallas_sin_subs]  (por defecto, la última pantalla va sin subs: ahí está la pregunta escrita)
Franja: base del texto en y 1450, ancho máx. x 160–920 (a la derecha van los botones de TikTok)."""
import json, sys, re
from pathlib import Path
proy = Path(sys.argv[1]); _n = len(json.loads((proy / "guion.json").read_text())["pantallas"])
sin = {int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else str(_n - 1)).split(",") if x}
W = [w for w in json.loads((proy / "voz/palabras_final.json").read_text()) if w["pantalla"] not in sin]
# cifras en número (la voz las dice en letra)
CIFRAS = [("mil novecientos sesenta y seis", "1966"), ("setenta y seis", "76"), ("diecisiete", "17"), ("cien", "100")]
def limpio(x): return re.sub(r"[^\wáéíóúñü]", "", x.lower())
i, W2 = 0, []
while i < len(W):
    for frase, num in CIFRAS:
        f = frase.split(); n = len(f)
        if [limpio(w["texto"]) for w in W[i:i+n]] == f and len(W[i:i+n]) == n:
            cola = re.search(r"[.,?!:;]*$", W[i+n-1]["texto"]).group(0)
            W2.append({**W[i], "texto": num + cola, "fin": W[i+n-1]["fin"]}); i += n; break
    else: W2.append(W[i]); i += 1
W = W2
def ts(t): t = max(0, t); return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
bloques, cur = [], []
for i, w in enumerate(W):
    cur.append(w)
    txt = " ".join(x["texto"] for x in cur)
    fin_frase = re.search(r"[.,?!:;»]$", w["texto"])
    sig = W[i + 1] if i + 1 < len(W) else None
    corte = sig is None or sig["pantalla"] != w["pantalla"] or (sig["inicio"] - w["fin"]) > 0.25
    if len(cur) >= 3 or len(txt) >= 16 or fin_frase or corte: bloques.append(cur); cur = []
if cur: bloques.append(cur)
# ---- capa transparente con los subtítulos (este ffmpeg no trae libass) ----
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter
FPS = 30; Y0 = 1250; ALTO = 240; BASE = 200          # franja y 1250–1490; base del texto en y 1450
FUENTE = Path(__file__).resolve().parent / "fonts/Inter.ttf"
def fuente(px):
    f = ImageFont.truetype(str(FUENTE), px)
    try: f.set_variation_by_axes([32, 800])
    except Exception: pass
    return f
tramos = []
for k, b in enumerate(bloques):
    a = b[0]["inicio"]; nxt = bloques[k + 1][0]["inicio"] if k + 1 < len(bloques) else b[-1]["fin"] + 0.3
    tramos.append((a, min(nxt, b[-1]["fin"] + 0.35), " ".join(x["texto"] for x in b).replace("«", "“").replace("»", "”")))
cache = {}
def lamina(txt, esc):
    key = (txt, esc)
    if key in cache: return cache[key]
    px = 74
    while fuente(px).getlength(txt) > 760 and px > 44: px -= 2
    f = fuente(round(px * esc)); w = f.getlength(txt)
    im = Image.new("RGBA", (1080, ALTO), (0, 0, 0, 0))
    sombra = Image.new("RGBA", (1080, ALTO), (0, 0, 0, 0))
    ImageDraw.Draw(sombra).text((540, BASE + 4), txt, font=f, anchor="ms", fill=(0, 0, 0, 200), stroke_width=8, stroke_fill=(0, 0, 0, 200))
    im = Image.alpha_composite(im, sombra.filter(ImageFilter.GaussianBlur(6)))
    ImageDraw.Draw(im).text((540, BASE), txt, font=f, anchor="ms", fill=(255, 255, 255, 255), stroke_width=4, stroke_fill=(0, 0, 0, 255))
    cache[key] = im.tobytes(); return cache[key]
dur = float(json.loads((proy / "salida/sfx.json").read_text())["dur"])
vacio = bytes(1080 * ALTO * 4)
out = proy / "salida/subs.mov"
pr = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"1080x{ALTO}", "-r", str(FPS), "-i", "-",
                       "-c:v", "qtrle", "-pix_fmt", "argb", str(out)], stdin=subprocess.PIPE)
for n in range(int(dur * FPS) + 1):
    t = n / FPS; act = next((x for x in tramos if x[0] <= t < x[1]), None)
    if not act: pr.stdin.write(vacio); continue
    e = min(1, (t - act[0]) / 0.09); esc = round(0.88 + 0.12 * (1 - (1 - e) ** 2), 2)
    pr.stdin.write(lamina(act[2], esc))
pr.stdin.close(); pr.wait()
print(f"{len(tramos)} bloques → {out} (franja y {Y0}–{Y0+ALTO})")
