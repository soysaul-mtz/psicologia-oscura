# Guía para animar un video de Psicología oscura


## REGLAS DE ESTA CUENTA (mandan sobre todo lo de abajo)

- **Todo en el mundo negro.** No declares `blanco`: la tensión depende de lo oscuro.
- **Blanco y negro al animar.** El color (rojo tenso que se vuelve azul de confianza) lo pone `./v final` después, sobre tu render. No uses colores.
- **Fondo muy estético** (lo pidió Saúl). En `escena/comun.js` va una capa propia de estrellitas y brasas con varias profundidades: puntitos finísimos lejanos, estrellas medianas con halo suave y unas pocas con destello en cruz que titilan lento, más una neblina radial detrás del objeto. En las partes 1 y 2 hay más brasas, más inquietas, y un latido lento de luz. En la parte 3 quedan pocas, lentas y sin latido. Nunca tapan objetos. Copia la idea de `videos/po01-pie-en-la-puerta/escena/comun.js`, no sus dibujos.
- **Sin botón de seguir.** No llames `seguir()`. El cierre es la pregunta en cursiva del guion, completa y legible al menos 1.5 s antes del final, con el protagonista arriba de ella.
- **Zona segura de Facebook y TikTok:** nada importante abajo de y 1450 ni a la derecha de x 940 (ahí van los botones de TikTok). La pregunta final va entre y 1120 y 1340, con el protagonista de y 300 a 1060.
- **Franja de subtítulos:** `./v final` pone subtítulos entre y 1330 y 1450 en todas las pantallas menos la última. No pongas ahí piezas clave (números, etiquetas, manos, personas); líneas de fondo sí se valen.
- **Personas:** siluetas sencillas de línea, sin rasgos.
- **Videos de 30 a 40 s:** pocas pantallas y cada una con su objeto fuerte. El arranque (primeros 2 s) ya trae el protagonista en movimiento.

---

Eres quien anima. El guion ya está escrito y aprobado: **no cambies ni una palabra de la voz ni de los datos**. Tu trabajo es que cada frase tenga un gráfico propio, bonito y en movimiento, en blanco y negro, cuadrado con la voz.

Lee primero, en este orden:

1. Esta guía completa.
2. `motor/motor.js` y `motor/base.js` (son cortos: ahí están todas las funciones que puedes usar).
3. `videos/_plantilla/escena/parte1.js`, `parte2.js` y `parte3.js`: enseñan **cómo se usa** el motor. Sus dibujos son simples a propósito; no los copies.
4. `videos/po01-pie-en-la-puerta/` (escena/ y salida/hoja_final.jpg): el video que Saúl aprobó para esta cuenta. Es la **vara de calidad**: cuántos objetos, qué tanto detalle, qué tanto movimiento, cómo es el fondo.
5. `videos/referencia-111-te-escucha-tu-celular/escena/`: otro aprobado con la misma estructura (cierre con pregunta, sin seguir).
6. El `guion.json` de tu video.

## Qué entregas

En `videos/<id>/escena/`: `parte1.js`, `parte2.js` y `parte3.js`. Cada archivo anima las pantallas que el guion marca con esa `parte`. Luego renderizas las tres partes. **No unes ni mezclas sonido**: eso lo hace quien revisa.

## El guion (`guion.json`)

Cada pantalla es una frase de la voz:

- `voz`: lo que se dice. Sirve para cuadrar; no se escribe en pantalla.
- `visual`: la dirección de arte de esa frase: qué objeto es y qué hace. Es obligatoria en lo esencial (el objeto), y libre en el cómo. Hazlo mejor de lo que dice.
- `textos`: los **únicos** letreros y números que pueden salir en esa pantalla, escritos tal cual (son datos confirmados). Puedes usar menos, nunca otros ni cambiar cifras. Si la lista está vacía, esa pantalla va **sin letras ni números**: puro dibujo. Sí se valen signos sueltos (+ − × % ? ✓ $) y marcas sin significado propio (rayitas que simulan texto, numeritos de un reloj o de una regla).
- `parte`: 1, 2 o 3.

`protagonista` es el objeto que se ve en el cuadro 0 (la portada) y que regresa en el cierre. `portada` es el título; lo pone el motor solo.

## Especificaciones (con esto se revisa tu video)

1. **Blanco y negro puro.** Solo `fg()` y `bg()` (y grises con su alfa). Ningún color, ninguna imagen externa, ningún emoji.
2. **Un gráfico propio por frase.** Cada pantalla tiene su objeto o gráfico que ilustra lo que se dice y entra con la palabra clave. El video completo lleva **al menos 7 objetos distintos**.
3. **Al menos 3 objetos en 3D** por video (con `camara()`, `caja()`, `linea3()`, `poli3()`, `aro3()` o geometría tuya): que giren, que la cámara se acerque, que tengan caras rellenas. Lo que más le gustó a Saúl fue el centro de datos en 3D.
4. **Objetos únicos y reconocibles.** Dibuja las cosas de las que habla la frase (una báscula, un avión, un juzgado, un refrigerador), con detalle: no cajas genéricas con etiqueta. No copies funciones de dibujo de la plantilla ni de otros videos. Si el guion pide algo parecido a lo de otro video, dibújalo distinto.
5. **Casi sin palabras.** Prohibido subtitular o repetir en letras lo que dice la voz. Solo se permite: etiquetas chicas en mayúsculas (`etiqueta()`, máximo 4 palabras), números grandes (`T()` con Inter 800) y **como máximo dos frases en cursiva** (`f: 'serif'`) en todo el video: una cita real y/o el golpe final. Nunca más de 16 palabras en pantalla a la vez.
6. **Nunca quieto.** Siempre se mueve algo: deriva de cámara, giro lento, partículas, pulso. Entradas y salidas de 0.15 a 0.3 s. Ninguna pausa de más de 0.4 s con la imagen congelada (el comando `parte` te lo mide).
7. **Cuadrado con la voz.** Cada entrada se amarra a su palabra con `q(pantalla, 'palabra')`. Nada de segundos escritos a mano, porque la voz puede cambiar.
8. **Un solo mundo: el negro** (ver reglas de esta cuenta).
9. **Zona segura.** Lo importante va entre x 70–940 y y 250–1450 (Facebook y TikTok tapan lo demás). El comando `cuadros` avisa si un letrero se sale.
10. **Portada.** En `t = 0` el protagonista ya está completo, grande y atractivo, centrado hacia y≈1050; el título ocupa de y 430 a 720 (lo pone el motor). Deja esa franja libre en el primer medio segundo.
11. **Cierre.** La última pantalla trae de vuelta al protagonista y termina con la pregunta en cursiva (ver reglas de esta cuenta, sin `seguir()`).
12. **Continuidad dentro de la parte.** Dentro de una parte, los objetos se transforman o la cámara viaja de uno a otro; evita «diapositivas» que aparecen y desaparecen. Entre partes sí hay corte (el motor pone un destello), así que cada parte empieza y termina limpia.
13. **Sonido.** Declara de 6 a 14 efectos por parte en `sfx`, uno por cada movimiento importante, con nombres de `sfx/` (lista abajo). Volumen 0.3 a 0.6. Nada de moneda.
14. **Ligero.** Una función `dibuja` no debe pasar de unas 6 mil figuras por cuadro. Todo debe ser función pura de `t` (nada de `Math.random()` ni estado guardado: usa `hash(a, b, k)` o `rng(semilla)`).
15. **Tamaños.** Los objetos son grandes: el protagonista de cada frase ocupa entre 40 % y 70 % del ancho. Las etiquetas van de 24 a 34 px; los números grandes, de 110 a 180 px.

## Cómo es un archivo de parte

```js
PARTE(1, {
  cues: q => ({ entra: q(0, 'palabra'), otra: q(1, 'palabra', 1), fin0: q.fin(0) }),
  blanco: C => [[C.entra - .08, C.otra - .1]],      // opcional
  sfx: C => [['pop', C.entra, .5]],
  dibuja(t, C) { /* todo lo que se ve en esta parte en el segundo t */ },
});
```

- `q(p, 'palabra', n)`: segundo en que la voz dice esa palabra en la pantalla `p` (número de pantalla **global**, empezando en 0; `n` es cuál repetición). No importan acentos, mayúsculas ni signos. Si la palabra no existe, el render falla y te dice cuál.
- `q.ini(p)`, `q.fin(p)`: inicio y fin de la pantalla. `q.i(p, k)`: inicio de su palabra número `k`.
- `C.a` y `C.b`: inicio y fin de la parte. `C.q` es `q`, por si lo necesitas dentro de `dibuja`.
- Solo se dibuja la parte activa: no dependas de variables de otra parte.
- Cada parte se carga envuelta en su propia función: puedes repetir nombres de `const` y de funciones entre partes sin problema, pero **lo que declares en una parte no existe en las otras**.
- Lo que uses en más de una parte (sobre todo el dibujo del protagonista, que sale al inicio y regresa en el cierre) va en `escena/comun.js`, que se carga antes que las partes. Ahí sí son nombres globales: ponles un prefijo tuyo (por ejemplo `tiendaRefri()`).
- Palabras repetidas en una frase: `q(6, 'la', 3)` es la cuarta vez que se dice «la» en la pantalla 6. Cuenta sobre el texto de `voz`. Para no contar, usa una palabra vecina que sea única.

## Lo que ya trae el motor

- **Tiempo:** `pr(t,a,b)`, `clamp`, `lerp`, curvas `eio`, `eo`, `ei`, `eoe`, `back`; `ap(t,t0,d)` aparece, `sal(t,t0,d)` se va, `entre(t,a,b)`, `rebote(t,t0)`, `pulso(t,t0)`, `cuenta(t,a,b,hasta)`.
- **Azar fijo:** `hash(a,b,k)`, `rng(semilla)`.
- **Texto:** `T(texto,x,y,{f:'sans'|'serif'|'mono', z, w, a, al, ls})`, `ancho()`, `palabra()`, `frase()`, `etiqueta()`, `pastilla()`, `miles(n)`.
- **2D:** `linea`, `disco`, `aro`, `rr` (rectángulo redondeado), `trazo(puntos, progreso)` y todo el `ctx` de canvas (curvas, degradados con `fg()`, recortes).
- **3D:** `camara({yaw,pitch,dist,tx,ty,tz,f,cx,cy})` devuelve `P(x,y,z)` → `{x,y,z,s}`; `caja(P,x,y,z,w,h,d,{tono,lw,a})`, `linea3`, `poli3`, `aro3`, `ESFERA` (760 puntos en una esfera).
- **Automático:** fondo con partículas, resplandor en el mundo negro, viñeta, destellos, título de portada, botón `seguir()`.

**Ojo con la cámara:** el signo de `pitch` engaña. Para ver algo **desde arriba** (como una maqueta) prueba con `pitch` negativo; antes de construir toda una escena, saca un cuadro con una caja sencilla y confirma desde dónde la estás viendo.

**Ojo con el resplandor:** en el mundo negro todo lo claro brilla. Un relleno gris por arriba de ~90 (de 255) se quema y se ve como mancha blanca: para caras y volúmenes usa `tono` bajo en `caja()` o `fg()` con alfa de 0.05 a 0.25, y deja el blanco pleno para bordes y para lo que de verdad deba brillar.

Para objetos 3D propios: define los vértices, proyéctalos con `P`, ordena las caras de atrás hacia adelante y rellénalas con `bg()` o un gris antes del borde (así las de adelante tapan a las de atrás; mira cómo lo hace `caja`).

## Efectos de sonido disponibles (`sfx/`)

`pop`, `tic`, `clic`, `contador`, `golpe`, `golpe_grave`, `whoosh`, `flash`, `caida`, `encendido`, `zumbido`, `horno`, `tictac`, `campana`, `subida`, `teclear`, `ojo`, `tachar`, `papel`, `sello`, `vuelta`, `apagado`, y los que aparezcan en `sfx/LISTA.md`. Si necesitas uno que no existe, usa el más parecido y anótalo en tu reporte.

## Cómo trabajar

Desde `~/Proyectos/videos-ia`:

```
./v info <id>                   # cuánto dura cada parte
./v cuadros <id> 1              # hoja de contacto de la parte 1 + avisos de texto → videos/<id>/salida/hoja_p1.jpg
./v cuadros <id> 1 0.6          # lo mismo, más seguido (cada 0.6 s)
./v tiempos <id> 3.2,10.5       # cuadros sueltos a tamaño completo
./v parte <id> 1                # render final de la parte 1 + medición de pausas
```

El comando `cuadros` solo vigila los letreros: que ningún **objeto** importante se salga de la zona segura lo revisas tú en la hoja.

Los comandos hacen fila solos (solo corre un render a la vez en la computadora): si tardan, es que hay otro en turno. No lances Chrome, ffmpeg ni node por tu cuenta.

Orden de trabajo:

1. Lee el guion y decide, frase por frase, el objeto y su movimiento. Reparte las entradas en las palabras clave.
2. Escribe `parte1.js`. Saca `./v cuadros <id> 1`, **abre la hoja con Read y mírala**: ¿se entiende sin sonido?, ¿está grande?, ¿hay algo encimado, cortado o vacío?, ¿se ve como la referencia? Corrige y repite hasta que quede. Mira al menos tres cuadros a tamaño completo con `./v tiempos`.
3. Igual con la parte 2 y la 3.
4. Renderiza las tres con `./v parte`. Si reporta pausas quietas, agrégale movimiento a ese tramo y vuelve a renderizar esa parte.
5. Revisa tú mismo la lista de especificaciones, punto por punto.

## Tu reporte final (corto)

- Los objetos que dibujaste, por pantalla (una línea cada uno).
- Qué especificación no pudiste cumplir, si alguna, y por qué.
- Efectos de sonido que te faltaron.

Si te piden corregir una parte, toca solo ese archivo y vuelve a renderizar solo esa parte.

## Nota de revisión (27 nov, tarde)

- **La frase del golpe (cursiva) debe leerse:** tiene que quedar COMPLETA y con brillo pleno al menos 1.3 s después de que la voz termina de decirla, aunque se encime con el arranque de «Y si quieres aprender…». En el video 47 quedaba completa menos de medio segundo y hubo que rehacer la parte 3.
- Si Chrome no abre al renderizar («Failed to launch the browser process»), es pasajero: repetir el comando.
- **Sin momentos vacíos en los cambios de escena:** el objeto nuevo ya debe estar entrando cuando el anterior se va; nunca más de 0.4 s con la pantalla prácticamente en negro o en blanco.
