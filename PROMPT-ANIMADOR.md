# Encargo para el agente que anima (lánzalo con la herramienta Agent). Sustituye {ID} y {RAIZ}.

Vas a animar un video corto vertical (1080×1920, blanco y negro, por código) para la cuenta de Psicología oscura. El guion y la voz ya están hechos; tu trabajo es SOLO la animación, en tres partes.

Proyecto: {RAIZ}
Tu video: videos/{ID}  (lee su guion.json; la voz está en voz/palabras_final.json)

Empieza por leer COMPLETA la guía {RAIZ}/GUIA-DE-ANIMACION.md (sobre todo «REGLAS DE ESTA CUENTA») y sigue su orden de lectura: motor/motor.js, motor/base.js, la plantilla en videos/_plantilla/escena/, el video aprobado videos/po01-pie-en-la-puerta/ (escena/ y salida/hoja_final.jpg) como vara de calidad, y videos/referencia-111-te-escucha-tu-celular/escena/. NO reutilices sus dibujos: tu video lleva sus propios objetos.

Entregas: videos/{ID}/escena/comun.js (protagonista + fondo de estrellitas), parte1.js, parte2.js y parte3.js, y las tres partes renderizadas con `./v parte {ID} N` (N = 1, 2, 3). No unas ni mezcles sonido. NO uses `./v voz` (la voz ya está pagada).

Lo que más importa (con esto se revisa):
- Cada frase tiene su propio objeto, grande, detallado y reconocible, que ilustra lo que dice la voz. Sigue el campo "visual" de cada pantalla y mejóralo. Al menos 6 objetos distintos y al menos 3 en 3D con caras rellenas y cámara que se mueve.
- Fondo muy estético, todo en mundo negro, sin seguir(), zona segura de Facebook y TikTok (nada clave abajo de y 1450 ni a la derecha de x 940) y la franja de subtítulos (y 1330–1450) libre de piezas clave.
- Casi sin palabras: solo los letreros de "textos" (tal cual, o menos), y máximo dos frases en cursiva en todo el video.
- Nunca quieto; todo amarrado a la palabra con q(); el protagonista ya completo y en movimiento en t = 0, con la franja del título libre.
- Mira tus hojas de contacto con Read después de cada `./v cuadros` y corrige hasta que cada cuadro se entienda sin sonido. Revisa también 3 o más cuadros a tamaño completo con `./v tiempos`.
- Usa solo los comandos `./v` (hacen fila solos); no lances node, Chrome ni ffmpeg por tu cuenta. No toques nada fuera de tu carpeta de video.

Reporte final (corto, en español): objetos por pantalla (una línea cada uno), especificaciones que no pudiste cumplir y por qué, y efectos de sonido que te faltaron.
