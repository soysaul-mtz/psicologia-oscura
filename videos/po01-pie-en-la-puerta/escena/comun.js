// «El pie en la puerta» · piezas comunes (prefijo pp). Se carga antes de las tres partes.
// Cielo con estrellas y brasas, latido de luz, mallas 3D, la puerta con el zapato, las casas, la mano y la silueta.

// ================= cielo nocturno (fondo de diseño) =================
const ppR = rng(4242);
const PP_LEJOS = Array.from({ length: 320 }, () => ({ x: ppR() * 1180 - 50, y: ppR() * 2020 - 50, r: .4 + ppR() * .55, a: .1 + ppR() * .32, w: .25 + ppR() * .9, p: ppR() * 6.28, v: (ppR() - .5) * 2 }));
const PP_MEDIO = Array.from({ length: 44 }, () => ({ x: ppR() * 1180 - 50, y: ppR() * 2020 - 50, r: .9 + ppR() * .7, h: 6 + ppR() * 9, a: .21 + ppR() * .34, w: .2 + ppR() * .6, p: ppR() * 6.28, v: (ppR() - .5) * 5 }));
const PP_BRASA = Array.from({ length: 56 }, () => ({ x: ppR() * 1080, y: ppR() * 2020, r: .7 + ppR() * .9, a: .16 + ppR() * .26, vy: 10 + ppR() * 26, amp: 8 + ppR() * 26, f: .3 + ppR() * .7, w: 1.2 + ppR() * 2.4, p: ppR() * 6.28 }));
const PP_CRUZ = Array.from({ length: 9 }, () => ({ x: 80 + ppR() * 920, y: 120 + ppR() * 1680, L: 12 + ppR() * 16, a: .3 + ppR() * .3, w: .25 + ppR() * .35, p: ppR() * 6.28, v: (ppR() - .5) * 3 }));
const PP_HALO = (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,255,255,.42)'); r.addColorStop(.5, 'rgba(255,255,255,.09)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return k; })();
function ppHalo(x, y, r, a) { if (a <= .003 || r <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.drawImage(PP_HALO, x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
// latido doble (lub-dub), 0..~1
function ppLatido(t, per = 1.45) { const ph = ((t % per) + per) % per; return Math.exp(-(((ph - .06) / .07) ** 2)) + .6 * Math.exp(-(((ph - .32) / .08) ** 2)); }
// el cielo: calma 0 = inquieto (partes 1 y 2), 1 = sereno (parte 3). cx, cy = dónde va la neblina (detrás del objeto). lat = cuánto late.
function ppCielo(t, o = {}) {
  const { calma = 0, cx = 540, cy = 1000, neb = 1, lat = 0 } = o;
  const vel = lerp(1, .32, calma), tw = lerp(1, .42, calma), L = lat * ppLatido(t);
  // neblina en degradado radial, muy suave, que respira con el latido
  const nx = cx + Math.sin(t * .09) * 60, ny = cy + Math.cos(t * .07) * 45;
  let g = ctx.createRadialGradient(nx, ny, 0, nx, ny, 820); g.addColorStop(0, fg((.05 + .045 * L) * neb)); g.addColorStop(.4, fg((.02 + .018 * L) * neb)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const mx = 540 + Math.sin(t * .05 + 1) * 260, my = 560 + Math.cos(t * .04) * 160;
  g = ctx.createRadialGradient(mx, my, 0, mx, my, 620); g.addColorStop(0, fg(.018 * neb)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const vig = (x, y) => { const d = Math.hypot((x - 540) / 600, (y - 960) / 1000); return clamp(1.3 - d * .9, .12, 1); };
  // capa lejana: puntitos finísimos que titilan lento
  for (const s of PP_LEJOS) {
    const x = ((s.x + t * s.v * 3 * vel) % 1180 + 1180) % 1180 - 50, y = s.y + Math.sin(t * .06 + s.p) * 5;
    const k = .5 + .5 * Math.sin(t * s.w * tw + s.p); disco(x, y, s.r, s.a * (.25 + .75 * k * k) * vig(x, y));
  }
  // capa media: estrellas con halo suave
  for (const s of PP_MEDIO) {
    const x = ((s.x + t * s.v * vel) % 1180 + 1180) % 1180 - 50, y = s.y + Math.cos(t * .05 + s.p) * 8;
    const k = .5 + .5 * Math.sin(t * s.w * tw + s.p), a = s.a * (.35 + .65 * k) * vig(x, y);
    ppHalo(x, y, s.h, a * .9); disco(x, y, s.r, a * 1.4);
  }
  // estrellas con destello en cruz finito, titilan lento
  for (const s of PP_CRUZ) {
    const x = ((s.x + t * s.v * vel) % 1180 + 1180) % 1180 - 50, y = s.y + Math.sin(t * .05 + s.p) * 6, k = .5 + .5 * Math.sin(t * s.w * tw + s.p), a = s.a * (.2 + .8 * k * k) * vig(x, y), L = s.L * (.6 + .4 * k);
    if (a <= .01) continue; ppHalo(x, y, L * .7, a * .7); disco(x, y, 1.3, a * 1.3);
    for (const [dx, dy] of [[1, 0], [0, 1]]) { const g = ctx.createLinearGradient(x - dx * L, y - dy * L, x + dx * L, y + dy * L); g.addColorStop(0, fg(0)); g.addColorStop(.5, fg(a)); g.addColorStop(1, fg(0)); ctx.strokeStyle = g; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x - dx * L, y - dy * L); ctx.lineTo(x + dx * L, y + dy * L); ctx.stroke(); }
  }
  // brasas: suben y parpadean (más y más inquietas en tensión; pocas y lentas en calma)
  const n = Math.round(lerp(PP_BRASA.length, 14, calma));
  for (let i = 0; i < n; i++) {
    const s = PP_BRASA[i], y = ((s.y - t * s.vy * vel) % 2020 + 2020) % 2020 - 50, x = s.x + Math.sin(t * s.f * vel + s.p) * s.amp;
    const fl = clamp(.55 + .45 * Math.sin(t * s.w * tw * 2 + s.p) * Math.sin(t * s.w * tw * .7 + s.p * 2)), a = s.a * fl * vig(x, y) * lerp(1, .75, calma);
    ppHalo(x, y, 7 + s.r * 3, a * .5); disco(x, y, s.r, a);
    if (calma < .5) linea(x, y, x - Math.cos(t * s.f + s.p) * s.amp * .06, y + 5 + s.vy * .12, a * .35, s.r * .8);
  }
}
// pulso de luz detrás de un objeto (latido)
function ppPulsoLuz(t, x, y, r, k = 1) {
  const L = ppLatido(t) * k; if (L <= .01) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, fg(.07 * L)); g.addColorStop(.55, fg(.025 * L)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
}

// ================= 3D: mallas con caras rellenas =================
const PP_L = (() => { const v = [-.45, .8, -.42], n = Math.hypot(...v); return v.map(x => x / n); })();
// local → mundo: escala k, giro ry (vertical), inclinación rz (en su plano x-y) y posición
function ppXf(x = 0, y = 0, z = 0, ry = 0, k = 1, rz = 0) {
  const c = Math.cos(ry), s = Math.sin(ry), c2 = Math.cos(rz), s2 = Math.sin(rz);
  return (px, py, pz) => { const X1 = px * c2 - py * s2, Y1 = px * s2 + py * c2; return [x + (X1 * c + pz * s) * k, y + Y1 * k, z + (-X1 * s + pz * c) * k]; };
}
// V = vértices en mundo; F = caras (arreglos de índices u objetos {i, g, b})
function ppMalla(P, V, F, o = {}) {
  const { a = 1, tono = 16, luz = 42, lw = 2, borde = .85, contorno = 0 } = o; if (a <= .003) return null;
  const p = V.map(v => P(...v)); if (p.some(q => !q)) return null;
  const cs = F.map(f => {
    const ix = f.i || f; let z = 0; for (const i of ix) z += p[i].z;
    const A = V[ix[0]], B = V[ix[1]], C = V[ix[2]], u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], w = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(...n) || 1;
    return { ix, z: z / ix.length, s: Math.abs((n[0] * PP_L[0] + n[1] * PP_L[1] + n[2] * PP_L[2]) / L), f };
  }).sort((x, y) => y.z - x.z);
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = lw;
  if (contorno) { ctx.strokeStyle = fg(a); ctx.lineWidth = lw * 2.4; for (const c of cs) { ctx.beginPath(); c.ix.forEach((i, n) => n ? ctx.lineTo(p[i].x, p[i].y) : ctx.moveTo(p[i].x, p[i].y)); ctx.closePath(); ctx.stroke(); } ctx.lineWidth = lw * .6; }
  for (const c of cs) {
    ctx.beginPath(); c.ix.forEach((i, n) => n ? ctx.lineTo(p[i].x, p[i].y) : ctx.moveTo(p[i].x, p[i].y)); ctx.closePath();
    const gv = Math.round((c.f.g ?? tono) + (c.f.l ?? luz) * c.s); ctx.fillStyle = `rgba(${gv},${gv},${gv},${a})`; ctx.fill();
    const b = c.f.b ?? borde; if (b > 0) { ctx.strokeStyle = fg(a * b); ctx.stroke(); }
  }
  ctx.restore(); return p;
}
const PP_CARAS_CAJA = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
function ppCajaV(X, x0, x1, y0, y1, z0, z1) { return [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]].map(v => X(...v)); }
function ppCaja(P, X, x0, x1, y0, y1, z0, z1, o) { return ppMalla(P, ppCajaV(X, x0, x1, y0, y1, z0, z1), PP_CARAS_CAJA, o); }
// extrusión de un perfil lateral [s (adelante), y, medio ancho] → malla
function ppExtruir(X, prof) {
  const n = prof.length, V = [...prof.map(([s, y, w]) => X(-w, y, s)), ...prof.map(([s, y, w]) => X(w, y, s))], F = [{ i: [...Array(n).keys()] }, { i: [...Array(n).keys()].map(i => n + i) }];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.push([i, j, n + j, n + i]); }
  return { V, F };
}
// polígono en 3D relleno
function ppPoli(P, pts, relleno, a = 1, lw = 2) { const v = pts.map(p => P(...p)); if (v.some(p => !p)) return null; ctx.save(); ctx.beginPath(); v.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); if (relleno) { ctx.fillStyle = relleno; ctx.fill(); } if (a > 0) { ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore(); return v; }

// ================= el zapato (de vestir, sin marca) =================
const PP_SUELA = [[-.04, 0, .15], [1.06, 0, .125], [1.14, .045, .1], [1.08, .095, .125], [.3, .095, .13], [.26, .06, .13], [.02, .06, .14], [-.04, .095, .15], [-.07, .05, .15]];
const PP_CORTE = [[-.03, .095, .135], [.5, .095, .135], [1.04, .095, .11], [1.09, .13, .09], [1.06, .17, .095], [.97, .21, .11], [.84, .26, .125], [.72, .32, .13], [.6, .39, .125], [.52, .45, .115], [.44, .46, .115], [.34, .44, .12], [.2, .48, .125], [.07, .5, .13], [-.02, .45, .135], [-.06, .32, .135], [-.06, .19, .135]];
function ppZapato(P, X, a = 1) {
  if (a <= .003) return;
  const s = ppExtruir(X, PP_SUELA); ppMalla(P, s.V, s.F, { a, tono: 8, luz: 26, lw: 2, borde: .25, contorno: 1 });
  const c = ppExtruir(X, PP_CORTE); const pc = ppMalla(P, c.V, c.F, { a, tono: 7, luz: 34, lw: 2.2, borde: .22, contorno: 1 });
  if (!pc) return;
  // boca del zapato (hueco oscuro) y agujetas
  ppPoli(P, [[.03, .49, .09], [.2, .47, .1], [.36, .43, .085], [.36, .43, -.085], [.2, .47, -.1], [.03, .49, -.09]].map(([u, y, sx]) => X(sx, y + .006, u)), 'rgb(3,3,3)', a * .7, 2);
  for (let i = 0; i < 4; i++) { const u = .48 + i * .065, y = lerp(.45, .34, i / 3); linea3(P, X(-.11, y + .01, u), X(.11, y + .01, u + .05), a * .95, 3); linea3(P, X(.11, y + .01, u), X(-.11, y + .01, u + .05), a * .95, 3); const e1 = P(...X(-.115, y + .01, u)), e2 = P(...X(.115, y + .01, u)); if (e1 && e2) { aro(e1.x, e1.y, 3, a * .8, 1.5); aro(e2.x, e2.y, 3, a * .8, 1.5); } }
  // costura de la puntera
  const q = [[.98, .2], [.88, .25], [.78, .29]].map(([u, y]) => P(...X(.125, y, u))); if (q.every(Boolean)) { ctx.save(); ctx.setLineDash([3, 6]); ctx.strokeStyle = fg(a * .5); ctx.lineWidth = 1.6; ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.restore(); }
}

// ================= la puerta entreabierta (protagonista) =================
// o: cámara (yaw, pitch, dist, tx, ty, f, cx, cy), abre (ángulo de la hoja), zap (1 = zapato atorado, 0 = retirado), luz (rendija), a
function ppPuerta(t, o = {}) {
  const { yaw = .5, pitch = -.05, dist = 7.6, tx = .1, ty = 1.85, tz = 0, f = 1500, cx = 540, cy = 1110, abre = .3, zap = 1, luz = 1, a = 1, polvo = 1 } = o;
  const P = camara({ yaw, pitch, dist, tx, ty, tz, f, cx, cy }); if (a <= .003) return { P };
  const resp = luz * (.86 + .14 * Math.sin(t * 1.9));
  ctx.save(); ctx.globalAlpha = a;
  // piso: rejilla fina que se pierde
  for (let i = -6; i <= 6; i++) { const p = P(i * .7, 0, -8), q = P(i * .7, 0, 0); if (p && q) { const g = ctx.createLinearGradient(p.x, p.y, q.x, q.y); g.addColorStop(0, fg(0)); g.addColorStop(1, fg(.12)); ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } }
  for (let j = 0; j < 11; j++) linea3(P, [-4.2, 0, -j * .7], [4.2, 0, -j * .7], .11 * (1 - j / 11), 1.4);
  // abanico de luz que sale por la rendija sobre el piso
  { const p0 = P(.55, 0, -.02), p1 = P(1, 0, -.02), p2 = P(3.3, 0, -4.2), p3 = P(-.4, 0, -4.2); if (p0 && p1 && p2 && p3) { const g = ctx.createLinearGradient((p0.x + p1.x) / 2, (p0.y + p1.y) / 2, (p2.x + p3.x) / 2, (p2.y + p3.y) / 2); g.addColorStop(0, fg(.3 * resp)); g.addColorStop(.5, fg(.08 * resp)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath(); ctx.fill(); } }
  // el cuarto de adentro: luz
  { const v = [[-1, 0, .04], [1, 0, .04], [1, 3.6, .04], [-1, 3.6, .04]].map(p => P(...p)); if (v.every(Boolean)) { const g = ctx.createLinearGradient(v[3].x, v[3].y, v[0].x, v[0].y); g.addColorStop(0, fg(.32 * resp)); g.addColorStop(1, fg(.62 * resp)); ctx.beginPath(); v.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); } }
  // la hoja de la puerta (gira en la bisagra izquierda, hacia adentro)
  const th = abre, e = [Math.cos(th), 0, Math.sin(th)], nn = [-Math.sin(th), 0, Math.cos(th)];
  const XH = (u, y, w) => [-1 + u * e[0] + w * nn[0], y, u * e[2] + w * nn[2]];
  ppCaja(P, XH, .02, 1.98, .02, 3.57, 0, .11, { tono: 8, luz: 22, lw: 2.4, borde: .95 });
  // tableros de la hoja (cara de afuera)
  for (const [y0, y1] of [[.32, 1.62], [1.95, 3.3]]) { ppPoli(P, [[.28, y0], [1.72, y0], [1.72, y1], [.28, y1]].map(([u, y]) => XH(u, y, -.004)), null, .55, 2); ppPoli(P, [[.38, y0 + .1], [1.62, y0 + .1], [1.62, y1 - .1], [.38, y1 - .1]].map(([u, y]) => XH(u, y, -.004)), fg(.03), .3, 1.5); }
  // bisagras y manija
  for (const y of [.5, 3.05]) ppPoli(P, [[.02, y], [.12, y], [.12, y + .26], [.02, y + .26]].map(([u, yy]) => XH(u, yy, -.006)), fg(.15), .8, 1.5);
  { const r = P(...XH(1.78, 1.68, -.01)), k = P(...XH(1.78, 1.68, -.13)); if (r && k) { ctx.save(); ctx.beginPath(); ctx.ellipse(r.x, r.y, r.s * .045, r.s * .075, 0, 0, 6.2832); ctx.fillStyle = 'rgb(20,20,20)'; ctx.fill(); ctx.strokeStyle = fg(.8); ctx.lineWidth = 2; ctx.stroke(); linea(r.x, r.y, k.x, k.y, .9, k.s * .03); disco(k.x, k.y, k.s * .055, 1, 'rgb(34,34,34)'); aro(k.x, k.y, k.s * .055, .95, 2); disco(k.x - k.s * .015, k.y - k.s * .018, k.s * .016, .7); ctx.restore(); } }
  // la rendija: filo de luz en el canto de la hoja y en el marco
  { const p = P(...XH(1.98, .02, 0)), q = P(...XH(1.98, 3.57, 0)), r = P(1, 0, 0), s = P(1, 3.6, 0); if (p && q && r && s) { ctx.save(); ctx.shadowColor = fg(.9); ctx.shadowBlur = 30 * resp; linea(p.x, p.y, q.x, q.y, .9 * resp, 3); linea(r.x, r.y, s.x, s.y, .7 * resp, 2.5); ctx.restore(); } }
  // la pared con su hueco
  { const out = [[-3.6, 0, 0], [3.6, 0, 0], [3.6, 4.7, 0], [-3.6, 4.7, 0]].map(p => P(...p)), hole = [[-1, 0, 0], [-1, 3.6, 0], [1, 3.6, 0], [1, 0, 0]].map(p => P(...p));
    if (out.every(Boolean) && hole.every(Boolean)) {
      ctx.beginPath(); out.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); hole.forEach((p, n) => n ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath();
      const g = ctx.createRadialGradient(hole[3].x, hole[3].y - 200, 40, hole[3].x, hole[3].y - 200, 700); g.addColorStop(0, 'rgb(15,15,15)'); g.addColorStop(1, 'rgb(4,4,4)'); ctx.fillStyle = g; ctx.fill('evenodd');
      for (let i = 1; i < 9; i++) { const y = i * .52; linea3(P, [-3.6, y, -.001], [-1.2, y, -.001], .05, 1.2); linea3(P, [1.2, y, -.001], [3.6, y, -.001], .05, 1.2); }
      linea3(P, [-3.6, .22, -.002], [-1.2, .22, -.002], .4, 2); linea3(P, [1.2, .22, -.002], [3.6, .22, -.002], .4, 2);
    } }
  // marco de la puerta
  ppCaja(P, (x, y, z) => [x, y, z], -1.2, -1, 0, 3.76, -.08, .02, { tono: 18, luz: 40, lw: 2.2 });
  ppCaja(P, (x, y, z) => [x, y, z], -1.2, 1.2, 3.6, 3.82, -.08, .02, { tono: 18, luz: 40, lw: 2.2 });
  ppCaja(P, (x, y, z) => [x, y, z], 1, 1.2, 0, 3.76, -.08, .02, { tono: 18, luz: 40, lw: 2.2 });
  // polvo que flota en el haz de luz
  if (polvo > 0) for (let i = 0; i < 26; i++) { const u = ((hash(i, 1) + t * (.03 + hash(i, 2) * .05)) % 1), z = -u * 3.6, x = lerp(.75, lerp(.3, 2.6, hash(i, 3)), u), y = .15 + hash(i, 4) * 2.2 * (1 - u * .5) + Math.sin(t * .8 + i) * .08, p = P(x, y, z); if (p) disco(p.x, p.y, 1.2 + p.s * .006, .5 * resp * polvo * Math.sin(u * Math.PI) * (.5 + .5 * Math.sin(t * 2 + i))); }
  // el zapato atorado en la rendija (se retira hacia la cámara cuando zap baja)
  if (zap > .003) ppZapato(P, ppXf(1.62 + (1 - zap) * .9, 0, -.5 - (1 - zap) * 1.6, -.95, 1.25), zap);
  ctx.restore();
  return { P, rendija: P(1, 1.6, 0), suelo: P(.8, 0, -.4), manija: P(...XH(1.78, 1.68, -.1)) };
}

// ================= casa de maqueta =================
// local: frente hacia −z. o: luz (ventanas), puerta (1 abierta con luz, 0 cerrada), golpe (vibración de la puerta), a, tono
const PP_CASA_V = [[-.5, 0, -.42], [.5, 0, -.42], [.5, 0, .42], [-.5, 0, .42], [-.5, .62, -.42], [.5, .62, -.42], [.5, .62, .42], [-.5, .62, .42], [-.58, .6, -.52], [.58, .6, -.52], [.58, .6, .52], [-.58, .6, .52], [-.58, 1.02, 0], [.58, 1.02, 0], [.22, .8, .12], [.36, .8, .12], [.36, .8, .3], [.22, .8, .3], [.22, 1.12, .12], [.36, 1.12, .12], [.36, 1.12, .3], [.22, 1.12, .3]];
const PP_CASA_F = [[0, 1, 2, 3], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], { i: [8, 9, 13, 12], g: 22 }, { i: [11, 10, 13, 12], g: 22 }, [8, 11, 12], [9, 10, 13], [14, 15, 19, 18], [15, 16, 20, 19], [16, 17, 21, 20], [17, 14, 18, 21], [18, 19, 20, 21]];
const PP_CASA_FO = PP_CASA_F.map(f => f.g ? { ...f, g: 5 } : f);
function ppCasa(P, X, o = {}) {
  const { luz = 0, puerta = 0, golpe = 0, a = 1, tono = 12, lw = 1.6, detalle = 1 } = o; if (a <= .003) return null;
  const V = PP_CASA_V.map(v => X(...v)), p = ppMalla(P, V, tono < 6 ? PP_CASA_FO : PP_CASA_F, { a, tono, luz: tono < 6 ? 12 : 34, lw, borde: tono < 6 ? .45 : .9 }); if (!p) return null;
  if ((p[0].z + p[1].z + p[5].z + p[4].z) > (p[2].z + p[3].z + p[6].z + p[7].z)) return p;   // el frente mira hacia atrás: sin puerta ni ventanas
  const z = -.425, dx = Math.sin(golpe * 40) * .02 * golpe;
  const dp = [[-.1 + dx, 0], [.1 + dx, 0], [.1 + dx, .36], [-.1 + dx, .36]].map(([x, y]) => X(x, y, z));
  ppPoli(P, dp, puerta > .01 ? fg(.08 + .5 * puerta) : 'rgb(6,6,6)', a * .9, lw);
  if (detalle) for (const x0 of [-.4, .2]) { const w = [[x0, .3], [x0 + .2, .3], [x0 + .2, .48], [x0, .48]].map(([x, y]) => X(x, y, z)); ppPoli(P, w, luz > .01 ? fg(.06 + .62 * luz) : 'rgb(10,10,10)', a * .8, lw * .8); if (detalle > 1) { linea3(P, X(x0 + .1, .3, z), X(x0 + .1, .48, z), a * .5, 1); linea3(P, X(x0, .39, z), X(x0 + .2, .39, z), a * .5, 1); } }
  if (luz > .05) { const c = P(...X(0, .4, z - .05)); if (c) ppHalo(c.x, c.y, c.s * .9, .55 * luz * a); }
  if (puerta > .05) { const c = P(...X(dx, .15, z - .05)); if (c) ppHalo(c.x, c.y, c.s * .45, .5 * puerta * a); }
  return p;
}
// letrero de jardín: dos postes y tablero; k = tamaño (1 ≈ 1.6 de ancho), ladeo, feo = trazos chuecos y escurridos
function ppLetrero(P, X, o = {}) {
  const { k = 1, a = 1, ladeo = 0, feo = 1, t = 0, lw = 2 } = o; if (a <= .003 || k <= .003) return;
  const Xk = (x, y, z) => { const c = Math.cos(ladeo), s = Math.sin(ladeo), X1 = (x * c - y * s) * k, Y1 = (x * s + y * c) * k; return X(X1, Y1, z * k); };
  for (const x of [-.5, .5]) ppCaja(P, Xk, x - .04, x + .04, -.05, .62, -.03, .03, { a, tono: 10, luz: 26, lw });
  ppCaja(P, Xk, -.82, .82, .5, 1.42, -.04, .04, { a, tono: 16, luz: 34, lw: lw * 1.2, borde: 1 });
  // letras: rayitas gruesas mal pintadas
  const zf = -.045;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let r = 0; r < 2; r++) {
    const y0 = 1.17 - r * .38; let x = -.68;
    for (let wd = 0; wd < (r ? 2 : 3); wd++) {
      const L = .24 + hash(wd, r, 5) * .22; const pts = [];
      for (let i = 0; i <= 14; i++) { const u = i / 14, xx = x + u * L, yy = y0 + Math.sin(u * 22 + wd * 3 + r) * .07 * feo + (hash(i, wd + r * 7, 2) - .5) * .04 * feo; pts.push(P(...Xk(xx, yy, zf))); }
      if (pts.every(Boolean)) { ctx.strokeStyle = fg(a * .92); ctx.lineWidth = Math.max(2, pts[0].s * k * .045); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); }
      // escurridos de pintura
      if (feo > .3) for (let d = 0; d < 2; d++) { const xx = x + L * (.25 + d * .45), l = (.06 + hash(wd, d, r) * .16) * feo * (.7 + .3 * Math.sin(t * 1.5 + d)); const p = P(...Xk(xx, y0 - .05, zf)), q = P(...Xk(xx, y0 - .05 - l, zf)); if (p && q) { linea(p.x, p.y, q.x, q.y, a * .85, Math.max(1.5, p.s * k * .016)); disco(q.x, q.y, Math.max(1.5, q.s * k * .014), a * .85); } }
      x += L + .1;
    }
  }
  ctx.restore();
}

// ================= mano abierta (palma al frente, dedos arriba) =================
// la silueta se dibuja con la orilla gruesa y luego el relleno encima: queda solo el contorno exterior
function ppManoFormas(cierra = 0, abre = 0) {
  const fs = [];
  const dedos = [[-50, 128, -.12], [-16, 150, -.03], [18, 140, .05], [50, 106, .15]];
  dedos.forEach(([x, L, an]) => fs.push({ dedo: 1, x, y: -36, L: L * (1 - .5 * cierra), an: an * (1 + abre), w: 31 }));
  fs.push({ dedo: 1, x: -64, y: 62, L: 104 * (1 - .25 * cierra), an: -1.05 - .25 * abre, w: 34 });
  return fs;
}
function ppMano(x, y, k, a = 1, o = {}) {
  if (a <= .003 || k <= .003) return; const { rot = 0, cierra = 0, abre = 0, lw = 5, manga = 1, sy = 1 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k * sy); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const fs = ppManoFormas(cierra, abre);
  // forma con rotaciones: se arma figura por figura
  const traza = (fill) => {
    const shapes = [() => { ctx.beginPath(); ctx.roundRect(-78, -50, 156, 176, [46, 46, 40, 40]); }, () => { ctx.beginPath(); ctx.rect(-58, 110, 116, 150); }];
    for (const f of fs) shapes.push(() => { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.an); ctx.beginPath(); ctx.roundRect(-f.w / 2, -f.L, f.w, f.L + 30, f.w / 2); ctx.restore(); });
    for (const s of shapes) { s(); fill(); }
  };
  ctx.strokeStyle = fg(a); ctx.lineWidth = lw * 2; traza(() => ctx.stroke());
  ctx.fillStyle = 'rgb(16,16,16)'; traza(() => ctx.fill());
  ctx.fillStyle = fg(a * .06); traza(() => ctx.fill());
  // pliegues de los nudillos y líneas de la palma
  for (const f of fs.slice(0, 4)) { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.an); for (const u of [.36, .66]) { const yy = -f.L * u; linea(-9, yy, 9, yy, a * .45, 2.5); } ctx.restore(); }
  ctx.strokeStyle = fg(a * .4); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.quadraticCurveTo(0, 50, 60, 20); ctx.moveTo(-40, 70); ctx.quadraticCurveTo(-10, 60, 20, 100); ctx.stroke();
  if (manga) { rr(-74, 220, 148, 70, 10); ctx.fillStyle = 'rgb(16,16,16)'; ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.stroke(); linea(-74, 240, 74, 240, a * .5, 2); disco(40, 262, 6, a * .7); }
  ctx.restore();
}
// punta de cada dedo en coordenadas de pantalla (para los hilos de la marioneta)
function ppPuntas(x, y, k, o = {}) {
  const { rot = 0, cierra = 0, abre = 0, sy = 1 } = o, c = Math.cos(rot), s = Math.sin(rot);
  return ppManoFormas(cierra, abre).map(f => { const lx = f.x + Math.sin(f.an) * f.L * .92, ly = (f.y - Math.cos(f.an) * f.L * .92) * sy; return [x + (lx * c - ly * s) * k, y + (lx * s + ly * c) * k]; });
}

// ================= silueta sencilla de línea (sin rasgos) =================
// o: bi, bd = ángulo de cada brazo desde abajo (+ = hacia la derecha), ci, cd = codos; paso = zancada (-1..1); inclina
function ppFigura(x, y, k, a = 1, o = {}) {
  if (a <= .003 || k <= .003) return; const { bi = -.18, bd = .18, ci = 0, cd = 0, paso = 0, lw = 6, inclina = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(inclina); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const cuerpo = () => { ctx.beginPath(); ctx.arc(0, -300, 40, 0, 6.2832); ctx.moveTo(-48, -232); ctx.quadraticCurveTo(0, -250, 48, -232); ctx.lineTo(38, -112); ctx.lineTo(-38, -112); ctx.closePath(); };
  const miembros = () => {
    ctx.beginPath();
    for (const [sx, a1, a2] of [[-44, bi, ci], [44, bd, cd]]) { const ex = sx + Math.sin(a1) * 72, ey = -222 + Math.cos(a1) * 72; ctx.moveTo(sx, -222); ctx.lineTo(ex, ey); ctx.lineTo(ex + Math.sin(a1 + a2) * 66, ey + Math.cos(a1 + a2) * 66); }
    for (const sd of [-1, 1]) { const l1 = paso * .45 * sd, kx = sd * 20 + Math.sin(l1) * 58, ky = -112 + Math.cos(l1) * 58, l2 = l1 - Math.max(0, -paso * sd) * .5; ctx.moveTo(sd * 20, -112); ctx.lineTo(kx, ky); ctx.lineTo(kx + Math.sin(l2) * 56, ky + Math.cos(l2) * 56); }
  };
  ctx.strokeStyle = fg(a); ctx.lineWidth = lw * 3.2; miembros(); ctx.stroke(); ctx.lineWidth = lw; cuerpo(); ctx.stroke();
  ctx.strokeStyle = 'rgb(16,16,16)'; ctx.lineWidth = lw * 1.6; miembros(); ctx.stroke();
  ctx.fillStyle = 'rgb(16,16,16)'; cuerpo(); ctx.fill(); ctx.fillStyle = fg(a * .06); ctx.fill();
  ctx.restore();
}
