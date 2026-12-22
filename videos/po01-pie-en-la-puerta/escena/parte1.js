// Parte 1 · pantallas 0 a 3: la puerta con el zapato y la pila de carpetas, la mano marioneta, la calle de 1966 (maqueta),
// la casa con el letrero enorme y feo, y la cuadrícula de 100 casas donde solo 17 aceptan.
const mezcla = (A, B, u) => { const o = {}; for (const k in A) o[k] = lerp(A[k], B[k] ?? A[k], u); return o; };
const bez = (A, B, Cc, u) => A.map((_, i) => (1 - u) ** 2 * A[i] + 2 * (1 - u) * u * B[i] + u * u * Cc[i]);

// ---- carpeta de oficina (3D) ----
function carpeta(P, X, a = 1) {
  ppCaja(P, X, -.32, .32, 0, .05, -.23, .23, { a, tono: 16, luz: 40, lw: 1.8, borde: .9 });
  ppCaja(P, X, -.3, -.08, 0, .05, .23, .3, { a, tono: 16, luz: 40, lw: 1.6, borde: .9 });
  linea3(P, X(-.28, .052, -.19), X(.2, .052, -.19), a * .45, 1.4); linea3(P, X(-.28, .052, -.12), X(.05, .052, -.12), a * .3, 1.4);
}
// ---- escritorio (3D) ----
function escritorio(P, a = 1) {
  const I = (x, y, z) => [x, y, z];
  for (const [x, z] of [[1.47, -2.22], [3.03, -2.22], [1.47, -1.18], [3.03, -1.18]]) ppCaja(P, I, x - .05, x + .05, 0, .95, z - .05, z + .05, { a, tono: 10, luz: 26, lw: 1.8 });
  ppCaja(P, I, 2.4, 3.01, .55, .95, -2.2, -1.2, { a, tono: 12, luz: 30, lw: 1.8 });
  const p = P(2.7, .75, -2.21); if (p) { linea(p.x - p.s * .12, p.y, p.x + p.s * .12, p.y, a * .8, 3); }
  ppCaja(P, I, 1.37, 3.13, .95, 1.05, -2.32, -1.08, { a, tono: 18, luz: 40, lw: 2.2, borde: 1 });
}
// ---- calle de 1966: casas a los dos lados ----
const CALLE = []; for (const x of [-3.3, -1.1, 1.1, 3.3]) { CALLE.push({ x, z: 1.6, ry: 0, lado: 1 }); CALLE.push({ x, z: -1.6, ry: Math.PI, lado: -1 }); }
const VISITAS = [[-3.3, 1], [-3.3, -1], [-1.1, 1], [-1.1, -1], [1.1, 1]];
const casaDe = (x, l) => CALLE.findIndex(c => c.x === x && c.lado === l);
// ---- cuadrícula de 100 casas (centro = la casa del letrero) ----
const GRID = []; for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) GRID.push({ i, j, x: 1.1 + (i - 5) * 1.7, z: 1.6 + (j - 5) * 1.7, h: hash(i, j, 9), d: Math.hypot(i - 5, j - 5) });
const ORDEN17 = GRID.map((g, n) => n).sort((p, q) => GRID[p].h - GRID[q].h); const RANGO = []; ORDEN17.forEach((n, r) => RANGO[n] = r);

function puno(x, y, k, a) { // nudillos que tocan (de perfil)
  if (a <= .003) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rr(-26, -20, 44, 40, 14); ctx.fillStyle = 'rgb(16,16,16)'; ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 3.5; ctx.stroke();
  for (let i = 0; i < 3; i++) linea(-22 + i * 2, -8 + i * 10, -6, -8 + i * 10, a * .6, 2); rr(14, -4, 26, 18, 8); ctx.stroke(); ctx.restore();
}

PARTE(1, {
  cues: q => ({
    trabajo: q(0, 'trabajo'), demas: q(0, 'demás'), no: q(0, 'no'), buena: q(0, 'buena'), entrenaron: q(0, 'entrenaron'), decir: q(0, 'decir'), si: q(0, 'sí'),
    en1: q.ini(1), mil: q(1, 'mil'), seis: q(1, 'seis'), unos: q(1, 'unos'), tocaron: q(1, 'tocaron'), calif: q(1, 'california'), fin1: q.fin(1),
    le: q.ini(2), gente: q(2, 'gente'), jardin: q(2, 'jardín'), letrero: q(2, 'letrero'), enorme: q(2, 'enorme'), feo: q(2, 'feo'),
    acept: q.ini(3), diec: q(3, 'diecisiete'), cada: q(3, 'cada'), cien: q(3, 'cien'),
  }),
  sfx: C => [['latido', .05, .45], ['papel', .38, .4], ['papel', C.trabajo, .45], ['caida', C.no, .4], ['cuerda', C.entrenaron, .5], ['tic', C.decir, .4], ['tic', C.si, .45],
    ['whoosh', C.en1 - .12, .45], ['pop', C.mil - .05, .5], ['pasos', C.unos, .4], ['golpe', C.tocaron, .45], ['whoosh', C.le - .2, .4], ['golpe_grave', C.letrero + .1, .6],
    ['resorte', C.enorme, .4], ['tachar', C.feo, .4], ['encendido', C.diec, .45], ['puerta', C.cien - .25, .5]],
  dibuja(t, C) {
    const T0 = C.en1 - .15;            // fin de la puerta
    const T1 = C.le - .2;              // comienza el clavado a la casa
    const T2 = C.acept - .2;           // comienza la cuadrícula
    // ---------- cielo ----------
    ppCielo(t, { cy: t < T0 ? 1100 : 1080, lat: 1, neb: t < T0 ? 1.1 : .9 });

    // ---------- pantalla 0: la puerta, las carpetas y la mano marioneta ----------
    if (t < T0 + .35) {
      const fuera = eio(pr(t, T0 - .2, T0 + .3)), mano = ap(t, C.entrenaron - .1, .35) * (1 - fuera);
      const u1 = eio(pr(t, C.trabajo - .3, C.demas + .9));
      const cam = mezcla({ yaw: .5, pitch: -.05, dist: 7.6, tx: .28, ty: 1.85, cy: 1110 }, { yaw: .34, pitch: -.14, dist: 8.6, tx: 1.05, ty: 1.4, cy: 1100 }, u1);
      cam.yaw += .025 * Math.sin(t * .5); cam.dist -= .5 * pr(t, C.demas, T0); cam.cy += 520 * ei(fuera) + 60 * mano - 140 * eio(pr(t, .4, 1.5)); cam.pitch += .25 * fuera;
      ppPulsoLuz(t, 600, 1080, 760, .9 * (1 - fuera));
      const d = ppPuerta(t, { ...cam, a: (1 - fuera) * (1 - .55 * mano), luz: 1 + .25 * ppLatido(t) });
      const P = d.P;
      ctx.save(); ctx.globalAlpha = (1 - fuera) * (1 - .55 * mano);
      escritorio(P, ap(t, C.trabajo - .5, .4));
      // carpetas: salen por la rendija y caen en la pila
      const S = [.92, 1.25, .3];
      for (let i = 0; i < 18; i++) {
        const ti = C.trabajo - 1.08 + i * .27, u = pr(t, ti, ti + .62); if (u <= 0) continue;
        const E = [2.2 + (hash(i, 1) - .5) * .14, 1.05 + i * .058, -1.7 + (hash(i, 2) - .5) * .12], M = [(S[0] + E[0]) / 2 - .2, Math.max(S[1], E[1]) + 1.1, (S[2] + E[2]) / 2 - .3];
        const v = eio(u), pos = bez(S, M, E, v), ry = (hash(i, 3) - .5) * .5 + (1 - v) * 2.6, rz = Math.sin(u * Math.PI) * .45;
        carpeta(P, ppXf(pos[0], pos[1], pos[2], ry, 1, rz), clamp(u * 6));
      }
      ctx.restore();
      // la mano marioneta
      if (mano > .003) {
        const sube = ei(pr(t, T0 - .3, T0 + .15)), y0 = 880 + (1 - ap(t, C.entrenaron - .1, .4)) * 140 - 900 * sube;
        const nod = Math.sin(pr(t, C.decir - .12, C.decir + .25) * Math.PI) + Math.sin(pr(t, C.si - .12, C.si + .25) * Math.PI) + .5 * Math.sin(pr(t, C.entrenaron + .45, C.entrenaron + .8) * Math.PI);
        const bob = Math.sin(t * 2.2) * 8, o = { rot: Math.sin(t * 1.3) * .04, sy: 1 - .28 * nod, cierra: .1 * nod };
        const hx = 540, hy = y0 + bob + 46 * nod, k = 1.45;
        // control de madera (cruz)
        const cy0 = 330 - 900 * sube, tilt = .16 * nod + .04 * Math.sin(t * 1.3);
        const hilos = ap(t, C.entrenaron, .35);
        const puntas = ppPuntas(hx, hy, k, o), barras = [[-190, 0], [-95, 0], [0, -70], [95, 0], [190, 0]].map(([bx, by]) => [540 + bx * Math.cos(tilt) - by * Math.sin(tilt), cy0 + bx * Math.sin(tilt) + by * Math.cos(tilt)]);
        const orden = [1, 0, 2, 3, 4]; // índice, medio, anular, meñique, pulgar → barras
        ppMano(hx, hy, k, mano, o);
        puntas.forEach((p, n) => { const b = barras[[1, 2, 3, 4, 0][n]], e = [lerp(b[0], p[0], hilos), lerp(b[1], p[1], hilos)]; linea(b[0], b[1], e[0], e[1], mano * .75, 1.6); if (hilos >= 1) { disco(p[0], p[1], 5, mano); aro(p[0], p[1], 9, mano * .6, 1.5); } });
        ctx.save(); ctx.translate(540, cy0); ctx.rotate(tilt); ctx.lineJoin = 'round';
        for (const [x, y, w, h] of [[-210, -14, 420, 28], [-14, -90, 28, 120]]) { rr(x, y, w, h, 12); ctx.fillStyle = 'rgb(18,18,18)'; ctx.fill(); ctx.strokeStyle = fg(mano); ctx.lineWidth = 3.5; ctx.stroke(); }
        for (const x of [-190, -95, 95, 190]) disco(x, 0, 5, mano * .9); disco(0, -70, 5, mano * .9);
        ctx.restore();
      }
    }

    // ---------- pantallas 1 y 2: la calle de 1966 y la casa del letrero ----------
    if (t > T0 - .1 && t < T2 + .45) {
      const entra = eo(pr(t, T0 - .1, T0 + .9)), u2 = eio(pr(t, T1, T1 + .95)), u3 = eio(pr(t, C.letrero - .15, C.letrero + .6)), sale = eio(pr(t, T2, T2 + .45));
      const camCalle = { yaw: .2 + .2 * pr(t, T0, T1), pitch: -.86, dist: lerp(17, 8.6, entra), tx: lerp(-2.2, .9, eio(pr(t, C.unos, C.fin1))), ty: 0, tz: .1, cy: 1000 };
      const camCasa = { yaw: 0, pitch: -.1, dist: 2.75, tx: 1.1, ty: .55, tz: 1.0, cy: 1050 };
      let cam = mezcla(camCalle, camCasa, u2); cam = mezcla(cam, { yaw: .05, pitch: -.13, dist: 4.3, tx: 1.1, ty: .85, tz: .9, cy: 1060 }, u3);
      cam.yaw += .03 * Math.sin(t * .45) * u2; cam.dist -= .3 * pr(t, C.le, C.letrero) * (1 - u3);
      const choque = t > C.letrero + .1 ? Math.exp(-(t - C.letrero - .1) * 7) : 0; cam.cy += Math.sin(t * 70) * 14 * choque;
      const P = camara({ ...cam, f: 1500 }), aG = entra * (1 - sale);
      ctx.save(); ctx.globalAlpha = aG;
      // calle
      const aC = 1 - u2;
      if (aC > .01) {
        ppPoli(P, [[-5.4, 0, -.8], [5.4, 0, -.8], [5.4, 0, .8], [-5.4, 0, .8]], 'rgb(9,9,9)', aC * .5, 2);
        for (let i = -6; i < 6; i++) linea3(P, [i * .9 + .1, .002, 0], [i * .9 + .5, .002, 0], aC * .5, 3);
        for (const z of [-.98, .98]) linea3(P, [-5.4, .002, z], [5.4, .002, z], aC * .25, 1.5);
      }
      // casas
      const orden = CALLE.map((c, n) => n).sort((p, q) => (P(CALLE[q].x, 0, CALLE[q].z)?.z || 0) - (P(CALLE[p].x, 0, CALLE[p].z)?.z || 0));
      const meta = casaDe(1.1, 1);
      for (const n of orden) {
        const c = CALLE[n], k = VISITAS.findIndex(([x, l]) => x === c.x && l === c.lado), Tk = C.unos + .44 + k * .42;
        const golpe = k >= 0 && t > Tk ? Math.exp(-(t - Tk) * 5) * (t < Tk + .6 ? 1 : 0) : 0;
        const subir = back(pr(t, T0 + .1 + n * .05, T0 + .5 + n * .05));
        const esMeta = n === meta, a = esMeta ? 1 : aC;
        const luzV = esMeta ? lerp(.15, .5, ap(t, C.le, .4)) : .12 + (k >= 0 && t > Tk ? .25 : 0);
        const pta = esMeta ? ap(t, C.gente - .3, .3) * .9 : (golpe > .05 ? .4 * golpe : 0);
        ppCasa(P, ppXf(c.x, 0, c.z, c.ry, Math.max(.001, subir)), { a, luz: luzV, puerta: pta, golpe, detalle: esMeta ? 2 : 1, lw: esMeta ? lerp(1.6, 2.6, u2) : 1.6 });
        if (golpe > .02) { const dp = P(...ppXf(c.x, 0, c.z, c.ry)(0, .2, -.5)); if (dp) { for (let r = 0; r < 2; r++) { const w = pr(t, Tk + r * .12, Tk + .5 + r * .12); if (w > 0 && w < 1) aro(dp.x, dp.y, 10 + w * 46, (1 - w) * .8 * aC, 2.5); } puno(dp.x + 26 + Math.sin((t - Tk) * 30) * 6 * golpe, dp.y - 24, .55, golpe * aC); } }
        // la persona que abre (casa del letrero)
        if (esMeta && u2 > .3) { const dp = P(...ppXf(c.x, 0, c.z)(0, 0, -.45)); if (dp) ppFigura(dp.x, dp.y, dp.s * .33 / 340, ap(t, C.gente - .15, .3) * (1 - u3 * .6), { bi: -.12, bd: .12 + .1 * Math.sin(t * 2) }); }
      }
      // el camino punteado y los dos psicólogos
      if (aC > .01 && t > C.unos - .1) {
        const K = [[C.unos - .05, [-4.9, 0, -.15]]]; VISITAS.forEach(([x, l], k) => { const Tk = C.unos + .44 + k * .42; if (k) K.push([Tk - .22, [x, 0, 0]]); K.push([Tk, [x, 0, l * 1.02]]); });
        let n = K.findIndex(([tk]) => tk > t); if (n < 0) n = K.length; const pts = K.slice(0, n).map(([, p]) => P(...p));
        let cur = K[K.length - 1][1]; if (n > 0 && n < K.length) { const [ta, A] = K[n - 1], [tb, B] = K[n]; const v = eio(pr(t, ta, tb)); cur = A.map((x, i) => lerp(x, B[i], v)); }
        const pc = P(...cur); if (pc && pts.every(Boolean)) {
          ctx.save(); ctx.setLineDash([4, 12]); trazo([...pts.map(p => [p.x, p.y]), [pc.x, pc.y]], 1, aC * .85, 4); ctx.restore();
          for (const p of pts.slice(1)) disco(p.x, p.y, 5, aC * .8);
          const paso = Math.sin(t * 14); ppFigura(pc.x - 14, pc.y, pc.s * .78 / 340, aC, { paso, bi: -.2 * paso, bd: .2 * paso, lw: 7 }); ppFigura(pc.x + 22, pc.y + 8, pc.s * .72 / 340, aC, { paso: -paso, bi: .2 * paso, bd: -.2 * paso, lw: 7 });
        }
      }
      // jardín: pasto y caminito de piedras
      const aJ = ap(t, C.jardin - .3, .4) * (1 - sale);
      if (aJ > .01) {
        for (let i = 0; i < 70; i++) { const x = .35 + hash(i, 1, 4) * 1.5, z = .35 + hash(i, 2, 4) * .78; if (Math.abs(x - 1.1) < .12) continue; const p = P(x, 0, z), q = P(x + .02, .06 + hash(i, 3) * .05, z); if (p && q) linea(p.x, p.y, q.x + Math.sin(t * 2 + i) * 2, q.y, aJ * .5 * ap(t, C.jardin - .3 + hash(i, 5) * .4, .2), 2); }
        for (let i = 0; i < 4; i++) { const p = P(1.1, .002, 1.08 - i * .2); if (p) { ctx.save(); ctx.beginPath(); ctx.ellipse(p.x, p.y, p.s * .06, p.s * .02, 0, 0, 6.2832); ctx.fillStyle = 'rgb(20,20,20)'; ctx.fill(); ctx.strokeStyle = fg(aJ * .6); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); } }
      }
      // el letrero enorme y feo
      const caida = pr(t, C.letrero - .12, C.letrero + .12);
      if (caida > 0) {
        const yoff = 3.2 * (1 - ei(caida)), k = (1.05 + .3 * (rebote(t, C.enorme - .05, .4) - 1 + ap(t, C.enorme - .05, .4))) * (1 - eio(pr(t, T2, T2 + .4))), lad = .13 * eio(pr(t, C.feo - .1, C.feo + .35)) + .02 * Math.sin(t * 1.3);
        ppLetrero(P, ppXf(1.1, yoff - .06 * choque, .55), { k, ladeo: lad, feo: .55 + .45 * ap(t, C.feo - .1, .4), t, lw: 2.4 });
        if (choque > .02) for (let i = 0; i < 22; i++) { const an = hash(i, 7) * Math.PI, r = (1 - choque) * (.5 + hash(i, 8) * .9), p = P(1.1 + Math.cos(an) * r * 1.4, .05 + Math.sin(an) * r * .35, .55 - Math.sin(an) * r * .3); if (p) disco(p.x, p.y, 2 + 3 * hash(i, 9), choque * .7); }
      }
      // 1966
      const a66 = ap(t, C.mil - .08, .3) * sal(t, C.fin1 - .05, .3);
      if (a66 > 0) { const kk = rebote(t, C.mil - .08, .4) * (1 + .02 * Math.sin(t * 3)); ctx.save(); ctx.translate(540, 400); ctx.scale(kk, kk); T('1966', 0, 0, { z: 170, w: 800, a: a66 }); ctx.restore(); }
      ctx.restore();
    }

    // ---------- pantalla 3: las 100 casas; solo 17 aceptan ----------
    if (t > T2) {
      const u = eio(pr(t, T2, T2 + .9));
      const cam = mezcla({ yaw: .05, pitch: -.13, dist: 4.3, tx: 1.1, ty: .85, tz: .9, cy: 1060 }, { yaw: .26, pitch: -.8, dist: 31, tx: .95, ty: 0, tz: .95, cy: 990 }, u);
      cam.yaw += .05 * pr(t, T2 + .9, C.b); cam.dist -= 1.2 * pr(t, T2 + .9, C.b);
      const P = camara({ ...cam, f: 1500 });
      const prof = GRID.map((g, n) => ({ n, z: P(g.x, 0, g.z)?.z ?? 0 })).sort((p, q) => q.z - p.z);
      for (const { n } of prof) {
        const g = GRID[n], centro = g.i === 5 && g.j === 5, sube = centro ? 1 : back(pr(t, T2 + .2 + g.d * .07, T2 + .55 + g.d * .07)); if (sube <= .003) continue;
        const r = RANGO[n], si = r < 17, tl = C.diec + r * .042, ts = C.cien - .3 + g.h * .35;
        const enc = si ? ap(t, tl, .2) : 0, cierra = !si && t > ts, golpe = cierra ? Math.exp(-(t - ts) * 6) : 0;
        const pta = si ? lerp(.45, 1, enc) : cierra ? 0 : .45 * ap(t, C.acept - .1, .3) + .15;
        ppCasa(P, ppXf(g.x, 0, g.z, 0, sube), { luz: si ? lerp(.12, 1, enc) : cierra ? 0 : .12, puerta: pta, golpe, tono: cierra ? 3 : 12, lw: si && enc > .5 ? 2.2 : 1.3, a: 1 });
        if (si && enc > 0) { const p = P(g.x, .5, g.z - .5); if (p) { ppHalo(p.x, p.y, 95 * pulso(t, tl, .3, .4), .6 * enc); } }
      }
      const a17 = ap(t, C.diec - .06, .3);
      if (a17 > 0) { const kk = rebote(t, C.diec - .06, .4) * pulso(t, C.cien, .3, .05); ctx.save(); ctx.translate(540, 400); ctx.scale(kk, kk); T('17 %', 0, 0, { z: 170, w: 800, a: a17 }); ctx.restore(); }
    }
  },
});
