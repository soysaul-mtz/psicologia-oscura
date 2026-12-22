#!/bin/zsh
# Pinta un video en blanco y negro: rojo tenso al inicio y azul de confianza al final.
# Uso: color_rojo_azul.sh entrada.mp4 salida.mp4 <segundo_empieza_cambio> <segundo_termina_cambio> [subs.mov]
# subs.mov (lo hace subs.py) se monta en y 1250 antes del color, así toma el mismo tono.
# Lo blanco se queda casi blanco (las líneas se leen); lo tenue (brillo, partículas) toma el color.
in="$1"; out="$2"; a="$3"; b="$4"; S=""
E=(); [[ -n "$5" ]] && { E=(-i "$5"); S="[0:v][1:v]overlay=0:1250:eof_action=pass[s0];[s0]"; } || S="[0:v]"
X="clip((T-$a)/($b-$a)\,0\,1)"
W="($X*$X*(3-2*$X))"
nice -n 10 ffmpeg -y -v error -i "$in" "${E[@]}" -filter_complex "\
${S}format=rgb24,split=2[x][y];\
[x]lutrgb=r='min(255\,val*1.08)':g='255*pow(val/255\,2.4)':b='255*pow(val/255\,2.2)',format=gbrp[r];\
[y]lutrgb=r='255*pow(val/255\,2.5)':g='255*pow(val/255\,1.45)':b='min(255\,val*1.06)',format=gbrp[u];\
[r][u]blend=all_expr='A*(1-$W)+B*$W',format=yuv420p[v]" \
-map "[v]" -map "0:a?" -c:v libx264 -crf 18 -preset medium -c:a copy -movflags +faststart "$out"
