// PLANTILLA · parte 1 (pantallas 0, 1 y 2). Solo enseña cómo se usa el motor: NO copies estos dibujos a tu video.
PARTE(1, {
  // 1) Tiempos: q(pantalla, 'palabra') devuelve el segundo en que la voz dice esa palabra. Así todo queda cuadrado con la voz.
  cues: q => ({
    gracias: q(0, 'gracias'), cuesta: q(0, 'cuesta'), dolares: q(0, 'dólares'), sam: q(0, 'Sam'),
    pregunta: q.ini(1), dos: q(1, 'dos'),
    porque: q.ini(2), pedacitos: q(2, 'pedacitos'), compus: q(2, 'computadoras'),
  }),
  // 2) Tramos en mundo blanco (el motor pone el destello al entrar y al salir)
  blanco: C => [[C.pedacitos - .08, C.compus - .1]],
  // 3) Efectos de sonido: [nombre de sfx/, segundo, volumen 0.3–0.6]
  sfx: C => [['pop', 0, .5], ['contador', C.cuesta, .5], ['golpe', C.dolares + .25, .5], ['tic', C.sam, .4], ['whoosh', C.pregunta - .1, .4], ['flash', C.pedacitos - .15, .5], ['encendido', C.compus - .1, .5]],
  // 4) Dibujo: una función pura del tiempo. Se llama 30 veces por segundo con el segundo t.
  dibuja(t, C) {
    // a) objeto 2D con deriva de cámara (siempre hay movimiento)
    const zoom = 1 + .35 * eio(pr(t, C.pregunta - .1, C.dos + .4));
    ctx.save(); ctx.translate(540 + Math.sin(t * .7) * 6, 960 + Math.cos(t * .5) * 6); ctx.scale(zoom, zoom); ctx.translate(-540, -960);
    if (!INV) {
      pastilla('gracias', 540, 960, { z: 84, alto: 156, px: 56, k: pulso(t, C.gracias), brillo: .35 + .2 * Math.sin(t * 2.4) });
      aro(540, 960, 290 + ((t * 70) % 160), .22 * (1 - ((t * 70) % 160) / 160), 2);
      const a = entre(t, C.cuesta - .05, C.pregunta - .2);
      T('$' + miles(cuenta(t, C.cuesta, C.dolares + .25, 10000000)), 540, 1330, { z: 118, w: 800, a });                // número grande (Inter)
      etiqueta('DECENAS DE MILLONES · USD', 540, 1222, { a: a * ap(t, C.cuesta + .3) });                              // etiqueta chica (mono)
      etiqueta('SAM ALTMAN', 540, 700, { a: entre(t, C.sam - .05, C.pregunta - .2), solida: true });
    } else {
      // b) en el mundo blanco todo se dibuja igual: fg() ya es negro y bg() blanco
      ['gra', 'cias'].forEach((s, i) => pastilla(s, 440 + i * 215, 960, { z: 84, alto: 156, px: 48, k: rebote(t, C.pedacitos + i * .1) }));
      etiqueta('• 01 · PEDACITOS (TOKENS)', 540, 560, { a: ap(t, C.pedacitos), marco: false });
    }
    ctx.restore();
    // c) objeto 3D: cámara + cajas. Aparece al volver al negro.
    if (t >= C.compus - .1) {
      const P = camara({ yaw: -.4 + Math.sin(t * .5) * .1, pitch: .45, dist: lerp(14, 10, eo(pr(t, C.compus, C.b))), ty: .8, f: 1500, cy: 1050 });
      for (let j = 2; j >= 0; j--) for (let i = -2; i <= 2; i++) caja(P, i * 1.5, 0, j * 1.9, .46, 2 * rebote(t, C.compus + (i + 2) * .05 + j * .08), .46, { tono: .25 });
      etiqueta('CENTRO DE DATOS', 540, 440, { a: ap(t, C.compus) });
    }
  },
});
