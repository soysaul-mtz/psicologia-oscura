"""Arma el video final: une las 3 partes, mezcla sonido, pone subtítulos y el color rojo → azul, y lo copia a la carpeta de entrega.
Uso: python3 motor/final.py videos/<id>   (normalmente: ./v final <id>)
El cambio de color va de la pantalla "color_desde" a la "color_hasta" del guion (por defecto: del 55 % al 85 % del video)."""
import json, os, shutil, subprocess, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
proy = Path(sys.argv[1]).resolve(); sal = proy / "salida"; g = json.loads((proy / "guion.json").read_text())
W = json.loads((proy / "voz/palabras_final.json").read_text())
def corre(*c): subprocess.run([str(x) for x in c], check=True)
for n in (1, 2, 3):
    if not (sal / f"parte_{n}.mp4").exists(): sys.exit(f"Falta la parte {n}: ./v parte {proy.name} {n}")
(sal / "partes.txt").write_text("".join(f"file 'parte_{n}.mp4'\n" for n in (1, 2, 3)))
corre("ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", sal / "partes.txt", "-c", "copy", sal / "video_mudo.mp4")
corre("node", RAIZ / "render.mjs", proy, "--portada")
corre(sys.executable, RAIZ / "motor/mezcla.py", proy)
corre(sys.executable, RAIZ / "motor/subs.py", proy)
dur = W[-1]["fin"]
ini = lambda p: next(w["inicio"] for w in W if w["pantalla"] == p)
a = ini(g["color_desde"]) if "color_desde" in g else dur * .55
b = ini(g["color_hasta"]) if "color_hasta" in g else dur * .85
mez = sal / (g.get("archivo") or (proy.name + ".mp4")); fin = sal / f"{proy.name}_final.mp4"
corre("zsh", RAIZ / "motor/color_rojo_azul.sh", mez, fin, f"{a:.2f}", f"{b:.2f}", sal / "subs.mov")
corre("ffmpeg", "-y", "-v", "error", "-i", fin, "-vf", "fps=1/2.5,scale=216:-1,tile=5x4", "-frames:v", "1", sal / "hoja_final.jpg")
cfg = json.loads((RAIZ / "config.json").read_text()) if (RAIZ / "config.json").exists() else {}
dest = Path(os.path.expanduser(cfg.get("entrega", "~/Movies/Psicologia oscura"))); dest.mkdir(parents=True, exist_ok=True)
nombre = f"{g.get('orden', '')} - {g['titulo']}".strip(" -").replace("/", "-").replace("?", "").replace("¿", "") + ".mp4"
shutil.copy2(fin, dest / nombre); shutil.copy2(sal / "portada.png", dest / nombre.replace(".mp4", " - portada.png"))
(dest / nombre.replace(".mp4", " - texto.txt")).write_text(g.get("copy", ""))
print(f"listo: {dest / nombre}\n  color de {a:.1f} s a {b:.1f} s · revisa salida/hoja_final.jpg")
