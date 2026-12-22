#!/bin/zsh
# Psicología oscura · comandos (todos hacen fila: solo un render a la vez y con prioridad baja)
#   ./v info <id>                  tiempos de cada parte
#   ./v cuadros <id> <1|2|3|todo> [cada=1.2]   hoja de contacto + avisos de texto  → videos/<id>/salida/hoja_pN.jpg
#   ./v tiempos <id> 3.2,10.5      cuadros sueltos a tamaño completo           → videos/<id>/salida/cuadro_*.jpg
#   ./v parte <id> <1|2|3>         render de esa parte + revisión de pausas     → videos/<id>/salida/parte_N.mp4
#   ./v voz <id>                   genera la voz (gasta créditos de ElevenLabs; si el texto no cambió, no gasta)
#   ./v final <id>                 une, mezcla, subtítulos, color rojo → azul y copia a la carpeta de entrega (config.json)
cd "$(dirname "$0")"; RAIZ="$PWD"; cmd="$1"; id="$2"; P="videos/$id"
export PATH="$RAIZ/herramientas/bin:$RAIZ/herramientas/node/bin:$PATH" PYTHONUTF8=1
PY="$RAIZ/.venv/bin/python"; [[ -x "$PY" ]] || PY=python3
[[ -z "$cmd" || -z "$id" ]] && { sed -n '2,8p' "$0"; exit 1; }
[[ -d "$P" ]] || { echo "No existe $P"; exit 1; }
CAND="${TMPDIR:-/tmp}/psicologia-oscura.candado"
fila() { local n=0; until mkdir "$CAND" 2>/dev/null; do if [[ -f "$CAND/pid" ]] && ! kill -0 "$(cat $CAND/pid 2>/dev/null)" 2>/dev/null; then rm -rf "$CAND"; continue; fi; sleep 2; n=$((n+1)); [[ $n -gt 900 ]] && { echo "La fila lleva 30 min: revisa $CAND"; exit 1; }; done; echo $$ > "$CAND/pid"; trap 'rm -rf "$CAND"' EXIT INT TERM; }
case "$cmd" in
  info)    fila; node render.mjs "$P" --info ;;
  cuadros) fila; k="${3:-todo}"; nice -n 10 node render.mjs "$P" --cuadros "$k" --cada "${4:-1.2}" || exit 1
           "$PY" motor/hoja.py "$P" "$k"; if [[ -s "$P/salida/cuadros_p$k/avisos.txt" ]]; then echo "AVISOS DE TEXTO:"; cat "$P/salida/cuadros_p$k/avisos.txt"; echo; else echo "Texto: sin avisos."; fi ;;
  tiempos) fila; nice -n 10 node render.mjs "$P" --tiempos "$3" ;;
  parte)   fila; nice -n 10 node render.mjs "$P" --parte "$3" || exit 1
           q=$(ffmpeg -hide_banner -i "$P/salida/parte_$3.mp4" -vf "freezedetect=n=0.0008:d=0.4" -an -f null - 2>&1 | grep -c freeze_start)
           echo "Pausas quietas de más de 0.4 s: $q"; [[ "$q" -gt 0 ]] && ffmpeg -hide_banner -i "$P/salida/parte_$3.mp4" -vf "freezedetect=n=0.0008:d=0.4" -an -f null - 2>&1 | grep -E "freeze_(start|duration)" | sed 's/.*freeze_/  /' ;;
  voz)     "$PY" motor/voz.py "$P" && "$PY" motor/apretar.py "$P" 1.04 0.18 0.28 ;;
  final)   fila; "$PY" motor/final.py "$P" ;;
  *) sed -n '2,8p' "$0"; exit 1 ;;
esac
