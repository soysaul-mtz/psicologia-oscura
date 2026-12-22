"""Voz de un video con ElevenLabs + el segundo de cada palabra.
Uso: python3 motor/voz.py videos/<id>   (normalmente: ./v voz <id>)
La voz sale de "voz" en guion.json o de motor/voz_defecto.json. Los nombres difíciles se le mandan como se pronuncian
(motor/pronunciacion.json), pero en palabras.json quedan escritos como en el guion. Si nada cambió, NO vuelve a gastar créditos.
La llave es de cada computadora: variable ELEVENLABS_API_KEY o el Llavero de la Mac (la guarda «sh instalar.sh llave»)."""
import base64, copy, hashlib, json, os, re, subprocess, sys, urllib.request, urllib.error
from pathlib import Path
AQUI = Path(__file__).resolve().parent

def clave():
    if os.environ.get("ELEVENLABS_API_KEY"): return os.environ["ELEVENLABS_API_KEY"].strip()
    for s in ("psicologia-oscura.elevenlabs", "videos-voz-ia.elevenlabs"):
        r = subprocess.run(["security", "find-generic-password", "-s", s, "-w"], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip(): return r.stdout.strip()
    sys.exit("No hay llave de ElevenLabs en esta Mac. Corre: sh instalar.sh llave")

def texto_y_rangos(guion):
    partes, rangos, pos = [], [], 0
    for p in guion["pantallas"]:
        t = " ".join(p.get("voz", "").split())
        if not t: rangos.append(None); continue
        if partes: pos += 1
        rangos.append((pos, pos + len(t))); partes.append(t); pos += len(t)
    return " ".join(partes), rangos

def palabras(alin, rangos):
    chars, ini, fin = alin["characters"], alin["character_start_times_seconds"], alin["character_end_times_seconds"]
    out, actual = [], None
    for i, c in enumerate(chars):
        if c.isspace(): actual = None; continue
        if actual is None:
            pant = next((k for k, r in enumerate(rangos) if r and r[0] <= i < r[1]), None)
            actual = {"texto": "", "inicio": ini[i], "fin": fin[i], "pantalla": pant}; out.append(actual)
        actual["texto"] += c; actual["fin"] = fin[i]
    return out

proy = Path(sys.argv[1]).resolve(); guion = json.loads((proy / "guion.json").read_text())
cfg = guion.get("voz") or json.loads((AQUI / "voz_defecto.json").read_text())
PRON = json.loads((AQUI / "pronunciacion.json").read_text())
def decir(t): return re.sub(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+", lambda m: PRON.get(m.group(0), m.group(0)), t)
g2 = copy.deepcopy(guion)
for p in g2["pantallas"]: p["voz"] = decir(" ".join(p["voz"].split()))
texto, rangos = texto_y_rangos(g2)
originales = [w for p in guion["pantallas"] for w in p["voz"].split()]
huella = hashlib.sha1(json.dumps([texto, cfg["voice_id"], cfg["modelo"], cfg.get("ajustes")], sort_keys=True).encode()).hexdigest()[:12]
d = proy / "voz"; d.mkdir(exist_ok=True); cache = d / f"respuesta_{huella}.json"
if cache.exists(): r = json.loads(cache.read_text()); print("Voz reutilizada (sin gastar créditos).")
else:
    pet = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{cfg['voice_id']}/with-timestamps?output_format=mp3_44100_128", method="POST",
        data=json.dumps({"text": texto, "model_id": cfg["modelo"], "voice_settings": cfg.get("ajustes", {})}).encode(), headers={"xi-api-key": clave(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(pet, timeout=300) as resp: r = json.load(resp)
    except urllib.error.HTTPError as e:
        cuerpo = e.read().decode()[:400]
        if "voice_not_found" in cuerpo or e.code == 404: sys.exit("ElevenLabs no encuentra la voz: agrega «JARVIS MX» (id WSzfGuMdlfyh0sd4viXV) a «Mis voces» en tu cuenta y repite.")
        sys.exit(f"ElevenLabs contestó {e.code}: {cuerpo}")
    cache.write_text(json.dumps(r)); print(f"Voz generada: {len(texto)} caracteres.")
(d / "voz.mp3").write_bytes(base64.b64decode(r["audio_base64"]))
W = palabras(r["alignment"], rangos)
if len(W) != len(originales): sys.exit(f"La voz trae {len(W)} palabras y el guion {len(originales)}: revisa pronunciacion.json")
for w, o in zip(W, originales): w["texto"] = o
(d / "palabras.json").write_text(json.dumps(W, ensure_ascii=False, indent=0))
print(f"{len(W)} palabras, {W[-1]['fin']:.1f} s")
