// Parte 2 · pantallas 3, 4 y 5: la pared revisada (0), la pantalla que se despega en capturas y viaja por un cable a un edificio ajeno, y la app de comida que graba.
const COLS = 12, FILAS = 17, PARED_Z = 7.06;
const SLOTS = []; for (let j = FILAS - 1; j >= 0; j--) for (let i = 0; i < COLS; i++) SLOTS.push({ i, j, x: (i - 5.5) * .82, y: .9 + j * .8, k: Math.floor(hash(i, j, 1) * 8) });
const PI2 = Math.PI / 2;

// ---- cable del celular al edificio (en el piso y luego sube por la fachada hasta la ventana encendida) ----
const ED = { x: 5, z: 18, ven: [4.1, 11.2] };
const CABLE_PTS = [[0, .03, -.08], [.25, .03, -.7], [1.3, .03, -.5], [2.6, .03, 3.5], [3.7, .03, 9.5], [4.1, .03, 14.2], [4.1, .03, 15.52], [4.1, 2.42, 15.52], [4.1, 2.45, 15.87], [4.1, 7, 15.87], [4.1, ED.ven[1], 15.87]];
const CABLE = (() => { const o = []; const n = CABLE_PTS.length; for (let i = 0; i < n - 1; i++) { const p0 = CABLE_PTS[Math.max(0, i - 1)], p1 = CABLE_PTS[i], p2 = CABLE_PTS[i + 1], p3 = CABLE_PTS[Math.min(n - 1, i + 2)]; for (let k = 0; k < 12; k++) { const u = k / 12, u2 = u * u, u3 = u2 * u; o.push([0, 1, 2].map(m => .5 * (2 * p1[m] + (-p0[m] + p2[m]) * u + (2 * p0[m] - 5 * p1[m] + 4 * p2[m] - p3[m]) * u2 + (-p0[m] + 3 * p1[m] - 3 * p2[m] + p3[m]) * u3))); } } o.push(CABLE_PTS[n - 1]); const L = [0]; for (let i = 1; i < o.length; i++) L.push(L[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1], o[i][2] - o[i - 1][2])); return { o, L, tot: L.at(-1) }; })();
function cableEn(s) { const d = clamp(s) * CABLE.tot; let i = 1; while (i < CABLE.L.length - 1 && CABLE.L[i] < d) i++; const k = (d - CABLE.L[i - 1]) / (CABLE.L[i] - CABLE.L[i - 1] || 1); return [0, 1, 2].map(m => lerp(CABLE.o[i - 1][m], CABLE.o[i][m], k)); }

function pantallaFeed(H, t, flash = 0) {
  const sc = (t * 22) % 520;
  ctx.save(); ctx.translate(0, -sc);
  for (let n = 0; n < 4; n++) {
    const y0 = -H + 120 + n * 520;
    disco(-230, y0, 26, .5); rr(-190, y0 - 16, 180, 14, 7); ctx.fillStyle = fg(.55); ctx.fill(); rr(-190, y0 + 8, 110, 10, 5); ctx.fillStyle = fg(.3); ctx.fill();
    rr(-262, y0 + 50, 524, 330, 22); ctx.fillStyle = fg(.1); ctx.fill(); ctx.strokeStyle = fg(.6); ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-262, y0 + 330); ctx.lineTo(-120, y0 + 190); ctx.lineTo(-20, y0 + 290); ctx.lineTo(80, y0 + 170); ctx.lineTo(262, y0 + 330); ctx.strokeStyle = fg(.75); ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); aro(150, y0 + 120, 30, .7, 4);
    for (let i = 0; i < 3; i++) celIcono(-230 + i * 70, y0 + 420, 20, [3, 0, 7][i], .8, { lw: 3, simbolo: 0 });
  }
  ctx.restore();
  rr(-300, -H, 600, 90, 0); ctx.fillStyle = bg(.95); ctx.fill(); rr(-250, -H + 36, 70, 14, 7); ctx.fillStyle = fg(.55); ctx.fill();
  if (flash > 0) { ctx.fillStyle = fg(flash); ctx.fillRect(-300, -H, 600, 2 * H); }
}
function bolsa(x, y, k, a) { // bolsa de papel (app de comida)
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-120, -60); ctx.lineTo(120, -60); ctx.lineTo(108, 190); ctx.lineTo(-108, 190); ctx.closePath(); ctx.fillStyle = fg(a * .1); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-120, -60); for (let i = 0; i <= 12; i++) ctx.lineTo(-120 + i * 20, -60 - (i % 2 ? 14 : 0)); ctx.stroke();
  linea(-120, -10, 120, -10, a * .7, 4); linea(-60, 190, -70, -10, a * .35, 3); linea(60, 190, 70, -10, a * .35, 3);
  ctx.beginPath(); ctx.arc(0, -36, 22, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, 80); ctx.quadraticCurveTo(0, 40, 30, 80); ctx.quadraticCurveTo(0, 120, -30, 80); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
const TECLAS = []; [[10, 0], [9, 30], [7, 90]].forEach(([n, off], r) => { for (let c = 0; c < n; c++) TECLAS.push({ u: -270 + off + c * 60 + 26, v: r * 84, r, c }); });
function teclaPos(H, n) { const k = TECLAS[n]; return [k.u, H - 470 + k.v]; }
function pantallaComida(H, t, C, taps) {
  const f = ap(t, C.grababa - .12, .3);
  if (f < 1) { // la app de comida
    ctx.save(); ctx.globalAlpha *= 1 - f;
    rr(-300, -H, 600, 2 * H, 0); ctx.fillStyle = fg(.04); ctx.fill();
    linea(-250, -H + 70, -270, -H + 50, .8, 5); linea(-250, -H + 30, -270, -H + 50, .8, 5); rr(-200, -H + 42, 200, 16, 8); ctx.fillStyle = fg(.55); ctx.fill();
    disco(0, -H + 430, 230, .07); aro(0, -H + 430, 230, .3, 3);
    bolsa(0, -H + 400 - 30 * Math.sin(pr(t, C.comida - .1, C.comida + .35) * Math.PI), 1.15, 1);
    for (let i = 0; i < 3; i++) { const y = 120 + i * 110; rr(-260, y, 520, 86, 20); ctx.strokeStyle = fg(.35); ctx.lineWidth = 3; ctx.stroke(); disco(-210, y + 43, 22, .4); rr(-170, y + 26, 220 - i * 40, 14, 7); ctx.fillStyle = fg(.5); ctx.fill(); rr(-170, y + 52, 120, 10, 5); ctx.fillStyle = fg(.25); ctx.fill(); }
    const kb = pulso(t, C.comida + .3, .35, .08); ctx.save(); ctx.translate(0, H - 140); ctx.scale(kb, kb); rr(-240, -50, 480, 100, 50); ctx.fillStyle = fg(.95); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(0, H - 140); ctx.scale(kb, kb); celIcono(0, 0, 30, 4, 1, { lleno: 1, lw: 4 }); ctx.restore();
    ctx.restore();
  }
  if (f > 0) { // el formulario y el teclado
    ctx.save(); ctx.globalAlpha *= f;
    rr(-300, -H, 600, 2 * H, 0); ctx.fillStyle = fg(.03); ctx.fill();
    bolsa(-232, -H + 70, .2, 1); rr(-190, -H + 58, 190, 16, 8); ctx.fillStyle = fg(.55); ctx.fill();
    const escritas = taps.filter(x => t >= x.t).length, campo = Math.min(2, Math.floor(escritas / 5));
    for (let i = 0; i < 3; i++) {
      const y = -H + 220 + i * 170; rr(-250, y - 40, 130 + i * 30, 12, 6); ctx.fillStyle = fg(.4); ctx.fill();
      rr(-260, y, 520, 96, 22); ctx.strokeStyle = fg(i === campo ? 1 : .35); ctx.lineWidth = i === campo ? 5 : 3; ctx.stroke();
      const n = clamp(escritas - i * 5, 0, i < 2 ? 5 : 99); for (let k = 0; k < n; k++) disco(-220 + k * 34, y + 48, 9, .95);
      if (i === campo && Math.floor(t * 3) % 2) linea(-220 + n * 34 - 4, y + 22, -220 + n * 34 - 4, y + 74, .9, 4);
    }
    rr(-300, H - 520, 600, 520, 0); ctx.fillStyle = fg(.07); ctx.fill();
    TECLAS.forEach((k, n) => { const ult = taps.filter(x => x.n === n && t >= x.t && t < x.t + .2).length > 0, [u, v] = teclaPos(H, n); rr(u - 26 + (ult ? 2 : 0), v - 34 + (ult ? 4 : 0), 52, 68, 10); ctx.fillStyle = ult ? fg(.95) : fg(.12); ctx.fill(); ctx.strokeStyle = fg(.55); ctx.lineWidth = 2; ctx.stroke(); });
    rr(-150, H - 470 + 3 * 84 - 34, 300, 68, 12); ctx.fillStyle = fg(.12); ctx.fill(); ctx.strokeStyle = fg(.55); ctx.lineWidth = 2; ctx.stroke();
    // puntito de grabación en la esquina
    const rec = ap(t, C.grababa, .2) * (.55 + .45 * (Math.sin(t * 7) > 0 ? 1 : .15)); disco(230, -H + 60, 16, rec); aro(230, -H + 60, 26, rec * .6, 3);
    ctx.restore();
  }
  celBrillo(H, t, .8);
}

PARTE(2, {
  cues: q => ({
    y: q.ini(3), cuantas: q(3, 'cuántas'), encontraron: q(3, 'encontraron'), toda: q(3, 'toda'), prueba: q(3, 'prueba'), ninguna: q(3, 'ninguna'),
    pero: q.ini(4), otra: q(4, 'otra'), aplicaciones: q(4, 'aplicaciones'), tomaban: q(4, 'tomaban'), fotos: q(4, 'fotos'), pantalla: q(4, 'pantalla'), video: q(4, 'video'), mandaban: q(4, 'mandaban'), empresa: q(4, 'empresa'),
    una: q.ini(5), app: q(5, 'app'), comida: q(5, 'comida'), grababa: q(5, 'grababa'), justo: q(5, 'justo'), escribias: q(5, 'escribías'), datos: q(5, 'datos'),
  }),
  sfx: C => [['escaner', C.cuantas - .1, .45], ['radar', C.toda, .35], ['golpe_grave', C.ninguna, .55], ['whoosh', C.pero - .1, .45], ['obturador', C.fotos - .03, .55], ['obturador', C.pantalla, .45],
    ['cremallera', C.video - .05, .4], ['whoosh', C.mandaban, .4], ['zumbido', C.empresa - .1, .45], ['pop', C.app - .05, .4], ['papel', C.comida, .35], ['latido', C.grababa, .45], ['teclear', C.justo, .5]],
  dibuja(t, C) {
    // ---------- la pared, revisada de punta a punta ----------
    const aw = sal(t, C.pero + .05, .45);
    if (aw > 0) {
      const empuje = ei(pr(t, C.pero, C.pero + .55));
      const P = camara({ yaw: -.14 + .05 * Math.sin(t * .4), pitch: -.06, dist: 15.8 - 1.4 * pr(t, C.a, C.pero) - 10 * empuje, tx: 0, ty: 7.2, tz: PARED_Z, f: 1600, cy: 1000 });
      caja(P, 0, .25, PARED_Z + .3, 5.3, 14.1, .24, { tono: .14, a: aw, lw: 2.5 });
      const bx = lerp(-6.2, 6.2, eio(pr(t, C.cuantas - .1, C.prueba + .55))), banda = ap(t, C.cuantas - .15, .2) * sal(t, C.ninguna - .05, .25);
      if (banda > 0) { poli3(P, [[bx - .5, .3, PARED_Z - .05], [bx + .5, .3, PARED_Z - .05], [bx + .5, 14.2, PARED_Z - .05], [bx - .5, 14.2, PARED_Z - .05]], { relleno: fg(.1 * banda * aw), a: 0 }); linea3(P, [bx, .1, PARED_Z - .08], [bx, 14.5, PARED_Z - .08], banda * aw, 4); }
      SLOTS.forEach(s => {
        const d = s.x - bx, cerca = banda * Math.exp(-d * d * 3), visto = bx > s.x + .3 ? 1 : 0;
        const O = P(s.x, s.y, PARED_Z), A = P(s.x + .1, s.y, PARED_Z), B = P(s.x, s.y - .1, PARED_Z); if (!O || !A || !B) return;
        ctx.save(); ctx.transform((A.x - O.x) / 10, (A.y - O.y) / 10, (B.x - O.x) / 10, (B.y - O.y) / 10, O.x, O.y);
        celIcono(0, 0, 30 * (1 + .12 * cerca), s.k, aw * (visto ? .5 : .85 + .15 * cerca), { lw: 3 + 2 * cerca, fondo: .95 });
        aro(24, -24, 6, aw * (.4 + .5 * cerca), 2); ctx.restore();   // indicador de micrófono: siempre hueco, nunca se prende
      });
      const a0 = ap(t, C.encontraron - .1, .25) * aw;
      if (a0 > 0) {
        const s = pulso(t, C.ninguna, .4, .18), sh = Math.sin(pr(t, C.ninguna, C.ninguna + .4) * Math.PI * 4) * 10 * (1 - pr(t, C.ninguna, C.ninguna + .4));
        ctx.save(); ctx.translate(540 + sh, 420); ctx.scale(s, s); rr(-140, -120, 280, 240, 40); ctx.fillStyle = bg(.9 * a0); ctx.fill(); ctx.strokeStyle = fg(a0); ctx.lineWidth = 4; ctx.stroke(); T('0', 0, 6, { z: 180, w: 800, a: a0 }); ctx.restore();
      }
    }
    // ---------- el celular, las capturas, el cable y el edificio ----------
    if (t < C.pero) return;
    const ac = ap(t, C.pero + .1, .4), v2 = eio(pr(t, C.mandaban - .35, C.mandaban + .85)), v3 = eio(pr(t, C.una - .05, C.app + .45));
    const F1 = { yaw: -.3 + .06 * Math.sin(t * .5), pitch: .04, dist: 6.0 + 1.2 * (1 - eo(pr(t, C.pero, C.otra + .4))), tx: 0, ty: 1.6, tz: 0, cy: 1000 };
    const F2 = { yaw: .12 + .03 * Math.sin(t * .5), pitch: .02, dist: 26 - 2.6 * pr(t, C.mandaban + .5, C.una + .3), tx: 3.2, ty: 4, tz: 12, cy: 1000 };
    const F3 = { yaw: -.16 + .04 * Math.sin(t * .5), pitch: .03, dist: 5.4 - .25 * pr(t, C.app, C.b), tx: .05, ty: 1.55, tz: 0, cy: 1010 };
    const mx = k => lerp(lerp(F1[k], F2[k], v2), F3[k], v3);
    const P = camara({ yaw: mx('yaw'), pitch: mx('pitch'), dist: mx('dist'), tx: mx('tx'), ty: mx('ty'), tz: mx('tz'), f: 2000, cy: mx('cy') });
    // piso
    for (let i = -6; i <= 14; i++) linea3(P, [i, 0, -3], [i, 0, 30], ac * .07, 1.2); for (let j = -3; j <= 30; j += 1) linea3(P, [-6, 0, j], [14, 0, j], ac * .07, 1.2);
    // edificio ajeno
    const ae = ac * (.35 + .65 * ap(t, C.otra, .6));
    caja(P, ED.x, 0, ED.z, 2.6, 2.4, 2.4, { tono: .16, a: ae, lw: 2.2 }); caja(P, ED.x, 2.4, ED.z, 2.1, 12, 2.1, { tono: .12, a: ae, lw: 2.2 }); caja(P, ED.x, 14.4, ED.z, 1.4, 2.2, 1.4, { tono: .16, a: ae, lw: 2.2 });
    linea3(P, [ED.x, 16.6, ED.z], [ED.x, 20.5, ED.z], ae, 2.5); const ant = P(ED.x, 20.5, ED.z); if (ant) disco(ant.x, ant.y, 5, ae * (Math.sin(t * 4) > .3 ? 1 : .2));
    const zf = ED.z - 2.12;
    for (let r = 0; r < 14; r++) for (let c = 0; c < 6; c++) { const x = ED.x + (c - 2.5) * .6, y = 3 + r * .8, lit = r === 10 && c === 1; if (lit) continue; poli3(P, [[x - .18, y, zf], [x + .18, y, zf], [x + .18, y + .42, zf], [x - .18, y + .42, zf]], { a: ae * .22, lw: 1.2 }); }
    for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) { const zz = ED.z + (c - 1.5) * .8, y = 3 + r * .8, xs = ED.x - 2.12; poli3(P, [[xs, y, zz - .2], [xs, y, zz + .2], [xs, y + .42, zz + .2], [xs, y + .42, zz - .2]], { a: ae * .14, lw: 1 }); }
    // la única ventana encendida
    { const [x, y] = ED.ven, pv = P(x, y + .21, zf - .01), parp = .85 + .15 * Math.sin(t * 2.3); if (pv) { const g = ctx.createRadialGradient(pv.x, pv.y, 0, pv.x, pv.y, pv.s * 1.6); g.addColorStop(0, fg(.55 * ae * parp)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(pv.x - pv.s * 1.6, pv.y - pv.s * 1.6, pv.s * 3.2, pv.s * 3.2); } poli3(P, [[x - .18, y, zf - .01], [x + .18, y, zf - .01], [x + .18, y + .42, zf - .01], [x - .18, y + .42, zf - .01]], { relleno: fg(ae * parp), a: ae, lw: 2 }); }
    // la ventana mira hacia el celular: cono de luz tenue
    { const pv = P(ED.ven[0], ED.ven[1] + .2, ED.z - 2.2), pc = P(0, 1.6, 0), ak = ae * eio(pr(t, C.mandaban, C.empresa + .3)) * (1 - v3); if (pv && pc && ak > 0) { const g = ctx.createLinearGradient(pv.x, pv.y, pc.x, pc.y); g.addColorStop(0, fg(.22 * ak)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pv.x, pv.y); ctx.lineTo(pc.x - pc.s * 1.2, pc.y + pc.s * 1.6); ctx.lineTo(pc.x + pc.s * 1.2, pc.y - pc.s * 1.6); ctx.closePath(); ctx.fill(); } }
    // cable
    const acb = ap(t, C.tomaban, .5) * ac;
    if (acb > 0) {
      const tr = eio(pr(t, C.tomaban, C.fotos + .5)); ctx.save(); ctx.strokeStyle = fg(acb * .85); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); let m = 0;
      for (let i = 0; i < CABLE.o.length && CABLE.L[i] <= CABLE.tot * tr; i++) { const p = P(...CABLE.o[i]); if (!p) continue; m++ ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); ctx.restore();
      for (let k = 0; k < 14; k++) { const u = (t * .12 + k / 14) % 1; if (u > tr) continue; const p = P(...cableEn(u)); if (p) disco(p.x, p.y, Math.max(2, p.s * .03), acb * .9); }
    }
    // el celular
    const fl = Math.max(entre(t, C.fotos - .04, C.fotos + .05, .06), entre(t, C.pantalla - .04, C.pantalla + .05, .06)) * .9;
    const tap = t > C.una ? 1 : 0;
    const taps = []; { const t0 = C.escribias - .55, t1 = C.datos + .3, n = 13; for (let i = 0; i < n; i++) taps.push({ t: lerp(t0, t1, i / (n - 1)), n: Math.floor(hash(i, 4, 9) * TECLAS.length) }); }
    const Xp = { rx: -PI2, y: CEL.l, ry: -.05 };
    const r = celular(P, { ...Xp, a: ac, tono: 24, pant: H => (tap ? pantallaComida(H, t, C, taps) : pantallaFeed(H, t, fl)) });
    // capturas (copias exactas de la pantalla) y la tira de película
    const viajeros = [];
    [[C.fotos, 0], [C.pantalla, 1]].forEach(([tc, i]) => viajeros.push({ tc, i, tipo: 'cap', dur: 3.1 - i * .35 }));
    for (let i = 0; i < 7; i++) viajeros.push({ tc: C.video - .02 + i * .11, i, tipo: 'cine', dur: 2.3 });
    const capP = [];
    viajeros.forEach(v => {
      const life = t - v.tc; if (life < 0 || t > C.una + .2) return;
      const lift = eo(pr(life, 0, .5)), q = eio(pr(life, .55, .55 + v.dur)), cine = v.tipo === 'cine';
      const A0 = [0, CEL.l, -CEL.h - .02], A1 = cine ? [-1.05 + .1 * Math.sin(v.i * .9), .75 + v.i * .41, -1.0] : [[.95, 2.35, -.9], [1.0, 1.45, -1.0]][v.i];
      let pos = A0.map((x, m) => lerp(x, A1[m], lift)), k = cine ? lerp(.7, .38, lift) : lerp(1, .55, lift);
      if (q > 0) { const c0 = cableEn(.04), sa = lerp(.04, 1, clamp((q - .12) / .88)); pos = q < .12 ? A1.map((x, m) => lerp(x, c0[m], eio(q / .12))) : cableEn(sa).map((x, m) => x + (m === 1 ? .25 * k : 0)); k = lerp(k, .1, eo(q)); }
      if (q >= 1) return;
      const X = celXf({ rx: -PI2 + .08 * Math.sin(life * 2 + v.i), ry: -.25 + (cine ? .3 : -.25) * lift + .2 * Math.sin(life * 1.4 + v.i), rz: (cine ? -.1 : .12) * lift, x: pos[0], y: pos[1], z: pos[2], k });
      viajeros.length && capP.push({ v, p: P(...pos) });
      if (!cine) celPanel(P, X, { y0: 0, relleno: 4, borde: 1, lw: 3.5, a: ac, dibujo: H => { pantallaFeed(H, v.tc); rr(-300, -H, 600, 2 * H, 30); ctx.strokeStyle = fg(.9); ctx.lineWidth = 16; ctx.stroke(); } });
      else celPanel(P, X, { y0: 0, sw: .62, sl: .5, sr: .04, relleno: 10, borde: .9, lw: 2.5, a: ac, dibujo: H => { for (let s = -1; s <= 1; s += 2) for (let k2 = 0; k2 < 6; k2++) { rr(-250 + k2 * 92, s * (H - 40) - 14, 46, 28, 6); ctx.fillStyle = fg(.85); ctx.fill(); } rr(-250, -H + 80, 500, 2 * H - 160, 10); ctx.fillStyle = fg(.12); ctx.fill(); ctx.strokeStyle = fg(.8); ctx.lineWidth = 6; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-250, 60); ctx.lineTo(-90, -40); ctx.lineTo(20, 40); ctx.lineTo(120, -50); ctx.lineTo(250, 60); ctx.strokeStyle = fg(.8); ctx.lineWidth = 8; ctx.stroke(); } });
    });
    // letreros que acompañan a la primera captura y a la película
    const c1 = capP.find(x => x.v.tipo === 'cap' && x.v.i === 0), f1 = capP.find(x => x.v.tipo === 'cine' && x.v.i === 6);
    const aC = ap(t, C.fotos + .15, .25) * sal(t, C.pantalla + .45, .25), aV = ap(t, C.video + .1, .25) * sal(t, C.mandaban + .15, .3);
    if (c1 && c1.p && aC > 0) etiqueta('CAPTURA', clamp(c1.p.x, 200, 880), clamp(c1.p.y - c1.p.s * 1.05, 300, 1500), { a: aC, solida: true });
    if (f1 && f1.p && aV > 0) etiqueta('VIDEO', clamp(f1.p.x, 200, 880), clamp(f1.p.y - f1.p.s * .55, 300, 1500), { a: aV, solida: true });
    // la app de comida: el dedo escribe y cada tecla sale copiada hacia el cable
    if (tap && r) {
      const Xc = celXf(Xp), y0 = CEL.h + .004, H = 300 * CEL.sl / CEL.sw;
      const ag = ap(t, C.grababa, .25); if (ag > 0) { const parp = Math.sin(t * 7) > 0 ? 1 : .25; etiqueta('GRABANDO', 560, 330, { a: ag, solida: true }); disco(380 - 20, 330, 12, ag * parp); aro(360, 330, 20, ag * .5, 2); }
      taps.forEach(x => { const life = t - x.t; if (life < 0 || life > 1.1) return; const [u, v] = teclaPos(H, x.n), p0 = celPunto(P, Xc, u, v), pp = r.puerto; if (!p0 || !pp) return; const q = eio(pr(life, .05, .55)), q2 = pr(life, .55, 1.1); let px, py; if (q2 <= 0) { px = lerp(p0.x, pp.x, q); py = lerp(p0.y, pp.y, q) - Math.sin(q * Math.PI) * 120; } else { const cp = P(...cableEn(q2 * .25)); if (!cp) return; px = cp.x; py = cp.y; } const s = lerp(24, 10, q); rr(px - s, py - s * 1.2, 2 * s, 2.4 * s, 5); ctx.fillStyle = bg(.9); ctx.fill(); ctx.strokeStyle = fg(1 - q2); ctx.lineWidth = 3; ctx.stroke(); disco(px, py, s * .25, 1 - q2); });
      const ad = ap(t, C.escribias - .9, .3);
      if (ad > 0) { let cur = taps.findIndex(x => x.t > t); if (cur < 0) cur = taps.length - 1; const prev = Math.max(0, cur - 1), tp = taps[prev], tn = taps[cur], m = cur === 0 ? 1 : eio(pr(t, tp.t + .05, tn.t - .02)); const [u0, v0] = teclaPos(H, tp.n), [u1, v1] = teclaPos(H, tn.n), pd = celPunto(P, Xc, lerp(u0, u1, cur === 0 ? 1 : m), lerp(v0, v1, cur === 0 ? 1 : m) + 6); const pres = taps.some(x => t >= x.t - .03 && t < x.t + .1); if (pd) celDedo(pd.x + (1 - ad) * 300, pd.y + (1 - ad) * 400 + (pres ? 6 : 0) - Math.sin(m * Math.PI) * 26, .62 * (pres ? .97 : 1), ad, -.55); }
    }
  },
});
