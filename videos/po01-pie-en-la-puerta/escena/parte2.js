// Parte 2 · pantallas 4 a 6: el calendario que se rebobina, la ventana con el letrerito diminuto, las 100 casas donde 76 aceptan
// el letrero gigante, la puerta que se abre con cada sí y la cabeza encadenada a su reflejo.
const mezcla = (A, B, u) => { const o = {}; for (const k in A) o[k] = lerp(A[k], B[k] ?? A[k], u); return o; };
const GRID = []; for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) GRID.push({ i, j, x: (i - 4.5) * 1.7, z: (j - 4.5) * 1.7, h: hash(i, j, 13), d: Math.hypot(i - 4.5, j - 4.5) });
const RANGO = []; GRID.map((g, n) => n).sort((p, q) => GRID[p].h - GRID[q].h).forEach((n, r) => RANGO[n] = r);
const I3 = (x, y, z) => [x, y, z];

// ---- calendario de escritorio (3D) que se rebobina ----
function calendario(t, P, flips, a) {
  const pg = (phi, dz) => { const c = Math.cos(phi), s = Math.sin(phi); return (u, v) => [u, 2.5 - v * c, -dz - v * s]; };   // u: −1..1, v: 0..2.3 desde el borde de arriba
  // tablero de atrás y base
  ppCaja(P, I3, -1.15, 1.15, -.1, 2.6, .05, .14, { a, tono: 10, luz: 22, lw: 2 });
  ppCaja(P, I3, -1.2, 1.2, -.18, -.08, -.6, .2, { a, tono: 12, luz: 28, lw: 2 });
  // hojas apiladas
  for (let i = 4; i >= 1; i--) { const F = pg(0, -i * .012 + .05); ppPoli(P, [F(-1, 0), F(1, 0), F(1, 2.3 + i * .01), F(-1, 2.3 + i * .01)], 'rgb(14,14,14)', a * .35, 1.4); }
  const hoja = (phi, dz, al, marca) => {
    const F = pg(phi, dz), fr = Math.cos(phi) > -.05;
    ppPoli(P, [F(-1, 0), F(1, 0), F(1, 2.3), F(-1, 2.3)], fr ? 'rgb(22,22,22)' : 'rgb(12,12,12)', al, 2.4);
    if (!fr) return;
    ppPoli(P, [F(-1, 0), F(1, 0), F(1, .55), F(-1, .55)], fg(al * .32), al * .8, 2);                     // franja del mes (sin letras)
    { const p = P(...F(-.45, .28)), q = P(...F(.45, .28)); if (p && q) linea(p.x, p.y, q.x, q.y, al * .85, Math.max(3, p.s * .09)); }
    for (let r = 0; r <= 5; r++) { const p = P(...F(-.9, .7 + r * .3)), q = P(...F(.9, .7 + r * .3)); if (p && q) linea(p.x, p.y, q.x, q.y, al * .3, 1.4); }
    for (let c = 0; c <= 7; c++) { const u = -.9 + c * (1.8 / 7), p = P(...F(u, .7)), q = P(...F(u, 2.2)); if (p && q) linea(p.x, p.y, q.x, q.y, al * .3, 1.4); }
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const p = P(...F(-.9 + (c + .3) * (1.8 / 7), .7 + (r + .3) * .3)); if (p) disco(p.x, p.y, Math.max(1.5, p.s * .022), al * .55); }
    if (marca > 0) { const p = P(...F(-.9 + 3.5 * (1.8 / 7), .7 + 2.5 * .3)); if (p) { aro(p.x, p.y, p.s * .17, al * marca, 4, -1.4, -1.4 + 6.1 * marca); } }
  };
  hoja(0, 0, a, flips.marca);
  for (const f of flips.lista) hoja(f, .01, a, 0);
  // argollas
  for (let i = 0; i < 7; i++) { const p = P(-.9 + i * .3, 2.55, -.02); if (p) { aro(p.x, p.y - p.s * .02, p.s * .07, a, 3, Math.PI * .9, Math.PI * 2.1); } }
}
// ---- mano con el índice estirado (la punta en x, y) ----
function manoDedo(x, y, k, a, rot = 0) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const formas = [() => { ctx.beginPath(); ctx.roundRect(-16, -2, 34, 170, 17); }, () => { ctx.beginPath(); ctx.roundRect(-30, 140, 150, 160, 48); }, () => { ctx.beginPath(); ctx.roundRect(14, 128, 50, 58, 22); }, () => { ctx.beginPath(); ctx.roundRect(56, 134, 48, 56, 22); }, () => { ctx.beginPath(); ctx.roundRect(92, 146, 40, 52, 20); }, () => { ctx.beginPath(); ctx.ellipse(-30, 210, 26, 60, -.5, 0, 6.2832); }, () => { ctx.beginPath(); ctx.rect(-4, 290, 112, 120); }];
  ctx.strokeStyle = fg(a); ctx.lineWidth = 10; for (const f of formas) { f(); ctx.stroke(); }
  ctx.fillStyle = 'rgb(16,16,16)'; for (const f of formas) { f(); ctx.fill(); } ctx.fillStyle = fg(a * .06); for (const f of formas) { f(); ctx.fill(); }
  for (const yy of [60, 100]) linea(-8, yy, 10, yy, a * .45, 2.5); rr(-9, 6, 20, 26, 8); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.restore();
}
// ---- cabeza de perfil (mira a la derecha) ----
function cabezaPerfil(x, y, k, a) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const forma = () => { ctx.beginPath(); ctx.moveTo(-60, 230); ctx.lineTo(-58, 150); ctx.bezierCurveTo(-120, 120, -140, 20, -130, -50); ctx.bezierCurveTo(-118, -150, -30, -200, 40, -186); ctx.bezierCurveTo(100, -172, 128, -120, 126, -66); ctx.lineTo(124, -40); ctx.lineTo(150, 6); ctx.quadraticCurveTo(152, 18, 128, 22); ctx.lineTo(132, 46); ctx.quadraticCurveTo(122, 56, 128, 66); ctx.quadraticCurveTo(130, 92, 112, 104); ctx.quadraticCurveTo(80, 116, 40, 112); ctx.lineTo(30, 150); ctx.lineTo(34, 230); ctx.closePath(); };
  forma(); ctx.strokeStyle = fg(a); ctx.lineWidth = 7; ctx.stroke(); ctx.fillStyle = 'rgb(14,14,14)'; ctx.fill(); ctx.fillStyle = fg(a * .05); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-30, -20); ctx.quadraticCurveTo(-10, -50, 10, -20); ctx.quadraticCurveTo(0, 20, -20, 10); ctx.strokeStyle = fg(a * .35); ctx.lineWidth = 3; ctx.stroke();   // oreja
  ctx.restore();
}
// ---- cadena de eslabones a lo largo de una curva ----
function cadena(p0, p1, comba, a, t, tensa) {
  if (a <= .003) return; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 + comba, B = u => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * mx + u * u * p1[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * my + u * u * p1[1]];
  const N = 15; ctx.save(); ctx.lineWidth = 4;
  for (let i = 0; i < N; i++) {
    const u = (i + .5) / N, [x, y] = B(u), [x2, y2] = B(Math.min(1, u + .01)), an = Math.atan2(y2 - y, x2 - x), vib = tensa * Math.sin(t * 60 + i) * 2;
    ctx.save(); ctx.translate(x, y + vib); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(0, 0, 17, i % 2 ? 4 : 9, 0, 0, 6.2832); ctx.fillStyle = 'rgb(18,18,18)'; ctx.fill(); ctx.strokeStyle = fg(a * (.8 + .2 * tensa)); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}

PARTE(2, {
  cues: q => ({
    pero: q.ini(4), dos: q(4, 'dos'), antes: q(4, 'antes'), pedido: q(4, 'pedido'), ridiculo: q(4, 'ridículo'), letrerito: q(4, 'letrerito'), chiquito: q(4, 'chiquito'), ventana: q(4, 'ventana'),
    con: q.ini(5), letrero: q(5, 'letrero'), gigante: q(5, 'gigante'), aceptaron: q(5, 'aceptaron'), setenta: q(5, 'setenta'), seis: q(5, 'seis'), cien: q(5, 'cien'),
    se: q.ini(6), llama: q(6, 'llama'), pie: q(6, 'pie'), puerta: q(6, 'puerta'), despues: q(6, 'después'), primer: q(6, 'primer'), si: q(6, 'sí'),
    ves: q(6, 'ves'), alguien: q(6, 'alguien'), ayuda: q(6, 'ayuda'), no: q(6, 'no'), contra: q(6, 'contradecirte'),
  }),
  sfx: C => [['vuelta', C.pero + .35, .45], ['pagina', C.dos, .4], ['whoosh', C.pedido - .1, .4], ['clic', C.letrerito + .05, .5], ['tic', C.chiquito, .4],
    ['whoosh', C.con - .12, .4], ['encendido', C.aceptaron, .45], ['golpe_grave', C.seis, .6], ['puerta', C.llama, .5], ['latido', C.despues, .45],
    ['resorte', C.si, .35], ['ojo', C.ves - .05, .45], ['cuerda', C.contra, .5]],
  dibuja(t, C) {
    const TV = C.pedido - .15, TG = C.con - .15, TP = C.se - .15, TE = C.ves - .25;
    ppCielo(t, { cy: 1050, lat: 1, neb: 1 });
    ppPulsoLuz(t, 540, 1050, 760, .8);

    // ---------- pantalla 4a: el calendario que se rebobina ----------
    if (t < TV + .5) {
      const fuera = eio(pr(t, TV, TV + .5)), entra = eo(pr(t, C.a, C.a + .6));
      const P = camara({ yaw: -.32 + .1 * entra + .04 * Math.sin(t * .5) - .9 * fuera, pitch: -.14, dist: lerp(9.5, 6.4, entra) - .4 * pr(t, C.dos, TV), tx: 0, ty: 1.25, tz: 0, f: 1500, cx: 540 - 700 * fuera, cy: 990 });
      const lista = []; for (let k = 0; k < 14; k++) { const t0 = lerp(C.pero + .3, C.antes + .45, eio(k / 13)), u = pr(t, t0, t0 + .32); if (u > 0 && u < 1) lista.push(Math.PI * (1 - eio(u))); }
      calendario(t, P, { lista, marca: eio(pr(t, C.antes + .5, C.antes + 1.0)) }, 1 - fuera);
      etiqueta('2 SEMANAS ANTES', 540, 420, { a: ap(t, C.dos - .08, .25) * (1 - fuera), z: 32 });
    }

    // ---------- pantalla 4b: la ventana y el letrerito diminuto ----------
    if (t > TV && t < TG + .5) {
      const entra = eo(pr(t, TV, TV + .6)), zoom = eio(pr(t, C.chiquito - .2, C.chiquito + .35)) * (1 - eio(pr(t, C.ventana - .1, C.ventana + .5))), fuera = eio(pr(t, TG, TG + .5));
      const S = [.45, -.42, .1];
      const cam = mezcla({ yaw: -.34, pitch: -.1, dist: 4.4, tx: .1, ty: -.05, tz: 0, cy: 880 }, { yaw: -.2, pitch: -.06, dist: 1.9, tx: S[0], ty: S[1], tz: 0, cy: 880 }, zoom);
      cam.yaw += .05 * Math.sin(t * .5) + .25 * (1 - entra); cam.dist += 4 * fuera + 2 * (1 - entra); cam.cx = 540 + 600 * (1 - entra);
      const P = camara({ ...cam, f: 1500 }), a = 1 - fuera;
      ctx.save(); ctx.globalAlpha = a;
      // interior: luz tenue y cortinas
      { const v = [[-.9, -.8, .3], [.9, -.8, .3], [.9, .8, .3], [-.9, .8, .3]].map(p => P(...p)); if (v.every(Boolean)) { const g = ctx.createRadialGradient(v[0].x * .5 + v[2].x * .5, v[0].y * .5 + v[2].y * .5, 10, v[0].x * .5 + v[2].x * .5, v[0].y * .5 + v[2].y * .5, Math.abs(v[1].x - v[0].x)); g.addColorStop(0, fg(.16)); g.addColorStop(1, fg(.03)); ctx.beginPath(); v.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); }
        for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const pts = []; for (let k = 0; k <= 12; k++) { const yy = .8 - k * (1.6 / 12), xx = sd * (.88 - i * .07 - Math.sin(k * .9 + i + t * .8) * .025 - (k / 12) * .1 * (1 - i / 6)); const p = P(xx, yy, .28); if (p) pts.push([p.x, p.y]); } trazo(pts, 1, .3, 2); } }
      // vidrio y su brillo
      ppPoli(P, [[-.86, -.78, .12], [.86, -.78, .12], [.86, .78, .12], [-.86, .78, .12]], fg(.04), .3, 1.5);
      { const d = ((t * .25) % 1.6) - .8; for (const off of [0, .14]) { const p = P(d + off - .3, .78, .11), q = P(d + off + .3, -.78, .11); if (p && q) linea(p.x, p.y, q.x, q.y, .08, off ? 6 : 14); } }
      // pared con su hueco
      { const out = [[-2.6, -2.6, 0], [2.6, -2.6, 0], [2.6, 2.4, 0], [-2.6, 2.4, 0]].map(p => P(...p)), hole = [[-.9, -.8, 0], [-.9, .8, 0], [.9, .8, 0], [.9, -.8, 0]].map(p => P(...p));
        if (out.every(Boolean) && hole.every(Boolean)) { ctx.beginPath(); out.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); hole.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = 'rgb(11,11,11)'; ctx.fill('evenodd');
          for (let r = -6; r <= 5; r++) { const y = r * .38 + .1; if (y > -.95 && y < .95) { linea3(P, [-2.6, y, -.001], [-1.05, y, -.001], .1, 1.4); linea3(P, [1.05, y, -.001], [2.6, y, -.001], .1, 1.4); } else linea3(P, [-2.6, y, -.001], [2.6, y, -.001], .1, 1.4); } } }
      // marco, travesaños y repisa
      for (const [x0, x1, y0, y1] of [[-1.02, -.9, -.8, .8], [.9, 1.02, -.8, .8], [-1.02, 1.02, .8, .92], [-.03, .03, -.8, .8], [-.9, .9, -.03, .03]]) ppCaja(P, I3, x0, x1, y0, y1, -.06, .14, { tono: 16, luz: 38, lw: 2 });
      ppCaja(P, I3, -1.15, 1.15, -.94, -.8, -.3, .14, { tono: 18, luz: 40, lw: 2.2 });
      // el letrerito pegado en el vidrio
      const pega = pr(t, C.letrerito - .02, C.letrerito + .12);
      if (pega > 0) {
        const k = .07 * (1 + .25 * Math.sin(pega * Math.PI)), v = [[-k, -k], [k, -k], [k, k], [-k, k]].map(([x, y]) => P(S[0] + x, S[1] + y, S[2] - .004));
        if (v.every(Boolean)) { ctx.beginPath(); v.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = fg(.85); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 1.5; ctx.stroke();
          ctx.save(); for (const yy of [.025, -.015]) { const p = P(S[0] - .045, S[1] + yy, S[2] - .006), q = P(S[0] + .045 * (yy > 0 ? 1 : .4), S[1] + yy, S[2] - .006); if (p && q) { ctx.strokeStyle = 'rgb(20,20,20)'; ctx.lineWidth = Math.max(1.2, p.s * .012); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } } ctx.restore(); }
        // aro que señala lo chiquito
        const ac = ap(t, C.chiquito - .1, .3) * sal(t, C.ventana + .2, .3), c = P(...S); if (ac > 0 && c) { aro(c.x, c.y, c.s * .16 + 8 * Math.sin(t * 4), ac * .8, 2.5, 0, 6.2832, [8, 8]); }
      }
      // la mano que lo pega
      const am = ap(t, C.ridiculo - .1, .35) * sal(t, C.chiquito - .25, .35), c = P(S[0], S[1], S[2] - .02);
      if (am > 0 && c) { const ida = eio(pr(t, C.ridiculo - .1, C.letrerito)), press = Math.sin(pr(t, C.letrerito - .05, C.letrerito + .2) * Math.PI); manoDedo(c.x + (1 - ida) * 300 + 6 * press, c.y + (1 - ida) * 420 + 6 * press, c.s * .0026 * (1 - .05 * press), am, -.5); if (ida < 1) { /* el cuadrito viaja en la punta */ rr(c.x + (1 - ida) * 300 - 9, c.y + (1 - ida) * 420 - 9, 18, 18, 2); ctx.fillStyle = fg(am * .85); ctx.fill(); } }
      ctx.restore();
    }

    // ---------- pantalla 5: las 100 casas; ahora 76 aceptan el letrero gigante ----------
    if (t > TG && t < TP + .5) {
      const entra = eo(pr(t, TG, TG + 1.0)), fuera = eio(pr(t, TP - .05, TP + .25)), sacude = t > C.seis ? Math.exp(-(t - C.seis) * 7) : 0;
      const P = camara({ yaw: .2 + .1 * pr(t, TG, TP), pitch: -.8, dist: lerp(16, 31, entra) - 1.5 * pr(t, TG + 1, TP), tx: 0, ty: 0, tz: 0, f: 1500, cx: 540 + Math.sin(t * 60) * 12 * sacude, cy: 990 });
      ctx.save(); ctx.globalAlpha = 1 - fuera;
      const prof = GRID.map((g, n) => ({ n, z: P(g.x, 0, g.z)?.z ?? 0 })).sort((p, q) => q.z - p.z);
      for (const { n } of prof) {
        const g = GRID[n], sube = back(pr(t, TG + .05 + g.d * .06, TG + .4 + g.d * .06)); if (sube <= .003) continue;
        const r = RANGO[n], si = r < 76, tl = C.aceptaron + r * (C.seis - C.aceptaron) / 76, enc = si ? ap(t, tl, .2) : 0, X = ppXf(g.x, 0, g.z, 0, sube);
        ppCasa(P, X, { luz: lerp(.04, 1, enc), puerta: .1 + .75 * enc, tono: enc > .5 ? 12 : 4, lw: enc > .5 ? 2 : 1.3 });
        // el letrerito de la ventana (todas lo tienen)
        { const p = P(...X(.3, .39, -.43)); if (p) disco(p.x, p.y, 2.2, .9); }
        if (si && enc > 0) { ppLetrero(P, ppXf(g.x, 0, g.z - .78), { k: .62 * rebote(t, tl, .35), feo: 0, lw: 1.2, t }); const p = P(g.x, .5, g.z - .5); if (p) ppHalo(p.x, p.y, 80 * pulso(t, tl, .3, .4), .45 * enc); }
      }
      ctx.restore();
      const a76 = ap(t, C.setenta - .06, .3) * (1 - fuera);
      if (a76 > 0) { const kk = rebote(t, C.setenta - .06, .4) * pulso(t, C.seis, .35, .14); ctx.save(); ctx.translate(540 + Math.sin(t * 60) * 8 * sacude, 400); ctx.scale(kk, kk); T('76 %', 0, 0, { z: 180, w: 800, a: a76 }); ctx.restore(); }
    }

    // ---------- pantalla 6a: vuelve la puerta: el zapato no la deja cerrar y se abre con cada sí ----------
    if (t > TP && t < TE + .45) {
      const entra = eo(pr(t, TP + .1, TP + .5)), fuera = eio(pr(t, TE, TE + .45));
      const cierra = Math.sin(pr(t, C.llama - .15, C.pie) * Math.PI);
      const abre = .26 - .07 * cierra + .02 * Math.sin(pr(t, C.pie - .05, C.pie + .3) * Math.PI * 3) * (1 - pr(t, C.pie, C.pie + .5))
        + .09 * back(pr(t, C.puerta, C.puerta + .35)) + .1 * back(pr(t, C.primer, C.primer + .35)) + .13 * back(pr(t, C.si, C.si + .35));
      const d = ppPuerta(t, { yaw: .5 - .1 * pr(t, TP, TE) + .5 * fuera, pitch: -.06, dist: lerp(10, 7.2, entra) - .4 * pr(t, TP, TE), tx: .35, ty: 1.85, cy: 1000, cx: 540 - 650 * fuera, abre, a: entra * (1 - fuera), luz: 1 + .3 * ppLatido(t) + .5 * pr(t, C.puerta, C.si + .3) });
      // golpe contra el zapato
      const choque = t > C.pie - .05 ? Math.exp(-(t - C.pie + .05) * 9) * (t < C.pie + .6 ? 1 : 0) : 0;
      if (choque > .02 && d.suelo) for (let r = 0; r < 3; r++) { const w = pr(t, C.pie - .05 + r * .06, C.pie + .45 + r * .06); if (w > 0 && w < 1) aro(d.rendija.x, d.rendija.y + 260, 20 + w * 120, (1 - w) * .7 * entra, 3); }
      etiqueta('EL PIE EN LA PUERTA', 540, 430, { a: ap(t, C.llama - .05, .3) * sal(t, TE - .1, .3), z: 32 });
    }

    // ---------- pantalla 6b: la cabeza frente al espejo, encadenada a su reflejo ----------
    if (t > TE) {
      const entra = eo(pr(t, TE, TE + .5)), abre = eio(pr(t, C.alguien - .2, C.ayuda + .1)), tensa = eio(pr(t, C.contra - .1, C.contra + .25));
      const dx = (1 - entra) * 500, drift = Math.sin(t * .6) * 6, tiron = 18 * tensa + Math.sin(pr(t, C.no, C.contra) * Math.PI * 4) * 10 * (1 - tensa) * pr(t, C.no - .1, C.no);
      // espejo de pie
      const mx = 730 + dx, my = 900 + drift;
      ctx.save(); ctx.globalAlpha = entra;
      linea(mx - 120, my + 300, mx - 170, my + 560, 1, 6); linea(mx + 120, my + 300, mx + 170, my + 560, 1, 6); linea(mx, my + 300, mx, my + 520, .6, 5);
      ctx.beginPath(); ctx.ellipse(mx, my, 230, 330, 0, 0, 6.2832); ctx.fillStyle = 'rgb(20,20,20)'; ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 7; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(mx, my, 200, 300, 0, 0, 6.2832); ctx.fillStyle = 'rgb(8,8,8)'; ctx.fill(); ctx.strokeStyle = fg(.6); ctx.lineWidth = 3; ctx.stroke();
      for (let i = 0; i < 28; i++) { const an = i / 28 * 6.2832; linea(mx + Math.cos(an) * 208, my + Math.sin(an) * 309, mx + Math.cos(an) * 224, my + Math.sin(an) * 324, .45, 2.5); }
      ctx.save(); ctx.beginPath(); ctx.ellipse(mx, my, 198, 298, 0, 0, 6.2832); ctx.clip();
      const g = ctx.createRadialGradient(mx, my, 20, mx, my, 300); g.addColorStop(0, fg(.1 + .12 * abre)); g.addColorStop(1, fg(.01)); ctx.fillStyle = g; ctx.fillRect(mx - 220, my - 320, 440, 640);
      const sh = ((t * .3) % 2) - 1; for (const o of [0, 60]) linea(mx - 240 + sh * 300 + o, my + 320, mx + 40 + sh * 300 + o, my - 320, .07, o ? 10 : 26);
      // el reflejo: alguien que ayuda, con las manos abiertas
      ppFigura(mx, my + 240, .95, 1, { bi: lerp(-.25, -1.75, abre), ci: lerp(0, .5, abre), bd: lerp(.25, 1.75, abre), cd: lerp(0, -.5, abre), lw: 6 });
      if (abre > .05) for (const sd of [-1, 1]) { const hx = mx + sd * (44 + Math.sin(1.75) * 72 * .95 + Math.sin(1.75 - .5) * 66 * .95) * abre + sd * 44 * .95 * (1 - abre), hy = my + 240 - .95 * (222 - Math.cos(1.75) * 72 - Math.cos(1.25) * 66); aro(hx, hy, 14 + 4 * Math.sin(t * 3), abre * .6, 2); }
      ctx.restore(); ctx.restore();
      // la cabeza de perfil, mirando al espejo
      const hx = 270 - dx * .6 + tiron, hy = 930 + drift * .5;
      cabezaPerfil(hx, hy, 1.15, entra);
      // la cadena: de la sien de la cabeza al pecho del reflejo
      const ac = ap(t, C.ves + .25, .35);
      if (ac > 0) { const p0 = [hx + 40, hy - 60], p1 = [mx - 10, my + 30], prog = eio(pr(t, C.ves + .25, C.alguien + .1)); const p1b = [lerp(p0[0], p1[0], prog), lerp(p0[1], p1[1], prog)]; cadena(p0, p1b, 140 * (1 - tensa) * prog, ac * entra, t, tensa); disco(p0[0], p0[1], 9, ac); if (prog > .98) { disco(p1[0], p1[1], 9, ac); if (tensa > 0) aro(p1[0], p1[1], 20 + 60 * tensa, (1 - tensa) * .8, 3); } }
    }
  },
});
