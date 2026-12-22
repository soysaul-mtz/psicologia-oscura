// Videos IA · render. Se usa a través de ./v (que hace fila para que solo corra un render a la vez).
//   node render.mjs videos/<id> --info                      tiempos de cada parte
//   node render.mjs videos/<id> --cuadros 2 [--cada 1.2]    cuadros de la parte 2 (o "todo") + auditoría de texto → salida/cuadros_p2/
//   node render.mjs videos/<id> --tiempos 3.2,10            cuadros sueltos a tamaño completo
//   node render.mjs videos/<id> --parte 2                   video de la parte 2 → salida/parte_2.mp4
//   node render.mjs videos/<id> --todo                      video completo sin audio (videos de un solo archivo escena.js)
//   node render.mjs videos/<id> --portada                   salida/portada.png
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const _ct = path.join(RAIZ, 'herramientas/chrome.txt');
const CHROME = process.env.CHROME || (fs.existsSync(_ct) ? fs.readFileSync(_ct, 'utf8').trim() : '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? (args[i + 1] ?? true) : null; };
const PROY = path.resolve(args[0]), FPS = 30, W = 1080, H = 1920;
const palabras = JSON.parse(fs.readFileSync(path.join(PROY, 'voz/palabras_final.json')));
const guion = JSON.parse(fs.readFileSync(path.join(PROY, 'guion.json')));
const SAL = path.join(PROY, 'salida'); fs.mkdirSync(SAL, { recursive: true });
const viejo = fs.existsSync(path.join(PROY, 'escena.js'));
const partesJs = viejo ? [] : [1, 2, 3].filter(n => fs.existsSync(path.join(PROY, `escena/parte${n}.js`)));
const comun = !viejo && fs.existsSync(path.join(PROY, 'escena/comun.js'));
const HTML = fs.readFileSync(path.join(RAIZ, 'motor/index.html'), 'utf8').replace('<!--ESCENA-->', viejo ? '<script src="/escena.js"></script>' : '<script src="base.js"></script>' + (comun ? '<script src="/escena/comun.js"></script>' : '') + partesJs.map(n => `<script src="/escena/parte${n}.js"></script>`).join(''));

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (u === '/index.html') { res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' }); return res.end(HTML); }
  const f = u === '/escena.js' || u.startsWith('/escena/') || u.startsWith('/recursos/') ? path.join(PROY, u) : path.join(RAIZ, 'motor', u);
  // cada parte va envuelta en su propia función para que sus nombres no choquen con los de las otras partes
  if (/^\/escena\/parte\d\.js$/.test(u) && fs.existsSync(f)) { res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }); return res.end('(() => {\n' + fs.readFileSync(f, 'utf8') + '\n})();'); }
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--force-color-profile=srgb', '--hide-scrollbars', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
const errores = [];
page.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errores.push(m.text()); });
page.on('pageerror', e => errores.push(e.message));
await page.setViewport({ width: W, height: H });
let INFO;
const cerrar = async () => { await browser.close(); srv.close(); };
const abrir = async () => {
  await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await page.waitForFunction(() => window.init, { timeout: 15000 }).catch(() => { });
  if (errores.length) { console.log('ERROR al cargar la escena:\n  ' + errores.join('\n  ')); await cerrar(); process.exit(1); }
  INFO = await page.evaluate(d => window.init(d), { palabras, guion }).catch(async e => { console.log('ERROR en init():', e.message.split('\n')[0]); await cerrar(); process.exit(1); });
};
await abrir();
const cuadro = async (t, tipo = 'jpeg') => {
  const r = await page.evaluate(t => { try { window.render(t); return null; } catch (e) { return e.message + ' @ ' + (e.stack || '').split('\n')[1]; } }, t);
  if (r) { console.log(`ERROR al dibujar t=${t.toFixed(2)}: ${r}`); await cerrar(); process.exit(1); }
  return page.screenshot({ type: tipo, ...(tipo === 'jpeg' ? { quality: 93, optimizeForSpeed: true } : {}) });
};
fs.writeFileSync(path.join(SAL, 'sfx.json'), JSON.stringify(INFO, null, 1));
const partes = INFO.partes || [{ n: 1, a: 0, b: INFO.dur, hecha: true }];
const rango = k => { if (k === 'todo') return [0, INFO.dur]; const p = partes.find(p => String(p.n) === String(k)); if (!p) { console.log('No existe la parte', k); process.exit(1); } return [p.a, p.b]; };

if (opt('--info')) { for (const p of partes) console.log(`parte ${p.n}: ${p.a.toFixed(2)} → ${p.b.toFixed(2)} s (${(p.b - p.a).toFixed(1)} s)${p.hecha ? '' : '  · SIN ANIMAR'}`); console.log(`total ${INFO.dur.toFixed(1)} s · ${INFO.sfx.length} efectos`); await cerrar(); process.exit(0); }
if (opt('--portada')) { const f = path.join(SAL, 'portada.png'); await page.evaluate(() => { window.PORTADA = true; }); fs.writeFileSync(f, await cuadro(0, 'png')); console.log(f); await cerrar(); process.exit(0); }
if (opt('--tiempos')) { for (const t of String(opt('--tiempos')).split(',').map(Number)) { const f = path.join(SAL, `cuadro_${t.toFixed(2).padStart(6, '0')}.jpg`); fs.writeFileSync(f, await cuadro(t)); console.log(f); } await cerrar(); process.exit(0); }
if (opt('--cuadros')) {
  const k = opt('--cuadros'), [a, b] = rango(k), cada = Number(opt('--cada') || 1.2), dir = path.join(SAL, `cuadros_p${k}`); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const avisos = [], lista = [];
  for (let t = a + .05; t < b; t += cada) {
    fs.writeFileSync(path.join(dir, `${t.toFixed(2).padStart(6, '0')}.jpg`), await cuadro(t)); lista.push(t);
    if (!viejo) { const A = await page.evaluate(t => window.auditar(t), t), n = A.reduce((s, x) => s + x.s.trim().split(/\s+/).length, 0);
      for (const x of A) { if (x.x0 < 36 || x.x1 > 1044) avisos.push(`t=${t.toFixed(1)}  «${x.s}» se sale de los lados (x ${Math.round(x.x0)}–${Math.round(x.x1)})`); else if (x.y0 < 150 || x.y1 > 1770) avisos.push(`t=${t.toFixed(1)}  «${x.s}» queda fuera de la zona segura (y ${Math.round(x.y0)}–${Math.round(x.y1)})`); if (x.z < 20) avisos.push(`t=${t.toFixed(1)}  «${x.s}» es muy chico (${Math.round(x.z)} px)`); }
      if (n > 16) avisos.push(`t=${t.toFixed(1)}  hay ${n} palabras en pantalla (máximo 16)`); }
  }
  fs.writeFileSync(path.join(dir, 'avisos.txt'), [...new Set(avisos)].join('\n')); fs.writeFileSync(path.join(dir, 'tiempos.json'), JSON.stringify({ parte: k, a, b, tiempos: lista }));
  console.log(`${lista.length} cuadros de la parte ${k} (${a.toFixed(1)}–${b.toFixed(1)} s)`); await cerrar(); process.exit(0);
}

const k = opt('--todo') ? 'todo' : opt('--parte'); if (!k) { console.log('Falta --parte N, --todo, --cuadros, --tiempos, --portada o --info'); await cerrar(); process.exit(1); }
const [a, b] = rango(k), N = Math.round(b * FPS) - Math.round(a * FPS), f0 = Math.round(a * FPS), salida = path.join(SAL, k === 'todo' ? 'video_mudo.mp4' : `parte_${k}.mp4`);
const enc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), salida], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let i = 0; i < N; i++) {
  if (i && i % 900 === 0) await abrir();
  const buf = await cuadro((f0 + i) / FPS);
  if (!enc.stdin.write(buf)) await new Promise(r => enc.stdin.once('drain', r));
}
enc.stdin.end(); await new Promise(r => enc.on('close', r)); await cerrar();
console.log(`${salida}  (${N} cuadros, ${(N / FPS).toFixed(1)} s)`);
