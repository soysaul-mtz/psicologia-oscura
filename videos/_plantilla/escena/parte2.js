// PLANTILLA · parte 2 (pantallas 3 y 4). Cada parte es independiente: empieza y termina sola, el motor pone un destello entre partes.
PARTE(2, {
  cues: q => ({ horno: q(3, 'horno'), segundo: q(3, 'segundo.'), suena: q(3, 'Suena'), dosmil: q(3, 'dos'), dia: q(3, 'día.'), sabes: q.ini(4), dinero: q(4, 'dinero'), bien: q(4, 'bien'), gastado: q(4, 'gastado,'), nunca: q(4, 'nunca') }),
  sfx: C => [['horno', C.horno - .1, .5], ['tictac', C.segundo, .5], ['subida', C.suena + .8, .45], ['contador', C.dosmil, .5], ['whoosh', C.sabes - .1, .4], ['pop', C.dinero, .4], ['ojo', C.nunca - .1, .5]],
  dibuja(t, C) {
    // esfera de puntos que gira (ejemplo de objeto 3D hecho a mano con ESFERA)
    const a1 = sal(t, C.sabes - .15, .3), R = 380 * eio(pr(t, C.a, C.horno)), g = t * .5;
    ESFERA.forEach(([x0, y0, z0], i) => { const x = x0 * Math.cos(g) - z0 * Math.sin(g), z = x0 * Math.sin(g) + z0 * Math.cos(g); disco(540 + x * R, 1100 - y0 * R, z < 0 ? 3.2 : 2, (z < 0 ? .85 : .16) * a1); });
    T(miles(cuenta(t, C.dosmil, C.dia, 2500000000)), 540, 520, { z: 124, w: 800, a: entre(t, C.dosmil - .1, C.sabes - .15) });
    etiqueta('MENSAJES AL DÍA', 540, 640, { a: entre(t, C.dia - .2, C.sabes - .15) });
    // única frase en serif del video: la cita, palabra por palabra
    const a2 = ap(t, C.sabes, .3);
    ctx.save(); ctx.strokeStyle = fg(a2); ctx.lineWidth = 3.5; rr(110, 780, 860, 460, 70); ctx.stroke(); ctx.restore();
    frase([['Dinero ', C.dinero], ['bien ', C.bien], ['gastado.', C.gastado]], 540, 950, t, { f: 'serif', z: 104 });
    frase([['Nunca ', C.nunca], ['se ', C.nunca + .3], ['sabe.', C.nunca + .45]], 540, 1080, t, { f: 'serif', z: 104 });
  },
});
