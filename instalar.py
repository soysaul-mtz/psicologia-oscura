"""Instalador de Psicología oscura (Mac con chip Apple). Todo queda DENTRO de esta carpeta (herramientas/ y .venv/):
no pide contraseña, no instala programas en el sistema, no usa Homebrew. Mismo formato que el Editor Sinergéticos.
Se lanza con:  sh instalar.sh [llave | verificar]
  (sin nada)   instala lo que falte (≈200 MB: ffmpeg, Node y Python; Chrome solo si no hay); se puede repetir
  llave        ventanita para pegar la llave de ElevenLabs (queda en el Llavero; nunca en el chat ni en esta carpeta)
  verificar    revisa todo y dibuja tres cuadros del video de ejemplo (no gasta créditos)
"""
import os, sys, re, shutil, platform, subprocess, tarfile, zipfile, urllib.request

RAIZ = os.path.dirname(os.path.abspath(__file__)); os.chdir(RAIZ)
HB = os.path.join(RAIZ, "herramientas"); BIN = os.path.join(HB, "bin"); os.makedirs(BIN, exist_ok=True)
PYV = os.path.join(RAIZ, ".venv", "bin", "python"); UV = os.path.join(BIN, "uv")
NODE = os.path.join(HB, "node", "bin", "node"); NPM = os.path.join(HB, "node", "lib", "node_modules", "npm", "bin", "npm-cli.js")
LLAVERO = "psicologia-oscura.elevenlabs"; ARGS = sys.argv[1:]
os.environ["PATH"] = os.pathsep.join([BIN, os.path.dirname(NODE), os.environ.get("PATH", "")])
os.environ["UV_PYTHON_INSTALL_DIR"] = os.path.join(HB, "python"); os.environ["PYTHONUTF8"] = "1"
ok = lambda t: print(f"\033[32m✓\033[0m {t}", flush=True)
paso = lambda t: print(f"\n\033[36m▸ {t}\033[0m", flush=True)
aviso = lambda t: print(f"\033[33m⚠ {t}\033[0m", flush=True)
def alto(t): print(f"\033[31m✗ {t}\033[0m", flush=True); sys.exit(1)
def sale(cmd, **k): return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", **k)

def baja(url, destino):
    for intento in (1, 2, 3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "psicologia-oscura"}), timeout=60) as r, open(destino + ".parte", "wb") as f:
                shutil.copyfileobj(r, f, 1 << 20)
            os.replace(destino + ".parte", destino); return destino
        except Exception as e:
            if intento == 3: alto(f"no pude descargar {url} ({e}). Revisa el internet y repite el instalador: sigue donde se quedó.")

def texto(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "psicologia-oscura"}), timeout=30) as r: return r.read().decode()

def saca(archivo, destino, quitar_raiz=False, solo=None):
    os.makedirs(destino, exist_ok=True); base = os.path.realpath(destino)
    es_zip = archivo.endswith(".zip"); A = zipfile.ZipFile(archivo) if es_zip else tarfile.open(archivo)
    for m in (A.infolist() if es_zip else A.getmembers()):
        nombre = m.filename if es_zip else m.name
        if (m.is_dir() if es_zip else not (m.isfile() or m.issym())): continue
        rel = os.path.basename(nombre) if solo else ("/".join(nombre.split("/")[1:]) if quitar_raiz else nombre)
        if not rel or (solo and os.path.basename(nombre) not in solo): continue
        out = os.path.realpath(os.path.join(base, rel))
        if not out.startswith(base + os.sep): continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if not es_zip and m.issym():
            if os.path.lexists(out): os.remove(out)
            os.symlink(m.linkname, out); continue
        with (A.open(m) if es_zip else A.extractfile(m)) as src, open(out, "wb") as f: shutil.copyfileobj(src, f, 1 << 20)
        modo = (m.external_attr >> 16) if es_zip else m.mode
        if modo & 0o111: os.chmod(out, 0o755)
    A.close()

def navegador():
    c = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium"]
    g = os.path.join(HB, "chrome.txt")
    if os.path.exists(g): c.insert(0, open(g).read().strip())
    return next((x for x in c if x and os.path.exists(x)), None)

def hay_llave():
    return bool(os.environ.get("ELEVENLABS_API_KEY")) or sale(["security", "find-generic-password", "-s", LLAVERO, "-w"]).returncode == 0

def llave():
    r = sale(["osascript", "-e", 'text returned of (display dialog "Pega aquí tu llave de ElevenLabs (la API key) y da Aceptar. No se va a ver lo que escribes." default answer "" with hidden answer with title "Psicología oscura" buttons {"Cancelar", "Aceptar"} default button "Aceptar")'])
    k = (r.stdout or "").strip()
    if not k: alto("se canceló o quedó vacía: no se guardó ninguna llave. Repite «sh instalar.sh llave» cuando la tengas copiada.")
    if sale(["security", "add-generic-password", "-U", "-s", LLAVERO, "-a", os.environ.get("USER", "editor"), "-w", k]).returncode: alto("no pude guardarla en el Llavero.")
    ok("llave guardada en el Llavero de la Mac")

def instala():
    if sys.platform != "darwin": alto("Este motor es para Mac con chip Apple.")
    if platform.machine() != "arm64": alto("Esta Mac no tiene chip Apple (M1, M2, M3…): el motor necesita uno.")
    if int(platform.mac_ver()[0].split(".")[0] or 0) < 13: alto("Hace falta macOS 13 o más nuevo.")
    sale(["xattr", "-dr", "com.apple.quarantine", RAIZ])
    libre = shutil.disk_usage(RAIZ).free / 1e9
    if libre < 5: aviso(f"Quedan {libre:.0f} GB libres: se recomiendan 5 o más (cada video en proceso ocupa ~300 MB mientras se arma).")
    D = os.path.join(HB, "descargas"); os.makedirs(D, exist_ok=True)

    paso("1/5 ffmpeg (video y audio, ≈80 MB)")
    if not (os.path.exists(os.path.join(BIN, "ffmpeg")) and os.path.exists(os.path.join(BIN, "ffprobe"))):
        for p in ("ffmpeg", "ffprobe"):
            saca(baja(f"https://ffmpeg.martin-riedl.de/redirect/latest/macos/arm64/release/{p}.zip", os.path.join(D, p + ".zip")), BIN, solo=[p])
            os.chmod(os.path.join(BIN, p), 0o755)
        sale(["xattr", "-dr", "com.apple.quarantine", BIN])
    v = sale([os.path.join(BIN, "ffmpeg"), "-version"]).stdout.split("\n")[0]
    if "version" not in v: alto("ffmpeg no arranca. Repite el instalador.")
    ok(" ".join(v.split()[:3]))

    paso("2/5 Node (motor que dibuja el video, ≈50 MB)")
    if not os.path.exists(NODE):
        m = re.search(r"node-v[0-9.]+-darwin-arm64\.tar\.gz", texto("https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt"))
        if not m: alto("no encontré la descarga de Node. Repite en unos minutos.")
        saca(baja(f"https://nodejs.org/dist/latest-v22.x/{m.group(0)}", os.path.join(D, "node.tar.gz")), os.path.join(HB, "node"), quitar_raiz=True)
    ok("node " + sale([NODE, "-v"]).stdout.strip())
    if not os.path.isdir(os.path.join("node_modules", "puppeteer-core")):
        r = sale([NODE, NPM, "install", "--no-audit", "--no-fund"], cwd=RAIZ)
        if r.returncode: alto("no se pudo instalar el motor de render:\n" + (r.stderr or r.stdout)[-800:])
    ok("motor de render")

    paso("3/5 Python (subtítulos y hojas de revisión, ≈60 MB)")
    if not os.path.exists(PYV) or sale([PYV, "-c", "pass"]).returncode:
        r = sale([UV, "venv", "-q", "--clear", "--python", "3.12", ".venv"])
        if r.returncode: alto("no se pudo crear el entorno de Python:\n" + r.stderr[-800:])
    r = sale([UV, "pip", "install", "-q", "--python", PYV, "-r", "requirements.txt"])
    if r.returncode or sale([PYV, "-c", "import PIL"]).returncode: alto("no se pudieron instalar los paquetes de Python:\n" + (r.stderr or "")[-1200:])
    ok("Python listo")

    paso("4/5 Navegador para dibujar el video")
    c = navegador()
    if not c:   # Mac sin Chrome: uno propio dentro de herramientas/ (≈90 MB)
        r = sale([NODE, os.path.join(os.path.dirname(NPM), "npx-cli.js"), "-y", "@puppeteer/browsers", "install", "chrome-headless-shell@stable", "--path", os.path.join(HB, "chrome")])
        m = re.search(r"chrome-headless-shell@\S+ (.+)", r.stdout or ""); c = m.group(1).strip() if m and os.path.exists(m.group(1).strip()) else None
        if c: sale(["xattr", "-dr", "com.apple.quarantine", os.path.join(HB, "chrome")])
    if not c: alto("no encontré Google Chrome ni pude bajar uno. Instala Google Chrome (google.com/chrome) y repite.")
    open(os.path.join(HB, "chrome.txt"), "w").write(c); ok(os.path.basename(c))

    paso("5/5 Skill de Claude y llave")
    sk = os.path.join(os.environ.get("SKILLS_DIR") or os.path.join(os.path.expanduser("~"), ".claude", "skills"), "psicologia-oscura"); os.makedirs(sk, exist_ok=True)
    open(os.path.join(sk, "SKILL.md"), "w").write(open(os.path.join("skill", "SKILL.md")).read() + f"\n> Carpeta del motor: `{RAIZ}`. Todos los comandos se corren desde ahí: `./v <comando> <id>`.\n")
    ok("skill en " + sk)
    ok("llave de ElevenLabs guardada") if hay_llave() else aviso("todavía no hay llave de ElevenLabs. Claude: corre «sh instalar.sh llave» (INSTALAR.md, paso 4)")
    shutil.rmtree(D, ignore_errors=True)
    print("\n\033[32mListo.\033[0m Sigue con:  sh instalar.sh llave   y   sh instalar.sh verificar")

def verifica():
    mal = []
    def chk(t, bien, arreglo="repite el instalador"):
        print(f"\033[32m✓\033[0m {t}" if bien else f"\033[31m✗\033[0m {t}  →  {arreglo}", flush=True)
        if not bien: mal.append(t)
    chk("ffmpeg", os.path.exists(os.path.join(BIN, "ffmpeg")))
    filtros = sale([os.path.join(BIN, "ffmpeg"), "-hide_banner", "-filters"]).stdout if os.path.exists(os.path.join(BIN, "ffmpeg")) else ""
    chk("ffmpeg trae los filtros de color", all(f" {x} " in filtros for x in ("lutrgb", "blend", "overlay", "loudnorm", "sidechaincompress")))
    chk("Node y motor de render", os.path.exists(NODE) and os.path.isdir(os.path.join("node_modules", "puppeteer-core")))
    chk("Navegador", bool(navegador()), "instala Google Chrome y repite el instalador")
    chk("Python", os.path.exists(PYV) and sale([PYV, "-c", "import PIL"]).returncode == 0)
    chk("Llave de ElevenLabs", hay_llave(), "Claude: corre «sh instalar.sh llave» (INSTALAR.md, paso 4)")
    chk("Música (opcional)", os.path.exists(os.path.join("musica", "principal.mp3")), "pon la canción en musica/principal.mp3 (Saúl te la pasa); sin ella sale solo voz y efectos")
    if any(m not in ("Llave de ElevenLabs", "Música (opcional)") for m in mal): sys.exit(1)
    print("\n\033[36mDibujando 3 cuadros del video de ejemplo (no gasta créditos)…\033[0m", flush=True)
    r = subprocess.run(["zsh", os.path.join(RAIZ, "v"), "tiempos", "po01-pie-en-la-puerta", "1.0,20.0,45.0"])
    hechos = [f for f in os.listdir(os.path.join(RAIZ, "videos", "po01-pie-en-la-puerta", "salida")) if f.startswith("cuadro_")]
    if r.returncode or len(hechos) < 3: alto("no se pudieron dibujar los cuadros (lee el error de arriba)")
    print(f"\n\033[32m✓ El motor funciona.\033[0m Cuadros en videos/po01-pie-en-la-puerta/salida/"); sys.exit(1 if mal and "Llave de ElevenLabs" in mal else 0)

if __name__ == "__main__":
    if not os.path.exists(UV): alto("lanza el instalador con: sh instalar.sh")
    verifica() if "verificar" in ARGS else llave() if "llave" in ARGS else instala()
