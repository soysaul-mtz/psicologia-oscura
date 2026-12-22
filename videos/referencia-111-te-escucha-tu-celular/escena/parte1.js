// Parte 1 · pantallas 0, 1 y 2: el celular que «escucha», la pared de 17,260 apps y el micrófono en corte (mundo blanco).
const COLS = 12, FILAS = 17, PARED_Z = 7.06;
const SLOTS = []; for (let j = FILAS - 1; j >= 0; j--) for (let i = 0; i < COLS; i++) SLOTS.push({ i, j, x: (i - 5.5) * .82, y: .9 + j * .8, k: Math.floor(hash(i, j, 1) * 8), d: hash(i, j, 2), u: (hash(i, j, 3) - .5) * 360, v: (hash(i, j, 4) - .5) * 900 });

function pantallaInicio(H, t, C, ad) {
  ctx.fillStyle = fg(.05); ctx.fillRect(-300, -H, 600, 2 * H);
  const g = ctx.createRadialGradient(0, -H * .25, 20, 0, -H * .25, H * 1.1); g.addColorStop(0, fg(.27)); g.addColorStop(1, fg(.02)); ctx.fillStyle = g; ctx.fillRect(-300, -H, 600, 2 * H);
  const llega = t > .78 ? Math.exp(-(t - .78) * 4.5) : 0;   // pulso de la pantalla cuando la voz entra al micrófono
  if (llega > .01) { ctx.fillStyle = fg(.18 * llega); ctx.fillRect(-300, -H, 600, 2 * H); const ra = (t - .78) * 900; aro(0, H * .2, ra, .7 * llega, 10); }
  ctx.save(); ctx.strokeStyle = fg(.4 + .3 * llega); ctx.lineWidth = 4;
  for (let k = 0; k < 7; k++) { ctx.beginPath(); for (let x = -300; x <= 300; x += 20) { const y = H * .1 + k * 46 + Math.sin(x * .012 + t * 1.3 + k * .7) * 26; x === -300 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  ctx.restore();
  rr(-250, -H + 34, 70, 14, 7); ctx.fillStyle = fg(.55); ctx.fill(); for (let i = 0; i < 3; i++) { rr(170 + i * 24, -H + 32, 16, 18, 4); ctx.fillStyle = fg(.55); ctx.fill(); }
  // íconos del inicio (aparecen cuando entra la pared)
  const ai = ap(t, C.unos + .2, .4);
  if (ai > 0) for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const n = r * 4 + c, sale = t > C.juntaron ? .55 + .45 * Math.sin(t * 9 + n) : 1; celIcono(-195 + c * 130, -H + 190 + r * 150, 46 * back(pr(t, C.unos + .2 + n * .03, C.unos + .5 + n * .03)), n * 3, ai * sale, { lw: 4 }); }
  // dock
  for (let c = 0; c < 4; c++) { const tc = 1.35 + c * .24, sac = Math.sin(pr(t, tc, tc + .35) * Math.PI), k = 1 + .22 * sac; ctx.save(); ctx.translate(-195 + c * 130, H - 120 - 22 * sac); ctx.rotate(Math.sin((t - tc) * 40) * .2 * sac); ctx.scale(k, k); celIcono(0, 0, 44, [3, 1, 0, 2][c], 1, { lw: 4.5, lleno: .25 * sac }); ctx.restore(); }
  // el pulso del micrófono viaja por dentro hasta la pantalla y la «despierta»
  { const u = eio(pr(t, 1.0, 2.05)); if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const v = Math.max(0, u - k * .035), x = lerp(-116, 0, v) + Math.sin(v * 7) * 70 * (1 - v), y = lerp(H + 20, -60, v); disco(x, y, 22 - k * 3, (1 - k / 6) * .95); }
    const w = pr(t, 2.05, 2.6); if (w > 0 && t < C.salio) { aro(0, -60, 40 + w * 260, (1 - w) * .9, 8); aro(0, -60, 70, .8, 7, t * 9, t * 9 + 4.2); } }
  rr(-110, H - 30, 220, 10, 5); ctx.fillStyle = fg(.6); ctx.fill();
  // el anuncio del tenis que salta en la pantalla
  if (ad > 0) {
    const k = rebote(t, C.salio - .05, .45) * (1 - .9 * eio(pr(t, C.unos, C.unos + .35))), salto = Math.abs(Math.sin((t - C.salio) * 4.2)) * 34 * clamp(1 - (t - C.salio) / 6, .3, 1);
    ctx.save(); ctx.translate(0, -60); ctx.scale(k, k);
    ctx.shadowColor = fg(.5); ctx.shadowBlur = 40; rr(-262, -330, 524, 600, 44); ctx.fillStyle = bg(.94); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.stroke();
    linea(200, -290, 226, -264, .7, 4); linea(226, -290, 200, -264, .7, 4);
    ctx.save(); ctx.translate(0, -80 - salto); ctx.rotate(-.08 + Math.sin(t * 4.2) * .04); celTenis(0, 0, .8, 1, { lw: 6, relleno: .1 }); ctx.restore();
    ellipse(0, 40, 170 - salto * 1.2, 14, .25);
    rr(-200, 92, 280, 20, 10); ctx.fillStyle = fg(.55); ctx.fill(); rr(-200, 128, 190, 16, 8); ctx.fillStyle = fg(.3); ctx.fill();
    rr(-200, 180, 400, 64, 32); ctx.fillStyle = fg(.95); ctx.fill();
    ctx.save(); ctx.strokeStyle = bg(1); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, 212); ctx.lineTo(26, 212); ctx.moveTo(10, 196); ctx.lineTo(26, 212); ctx.lineTo(10, 228); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  rr(-300, -H, 600, 2 * H, 50); ctx.strokeStyle = fg(.55); ctx.lineWidth = 12; ctx.stroke();
  celBrillo(H, t, 1.6);
}
function ellipse(x, y, rx, ry, a) { if (rx <= 0) return; ctx.save(); ctx.fillStyle = fg(a); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }

// onda de voz que entra al micrófono
function onda(t, M, t0, t1, t2) {
  const head = Math.pow(pr(t, t0, t1), .85), tail = eio(pr(t, t1 - .25, t2)); if (head <= tail + .002) return;
  const S = [-200, M.y - 560], Q = [M.x - 330, M.y - 30], B = u => [(1 - u) ** 2 * S[0] + 2 * (1 - u) * u * Q[0] + u * u * M.x, (1 - u) ** 2 * S[1] + 2 * (1 - u) * u * Q[1] + u * u * M.y];
  for (let s = 0; s < 3; s++) {
    ctx.save(); if (!s) { ctx.shadowColor = fg(1); ctx.shadowBlur = 26; } ctx.strokeStyle = fg([1, .65, .4][s]); ctx.lineWidth = [10, 6, 4][s]; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let k = 0; k <= 90; k++) {
      const u = lerp(tail, head, k / 90), [x, y] = B(u), [x2, y2] = B(Math.min(1, u + .01)), L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L;
      const env = Math.pow(Math.sin(Math.PI * k / 90), .8) * (1 - .85 * u * u) * (.7 + .3 * Math.sin(u * 9 + t * 3)), amp = 95 * env * [1, .7, .45][s];
      const d = amp * Math.sin(u * 70 - t * 22 + s * 1.7) * (.6 + .4 * Math.sin(u * 23 + s));
      k ? ctx.lineTo(x + nx * d, y + ny * d) : ctx.moveTo(x + nx * d, y + ny * d);
    }
    ctx.stroke(); ctx.restore();
  }
}

function icono3(P, x, y, z, s, k, a, o) { // ícono plano sobre un plano vertical (mira hacia la cámara)
  const O = P(x, y, z), A = P(x + .1, y, z), B = P(x, y - .1, z); if (!O || !A || !B) return null;
  ctx.save(); ctx.transform((A.x - O.x) / 10, (A.y - O.y) / 10, (B.x - O.x) / 10, (B.y - O.y) / 10, O.x, O.y); celIcono(0, 0, s, k, a, o); ctx.restore(); return O;
}

const giroCel = t => lerp(.72, .34, eio(pr(t, 0, 3))) + .05 * Math.sin(t * .4) - .012 * t;
function escenaCelular(t, C) {
  const z0 = eio(pr(t, 0, C.juras)), z1 = eio(pr(t, C.juras - .2, C.escucha + .5));
  const u1 = eio(pr(t, C.unos - .15, C.invest + .7)), u2 = eio(pr(t, C.juntaron - .1, C.aplicaciones + .1)), u3 = eio(pr(t, C.pasaron, C.buscaban));
  const A = { yaw: lerp(-.45, -.15, eio(pr(t, 0, 3))) + .04 * Math.sin(t * .45), pitch: lerp(-.86, -.98, eio(pr(t, 0, 3))), dist: lerp(6.9, 6.0, eo(pr(t, 0, 3.2))) - .45 * z1, tx: .1 * z1, ty: 0, tz: -.3 * z1, f: 2300, cy: lerp(1175, 1090, eio(pr(t, 0, 2.6))) + 20 * z1 };
  const B = { yaw: -.62 + .05 * Math.sin(t * .4), pitch: -.5, dist: 9.6, tx: -.95, ty: .95, tz: .2, f: 2300, cy: 1060 };
  const D = { yaw: .34 + .05 * Math.sin(t * .3) - .06 * u3, pitch: -.12, dist: 18.5 - 2.2 * u3, tx: 0, ty: 6.9, tz: 4.6, f: 1650, cy: 1000 };
  const mix = (k) => lerp(lerp(A[k], B[k], u1), D[k], u2);
  const P = camara({ yaw: mix('yaw'), pitch: mix('pitch'), dist: mix('dist'), tx: mix('tx'), ty: mix('ty'), tz: mix('tz'), f: mix('f'), cy: mix('cy'), cx: 540 });
  // piso técnico
  const ap0 = ap(t, C.unos - .2, .5);
  if (ap0 > 0) { for (let i = -7; i <= 7; i++) linea3(P, [i, 0, -4], [i, 0, 9], ap0 * .09, 1.4); for (let j = -4; j <= 9; j++) linea3(P, [-7, 0, j], [7, 0, j], ap0 * .09, 1.4); }
  // pared de aplicaciones (detrás de todo)
  const ad = ap(t, C.juntaron - .05, .5), ver = t > C.juntaron - .1;
  const nRev = t > C.revisando - .1 ? Math.floor(SLOTS.length * Math.pow(pr(t, C.revisando - .1, C.afuera + .2), 2.1)) : -1;
  if (ver) {
    caja(P, 0, .25, PARED_Z + .3, 5.3, 14.1, .24, { tono: .14, a: ad, lw: 2.5 });
    for (let j = 0; j <= FILAS; j++) linea3(P, [-5.1, .5 + j * .8, PARED_Z + .04], [5.1, .5 + j * .8, PARED_Z + .04], ad * .1, 1);
  }
  // hilitos de datos hacia afuera (detrás de los íconos)
  const hilo = pr(t, C.mandaba - .35, C.mandaba + .9);
  if (hilo > 0) SLOTS.forEach((s, n) => {
    const h0 = ap(t, C.mandaba - .35 + s.d * 1.1, .35); if (h0 <= 0) return;
    const e = [s.x * 1.5 - 1 - hash(s.i, s.j, 7) * 1.2, s.y * 1.1 + .8 + hash(s.i, s.j, 8) * 1.4, PARED_Z - 6], b = [s.x, s.y, PARED_Z - .02];
    const p = P(...b), q = P(...e.map((v, m) => lerp(b[m], v, h0))); if (!p || !q) return; linea(p.x, p.y, q.x, q.y, .38 * h0, 1.6);
    const u = (t * .9 + s.d) % 1, r = P(...e.map((v, m) => lerp(b[m], v, u * h0))); if (r) disco(r.x, r.y, 3.4, h0 * Math.sin(u * Math.PI));
  });
  // íconos: salen del celular y vuelan a su lugar en la pared
  const vuelan = [];
  if (ver) SLOTS.forEach((s, n) => {
    const t0 = C.juntaron + .02 + s.d * 1.55, p = eio(pr(t, t0, t0 + .6)); if (p <= 0) return;
    if (p < 1) { vuelan.push([s, p]); return; }
    const rev = n <= nRev, actual = n === nRev, al = rev ? .62 : 1;
    const O = icono3(P, s.x, s.y, PARED_Z, 30, s.k, al, { lw: 3, fondo: .95 });
    if (rev && O && !actual) disco(O.x + O.s * .22, O.y - O.s * .22, Math.max(1.5, O.s * .035), .8);
  });
  // estación de medición
  const est = u1 > 0 ? 1 : 0;
  if (est) {
    const g1 = rebote(t, C.invest - .1, .45), g2 = eio(pr(t, C.invest + .15, C.invest + .6)), g3 = rebote(t, C.invest + .45, .4), a = ap(t, C.unos - .1, .3);
    caja(P, -2.2, 0, .3, .55, .14, .45, { tono: .22, a, lw: 2.5 });
    caja(P, -2.2, .14, .3, .08, 2.25 * g1, .08, { tono: .3, a, lw: 2 });
    if (g2 > .005) { const xe = lerp(-2.2, .02, g2); caja(P, (xe - 2.2) / 2, 2.3, .3, (xe + 2.2) / 2, .1, .07, { tono: .3, a, lw: 2 }); }
    if (g3 > .01) {
      caja(P, 0, 2.3 - .5 * g3, .3, .15, .5 * g3, .15, { tono: .25, a, lw: 2.4 }); aro3(P, 0, 2.3 - .5 * g3 - .01, .3, .1, a, 2.5);
      const lente = P(0, 1.79, .3);
      // cono de medición sobre el celular (mientras está abajo)
      const cono = g3 * (1 - u2) * (.55 + .25 * Math.sin(t * 7));
      if (lente && cono > .02) for (const [cx, cz] of [[-.6, -1.3], [.6, -1.3], [.6, 1.3], [-.6, 1.3]]) { const q = P(cx, .14, cz); if (q) linea(lente.x, lente.y, q.x, q.y, cono * .35, 1.5); }
      // haz que revisa la pared, ícono por ícono
      if (nRev >= 0 && nRev < SLOTS.length && lente) { const s = SLOTS[nRev], q = P(s.x, s.y, PARED_Z - .05); if (q) { linea(lente.x, lente.y, q.x, q.y, .55, 2); const r = q.s * .42; ctx.save(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { ctx.beginPath(); ctx.moveTo(q.x + sx * r, q.y + sy * r * .55); ctx.lineTo(q.x + sx * r, q.y + sy * r); ctx.lineTo(q.x + sx * r * .55, q.y + sy * r); ctx.stroke(); } ctx.restore(); disco(lente.x, lente.y, 7, 1); } }
    }
    // monitor con su línea de señal
    const am = ap(t, C.invest + .3, .3) * a;
    if (am > 0) {
      caja(P, -2.2, 1.0, -.02, .58, .78 * am, .05, { tono: .18, a: am, lw: 2 });
      const zf = -.08; for (let k = 1; k < 4; k++) linea3(P, [-2.72, 1.0 + k * .195, zf], [-1.68, 1.0 + k * .195, zf], am * .18, 1);
      const pts = []; for (let k = 0; k <= 40; k++) { const x = -2.7 + k * .025, n = hash(k, Math.floor(t * 12), 3) - .5; pts.push([x, 1.39 + n * .05 * (1 + 2 * Math.exp(-((k - ((t * 22) % 40)) ** 2) / 8)), zf]); }
      poli3(P, pts, { cerrado: false, a: am, lw: 2.2 });
    }
  }
  // aros del micrófono «como si oyera» (en el plano de la mesa, el celular los tapa)
  const Xc = celXf({ rz: giroCel(t), x: 0, y: 0, z: 0 }), mw = Xc(-.26, CEL.h * .5, -CEL.l);
  for (let k = 0; k < 5; k++) { const t0 = C.escucha - .12 + k * .32, u = pr(t, t0, t0 + 1.3); if (u > 0 && u < 1) aro3(P, mw[0], mw[1], mw[2], .12 + u * 2.4, (1 - u) * .9 * (1 - u1), 3, 64); }
  // el celular
  const adT = ap(t, C.salio - .05, .2);
  const r = celular(P, { rz: giroCel(t), mic: clamp(pr(t, .66, .8) * (1 - .55 * pr(t, 1.0, 2.4)) + .9 * ap(t, C.escucha - .1, .2) * sal(t, C.unos, .5) + .3 * Math.sin(t * 8) ** 2 * ap(t, C.escucha, .2) * sal(t, C.unos, .4)), pant: H => pantallaInicio(H, t, C, adT) });
  // contorno con brillo en el arranque (que resalte contra el negro)
  const cb = sal(t, 2.9, .6); if (cb > 0 && r) { const q = CEL_OUT.map(([u, v]) => P(...Xc(u, CEL.h, v))); if (!q.some(p => !p)) { ctx.save(); ctx.shadowColor = fg(1); ctx.shadowBlur = 30; celCamino(q); ctx.strokeStyle = fg(cb); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); } }
  // íconos volando (por delante de todo)
  vuelan.sort((a, b) => b[0].d - a[0].d).forEach(([s, p]) => {
    const w0 = Xc(s.u / 300 * CEL.sw, CEL.h + .02, -s.v / 300 * CEL.sw), x = lerp(w0[0], s.x, p), y = lerp(w0[1], s.y, p) + Math.sin(p * Math.PI) * 2.2, z = lerp(w0[2], PARED_Z, p);
    icono3(P, x, y, z, 30 * lerp(.5, 1, p), s.k, 1, { lw: 3, fondo: .95 });
  });
  return r;
}

function plano(t, C) { // mundo blanco: corte técnico del micrófono
  const t0 = C.buscaban, z = 1 + .05 * eio(pr(t, t0, C.b)) + .03 * Math.sin(t * .8);
  ctx.save(); ctx.translate(540 + Math.sin(t * .6) * 6, 1000 + Math.cos(t * .5) * 5); ctx.scale(z, z); ctx.translate(-540, -1000);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // marco de plano
  const am = ap(t, t0, .3);
  for (const [x, y, sx, sy] of [[96, 300, 1, 1], [984, 300, -1, 1], [96, 1610, 1, -1], [984, 1610, -1, -1]]) { linea(x, y, x + sx * 50, y, am * .7, 3); linea(x, y, x, y + sy * 50, am * .7, 3); }
  // corte del celular (se revela de izquierda a derecha)
  const rev = eio(pr(t, t0 - .12, t0 + .45));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 780, -20 + 1080 * rev, 460); ctx.clip();
  ctx.strokeStyle = fg(1); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-20, 830); ctx.lineTo(870, 830); ctx.arcTo(990, 830, 990, 950, 120); ctx.lineTo(990, 1002); ctx.moveTo(990, 1028); ctx.lineTo(990, 1050); ctx.arcTo(990, 1170, 870, 1170, 120); ctx.lineTo(-20, 1170); ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = fg(.45); ctx.beginPath(); ctx.moveTo(-20, 850); ctx.lineTo(866, 850); ctx.arcTo(970, 850, 970, 950, 100); ctx.lineTo(970, 1002); ctx.moveTo(970, 1028); ctx.lineTo(970, 1050); ctx.arcTo(970, 1150, 866, 1150, 100); ctx.lineTo(-20, 1150); ctx.stroke();
  linea(-20, 878, 900, 878, .8, 2.5); for (let x = 0; x < 890; x += 16) linea(x, 880, x, 902, .22, 1.5); linea(-20, 904, 900, 904, .6, 2);
  rr(300, 958, 600, 26, 4); ctx.strokeStyle = fg(.9); ctx.lineWidth = 2.5; ctx.stroke(); for (let x = 316; x < 890; x += 22) disco(x, 971, 2.4, .5);
  for (const [x, y, w, h] of [[360, 926, 96, 32], [482, 936, 56, 22], [570, 930, 76, 28], [680, 940, 40, 18]]) { rr(x, y, w, h, 3); ctx.strokeStyle = fg(.85); ctx.lineWidth = 2.5; ctx.stroke(); for (let k = 0; k < w; k += 12) linea(x + k + 4, y + h, x + k + 4, y + h + 6, .5, 1.5); }
  ctx.save(); rr(-20, 1010, 660, 128, 10); ctx.strokeStyle = fg(.9); ctx.lineWidth = 2.5; ctx.stroke(); ctx.clip(); for (let x = -160; x < 700; x += 22) linea(x, 1140, x + 130, 1010, .18, 1.6); ctx.restore();
  // el micrófono diminuto en su hueco
  rr(780, 990, 80, 46, 6); ctx.fillStyle = bg(1); ctx.fill(); ctx.strokeStyle = fg(1); ctx.lineWidth = 3; ctx.stroke(); linea(792, 1010, 848, 1010, .6, 2);
  linea(860, 1004, 990, 1004, .9, 2.5); linea(860, 1026, 990, 1026, .9, 2.5);
  for (let k = 0; k < 4; k++) { const u = ((t * .7 + k / 4) % 1); disco(lerp(985, 868, u), 1015, 2.4, .5 * Math.sin(u * Math.PI)); }
  for (const x of [120, 560]) { aro(x, 1170 - 30, 9, .6, 2); linea(x - 6, 1140, x + 6, 1140, .6, 2); }
  ctx.restore();
  // marca sobre el micrófono
  const mk = pulso(t, C.micro - .05, .4, .25), amk = ap(t, C.sola - .1, .3);
  if (amk > 0) { aro(822, 1013, 66 * mk, amk, 3, 0, 6.2832, [10, 8]); }
  // lupa de detalle (círculo de plano)
  const ad = rebote(t, C.sola - .05, .45), ad0 = ap(t, C.sola - .05, .2);
  if (ad0 > 0) {
    const cx = 660, cy = 560, R = 200 * ad;
    linea(lerp(822, cx, .5) - 20, 960, cx - 60, cy + R * .95, ad0 * .7, 2.5, [6, 8]); linea(870, 965, cx + 80, cy + R * .93, ad0 * .7, 2.5, [6, 8]);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fillStyle = bg(ad0); ctx.fill(); ctx.clip(); ctx.translate(cx, cy); ctx.scale(ad, ad);
    for (let x = -200; x <= 200; x += 40) linea(x, -200, x, 200, ad0 * .08, 1); for (let y = -200; y <= 200; y += 40) linea(-200, y, 200, y, ad0 * .08, 1);
    rr(-200, 40, 400, 30, 4); ctx.strokeStyle = fg(ad0 * .8); ctx.lineWidth = 3; ctx.stroke();
    rr(-120, -90, 220, 130, 14); ctx.fillStyle = bg(ad0); ctx.fill(); ctx.strokeStyle = fg(ad0); ctx.lineWidth = 5; ctx.stroke();
    const vib = .5 + 1.5 * pulso(t, C.micro, .5, 1) + Math.sin(t * 2) * .3;
    ctx.beginPath(); for (let x = -100; x <= 80; x += 4) { const y = -38 + Math.sin(x * .09 + t * 6) * vib; x === -100 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = fg(ad0); ctx.lineWidth = 4; ctx.stroke();
    linea(-100, -8, 80, -8, ad0 * .6, 3, [8, 8]); for (let x = -90; x < 80; x += 30) disco(x, -8, 4, ad0 * .7);
    linea(100, -30, 200, -30, ad0, 4); linea(100, 10, 200, 10, ad0, 4); linea(100, -30, 100, -12, ad0, 4); linea(100, 10, 100, -8, ad0, 4);
    for (let k = 0; k < 3; k++) { const u = (t * .5 + k / 3) % 1, x = lerp(190, 110, u); aro(x, -10, 10, ad0 * .4 * Math.sin(u * Math.PI), 2, -1.2, 1.2); }
    ctx.restore(); aro(cx, cy, R, ad0, 5); aro(cx, cy, R + 14, ad0 * .3, 2);
  }
  // la app que lo prendería, con su interruptor (se queda en apagado)
  const ai = ap(t, C.aplicacion - .08, .25);
  if (ai > 0) {
    celIcono(200, 560, 60 * rebote(t, C.aplicacion - .08, .35), 1, ai, { lw: 5 });
    const ti = ap(t, C.prendiera - .1, .25);
    linea(268, 560, lerp(268, 300, ti), 560, ai * .7, 3, [6, 8]); linea(420, 560, lerp(420, 455, ti), 560, ti * .7, 3, [6, 8]);
    if (ti > 0) { rr(302, 526, 116, 68, 34); ctx.fillStyle = bg(ti); ctx.fill(); ctx.strokeStyle = fg(ti); ctx.lineWidth = 4; ctx.stroke(); const emp = 14 * Math.sin(pr(t, C.prendiera + .05, C.prendiera + .5) * Math.PI) + 5 * Math.sin(pr(t, C.avisarte - .1, C.avisarte + .35) * Math.PI * 2); disco(336 + emp, 560, 22, ti); }
    for (let k = 0; k < 3; k++) { const u = (t * .8 + k / 3) % 1; disco(lerp(270, 296, u), 560, 3, ai * .5); }
  }
  // lucecita apagada y medidor de aguja esperando
  const al = ap(t, C.cosa - .05, .3);
  if (al > 0) {
    ctx.save(); ctx.strokeStyle = fg(al * .6); ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 30;
    ctx.beginPath(); ctx.moveTo(822, 1036); ctx.lineTo(822, 1250); ctx.lineTo(300, 1250); ctx.lineTo(300, 1330); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(840, 1036); ctx.lineTo(840, 1250); ctx.lineTo(740, 1290); ctx.lineTo(740, 1330); ctx.stroke(); ctx.restore();
    const k = rebote(t, C.cosa - .05, .4);
    ctx.save(); ctx.translate(300, 1420); ctx.scale(k, k);
    aro(0, 0, 50, al, 5); linea(-16, 50, -16, 84, al, 4); linea(16, 50, 16, 84, al, 4); rr(-30, 84, 60, 30, 6); ctx.strokeStyle = fg(al); ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, 30); ctx.lineTo(-14, 0); ctx.quadraticCurveTo(-8, -18, 0, 0); ctx.quadraticCurveTo(8, -18, 14, 0); ctx.lineTo(14, 30); ctx.strokeStyle = fg(al * .7); ctx.lineWidth = 3; ctx.stroke();
    const parp = .22 + .1 * Math.sin(pr(t, C.avisarte - .1, C.avisarte + .5) * Math.PI * 3);
    for (let i = 0; i < 8; i++) { const an = -Math.PI / 2 + (i - 3.5) * .4; linea(Math.cos(an) * 66, Math.sin(an) * 66, Math.cos(an) * 92, Math.sin(an) * 92, al * parp, 3, [4, 6]); }
    ctx.restore();
    ctx.save(); ctx.translate(740, 1500); ctx.scale(k, k);
    aro(0, 0, 170, al, 5, Math.PI, 2 * Math.PI); linea(-190, 0, 190, 0, al, 5); aro(0, 0, 130, al * .3, 2, Math.PI, 2 * Math.PI);
    for (let i = 0; i <= 18; i++) { const an = Math.PI + i / 18 * Math.PI, L = i % 3 ? 14 : 28; linea(Math.cos(an) * 150, Math.sin(an) * 150, Math.cos(an) * (150 - L), Math.sin(an) * (150 - L), al * .85, i % 3 ? 2 : 3.5); }
    const tiem = .025 * Math.sin(t * 17) + .02 * Math.sin(t * 7.3), sacudida = .1 * Math.sin(pr(t, C.prendiera, C.prendiera + .6) * Math.PI) + .06 * Math.sin(pr(t, C.avisarte, C.avisarte + .5) * Math.PI);
    const an = Math.PI + .14 + tiem + sacudida; linea(0, 0, Math.cos(an) * 140, Math.sin(an) * 140, al, 5); disco(0, 0, 14, al); disco(0, 0, 6, 1, bg(al));
    ctx.restore();
  }
  ctx.restore();
}

PARTE(1, {
  cues: q => ({
    tenis: q(0, 'tenis'), alta: q(0, 'alta'), salio: q(0, 'salió'), anuncio: q(0, 'anuncio'), tenis2: q(0, 'tenis', 1), juras: q(0, 'juras'), escucha: q(0, 'escucha'),
    unos: q.ini(1), invest: q(1, 'investigadores'), comprobar: q(1, 'comprobarlo'), juntaron: q(1, 'juntaron'), diecisiete: q(1, 'diecisiete'), aplicaciones: q(1, 'aplicaciones'),
    pasaron: q(1, 'pasaron'), ano: q(1, 'año'), revisando: q(1, 'revisando'), mandaba: q(1, 'mandaba'), afuera: q(1, 'afuera'),
    buscaban: q.ini(2), sola: q(2, 'sola'), cosa: q(2, 'cosa'), aplicacion: q(2, 'aplicación'), prendiera: q(2, 'prendiera'), micro: q(2, 'micrófono'), avisarte: q(2, 'avisarte'),
  }),
  blanco: C => [[C.buscaban - .08, C.b]],
  sfx: C => [['whoosh', .12, .35], ['tic', 1.05, .45], ['notificacion', C.salio - .05, .5], ['pop', C.anuncio, .35], ['radar', C.escucha - .1, .5],
    ['whoosh', C.unos - .12, .4], ['metal', C.invest, .4], ['escaner', C.comprobar - .1, .35], ['subida', C.juntaron - .05, .4], ['contador', C.diecisiete - .1, .5], ['golpe', C.aplicaciones + .35, .5],
    ['tictac', C.ano - .05, .45], ['flash', C.buscaban - .16, .5], ['interruptor', C.prendiera + .05, .4]],
  dibuja(t, C) {
    if (INV) { plano(t, C); return; }
    const r = escenaCelular(t, C);
    // la onda de voz que entra por el micrófono (en coordenadas de pantalla)
    if (r && r.mic && t < 2.4) onda(t, r.mic, .06, .8, 1.55);
    if (r && r.mic && t > .76 && t < 2) { const f = Math.exp(-(t - .78) * 4); const g = ctx.createRadialGradient(r.mic.x, r.mic.y, 0, r.mic.x, r.mic.y, 170); g.addColorStop(0, fg(.95 * f)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(r.mic.x - 170, r.mic.y - 170, 340, 340); aro(r.mic.x, r.mic.y, 30 + (t - .78) * 420, f, 5); }
    // contador de apps
    const an = ap(t, C.diecisiete - .15, .25);
    if (an > 0) {
      const fin = pr(t, C.aplicaciones + .3, C.aplicaciones + .55), s = 1 + .08 * Math.sin(fin * Math.PI);
      rr(250, 318, 580, 250, 40); ctx.fillStyle = bg(.82 * an); ctx.fill();
      ctx.save(); ctx.translate(540, 410); ctx.scale(s, s); T(miles(cuenta(t, C.diecisiete - .1, C.aplicaciones + .3, 17260)), 0, 0, { z: 150, w: 800, a: an }); ctx.restore();
      etiqueta('APPS', 540, 520, { a: ap(t, C.aplicaciones - .1, .25) });
    }
    // un año que pasa
    const aa = ap(t, C.ano - .1, .25);
    if (aa > 0) {
      const cx = 790, cy = 1470, p = pr(t, C.ano, C.afuera + .25); disco(cx, cy, 118 * aa, .85, bg(.85 * aa));
      for (let m = 0; m < 12; m++) { const a0 = -Math.PI / 2 + m / 12 * 6.2832 + .04, a1 = a0 + 6.2832 / 12 - .08, lleno = clamp(p * 12 - m); aro(cx, cy, 100, aa * .25, 8, a0, a1); if (lleno > 0) aro(cx, cy, 100, aa, 8, a0, lerp(a0, a1, lleno)); }
      const g = -Math.PI / 2 + p * 6.2832; disco(cx + Math.cos(g) * 100, cy + Math.sin(g) * 100, 9, aa);
      etiqueta('1 AÑO', cx, cy, { a: aa, z: 30 });
    }
  },
});
