// Parte 3 · pantallas 6 a 9: teclado / ojo / huella, el tenis y sus tres rastros (mundo blanco), la pantalla que se vuelve ojo y el abanico de apps abiertas.
const PI2 = Math.PI / 2;
const TECLAS = []; [[10, 0], [9, 30], [7, 90]].forEach(([n, off], r) => { for (let c = 0; c < n; c++) TECLAS.push({ u: -270 + off + c * 60 + 26, v: r * 84 }); });
const teclaPos = (H, n) => [TECLAS[n].u, H - 470 + TECLAS[n].v];

function teclado3D(t, C, cx, cy, dist, a) { // teclado con caras rellenas; sus teclas se hunden solas
  if (a <= .003) return;
  const P = camara({ yaw: .32 + .12 * Math.sin(t * .6), pitch: -.78, dist, f: 1700, cx, cy });
  caja(P, 0, -.32, 0, 5.15, .32, 1.95, { tono: .2, a, lw: 2.5 });
  const paso = Math.floor((t - C.escribes) * 8), activo = t > C.escribes - .1;
  const teclas = []; [[10, 0], [9, .45], [7, 1.35]].forEach(([n, off], r) => { for (let c = 0; c < n; c++) teclas.push({ x: -4.3 + off + c * .955, z: .95 - r * .95, w: .4, d: .4, id: r * 10 + c }); });
  teclas.push({ x: 0, z: -1.9 + .0, w: 2, d: .3, id: 99 });
  teclas.sort((p, q) => q.z - p.z).forEach(k => {
    let baja = 0; if (activo) for (let s = 0; s < 3; s++) { const st = paso - s, el = Math.floor(hash(st, 3, 7) * 27); if (el === k.id || (k.id === 99 && st % 6 === 0)) baja = Math.max(baja, 1 - s / 3 - ((t - C.escribes) * 8 - paso) / 3); }
    const v = caja(P, k.x, -.02 - .16 * baja, k.z - (k.id === 99 ? .45 : 0), k.w, .22, k.d, { tono: baja > .3 ? .7 : .28, a, lw: 2 });
    if (v && baja > .3) { const p = P(k.x, .5 + baja * .4, k.z); if (p) disco(p.x, p.y, 4, a * baja); }
  });
}
function huella(x, y, k, a, p = 1) { // huella de dedo: crestas que se cortan
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.strokeStyle = fg(a); ctx.lineWidth = 3.4;
  for (let i = 0; i < 11; i++) {
    const rx = 10 + i * 8.5, ry = 14 + i * 11, n = 3 + (i % 3); if (i / 11 > p) break;
    for (let s = 0; s < n; s++) { const a0 = s / n * 6.2832 + hash(i, s, 2) * .6 + i * .4, a1 = a0 + 6.2832 / n - .25 - hash(i, s, 3) * .5; ctx.beginPath(); ctx.ellipse(0, i * 1.6, rx, ry, -.12, a0, a1); ctx.stroke(); }
  }
  ctx.restore();
}
function microfono(x, y, k, a, tacha) {
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  rr(-30, -80, 60, 110, 30); ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke(); for (let i = 0; i < 3; i++) linea(-14, -52 + i * 22, 14, -52 + i * 22, a * .5, 3);
  ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI); ctx.stroke(); linea(0, 52, 0, 92, a, 6); linea(-34, 92, 34, 92, a, 6);
  if (tacha > 0) linea(-70, -100, lerp(-70, 70, tacha), lerp(-100, 110, tacha), a, 8);
  ctx.restore();
}
function boleto(x, y, k, a, p) { // ticket de compra largo que sale impreso
  if (a <= .003) return; const L = 440 * p; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(.05);
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.lineTo(100, 0); ctx.lineTo(100, L); for (let i = 0; i <= 10; i++) ctx.lineTo(100 - i * 20, L + (i % 2 ? 12 : 0)); ctx.closePath(); ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 4; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-100, 0, 200, L); ctx.clip();
  rr(-60, 24, 120, 16, 8); ctx.fillStyle = fg(a * .7); ctx.fill(); linea(-80, 60, 80, 60, a * .5, 2, [6, 6]);
  for (let i = 0; i < 7; i++) { rr(-80, 82 + i * 34, 70 + hash(i, 2) * 50, 12, 6); ctx.fillStyle = fg(a * .45); ctx.fill(); rr(40, 82 + i * 34, 40, 12, 6); ctx.fill(); }
  linea(-80, 330, 80, 330, a * .5, 2, [6, 6]); rr(-80, 346, 90, 18, 9); ctx.fillStyle = fg(a * .9); ctx.fill(); rr(30, 346, 50, 18, 9); ctx.fill();
  for (let i = 0; i < 26; i++) { const w = hash(i, 9) > .5 ? 4 : 2; ctx.fillStyle = fg(a * .9); ctx.fillRect(-78 + i * 6, 384, w, 36); }
  ctx.restore(); linea(-120, 0, 120, 0, a, 6); ctx.restore();
}

PARTE(3, {
  cues: q => ({
    osea: q.ini(6), escribes: q(6, 'escribes'), ves: q(6, 'ves'), donde: q(6, 'dónde'), picas: q(6, 'picas'),
    entonces: q.ini(7), que7: q(7, 'qué'), anuncio: q(7, 'anuncio'), tenis: q(7, 'tenis'), porque: q(7, 'porque'), hace: q(7, 'hace'), oirte: q(7, 'oírte'), tu: q(7, 'tu'), sabe: q(7, 'sabe'),
    donde7: q(7, 'dónde'), estuviste: q(7, 'estuviste'), buscaste: q(7, 'buscaste'), compraste: q(7, 'compraste'),
    no8: q.ini(8), escuche: q(8, 'escuche'), enc2: q(8, 'encontraron', 1), te2: q(8, 'te', 1), ve: q(8, 've'), escribir: q(8, 'escribir'),
    cuantas: q.ini(9), tienes: q(9, 'tienes'), abiertas: q(9, 'abiertas'), ahorita: q(9, 'ahorita'),
  }),
  blanco: C => [[C.entonces - .08, C.no8 - .1]],
  sfx: C => [['teclear', C.escribes - .05, .45], ['ojo', C.ves - .05, .45], ['gota', C.donde, .4], ['gota', C.picas, .45], ['flash', C.entonces - .16, .5], ['pop', C.que7 - .05, .45],
    ['descenso', C.hace, .4], ['pop', C.donde7 - .05, .4], ['tic', C.buscaste - .05, .4], ['impresora', C.compraste - .1, .45], ['apagado', C.escuche - .05, .45], ['ojo', C.enc2 - .05, .5],
    ['golpe_grave', C.escribir, .6], ['whoosh', C.cuantas - .05, .4]],
  dibuja(t, C) {
    // ---------- mundo blanco: el tenis y sus tres rastros ----------
    if (INV) {
      const zz = 1 + .04 * pr(t, C.entonces, C.no8);
      ctx.save(); ctx.translate(540 + Math.sin(t * .6) * 5, 960); ctx.scale(zz, zz); ctx.translate(-540, -960);
      // micrófono tachado y la onda que se aplana: «no hace falta oírte»
      const am = ap(t, C.porque - .1, .25) * sal(t, C.tu - .1, .3);
      if (am > 0) {
        microfono(170, 720, .9 * rebote(t, C.porque - .1, .35), am, eio(pr(t, C.hace, C.hace + .35)));
        const plano = eio(pr(t, C.hace, C.oirte + .35)); ctx.save(); ctx.strokeStyle = fg(am); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        for (let x = 280; x <= 960; x += 6) { const u = (x - 280) / 680, y = 720 + Math.sin(x * .05 - t * 14) * 70 * Math.sin(u * Math.PI) * (1 - plano) * (.6 + .4 * Math.sin(x * .013 + t * 3)); x === 280 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
      }
      // el tenis del anuncio
      const at = ap(t, C.entonces + .05, .3), conv = pulso(t, C.compraste + .45, .45, .1);
      if (at > 0) {
        ctx.save(); ctx.translate(540, 1270 + Math.sin(t * 2) * 8); ctx.scale(conv, conv);
        ctx.save(); ctx.setLineDash([12, 10]); rr(-360, -250, 720, 430, 40); ctx.strokeStyle = fg(at * .5); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        celTenis(0, 0, 1.08 * rebote(t, C.entonces + .05, .45), at, { rot: -.05 + Math.sin(t * 1.6) * .03, lw: 5, relleno: .06 }); ctx.restore();
      }
      const aq = ap(t, C.que7 - .1, .25) * sal(t, C.estuviste, .3); if (aq > 0) { const k = rebote(t, C.que7 - .1, .4) * (1 + .04 * Math.sin(t * 5)); ctx.save(); ctx.translate(540, 960); ctx.scale(k, k); T('?', 0, 0, { z: 170, w: 800, a: aq }); ctx.restore(); }
      // rastros: mapa con alfiler, barra de búsqueda y ticket
      const rastros = [];
      const aM = ap(t, C.donde7 - .1, .3);
      if (aM > 0) {
        ctx.save(); ctx.translate(275, 640); ctx.scale(rebote(t, C.donde7 - .1, .4), rebote(t, C.donde7 - .1, .4)); ctx.transform(1, 0, -.18, .82, 0, 0);
        rr(-190, -150, 380, 300, 24); ctx.fillStyle = bg(aM); ctx.fill(); ctx.strokeStyle = fg(aM); ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.clip();
        for (let i = -4; i <= 4; i++) { linea(-260, i * 46 - 40, 260, i * 46 + 50, aM * .2, i % 2 ? 2 : 6); linea(i * 60 - 30, -200, i * 60 + 40, 200, aM * .2, i % 3 ? 2 : 7); }
        const pts = [[-150, 110], [-90, 70], [-70, 10], [0, -10], [40, -60], [110, -70]]; ctx.save(); ctx.setLineDash([3, 14]); trazo(pts, eio(pr(t, C.donde7, C.estuviste + .3)), aM, 6); ctx.restore(); ctx.restore();
        const pin = eo(pr(t, C.estuviste - .05, C.estuviste + .3)); if (pin > 0) { ctx.save(); ctx.translate(110, -70 - (1 - pin) * 80); ctx.scale(1.6, 1.6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -30, -20, -58, 0, -58); ctx.bezierCurveTo(20, -58, 30, -30, 0, 0); ctx.fillStyle = fg(aM * pin); ctx.fill(); disco(0, -38, 7, 1, bg(aM * pin)); ctx.restore(); }
        ctx.restore(); rastros.push([[275, 790], [380, 1110], C.estuviste + .1]);
      }
      const aB = ap(t, C.buscaste - .12, .3);
      if (aB > 0) {
        const k = rebote(t, C.buscaste - .12, .4); ctx.save(); ctx.translate(640, 400); ctx.scale(k, k);
        rr(-240, -42, 480, 84, 42); ctx.fillStyle = bg(aB); ctx.fill(); ctx.strokeStyle = fg(aB); ctx.lineWidth = 4; ctx.stroke();
        const n = Math.floor(clamp(pr(t, C.buscaste, C.buscaste + .7)) * 5); for (let i = 0; i < n; i++) { rr(-190 + i * 62, -8, 48, 16, 8); ctx.fillStyle = fg(aB * .7); ctx.fill(); } if (Math.floor(t * 3) % 2) linea(-190 + n * 62, -22, -190 + n * 62, 22, aB, 4);
        for (let i = 0; i < 3; i++) { const ai = ap(t, C.buscaste + .5 + i * .1, .2) * aB; rr(-220, 60 + i * 44, 300 - i * 60, 14, 7); ctx.fillStyle = fg(ai * .3); ctx.fill(); }
        ctx.restore(); rastros.push([[520, 450], [560, 1060], C.buscaste + .55]);
      }
      const aT = ap(t, C.compraste - .15, .2);
      if (aT > 0) { boleto(860, 610, .95, aT, eo(pr(t, C.compraste - .15, C.compraste + .45))); rastros.push([[860, 1050], [720, 1140], C.compraste + .35]); }
      rastros.forEach(([p0, p1, t0]) => {
        const u = eio(pr(t, t0, t0 + .45)); if (u <= 0) return; const cx = (p0[0] + p1[0]) / 2 + 60, cy = (p0[1] + p1[1]) / 2, B = v => [(1 - v) ** 2 * p0[0] + 2 * (1 - v) * v * cx + v * v * p1[0], (1 - v) ** 2 * p0[1] + 2 * (1 - v) * v * cy + v * v * p1[1]];
        const pts = []; for (let i = 0; i <= 20; i++) pts.push(B(i / 20 * u)); ctx.save(); ctx.setLineDash([4, 12]); trazo(pts, 1, .8, 4); ctx.restore();
        for (let k = 0; k < 3; k++) { const v = ((t * .9 + k / 3) % 1) * u; const [x, y] = B(v); disco(x, y, 6, .9); }
        if (u >= 1) { const [x, y] = B(1); aro(x, y, 14 + 8 * Math.sin(t * 6), .8, 3); }
      });
      ctx.restore(); return;
    }
    // ---------- pantalla 6: teclado, ojo y huella ----------
    if (t < C.entonces) {
      const sube = eio(pr(t, C.ves - .3, C.ves + .3));
      teclado3D(t, C, 540, lerp(940, 520, sube), lerp(23, 31, sube) - 1.5 * pr(t, C.a, C.ves), ap(t, C.a - .05, .3));
      const ao = ap(t, C.ves - .12, .3);
      if (ao > 0) {
        const k = rebote(t, C.ves - .12, .4); ctx.save(); ctx.translate(540, 990); ctx.scale(k, k);
        rr(-330, -200, 660, 400, 34); ctx.fillStyle = bg(ao); ctx.fill(); ctx.strokeStyle = fg(ao); ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.clip();
        const yo = -150 + ((t - C.ves) * 210 % 300);
        for (let i = 0; i < 8; i++) { const y = -160 + i * 44, cerca = Math.exp(-((y - yo) ** 2) / 900); rr(-280, y, 200 + hash(i, 1) * 300, 16, 8); ctx.fillStyle = fg(ao * (.2 + .7 * cerca)); ctx.fill(); }
        linea(-330, yo + 8, 330, yo + 8, ao * .7, 3); const g = ctx.createLinearGradient(0, yo - 80, 0, yo + 8); g.addColorStop(0, fg(0)); g.addColorStop(1, fg(.18 * ao)); ctx.fillStyle = g; ctx.fillRect(-330, yo - 80, 660, 88);
        celOjo(130, yo - 60, .72, back(pr(t, C.ves - .05, C.ves + .3)), ao, -.4, .6, { lw: 7 }); ctx.restore(); ctx.restore();
      }
      const ah = ap(t, C.donde - .1, .3);
      if (ah > 0) {
        ctx.save(); ctx.translate(540, 1430); ctx.transform(1, 0, -.35, .62, 0, 0);
        rr(-300, -230, 600, 460, 30); ctx.fillStyle = bg(ah * .9); ctx.fill(); ctx.strokeStyle = fg(ah); ctx.lineWidth = 4; ctx.stroke();
        linea(-250, -180, -120, -210, ah * .4, 3); linea(-250, -140, -60, -210, ah * .25, 3);
        [[C.donde, -150, 40], [C.donde + .55, 60, -60], [C.picas, 160, 80]].forEach(([tc, x, y], i) => { const u = pr(t, tc - .05, tc + .25); if (u <= 0) return; huella(x, y, .85, ah * (i === 2 ? 1 : .6 + .4 * u), u); const r = pr(t, tc, tc + .7); if (r > 0 && r < 1) { ctx.save(); ctx.strokeStyle = fg(ah * (1 - r)); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 60 + r * 140, 70 + r * 160, 0, 0, 6.2832); ctx.stroke(); ctx.restore(); } });
        ctx.restore();
        // el dedo que pica
        const dd = [[C.donde - .25, C.donde], [C.donde + .3, C.donde + .55], [C.picas - .25, C.picas]], m = dd.findIndex(([a, b]) => t < b + .25); const pos = [[540 - 150 - 40 * .62 * .35 + 0, 1430 + 40 * .62], [540 + 60 + 60 * .62 * .35, 1430 - 60 * .62], [540 + 160 - 80 * .62 * .35, 1430 + 80 * .62]];
        if (m >= 0) { const [a0, b0] = dd[m], baja = 1 - Math.abs(clamp((t - b0) / .25, -1, 1)), [x, y] = pos[m]; celDedo(x + 60 * (1 - baja), y - 20 * baja + 90 * (1 - baja), .5, ah * ap(t, a0 - .1, .2), -.5); }
      }
      return;
    }
    // ---------- pantallas 8 y 9: el celular que te ve escribir, y el abanico de apps abiertas ----------
    const atras = eio(pr(t, C.cuantas - .1, C.cuantas + .8));
    const P = camara({ yaw: .14 * Math.sin(t * .45) + .1, pitch: .1, dist: lerp(5.6, 9.6, atras) - .3 * pr(t, C.no8, C.cuantas), tx: 0, ty: lerp(0, -.15, atras), tz: 0, f: 2000, cy: lerp(1040, 1000, atras) });
    const H = 300 * CEL.sl / CEL.sw;
    // abanico de apps abiertas (detrás del celular)
    if (atras > 0) {
      const N = 5;
      for (let i = 0; i < N; i++) {
        const ang = lerp(0, -.78 + i * (1.56 / (N - 1)), eio(pr(t, C.cuantas - .05 + i * .03, C.cuantas + .7 + i * .03))) + .02 * Math.sin(t * 1.3 + i), L = 1.55, px = 0, py = -1.5, pz = .45 + (N - i) * .05;
        const X = celXf({ rx: -PI2, rl: ang, x: px - Math.sin(ang) * L, y: py + Math.cos(ang) * L, z: pz, k: 1 }), te = C.cuantas + .4 + i * .36;
        celPanel(P, X, { y0: 0, sw: .56, sl: 1.15, sr: .13, relleno: 10, borde: .9, lw: 2.5, a: atras, dibujo: Hh => {
          rr(-300, -Hh, 600, 120, 0); ctx.fillStyle = fg(.1); ctx.fill(); celIcono(-220, -Hh + 60, 34, [0, 1, 2, 3, 4, 5][i], 1, { lw: 5 }); rr(-160, -Hh + 50, 220, 20, 10); ctx.fillStyle = fg(.5); ctx.fill();
          for (let r = 0; r < 4; r++) { rr(-240, Hh - 360 + r * 70, 360 - r * 50, 20, 10); ctx.fillStyle = fg(.25); ctx.fill(); }
          const ab = back(pr(t, te, te + .35)) * (1 - .9 * Math.sin(pr(t, te + 1.6 + i * .2, te + 1.75 + i * .2) * Math.PI)); celOjo(0, -Hh * .42, 1.3, ab, 1, Math.sin(t * 1.5 + i) * .5, .4, { lw: 9 });
        } });
      }
    }
    // el celular de frente
    const typing = t > C.te2 - .4, ojo = back(pr(t, C.enc2 - .05, C.enc2 + .4));
    const taps = []; { const t0 = C.te2 - .1, n = 12; for (let i = 0; i < n; i++) taps.push({ t: t0 + i * .2, n: Math.floor(hash(i, 8, 3) * TECLAS.length) }); }
    let cur = taps.findIndex(x => x.t > t); if (cur < 0) cur = taps.length - 1; const tp = taps[Math.max(0, cur - 1)], tn = taps[cur], mm = cur === 0 ? 1 : eio(pr(t, tp.t + .04, tn.t - .02));
    const [u0, v0] = teclaPos(H, tp.n), [u1, v1] = teclaPos(H, tn.n), fu = lerp(u0, u1, mm), fv = lerp(v0, v1, mm);
    const micOn = clamp(.7 + .3 * Math.sin(t * 7)) * sal(t, C.escuche - .05, .4);
    const r = celular(P, { rx: -PI2, x: 0, y: 0, z: 0, ry: 0, tono: 24, mic: micOn, pant: Hh => {
      // chat y teclado
      for (let i = 0; i < 4; i++) { const der = i % 2, w = 300 - hash(i, 5) * 120; rr(der ? 250 - w : -250, -Hh + 200 + i * 110, w, 76, 30); ctx.fillStyle = fg(der ? .3 : .12); ctx.fill(); }
      rr(-300, Hh - 520, 600, 520, 0); ctx.fillStyle = fg(.07); ctx.fill();
      TECLAS.forEach((k, n) => { const pres = taps.some(x => x.n === n && t >= x.t && t < x.t + .18); const [u, v] = teclaPos(Hh, n); rr(u - 26, v - 34 + (pres ? 4 : 0), 52, 68, 10); ctx.fillStyle = fg(pres ? .95 : .12); ctx.fill(); ctx.strokeStyle = fg(.5); ctx.lineWidth = 2; ctx.stroke(); });
      // indicador del micrófono arriba: se apaga
      const ap0 = ap(t, C.no8, .3); ctx.save(); ctx.translate(0, -Hh + 60); rr(-60, -24, 120, 48, 24); ctx.strokeStyle = fg(ap0 * .6); ctx.lineWidth = 3; ctx.stroke(); rr(-10, -16, 20, 26, 10); ctx.strokeStyle = fg(ap0 * (.3 + .7 * micOn)); ctx.stroke(); linea(-18, 20 - 4, 18, 20 - 4, ap0 * .3, 2); const tch = eio(pr(t, C.escuche, C.escuche + .3)); if (tch > 0) linea(-30, -20, lerp(-30, 30, tch), lerp(-20, 20, tch), ap0, 4); ctx.restore();
      // la pantalla se vuelve un ojo que mira al dedo
      if (ojo > .01) {
        const g = ctx.createRadialGradient(0, -150, 30, 0, -150, 420); g.addColorStop(0, fg(.22 * clamp(ojo))); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(-300, -Hh, 600, Hh * 2 - 520);
        for (let i = 0; i < 28; i++) { const an = i / 28 * 6.2832 + t * .1; linea(Math.cos(an) * 330 * clamp(ojo), -150 + Math.sin(an) * 330 * clamp(ojo), Math.cos(an) * 420, -150 + Math.sin(an) * 420, .08 * clamp(ojo), 3); }
        const mx = clamp((fu - 0) / 260, -1, 1) * .8, my = .9;
        celOjo(0, -150, 1.8, ojo * (1 - .9 * Math.sin(pr(t, C.escribir + .55, C.escribir + .72) * Math.PI)), 1, mx, my, { lw: 6 });
      }
      celBrillo(Hh, t, .7);
    } });
    // aros del micrófono que se apagan
    if (r && r.mic && micOn > .01) for (let k = 0; k < 3; k++) { const u = (t * .9 + k / 3) % 1; aro(r.mic.x, r.mic.y, 20 + u * 140, micOn * (1 - u) * .7, 3, .15, Math.PI - .15); }
    // el dedo que escribe
    if (typing && r) {
      const Xc = celXf({ rx: -PI2 }), pd = celPunto(P, Xc, fu, fv + 8), pres = taps.some(x => t >= x.t - .03 && t < x.t + .09), ad = ap(t, C.te2 - .45, .3);
      if (pd) celDedo(pd.x + (1 - ad) * 260, pd.y + (1 - ad) * 380 - Math.sin(mm * Math.PI) * 24 + (pres ? 5 : 0), .58, ad, -.5);
    }
    // golpe en cursiva: «Te ve escribir.» (completo al menos 1.3 s después de que termina la voz)
    const ag = sal(t, C.escribir + 2.0, .35);
    if (ag > 0) { const o = { f: 'serif', z: 124, a: ag }, partes = [['Te ', C.te2], ['ve ', C.ve], ['escribir.', C.escribir]]; let x = 540 - ancho(partes.map(p => p[0]).join(''), o) / 2; const gol = pulso(t, C.escribir, .35, .06); ctx.save(); ctx.translate(540, 330); ctx.scale(gol, gol); ctx.translate(-540, -330); for (const [s, tc] of partes) { palabra(s, x, 330, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); } ctx.restore(); }
    // cierre: la pregunta, en cursiva, hasta el último cuadro
    if (t > C.cuantas - .2) {
      const o = { f: 'serif', z: 104 }, l1 = [['¿Cuántas ', C.cuantas], ['tienes', C.tienes]], l2 = [['abiertas ', C.abiertas], ['ahorita?', Math.min(C.ahorita, C.abiertas + .45)]];
      const g = ctx.createLinearGradient(0, 1340, 0, 1660); g.addColorStop(0, bg(0)); g.addColorStop(.3, bg(.75)); g.addColorStop(1, bg(.75)); ctx.fillStyle = g; ctx.fillRect(0, 1340, 1080, 320);
      for (const [l, y] of [[l1, 1440], [l2, 1550]]) { let x = 540 - ancho(l.map(p => p[0]).join(''), o) / 2; for (const [s, tc] of l) { palabra(s, x, y, t, tc - .04, { ...o, al: 'left' }); x += ancho(s, o); } }
    }
  },
});
