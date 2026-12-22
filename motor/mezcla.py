"""Mezcla final: video mudo + voz + música (se agacha bajo la voz) + efectos de sonido.
Uso: python3 motor/mezcla.py videos/<nombre> [desde=0] [dur]
Lee salida/sfx.json (lo deja render.mjs), sfx/<nombre>.mp3 y musica.mp3 del proyecto (si existe)."""
import json, subprocess, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
proy = Path(sys.argv[1]).resolve(); sal = proy / "salida"
info = json.loads((sal / "sfx.json").read_text())
desde = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
dur = float(sys.argv[3]) if len(sys.argv) > 3 else info["dur"] - desde
guion = json.loads((proy / "guion.json").read_text())
voz = proy / "voz/voz_final.wav"; musica = proy / "musica.mp3"
if not musica.exists(): musica = RAIZ / "musica/principal.mp3"   # la canción de la serie
if guion.get("sin_musica"): musica = proy / "_sin_musica_"
if guion.get("musica"): musica = Path(guion["musica"])   # ruta propia de la música (p. ej. la de Saúl en el SANDISK)   # el video se entrega solo con voz y efectos (la música la pone quien lo sube)
MUS_DB = guion.get("musica_db", -26)          # LUFS de la música en las pausas (la voz va a -16); bajo la voz se agacha unos 9 dB más
SFX_PICO = guion.get("sfx_pico_db", -16)       # pico de un efecto con volumen 0.5
import math, re
NIV = RAIZ / "sfx/niveles.json"; niveles = json.loads(NIV.read_text()) if NIV.exists() else {}
def pico(n):
    if n not in niveles:
        r = subprocess.run(["ffmpeg", "-i", str(RAIZ / "sfx" / f"{n}.mp3"), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
        niveles[n] = float(re.search(r"max_volume: (-?[\d.]+)", r.stderr).group(1)); NIV.write_text(json.dumps(niveles, indent=1))
    return niveles[n]
fx = [(n, t - desde, v) for n, t, v in info["sfx"] if desde <= t < desde + dur and (RAIZ / "sfx" / f"{n}.mp3").exists()]
faltan = sorted({n for n, _, _ in info["sfx"] if not (RAIZ / "sfx" / f"{n}.mp3").exists()})
if faltan: print("  faltan efectos:", ", ".join(faltan))
ent = ["-i", str(sal / "video_mudo.mp4"), "-ss", str(desde), "-t", str(dur), "-i", str(voz)]
fc = f"[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2:LRA=7,apad,atrim=0:{dur},asplit=2[v][vs];"
mz = ["[v]"]; k = 2
if musica.exists():
    ini = guion.get("musica_inicio", 0)
    ent += ["-ss", str(ini), "-i", str(musica)]
    fc += (f"[{k}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{dur},loudnorm=I=-18:TP=-2,volume={MUS_DB + 18}dB,"
           f"afade=t=in:st=0:d=0.4,afade=t=out:st={max(0, dur - 1.2)}:d=1.2[m0];[m0][vs]sidechaincompress=threshold=0.015:ratio=6:attack=15:release=350[m];")
    mz.append("[m]"); k += 1
else:
    fc += "[vs]anullsink;"
for i, (n, t, v) in enumerate(fx):
    ent += ["-i", str(RAIZ / "sfx" / f"{n}.mp3")]; ms = max(0, round(t * 1000))
    fc += f"[{k + i}:a]aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st=1.6:d=0.3,adelay={ms}|{ms},volume={SFX_PICO - pico(n) + 20 * math.log10(v / 0.5):.2f}dB[f{i}];"; mz.append(f"[f{i}]")
fc += f"{''.join(mz)}amix=inputs={len(mz)}:normalize=0:duration=first,atrim=0:{dur},alimiter=limit=0.84:level=0[a]"
out = sal / (guion.get("archivo") or (proy.name + ".mp4"))
subprocess.run(["ffmpeg", "-y", "-v", "error", *ent, "-filter_complex", fc, "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", str(dur), str(out)], check=True)
print(f"  listo: {out}  ({len(fx)} efectos{', con música' if musica.exists() else ', sin música'})")
