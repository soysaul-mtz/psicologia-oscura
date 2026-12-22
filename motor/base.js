// Base de los Videos IA por partes. Cada video tiene escena/parte1.js, parte2.js y parte3.js, y cada archivo llama a PARTE(n, {...}).
// El motor se encarga de: tiempos de cada palabra, mundo blanco/negro con destello, fondo con vida, portada, resplandor y viñeta.
const PARTES = {};
function PARTE(n, def) { PARTES[n] = def; }
let GUION = null, RANGOS = [], FIN = 0, SFX = [], CUES = {}, BLANCOS = [], AUD = null;
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ]/g, '');

// ---- ayudas de animación ----
const ap = (t, t0, d = .28) => eo(pr(t, t0, t0 + d));            // aparece: 0→1 a partir de t0
const sal = (t, t0, d = .22) => 1 - eio(pr(t, t0, t0 + d));       // se va: 1→0 a partir de t0
const entre = (t, a, b, d = .25) => ap(t, a, d) * sal(t, b, d);  // visible entre a y b
const rebote = (t, t0, d = .3) => back(pr(t, t0, t0 + d));        // escala con rebote al entrar
const pulso = (t, t0, d = .3, k = .08) => 1 + k * Math.sin(pr(t, t0, t0 + d) * Math.PI); // golpecito de escala
const cuenta = (t, a, b, hasta, desde = 0) => desde + (hasta - desde) * eoe(pr(t, a, b));   // número que corre
function palabra(s, x, y, t, t0, o = {}) { const k = ap(t, t0, .22); T(s, x, y + (1 - k) * 16, { ...o, a: (o.a ?? 1) * k }); }
// frase que aparece palabra por palabra: partes = [['No ', t0], ['saber ', t1], ...]
function frase(partes, x, y, t, o = {}) { let cx = x - ancho(partes.map(p => p[0]).join(''), o) / 2; for (const [s, tc] of partes) { palabra(s, cx, y, t, tc - .04, { ...o, al: 'left' }); cx += ancho(s, o); } }
// línea quebrada que se va trazando (p de 0 a 1)
function trazo(pts, p, a = 1, lw = 3, cerrar = false) {
  if (a <= 0.003 || p <= 0) return; const P = cerrar ? [...pts, pts[0]] : pts; let total = 0; const L = []; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); total += d; }
  let resta = total * clamp(p); ctx.save(); ctx.strokeStyle = fg(a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length && resta > 0; i++) { const k = Math.min(1, resta / L[i - 1]); ctx.lineTo(lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)); resta -= L[i - 1]; } ctx.stroke(); ctx.restore();
}
// cierre estándar: usuario y botón «Seguir» que se oprime. tSig = segundo en que la voz dice «sígueme».
function seguir(t, tSig, y = 1490) {
  const ab = ap(t, tSig - .1, .25); if (ab <= 0) return; const pres = pr(t, tSig + .5, tSig + .75), k = back(ab) * (1 - .07 * Math.sin(pres * Math.PI)), ya = pres > .5, golpe = Math.sin(pres * Math.PI);
  T('@soysaul_mtz', 540, y - 145, { f: 'mono', z: 40, w: 500, ls: 3, a: ab * .85 });
  ctx.save(); ctx.translate(540, y); ctx.scale(k * 1.25, k * 1.25);
  rr(-230, -66, 460, 132, 66); ctx.fillStyle = bg(ab * .92); ctx.fill();                          // fondo sólido para que se lea sobre cualquier cosa
  if (golpe > 0.02) { rr(-230, -66, 460, 132, 66); ctx.fillStyle = fg(ab * golpe * .2); ctx.fill(); }   // destello suave al oprimirlo (el texto se sigue leyendo)
  rr(-230, -66, 460, 132, 66); ctx.strokeStyle = fg(ab); ctx.lineWidth = 4; ctx.stroke();
  T(ya ? 'Siguiendo ✓' : 'Seguir', 0, 3, { z: 56, w: 700, col: fg(ab) }); ctx.restore();
}

// ---- arranque ----
window.init = async function (D) {
  await document.fonts.load('700 60px Inter'); await document.fonts.load('italic 400 60px "Instrument Serif"'); await document.fonts.load('600 26px "JetBrains Mono"'); await document.fonts.ready;
  GUION = D.guion; const W_ = D.palabras, pant = GUION.pantallas;
  const de = p => W_.filter(x => x.pantalla === p);
  // q(pantalla, 'palabra', n) = segundo en que la voz dice esa palabra (la n-ésima vez dentro de esa pantalla)
  const q = (p, pal, n = 0) => { const w = de(p).filter(x => norm(x.texto) === norm(pal))[n]; if (!w) throw new Error(`No encuentro «${pal}» (#${n}) en la pantalla ${p}: «${pant[p].voz}»`); return w.inicio; };
  q.ini = p => de(p)[0].inicio; q.fin = p => de(p).at(-1).fin; q.i = (p, k) => de(p)[k < 0 ? de(p).length + k : k].inicio;   // inicio/fin de la pantalla y de su k-ésima palabra
  FIN = W_.at(-1).fin + 1.1;
  const nums = [...new Set(pant.map(p => p.parte))].sort();
  RANGOS = nums.map((n, i) => { const p0 = pant.findIndex(p => p.parte === n); return { n, a: i ? q.ini(p0) - .12 : 0, pantallas: pant.map((p, k) => p.parte === n ? k : -1).filter(k => k >= 0) }; });
  RANGOS.forEach((r, i) => r.b = RANGOS[i + 1] ? RANGOS[i + 1].a : FIN);
  SFX = []; BLANCOS = [];
  for (const r of RANGOS) {
    const def = PARTES[r.n]; if (!def) continue;
    const C = def.cues ? def.cues(q) : {}; C.a = r.a; C.b = r.b; C.q = q; CUES[r.n] = C;
    for (const [x, y] of (def.blanco ? def.blanco(C) : [])) BLANCOS.push([Math.max(r.a, x), Math.min(r.b, y)]);
    for (const s of (def.sfx ? def.sfx(C) : [])) if (s[1] >= r.a - .15 && s[1] < r.b) SFX.push([s[0], Math.max(0, s[1]), s[2] ?? .45, r.n]);
  }
  SFX.sort((x, y) => x[1] - y[1]);
  return { dur: FIN, sfx: SFX.map(s => s.slice(0, 3)), sfxParte: SFX.map(s => s[3]), partes: RANGOS.map(r => ({ n: r.n, a: r.a, b: r.b, hecha: !!PARTES[r.n], pantallas: r.pantallas })) };
};

const esBlanco = t => BLANCOS.some(([a, b]) => t >= a && t < b);
function destello(t, tc, haciaBlanco, mismo) { // destello al cambiar de mundo o de parte
  const a = t < tc ? ei(pr(t, tc - .1, tc)) * .92 : 1 - eo(pr(t, tc, tc + (mismo ? .22 : .3))); if (a <= 0.003) return;
  ctx.fillStyle = haciaBlanco ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H);
}
function portadaTitulo(t) { // el título se ve en los primeros cuadros (portada) y se va
  const a = sal(t, .1, .25), p = GUION.portada; if (a <= 0 || !p) return; const dy = -(1 - a) * 40, y0 = GUION.portada_y || 500;
  const z1 = Math.min(116, 116 * 940 / Math.max(940, ancho(p[0], { z: 116, w: 800 }))), z2 = Math.min(150, 150 * 960 / Math.max(960, ancho(p[1] || '', { f: 'serif', z: 150 })));
  if (!INV) { const g = ctx.createLinearGradient(0, y0 - 160, 0, y0 + 300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, `rgba(0,0,0,${.75 * a})`); g.addColorStop(.75, `rgba(0,0,0,${.75 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, y0 - 160, W, 460); }
  T(p[0], 540, y0 + dy, { z: z1, w: 800, a }); if (p[1]) T(p[1], 540, y0 + 140 + dy, { f: 'serif', z: z2, a });
}

window.render = function (t) {
  INV = esBlanco(t) ? 1 : 0; if (AUD) AUD.length = 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]); ctx.fillStyle = bg(1); ctx.fillRect(0, 0, W, H);
  fondo(t, 1);
  const r = RANGOS.find(r => t >= r.a && t < r.b) || RANGOS.at(-1), def = PARTES[r.n];
  ctx.save();
  if (def) def.dibuja(t, CUES[r.n]); else { T(`PARTE ${r.n}`, 540, 900, { f: 'mono', z: 60, a: .5 }); T('(sin animar)', 540, 990, { f: 'mono', z: 34, a: .4 }); }
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0; ctx.setLineDash([]);
  if (window.PORTADA) portadaTitulo(0); else if (t < .4 && !GUION.titulo_solo_portada) portadaTitulo(t);   // con titulo_solo_portada el título va en la imagen de portada pero no dentro del video
  resplandor(INV ? 0 : 1);
  for (const [a, b] of BLANCOS) { destello(t, a, 1); destello(t, b, 0); }
  for (const r2 of RANGOS.slice(1)) if (!BLANCOS.some(([a, b]) => Math.abs(a - r2.a) < .2 || Math.abs(b - r2.a) < .2)) destello(t, r2.a, !esBlanco(r2.a), true);   // corte entre partes: destello corto
  if (!INV) { const g = ctx.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
};

// ---- auditoría de texto: dónde cae cada letrero y cuántas palabras hay en pantalla ----
window.auditar = function (t) { AUD = []; window.render(t); const r = AUD.filter(x => x.a > .35); AUD = null; return r; };
const _T = T;
T = function (s, x, y, o = {}) {
  const m = _T(s, x, y, o);
  if (AUD && m > 0) { const z = o.z || 60, al = o.al || 'center', x0 = al === 'center' ? x - m / 2 : al === 'left' ? x : x - m, M = ctx.getTransform(), P = (px, py) => [M.a * px + M.c * py + M.e, M.b * px + M.d * py + M.f];
    const c = [P(x0, y - z * .55), P(x0 + m, y - z * .55), P(x0, y + z * .55), P(x0 + m, y + z * .55)]; AUD.push({ s, a: (o.a ?? 1) * ctx.globalAlpha, x0: Math.min(...c.map(p => p[0])), x1: Math.max(...c.map(p => p[0])), y0: Math.min(...c.map(p => p[1])), y1: Math.max(...c.map(p => p[1])), f: o.f || 'sans', z: z * Math.hypot(M.a, M.b) }); }
  return m;
};
