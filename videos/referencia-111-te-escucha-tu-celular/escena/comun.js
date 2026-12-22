// «¿Te escucha tu celular?» · piezas que se usan en varias partes (prefijo cel). Se carga antes de las tres partes.

// ---- el celular 3D (medidas en unidades de mundo; w, l = medios anchos) ----
const CEL = { w: .74, l: 1.55, h: .13, r: .24, sw: .67, sl: 1.47, sr: .17 };
function celContorno(w, l, r, n = 6) { // rectángulo redondeado en el plano x-z, sentido antihorario visto desde +y
  const o = [];
  [[w - r, l - r], [-(w - r), l - r], [-(w - r), -(l - r)], [w - r, -(l - r)]].forEach(([cx, cz], q) => { for (let i = 0; i <= n; i++) { const an = (q + i / n) * Math.PI / 2; o.push([cx + Math.cos(an) * r, cz + Math.sin(an) * r]); } });
  return o;
}
const CEL_OUT = celContorno(CEL.w, CEL.l, CEL.r, 6), CEL_SCR = celContorno(CEL.sw, CEL.sl, CEL.sr, 5);
// transformación local → mundo: giro en su plano (rz), inclinación (rx), ladeo (rl), giro vertical (ry), escala y posición
function celXf(o = {}) {
  const { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, rl = 0, k = 1 } = o;
  const c1 = Math.cos(rz), s1 = Math.sin(rz), c2 = Math.cos(rx), s2 = Math.sin(rx), c3 = Math.cos(rl), s3 = Math.sin(rl), c4 = Math.cos(ry), s4 = Math.sin(ry);
  return (px, py, pz) => {
    const X1 = px * c1 - pz * s1, Z1 = px * s1 + pz * c1, Y1 = py;
    const Y2 = Y1 * c2 - Z1 * s2, Z2 = Y1 * s2 + Z1 * c2;
    const X3 = X1 * c3 - Y2 * s3, Y3 = X1 * s3 + Y2 * c3;
    const X4 = X3 * c4 - Z2 * s4, Z4 = X3 * s4 + Z2 * c4;
    return [x + X4 * k, y + Y3 * k, z + Z4 * k];
  };
}
const celArea = q => { let s = 0; for (let i = 0; i < q.length; i++) { const p = q[i], n = q[(i + 1) % q.length]; s += p.x * n.y - n.x * p.y; } return s; };
function celCamino(q) { ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); }
function celGris(v, a = 1) { const g = Math.round(INV ? 255 - v : v); return `rgba(${g},${g},${g},${clamp(a)})`; }

// panel plano redondeado (pantalla, captura, tarjeta). dibujo(H) pinta en coordenadas de pantalla: u de -300 a 300, v de -H a H (v hacia abajo)
function celPanel(P, X, o = {}) {
  const { sw = CEL.sw, sl = CEL.sl, sr = CEL.sr, y0 = 0, a = 1, relleno = 0, borde = 1, lw = 2.5, dibujo, dorso = true } = o; if (a <= .003) return false;
  const out = sw === CEL.sw && sl === CEL.sl && sr === CEL.sr ? CEL_SCR : celContorno(sw, sl, sr, 5);
  const q = out.map(([u, v]) => P(...X(u, y0, v))); if (q.some(p => !p)) return false;
  const frente = celArea(q) < 0; if (!frente && !dorso) return false;
  ctx.save(); celCamino(q); ctx.fillStyle = celGris(relleno, a); ctx.fill();
  if (frente && dibujo) {
    ctx.clip(); const kk = sw / 300, d = 60 * kk, O = P(...X(0, y0, 0)), A = P(...X(d, y0, 0)), B = P(...X(-d, y0, 0)), Cc = P(...X(0, y0, -d)), D = P(...X(0, y0, d));
    if (O && A && B && Cc && D) { ctx.transform((A.x - B.x) / 120, (A.y - B.y) / 120, (Cc.x - D.x) / 120, (Cc.y - D.y) / 120, O.x, O.y); ctx.globalAlpha = a; dibujo(300 * sl / sw); }
  }
  ctx.restore();
  if (borde > 0) { ctx.save(); celCamino(q); ctx.strokeStyle = fg(a * borde); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
  return frente;
}
// punto de la pantalla (u, v) → lienzo
const celPunto = (P, X, u, v, y0 = CEL.h + .004, sw = CEL.sw) => P(...X(u * sw / 300, y0, -v * sw / 300));

// el celular: cuerpo con grosor, pantalla encendida (pant), puntito del micrófono abajo (mic = brillo 0..1)
function celular(P, o = {}) {
  const { a = 1, pant = null, mic = 0, tono = 24, borde = .95 } = o; if (a <= .003) return null;
  const X = celXf(o), h = CEL.h, N = CEL_OUT.length;
  const wb = CEL_OUT.map(([u, v]) => X(u, 0, v)), wt = CEL_OUT.map(([u, v]) => X(u, h, v));
  const pb = wb.map(p => P(...p)), pt = wt.map(p => P(...p)); if (pb.some(p => !p) || pt.some(p => !p)) return null;
  const luz = (A, B, C) => { const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = Math.hypot(...n) || 1; return Math.abs(-.5 * n[0] + .7 * n[1] - .5 * n[2]) / L; };
  ctx.save(); ctx.lineJoin = 'round';
  const qb = pb.slice().reverse(); if (celArea(qb) < 0) { celCamino(qb); ctx.fillStyle = celGris(tono * .7, a); ctx.fill(); }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, q = [pb[i], pb[j], pt[j], pt[i]]; if (celArea(q) >= 0) continue;
    const s = luz(wb[i], wb[j], wt[i]), col = celGris(tono + 10 + s * 40, a); celCamino(q); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke();
    linea(pb[i].x, pb[i].y, pb[j].x, pb[j].y, a * .55, 1.6);
  }
  const arriba = celArea(pt) < 0;
  if (arriba) { celCamino(pt); ctx.fillStyle = celGris(tono * .6, a); ctx.fill(); }
  celCamino(pt); ctx.strokeStyle = fg(a * borde); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  if (arriba) {
    celPanel(P, X, { y0: h + .004, relleno: 3, borde: .45, lw: 1.6, a, dibujo: pant });
    const c = P(...X(0, h + .006, CEL.sl - .08)); if (c) { disco(c.x, c.y, c.s * .028, 1, celGris(0, a)); aro(c.x, c.y, c.s * .028, a * .7, 1.5); }
  }
  // costado derecho: botones
  const b0 = P(...X(CEL.w, h * .5, .6)), b1 = P(...X(CEL.w + .3, h * .5, .6));
  if (b0 && b1 && b1.z < b0.z) for (const [z0, z1] of [[.35, .75], [.95, 1.15]]) { const p = P(...X(CEL.w + .012, h * .5, z0)), q = P(...X(CEL.w + .012, h * .5, z1)); if (p && q) linea(p.x, p.y, q.x, q.y, a * .9, Math.max(2, p.s * .03)); }
  // canto de abajo: puerto, bocina y el micrófono
  const m0 = P(...X(0, h * .5, -CEL.l)), m1 = P(...X(0, h * .5, -CEL.l - .3)), mc = P(...X(-.26, h * .5, -CEL.l - .004));
  if (m0 && m1 && m1.z < m0.z) {
    const p = P(...X(-.08, h * .5, -CEL.l - .004)), q = P(...X(.08, h * .5, -CEL.l - .004)); if (p && q) { linea(p.x, p.y, q.x, q.y, a, Math.max(3, p.s * .045)); linea(p.x, p.y, q.x, q.y, 1, Math.max(1.4, p.s * .022)); ctx.save(); ctx.strokeStyle = celGris(0, a); ctx.lineWidth = Math.max(1.2, p.s * .02); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 5; i++) { const g = P(...X(.2 + i * .07, h * .5, -CEL.l - .004)); if (g) disco(g.x, g.y, Math.max(1.4, g.s * .011), a * .8); }
    if (mc) {
      if (mic > 0) { const g = ctx.createRadialGradient(mc.x, mc.y, 0, mc.x, mc.y, mc.s * .16); g.addColorStop(0, fg(.75 * mic * a)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mc.x, mc.y, mc.s * .16, 0, 6.2832); ctx.fill(); }
      disco(mc.x, mc.y, Math.max(2.2, mc.s * .016), a); aro(mc.x, mc.y, Math.max(4, mc.s * .03), a * (.5 + .5 * mic), 1.5);
    }
  }
  return { X, mic: mc, puerto: m0, arriba };
}
// brillo de vidrio que pasa por la pantalla (en coordenadas de pantalla)
function celBrillo(H, t, k = 1) {
  const x = ((t * 90) % 1400) - 700; ctx.save(); const g = ctx.createLinearGradient(x - 160, -H, x + 160, H); g.addColorStop(0, fg(0)); g.addColorStop(.5, fg(.07 * k)); g.addColorStop(1, fg(0)); ctx.fillStyle = g; ctx.fillRect(-300, -H, 600, 2 * H); ctx.restore();
}

// ---- íconos de aplicaciones genéricos (sin marcas): 0 sobre, 1 cámara, 2 nota, 3 burbuja, 4 carrito, 5 mapa, 6 reloj, 7 galería ----
function celIcono(x, y, s, k, a = 1, o = {}) {
  if (a <= .003 || s <= .5) return; const { lleno = 0, lw = Math.max(1.2, s * .085), simbolo = 1, fondo = .9 } = o;
  ctx.save(); ctx.translate(x, y); rr(-s, -s, 2 * s, 2 * s, s * .42); ctx.fillStyle = lleno > 0 ? fg(a * lleno) : bg(a * fondo); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.stroke();
  if (simbolo > 0 && s > 4) {
    const e = s * .6; ctx.scale(e, e); ctx.lineWidth = lw * 1.05 / e; ctx.strokeStyle = lleno > .5 ? bg(a * simbolo) : fg(a * simbolo); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    switch (((k % 8) + 8) % 8) {
      case 0: ctx.rect(-.75, -.5, 1.5, 1); ctx.moveTo(-.75, -.5); ctx.lineTo(0, .12); ctx.lineTo(.75, -.5); break;
      case 1: ctx.roundRect(-.8, -.42, 1.6, 1.05, .18); ctx.moveTo(-.3, -.42); ctx.lineTo(-.18, -.66); ctx.lineTo(.18, -.66); ctx.lineTo(.3, -.42); ctx.moveTo(.32, .1); ctx.arc(0, .1, .32, 0, 6.2832); break;
      case 2: ctx.moveTo(-.2, .5); ctx.lineTo(-.2, -.6); ctx.lineTo(.55, -.78); ctx.lineTo(.55, .32); ctx.moveTo(-.2, -.3); ctx.lineTo(.55, -.48); ctx.moveTo(-.2, .5); ctx.arc(-.4, .5, .2, 0, 6.2832); ctx.moveTo(.55, .34); ctx.arc(.35, .34, .2, 0, 6.2832); break;
      case 3: ctx.roundRect(-.8, -.62, 1.6, 1.05, .35); ctx.moveTo(-.45, .43); ctx.lineTo(-.62, .8); ctx.lineTo(-.1, .43); break;
      case 4: ctx.moveTo(-.85, -.6); ctx.lineTo(-.6, -.6); ctx.lineTo(-.38, .25); ctx.lineTo(.55, .25); ctx.lineTo(.72, -.35); ctx.lineTo(-.5, -.35); ctx.moveTo(-.14, .56); ctx.arc(-.25, .56, .11, 0, 6.2832); ctx.moveTo(.53, .56); ctx.arc(.42, .56, .11, 0, 6.2832); break;
      case 5: ctx.moveTo(0, .82); ctx.bezierCurveTo(-.95, -.1, -.5, -.85, 0, -.85); ctx.bezierCurveTo(.5, -.85, .95, -.1, 0, .82); ctx.moveTo(.2, -.25); ctx.arc(0, -.25, .2, 0, 6.2832); break;
      case 6: ctx.moveTo(.72, 0); ctx.arc(0, 0, .72, 0, 6.2832); ctx.moveTo(0, 0); ctx.lineTo(0, -.46); ctx.moveTo(0, 0); ctx.lineTo(.34, .14); break;
      default: ctx.rect(-.75, -.6, 1.5, 1.2); ctx.moveTo(-.75, .45); ctx.lineTo(-.25, -.05); ctx.lineTo(.1, .3); ctx.lineTo(.35, .05); ctx.lineTo(.75, .45); ctx.moveTo(.45, -.3); ctx.arc(.3, -.3, .15, 0, 6.2832);
    }
    ctx.stroke();
  }
  ctx.restore();
}

// ---- el tenis (de perfil, sin marca). k = 1 → unos 540 px de ancho. p = cuánto se ha dibujado (0..1) ----
function celTenis(x, y, k, a = 1, o = {}) {
  if (a <= .003 || k <= .003) return; const { rot = 0, lw = 4, relleno = .05 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // suela
  ctx.beginPath(); ctx.moveTo(-258, 34); ctx.lineTo(262, 30); ctx.quadraticCurveTo(292, 38, 278, 62); ctx.quadraticCurveTo(268, 78, 236, 80); ctx.lineTo(-236, 84); ctx.quadraticCurveTo(-266, 82, -264, 58); ctx.closePath();
  ctx.fillStyle = bg(a); ctx.fill(); ctx.fillStyle = fg(a * relleno * 2); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.stroke();
  for (let i = 0; i < 16; i++) { const xx = -220 + i * 29; linea(xx, 70, xx + 10, 82, a * .55, lw * .5); }
  ctx.save(); ctx.setLineDash([2, 12]); ctx.beginPath(); ctx.moveTo(-250, 50); ctx.lineTo(262, 47); ctx.strokeStyle = fg(a * .6); ctx.lineWidth = lw * .5; ctx.stroke(); ctx.restore();
  // cuerpo
  ctx.beginPath(); ctx.moveTo(-252, 34); ctx.bezierCurveTo(-272, -10, -266, -90, -236, -126); ctx.quadraticCurveTo(-214, -142, -186, -132); ctx.quadraticCurveTo(-150, -104, -112, -108);
  ctx.quadraticCurveTo(-82, -150, -46, -162); ctx.quadraticCurveTo(-16, -166, -6, -150); ctx.lineTo(70, -96); ctx.quadraticCurveTo(170, -50, 238, -14); ctx.quadraticCurveTo(272, 4, 264, 30); ctx.closePath();
  ctx.fillStyle = bg(a); ctx.fill(); ctx.fillStyle = fg(a * relleno); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.stroke();
  // puntera, talón y costuras
  ctx.strokeStyle = fg(a * .8); ctx.lineWidth = lw * .7;
  ctx.beginPath(); ctx.moveTo(140, 32); ctx.quadraticCurveTo(150, -36, 214, -28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-200, 32); ctx.quadraticCurveTo(-180, -40, -210, -118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-150, -102); ctx.bezierCurveTo(-110, -40, -60, 0, 120, 4); ctx.stroke();
  ctx.save(); ctx.setLineDash([3, 10]); ctx.lineWidth = lw * .45; ctx.beginPath(); ctx.moveTo(-235, 20); ctx.lineTo(250, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-140, -88); ctx.bezierCurveTo(-100, -30, -50, 10, 118, 16); ctx.stroke(); ctx.restore();
  // lengüeta, ojillos y agujetas
  const ojillos = [[-44, -136], [-6, -118], [32, -98], [70, -78], [106, -58]];
  ojillos.forEach(([ex, ey], i) => { aro(ex, ey, 6.5, a, lw * .5); aro(ex + 14, ey + 22, 6.5, a, lw * .5); if (i) { const [px, py] = ojillos[i - 1]; linea(px, py, ex + 14, ey + 22, a * .9, lw * .55); linea(px + 14, py + 22, ex, ey, a * .9, lw * .55); } });
  ctx.beginPath(); ctx.moveTo(-52, -146); ctx.quadraticCurveTo(-74, -196, -30, -192); ctx.quadraticCurveTo(-4, -186, -6, -150); ctx.strokeStyle = fg(a); ctx.lineWidth = lw * .8; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-50, -140); ctx.bezierCurveTo(-90, -110, -70, -70, -100, -60); ctx.moveTo(-40, -140); ctx.bezierCurveTo(-30, -100, -70, -90, -64, -56); ctx.lineWidth = lw * .55; ctx.stroke();
  // jalador del talón
  rr(-262, -128, 22, 54, 10); ctx.lineWidth = lw * .6; ctx.stroke();
  ctx.restore();
}

// ---- el ojo de línea ----
function celOjo(x, y, k, abre, a = 1, mx = 0, my = 0, o = {}) {
  if (a <= .003 || k <= .003) return; const { lw = 5, pestanas = 1 } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const h = 74 * clamp(abre, 0, 1.2);
  ctx.beginPath(); ctx.moveTo(-160, 0); ctx.quadraticCurveTo(0, -h * 2, 160, 0); ctx.quadraticCurveTo(0, h * 2, -160, 0); ctx.closePath();
  ctx.fillStyle = bg(a); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.stroke();
  if (abre > .12) {
    ctx.save(); ctx.clip(); const ix = mx * 52, iy = my * 26;
    aro(ix, iy, 58, a, lw * .8); for (let i = 0; i < 18; i++) { const an = i / 18 * 6.2832; linea(ix + Math.cos(an) * 32, iy + Math.sin(an) * 32, ix + Math.cos(an) * 54, iy + Math.sin(an) * 54, a * .5, lw * .35); }
    disco(ix, iy, 28, a); disco(ix + 12, iy - 12, 9, 1, bg(a)); ctx.restore();
  }
  if (pestanas > 0 && abre > .2) for (let i = 0; i < 7; i++) { const u = -.75 + i * .25, px = u * 150, py = -h * 2 * (1 - u * u) * .5 - 2, an = -Math.PI / 2 + u * .9; linea(px, py, px + Math.cos(an) * 24, py + Math.sin(an) * 24, a * pestanas * clamp((abre - .2) * 2), lw * .6); }
  ctx.restore();
}

// ---- dedo (la punta en x, y; ang gira el dedo; 0 = apunta hacia arriba) ----
function celDedo(x, y, k, a = 1, ang = 0) {
  if (a <= .003 || k <= .003) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-58, 720); ctx.lineTo(-60, 64); ctx.arc(0, 64, 60, Math.PI, 0); ctx.lineTo(58, 720); ctx.fillStyle = bg(a); ctx.fill(); ctx.fillStyle = fg(a * .08); ctx.fill(); ctx.strokeStyle = fg(a); ctx.lineWidth = 5; ctx.stroke();
  rr(-36, 16, 72, 96, 32); ctx.strokeStyle = fg(a * .75); ctx.lineWidth = 3.5; ctx.stroke();
  for (const [yy, w] of [[262, 30], [284, 22], [500, 34], [522, 24]]) { ctx.beginPath(); ctx.moveTo(-w, yy); ctx.quadraticCurveTo(0, yy + 9, w, yy); ctx.strokeStyle = fg(a * .55); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore();
}
