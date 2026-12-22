// Parte 3 · pantallas 7 a 9 (todo más suave y sereno): la escalera de hoja → carpetas → caja de archivo hasta el escritorio con gafete,
// el camino de pasos del letrerito al letrero gigante con la mano que se detiene, y la puerta que vuelve firme con la pregunta.
const mezcla = (A, B, u) => { const o = {}; for (const k in A) o[k] = lerp(A[k], B[k] ?? A[k], u); return o; };
const I3 = (x, y, z) => [x, y, z];
const ESC = { hoja: -1.4, carp: -.7, caja: 0, mesa: 1.25 };
// escalones (todos con el mismo fondo, pegados): resma de hojas → carpetas → caja de archivo
function resma3(P, X, a) { for (let i = 0; i < 6; i++) { const Y = (x, y, z) => X(x + (hash(i, 7) - .5) * .05, y + i * .036, z + (hash(i, 8) - .5) * .04); ppCaja(P, Y, -.35, .35, 0, .034, -.5, .5, { a, tono: 30, luz: 34, lw: 1.6 }); } for (let i = 0; i < 6; i++) linea3(P, X(-.26, .218, -.38 + i * .13), X(.26 - (i % 3) * .12, .218, -.38 + i * .13), a * .55, 1.6); }
function carpetasEsc(P, X, a) { for (let i = 0; i < 6; i++) { const Y = (x, y, z) => X(x + (hash(i, 4) - .5) * .05, y + i * .08, z); ppCaja(P, Y, -.35, .35, 0, .075, -.5, .5, { a, tono: 16, luz: 40, lw: 1.8 }); ppCaja(P, Y, -.33, -.08, 0, .075, .5, .58, { a, tono: 16, luz: 40, lw: 1.5 }); } }
function cajaEsc(P, X, a) {
  ppCaja(P, X, -.35, .35, 0, .8, -.5, .5, { a, tono: 14, luz: 38, lw: 2.2 });
  ppCaja(P, X, -.37, .37, .74, .9, -.52, .52, { a, tono: 20, luz: 40, lw: 2.2 });
  ppPoli(P, [[-.12, .52], [.12, .52], [.12, .62], [-.12, .62]].map(([z, y]) => X(-.352, y, z)), 'rgb(4,4,4)', a * .9, 2);
  ppPoli(P, [[-.3, .14], [.3, .14], [.3, .36], [-.3, .36]].map(([z, y]) => X(-.352, y, z)), fg(a * .08), a * .7, 1.6);
  for (let i = 0; i < 2; i++) linea3(P, X(-.356, .29 - i * .08, -.22), X(-.356, .29 - i * .08, .18 - i * .2), a * .6, 2);
}
function fantasma(P, x0, x1, y1, a) { // contorno punteado del escalón que viene
  if (a <= .003) return; const v = [[x0, 0, -.5], [x1, 0, -.5], [x1, 0, .5], [x0, 0, .5], [x0, y1, -.5], [x1, y1, -.5], [x1, y1, .5], [x0, y1, .5]].map(p => P(...p)); if (v.some(q => !q)) return;
  for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) linea(v[i].x, v[i].y, v[j].x, v[j].y, a, 2, [6, 9]);
}

function hoja3(P, X, a) { ppCaja(P, X, -.32, .32, 0, .014, -.42, .42, { a, tono: 34, luz: 30, lw: 2 }); for (let i = 0; i < 6; i++) linea3(P, X(-.24, .016, -.32 + i * .1), X(.24 - (i % 3) * .1, .016, -.32 + i * .1), a * .5, 1.5); }
function carpetas3(P, X, a, n = 4) { for (let i = 0; i < n; i++) { const Y = (x, y, z) => X(x + (hash(i, 4) - .5) * .06, y + i * .075, z); ppCaja(P, Y, -.42, .42, 0, .07, -.32, .32, { a, tono: 16, luz: 38, lw: 1.8 }); ppCaja(P, Y, -.4, -.12, 0, .07, .32, .4, { a, tono: 16, luz: 38, lw: 1.6 }); } }
function cajaArchivo(P, X, a) {
  ppCaja(P, X, -.55, .55, 0, .7, -.42, .42, { a, tono: 14, luz: 36, lw: 2.2 });
  ppCaja(P, X, -.58, .58, .62, .78, -.45, .45, { a, tono: 18, luz: 40, lw: 2.2 });
  ppPoli(P, [[-.16, .4], [.16, .4], [.16, .5], [-.16, .5]].map(([x, y]) => X(x, y, -.425)), 'rgb(4,4,4)', a * .9, 2);
  ppPoli(P, [[-.36, .12], [.36, .12], [.36, .3], [-.36, .3]].map(([x, y]) => X(x, y, -.425)), fg(a * .08), a * .7, 1.6);
  for (let i = 0; i < 2; i++) linea3(P, X(-.28, .25 - i * .07, -.43), X(.2 - i * .2, .25 - i * .07, -.43), a * .6, 2);
}
function mesa3(P, x, a) {
  for (const [dx, dz] of [[-.82, -.5], [.82, -.5], [-.82, .5], [.82, .5]]) ppCaja(P, I3, x + dx - .05, x + dx + .05, 0, .95, dz - .05, dz + .05, { a, tono: 10, luz: 26, lw: 1.8 });
  ppCaja(P, I3, x - .95, x + .95, .95, 1.05, -.62, .62, { a, tono: 18, luz: 40, lw: 2.2, borde: 1 });
}
function gafete(P, X, a) { // gafete con foto (silueta) y rayitas, con su cordón
  const q = ppPoli(P, [[-.2, 0], [.2, 0], [.2, .54], [-.2, .54]].map(([x, y]) => X(x, y, 0)), 'rgb(26,26,26)', a, 2.4); if (!q) return;
  ppPoli(P, [[-.14, .2], [.02, .2], [.02, .42], [-.14, .42]].map(([x, y]) => X(x, y, -.003)), fg(a * .1), a * .7, 1.6);
  const h = P(...X(-.06, .35, -.005)); if (h) { disco(h.x, h.y, h.s * .035, a * .8); ctx.save(); ctx.beginPath(); const s0 = P(...X(-.06, .22, -.005)); if (s0) { ctx.ellipse(s0.x, s0.y, s0.s * .06, s0.s * .045, 0, Math.PI, 0); ctx.fillStyle = fg(a * .8); ctx.fill(); } ctx.restore(); }
  for (let i = 0; i < 3; i++) linea3(P, X(-.14, .13 - i * .045, -.004), X(.12 - i * .06, .13 - i * .045, -.004), a * .55, 2);
  for (let i = 0; i < 2; i++) linea3(P, X(.06, .36 - i * .07, -.004), X(.15, .36 - i * .07, -.004), a * .55, 2);
  const c0 = P(...X(-.06, .54, 0)), c1 = P(...X(.06, .54, 0)), top = P(...X(0, 1.1, .1)); if (c0 && c1 && top) { ctx.save(); ctx.strokeStyle = fg(a * .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(c0.x, c0.y); ctx.quadraticCurveTo(c0.x - 30, top.y + 20, top.x, top.y); ctx.quadraticCurveTo(c1.x + 30, top.y + 20, c1.x, c1.y); ctx.stroke(); ctx.restore(); rr(c0.x - 2, c0.y - 10, c1.x - c0.x + 4, 14, 4); ctx.fillStyle = fg(a); ctx.fill(); }
}
// huella de zapato (para el camino)
function huella3(P, x, z, ry, k, a) {
  const pts = []; for (let i = 0; i < 18; i++) { const an = i / 18 * 6.2832, r = (Math.sin(an) > 0 ? .1 : .085) * k, l = .2 * k; pts.push([x + Math.cos(an) * r * Math.cos(ry) + Math.sin(an) * l * Math.sin(ry), .003, z - Math.cos(an) * r * Math.sin(ry) + Math.sin(an) * l * Math.cos(ry)]); }
  ppPoli(P, pts, fg(a * .25), a * .8, 1.6);
}

PARTE(3, {
  cues: q => ({
    en: q.ini(7), trabajo: q(7, 'trabajo'), nomas: q(7, 'nomás'), revisame: q(7, 'revísame'), luego: q(7, 'luego'), cubreme: q(7, 'cúbreme'), hoy: q(7, 'hoy'), dia: q(7, 'día'), ya: q(7, 'ya'), chamba: q(7, 'chamba'),
    cuando: q.ini(8), pidan: q(8, 'pidan'), chiquito: q(8, 'chiquito'), no: q(8, 'no'), poco: q(8, 'poco'), preguntate: q(8, 'pregúntate'), donde: q(8, 'dónde'), te8: q(8, 'te', 2), lleva: q(8, 'lleva'), fin8: q.fin(8),
    cual: q(9, 'cuál'), fue: q(9, 'fue'), el: q(9, 'el'), ultimo: q(9, 'último'), si: q(9, 'sí'), chiq9: q(9, 'chiquito'), diste: q(9, 'diste'),
  }),
  sfx: C => [['papel', C.revisame - .05, .4], ['pasos', C.nomas - .15, .35], ['caja', C.cubreme, .35], ['pasos', C.cubreme - .15, .35], ['metal', C.dia, .4], ['golpe', C.chamba + .05, .45],
    ['whoosh', C.cuando - .15, .35], ['campanilla', C.chiquito, .35], ['pasos', C.chiquito + .4, .3], ['ascenso', C.preguntate, .35], ['whoosh', C.cual - .2, .35], ['puerta', C.ultimo, .3], ['campana', C.chiq9, .3]],
  dibuja(t, C) {
    const T8 = C.cuando - .2, T9 = C.cual - .25;
    ppCielo(t, { calma: 1, cy: 1000, neb: .9 });

    // ---------- pantalla 7: la escalera que crece hasta el escritorio ----------
    if (t < T8 + .5) {
      const entra = eo(pr(t, C.a, C.a + .7)), fuera = eio(pr(t, T8, T8 + .5)), sube = eio(pr(t, C.nomas - .3, C.chamba + .2));
      const P = camara({ yaw: lerp(.62, .36, sube) - .4 * fuera + .02 * Math.sin(t * .4), pitch: lerp(-.12, -.4, sube), dist: lerp(8.8, 7.1, entra) + .3 * sube, tx: lerp(-.25, .3, sube), ty: lerp(.45, .95, sube), tz: 0, f: 1500, cy: 950, cx: 540 - 600 * fuera });
      ctx.save(); ctx.globalAlpha = 1 - fuera;
      // piso de oficina
      for (let i = -7; i <= 7; i++) linea3(P, [i * .5, 0, -2.4], [i * .5, 0, 2.4], .08, 1.2);
      for (let j = -4; j <= 4; j++) linea3(P, [-3.6, 0, j * .55], [3.6, 0, j * .55], .08, 1.2);
      // contornos punteados de los escalones (desde «trabajo») y el escritorio arriba
      const aF = ap(t, C.trabajo - .1, .5) * .35;
      const sH = back(pr(t, C.revisame - .1, C.revisame + .25)), sC = back(pr(t, C.cubreme - .1, C.cubreme + .25)), sB = back(pr(t, C.dia - .1, C.dia + .25));
      if (sB < .5) fantasma(P, ESC.caja - .35, ESC.caja + .35, .9, aF);
      if (sC < .5) fantasma(P, ESC.carp - .35, ESC.carp + .35, .48, aF);
      if (sH < .5) fantasma(P, ESC.hoja - .35, ESC.hoja + .35, .21, aF);
      // escritorio (la meta)
      { const aM = ap(t, C.trabajo - .1, .4), x = ESC.mesa;
        for (const [dx, dz] of [[-.82, -.45], [.82, -.45], [-.82, .45], [.82, .45]]) ppCaja(P, I3, x + dx - .05, x + dx + .05, 0, .95, dz - .05, dz + .05, { a: aM, tono: 10, luz: 26, lw: 1.8 });
        ppCaja(P, I3, x - .2, x + .82, .55, .95, -.48, .48, { a: aM, tono: 12, luz: 30, lw: 1.8 });
        ppCaja(P, I3, x - .9, x + .9, .95, 1.05, -.55, .55, { a: aM, tono: 18, luz: 40, lw: 2.2, borde: 1 }); }
      // escalones que caen en su lugar
      if (sC > .01) carpetasEsc(P, ppXf(ESC.carp, (1 - sC) * 1.4, 0), clamp(sC * 2));
      if (sH > .01) resma3(P, ppXf(ESC.hoja, (1 - sH) * 1.4, 0), clamp(sH * 2));
      if (sB > .01) cajaEsc(P, ppXf(ESC.caja, (1 - sB) * 1.4, 0), clamp(sB * 2));
      // la pila que cae sobre el escritorio, y el gafete
      const sP = pr(t, C.ya - .1, C.ya + .15);
      if (sP > 0) { const y = 1.05 + (1 - ei(sP)) * 2.2; carpetasEsc(P, ppXf(ESC.mesa + .05, y, 0, .08, .9), 1); cajaEsc(P, ppXf(ESC.mesa + .55, y, .05, -.1, .85), 1); resma3(P, ppXf(ESC.mesa + .05, y + .44, 0, .25, .8), 1);
        const ag = ap(t, C.chamba - .1, .3); if (ag > 0) gafete(P, ppXf(ESC.mesa + .25, 1.05, -.6, .05, 1.1 * back(pr(t, C.chamba - .1, C.chamba + .25))), ag); }
      // la figura que sube cargando
      const stops = [[C.a, [-2.15, 0, .05]], [C.nomas - .9, [-1.95, 0, .05]], [C.nomas, [ESC.hoja, .216, 0]], [C.cubreme, [ESC.carp, .48, 0]], [C.dia, [ESC.caja, .9, 0]]];
      let k = stops.findIndex(([ts]) => ts > t + .2); if (k < 0) k = stops.length; const cur = stops[Math.max(0, k - 1)], nxt = stops[Math.min(stops.length - 1, k)];
      const camina = k === 1, u = k > 0 && k < stops.length ? (camina ? pr(t, C.trabajo - .3, nxt[0] + .2) : eio(pr(t, nxt[0] - .2, nxt[0] + .2))) : 1; const A = cur[1], B = k < stops.length ? nxt[1] : cur[1];
      const pos = [lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * .4 * (u > 0 && u < 1 && !camina ? 1 : 0), lerp(A[2], B[2], u)], pf = P(...pos);
      if (pf) {
        const kk = pf.s * 1.35 / 340, nivel = Math.max(0, k - 2) + (u > .5 && k < stops.length && k >= 2 ? 1 : 0), carga = t > C.ya ? 0 : 1;
        ppFigura(pf.x, pf.y, kk, entra, { bi: carga ? -.35 : -.2, ci: carga ? 1.9 : 0, bd: carga ? .35 : .2 + .25 * ap(t, C.chamba, .3), cd: carga ? -1.9 : 0, paso: camina && u > 0 && u < 1 ? Math.sin(t * 9) * .7 : u > 0 && u < 1 ? .6 : Math.sin(t * 1.5) * .05, lw: 5 });
        if (carga) { const cx = pf.x, cy = pf.y - 205 * kk, w = [80, 100, 130, 150][Math.min(3, nivel)] * kk * 1.3, h = [12, 36, 64, 90][Math.min(3, nivel)] * kk * 1.3; rr(cx - w / 2, cy - h / 2, w, h, 4); ctx.fillStyle = 'rgb(22,22,22)'; ctx.fill(); ctx.strokeStyle = fg(entra); ctx.lineWidth = 3; ctx.stroke(); if (nivel === 0) for (let i = 0; i < 2; i++) linea(cx - w * .35, cy - h * .1 + i * 5, cx + w * .2, cy - h * .1 + i * 5, entra * .5, 1.5); if (nivel >= 2) { rr(cx - w * .15, cy - h * .25, w * .3, h * .15, 4); ctx.fillStyle = 'rgb(4,4,4)'; ctx.fill(); } }
      }
      ctx.restore();
    }

    // ---------- pantalla 8: del letrerito chiquito al letrero gigante; la mano se detiene ----------
    if (t > T8 && t < T9 + .55) {
      const entra = eo(pr(t, T8, T8 + .7)), fuera = eio(pr(t, T9, T9 + .55)), sube = eio(pr(t, C.preguntate - .2, C.lleva + .4));
      const P = camara({ yaw: -.12 + .06 * Math.sin(t * .3), pitch: lerp(-.22, -.5, sube), dist: lerp(5, 7.5, sube) + 1.5 * (1 - entra), tx: lerp(-.4, 0, sube), ty: lerp(.7, 1.6, sube), tz: lerp(2.2, 6.5, sube), f: 1500, cy: lerp(1000, 1180, sube), cx: 520 + 600 * (1 - entra) });
      ctx.save(); ctx.globalAlpha = 1 - fuera;
      // suelo
      for (let j = 0; j < 14; j++) linea3(P, [-6, 0, j * 1.3 - 1], [6, 0, j * 1.3 - 1], .07 * (1 - j / 14), 1.2);
      // camino de pasos (curva) hasta el letrero gigante
      const camino = u => [lerp(-1.25, .1, u) + Math.sin(u * 5) * .7 * (1 - u), lerp(1.2, 15, u)];
      const nP = 26, prog = eio(pr(t, C.pidan, C.poco + .2));
      for (let i = 0; i < nP; i++) { const u = i / nP; if (u > prog) break; const [x, z] = camino(u), [x2, z2] = camino(u + .01), ry = Math.atan2(x2 - x, z2 - z), sd = i % 2 ? 1 : -1; huella3(P, x + Math.cos(ry) * .12 * sd, z - Math.sin(ry) * .12 * sd, ry, 1, ap(t, C.pidan + u * (C.poco + .2 - C.pidan), .2)); }
      { const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60 * prog, [x, z] = camino(u), p = P(x, .004, z); if (p) pts.push([p.x, p.y]); } ctx.save(); ctx.setLineDash([2, 14]); trazo(pts, 1, .45, 3); ctx.restore(); }
      // el letrero gigante al final
      const aL = ap(t, C.chiquito, .5); if (aL > 0) { const [x, z] = camino(1); ppLetrero(P, ppXf(x, 0, z + .6, .15), { k: 3.0 * (.85 + .15 * aL), a: aL, feo: .7, t, lw: 2 }); }
      // la ventanita con el letrerito chiquito (primer plano)
      { const X = ppXf(-.98, .55, 1.0, -.35); ppCaja(P, X, -.42, .42, 0, .06, -.04, .04, { tono: 16, luz: 36 }); ppCaja(P, X, -.42, .42, .8, .86, -.04, .04, { tono: 16, luz: 36 }); ppCaja(P, X, -.42, -.36, 0, .86, -.04, .04, { tono: 16, luz: 36 }); ppCaja(P, X, .36, .42, 0, .86, -.04, .04, { tono: 16, luz: 36 }); ppCaja(P, X, -.36, .36, .4, .45, -.02, .02, { tono: 16, luz: 36 }); ppCaja(P, X, -.025, .025, .06, .8, -.02, .02, { tono: 16, luz: 36 });
        ppPoli(P, [[-.36, .06], [.36, .06], [.36, .8], [-.36, .8]].map(([x, y]) => X(x, y, .01)), fg(.035), .2, 1);
        const gl = .6 + .4 * Math.sin(t * 1.4) + .6 * Math.sin(pr(t, C.chiquito - .1, C.chiquito + .6) * Math.PI), v = [[.12, .14], [.24, .14], [.24, .26], [.12, .26]].map(([x, y]) => P(...X(x, y, -.03)));
        if (v.every(Boolean)) { ctx.beginPath(); v.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = fg(.85); ctx.fill(); const c = P(...X(.18, .2, -.04)); if (c) ppHalo(c.x, c.y, 40 * gl, .5 * gl); } }
      // la mano que se detiene antes del primer paso, en calma
      const aH = ap(t, C.no - .15, .5); if (aH > 0) { const [x, z] = camino(.02), p = P(x, .9, z); if (p) ppMano(p.x + 230, p.y - 10 + Math.sin(t * 1.1) * 6 + (1 - aH) * 120, .8, aH, { rot: -.12 + .03 * Math.sin(t * .8), lw: 4.5 }); }
      ctx.restore();
    }
    // ---------- pantalla 9: vuelve la puerta, serena; el zapato se retira; la pregunta ----------
    if (t > T9) {
      const entra = eo(pr(t, T9, T9 + .6)), ret = eio(pr(t, C.fue, C.ultimo + .6)), firme = eio(pr(t, C.ultimo, C.chiq9 + .3));
      ppPuerta(t, { yaw: lerp(.3, .16, entra) + .02 * Math.sin(t * .4), pitch: -.04, dist: lerp(9.6, 7.5, eio(pr(t, C.fin8 + 1.2, C.fin8 + 2.0))) + .6 * (1 - entra), tx: .3, ty: 1.85, cy: 694, abre: lerp(.34, .25, firme), zap: 1 - ret, luz: .75 + .15 * Math.sin(t * 1.25), a: entra, polvo: .6 });
      // la pregunta final, en cursiva, hasta el último cuadro
      const o = { f: 'serif', z: 100 }, l1 = [['¿Cuál ', C.cual], ['fue ', C.fue], ['tu ', C.el], ['último', C.ultimo]], l2 = [['sí ', C.si], ['chiquito?', C.chiq9]];
      const g = ctx.createLinearGradient(0, 1060, 0, 1400); g.addColorStop(0, bg(0)); g.addColorStop(.3, bg(.65 * entra)); g.addColorStop(.75, bg(.65 * entra)); g.addColorStop(1, bg(0)); ctx.fillStyle = g; ctx.fillRect(0, 1060, 1080, 340);
      for (const [l, y] of [[l1, 1180], [l2, 1285]]) { let x = 540 - ancho(l.map(p => p[0]).join(''), o) / 2; for (const [s, tc] of l) { palabra(s, x, y, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); } }
    }
    // el golpe en cursiva: «¿A dónde te lleva?» (completo y legible hasta 1.3 s después de decirlo)
    {
      const ag = sal(t, C.fin8 + 1.4, .35); if (ag > 0 && t > C.preguntate - .2) { const o = { f: 'serif', z: 112, a: ag }, partes = [['¿A ', C.preguntate + .25], ['dónde ', C.donde], ['te ', C.te8], ['lleva?', C.lleva]]; let x = 540 - ancho(partes.map(p => p[0]).join(''), o) / 2; for (const [s, tc] of partes) { palabra(s, x, 325, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); } }
    }

  },
});
