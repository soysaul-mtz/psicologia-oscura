// PLANTILLA · parte 3 (pantallas 5 a 8): filtro al dueño de negocio, golpe y cierre con el botón de seguir.
PARTE(3, {
  cues: q => ({ caro: q(5, 'caro'), equipo: q(5, 'equipo'), cinco: q(5, 'cinco'), noimporta: q.ini(6), golpe: q.ini(7), si: q(7, 'sí.'), cierre: q.ini(8), sigueme: q(8, 'sígueme.') }),
  blanco: C => [[C.a, C.golpe - .1]],
  sfx: C => [['flash', C.a - .1, .5], ['papel', C.equipo, .5], ['sello', C.cinco, .5], ['flash', C.golpe - .2, .5], ['golpe_grave', C.si, .6], ['pop', C.sigueme - .08, .5], ['clic', C.sigueme + .5, .55]],
  dibuja(t, C) {
    if (INV) {
      // trazo(): una figura que se va dibujando sola
      trazo([[300, 1200], [300, 760], [780, 760], [780, 1200]], eio(pr(t, C.equipo, C.equipo + .6)), 1, 4, true);
      T('×' + Math.round(cuenta(t, C.equipo, C.cinco + .3, 5, 1)), 540, 980, { z: 180, w: 800 });
      etiqueta('• 02 · LO CARO', 540, 330, { marco: false });
    } else {
      const fuera = sal(t, C.cierre - .05, .4);
      frase([['No ', C.golpe + 2.3], ['saber ', C.golpe + 2.5], ['pedirle, ', C.golpe + 2.8], ['sí.', C.si]], 540, 960, t, { f: 'serif', z: 112, a: fuera });
      pastilla('gracias', 540, 760, { z: 84, alto: 156, px: 56, k: rebote(t, C.cierre + .1), a: ap(t, C.cierre + .1), brillo: .4 });   // vuelve el objeto del cuadro 0
      seguir(t, C.sigueme);                                                                                                         // cierre estándar
    }
  },
});
