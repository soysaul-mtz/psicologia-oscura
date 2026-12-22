"""Hoja de contacto de una parte: cada cuadro con su segundo y lo que dice la voz en ese momento.
Uso: python3 motor/hoja.py videos/<id> <parte|todo>   → salida/hoja_p<parte>.jpg"""
import json, sys, glob, os
from PIL import Image, ImageDraw, ImageFont
proy, k = sys.argv[1], sys.argv[2]; d = f"{proy}/salida/cuadros_p{k}"
W = json.load(open(f"{proy}/voz/palabras_final.json")); fs = sorted(glob.glob(d + "/*.jpg"))
try: fu = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 20); fc = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 15)
except Exception: fu = fc = ImageFont.load_default()
cols = min(8, max(4, len(fs))) if len(fs) <= 16 else 8; w, h, pie = 250, 444, 44; filas = (len(fs) + cols - 1) // cols
hoja = Image.new("RGB", (cols * (w + 4), filas * (h + pie + 4)), (58, 58, 58)); dr = ImageDraw.Draw(hoja)
for i, f in enumerate(fs):
    t = float(os.path.basename(f)[:-4]); x, y = (i % cols) * (w + 4), (i // cols) * (h + pie + 4)
    hoja.paste(Image.open(f).resize((w, h)), (x, y))
    dice = " ".join(p["texto"] for p in W if t - .25 <= p["inicio"] <= t + .9)[:34]
    dr.rectangle([x, y + h, x + w, y + h + pie], fill=(20, 20, 20)); dr.text((x + 5, y + h + 2), f"{t:.1f} s", fill=(255, 225, 0), font=fu); dr.text((x + 5, y + h + 24), dice, fill=(220, 220, 220), font=fc)
out = f"{proy}/salida/hoja_p{k}.jpg"; hoja.save(out, quality=84); print(out)
