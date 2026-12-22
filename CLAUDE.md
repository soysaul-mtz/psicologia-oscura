# Psicología oscura · reglas permanentes

Lee esto antes de hacer cualquier video. La estrategia de la cuenta está en `docs/PLAN.md` y la investigación de libros en `docs/LIBROS.md`.

## Reglas que puso Saúl (no se negocian)

1. **Duración: de 30 a 40 segundos.** Son 90 a 115 palabras de voz y de 6 a 8 pantallas.
2. **Siempre con subtítulos.** Los pone `./v final`: 2 o 3 palabras a la vez, blancos con borde negro, cifras en número y dentro de la zona segura de Facebook y TikTok. La última pantalla no lleva, porque ahí está la pregunta escrita.
3. **El arranque le habla a la persona con un dolor común y una frase que pica.** Ejemplos: «¿Por qué siempre terminas haciendo el trabajo de los demás? No es porque seas buena persona. Es porque te entrenaron para decir que sí.» Otros dolores: «¿Por qué todo el tiempo te manipula tu pareja?», «¿Por qué sientes que no progresas en tu trabajo?». La meta es que la persona se pique y se quede: retención.
4. **Fondo muy estético:** negro con estrellitas, sin mundo blanco.
5. **Color:** rojo de tensión mientras se cuenta cómo te manipulan, que pasa a azul de confianza cuando llega la defensa. Lo pone `./v final` entre las pantallas `color_desde` y `color_hasta` del guion.
6. **Línea roja:** sí entra lo «un poquito no ético» (ganar una discusión, callar a tiempo, cuidar tu imagen, no mostrar tus cartas). No entra enseñar a abusar de alguien (manipular a la pareja, aislar a alguien, acoso, estafas). Cada video cierra del lado de defenderte y avanzar.

## Cómo se escribe el guion

Estructura, como la del video de ejemplo (`videos/po01-pie-en-la-puerta/guion.json`):
1. **Arranque (2–3 s):** pregunta de dolor en segunda persona y frase que pica.
2. **Historia o experimento real, con números:** Milgram, Asch, Cialdini, Freedman, Greene, Sun Tzu… Cada dato se confirma en la fuente original antes de escribirlo; las fuentes van en `fuentes` y los matices en `notas`.
3. **Qué significa para ti:** el trabajo, la pareja, los amigos.
4. **La defensa:** qué hacer la próxima vez.
5. **Pregunta final** que invite a comentar. No lleva «sígueme».

Reglas de escritura:
- Español de México, hablado y sencillo.
- La voz dice los números en letra («diecisiete de cada cien»); en `textos` y en los subtítulos salen en cifra. Si usas una cifra nueva, agrégala a `CIFRAS` en `motor/subs.py`.
- Prohibido «lo que casi nadie sabe», «lo que nadie te dice», «aquí viene lo bueno» y cualquier gancho hueco parecido.
- Las ideas de la historia van encadenadas con un solo hilo, no como datos sueltos.

Formato de `guion.json` (copia el de po01 y cambia lo necesario):
- `id`, `orden`, `titulo`, `portada` (2 líneas cortas), `"titulo_solo_portada": true`, `protagonista` (el objeto que abre y cierra), `"musica_inicio": 0`, `color_desde` y `color_hasta`, `copy` (el texto de la publicación).
- `pantallas`: cada una con `parte` (1, 2 o 3), `voz`, `visual` (qué objeto se ve y qué hace) y `textos` (los únicos letreros permitidos, tal cual).

Antes de gastar voz, enséñale el guion a la persona y espera su visto bueno.

## Cómo se arma un video

Todo desde la carpeta del motor:

1. `mkdir videos/<id>` y escribe `videos/<id>/guion.json`. El id lleva número y tema: `po02-puerta-en-la-cara`.
2. `./v voz <id>`: gasta créditos (≈600 por video). Revisa que dure de 30 a 40 s; si se pasa, recorta el guion y repite.
3. **Animación:** lanza un agente con la herramienta Agent (en segundo plano), usando el encargo de `PROMPT-ANIMADOR.md` con `{ID}` y `{RAIZ}` sustituidos. Tarda de 25 a 40 minutos. No animes tú en paralelo.
4. Cuando el agente termine: `./v final <id>`. Une, mezcla, pone subtítulos y color, y copia el video, la portada y el texto a la carpeta de entrega (`config.json`).
5. **Revisa** `videos/<id>/salida/hoja_final.jpg` con Read y 3 cuadros a tamaño completo (`ffmpeg -ss <s> -i videos/<id>/salida/<id>_final.mp4 -frames:v 1 x.jpg`). Busca escenas vacías o chicas, subtítulos encima de algo clave y la pregunta final completa. Si algo falla, pídele al mismo agente que corrija esa parte (SendMessage) y repite `./v final`.
6. Entrega: dile a la persona dónde quedó el video y qué revisaste.

Un render a la vez: los comandos `./v` hacen fila solos. No lances varios agentes de animación al mismo tiempo en una Mac de 16 GB; dos como máximo.

## Ideas listas

Están en `docs/PLAN.md` (tabla «Ideas en este estilo» y las 52 ideas por pilar). Si la persona dice «el video 3», es la fila 3 de esa tabla.
