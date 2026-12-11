// Genera los íconos PNG (favicon, app, maskable) y la imagen para redes (og.jpg)
// a partir del emblema vectorial de scripts/icons.mjs. Usa Playwright con Chrome:
//   PLAYWRIGHT=C:/ruta/a/node_modules/playwright node scripts/brand-assets.mjs
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { markStandalone } from './icons.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');

const ICONS = path.join(ROOT, 'assets', 'icons');
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function png(svg, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: path.join(ICONS, file), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  console.log('✓', file);
}

await png(markStandalone({ scale: 0.84, radius: 14 }), 32, 'icon-32.png');
await png(markStandalone({ scale: 0.74, radius: 0 }), 180, 'apple-touch-icon.png');
await png(markStandalone({ scale: 0.8, radius: 15 }), 192, 'icon-192.png');
await png(markStandalone({ scale: 0.8, radius: 15 }), 512, 'icon-512.png');
await png(markStandalone({ scale: 0.6, radius: 0 }), 512, 'icon-maskable-512.png');

// Imagen para redes (1200x630)
const url = (p) => pathToFileURL(path.join(ROOT, p)).href;
const mark = markStandalone({ fg: '#F0A788', key: '#F6F1E8', bg: 'transparent', scale: 1, radius: 0 });
await page.setViewportSize({ width: 1200, height: 630 });
const ogHtml = `<!doctype html><html><head><style>
@font-face { font-family: Manrope; src: url('${url('assets/fonts/manrope-latin.woff2')}') format('woff2'); font-weight: 200 800; }
@font-face { font-family: Fraunces; src: url('${url('assets/fonts/fraunces-latin.woff2')}') format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; } body { margin: 0; }
.og { position: relative; width: 1200px; height: 630px; overflow: hidden; font-family: Manrope, sans-serif; color: #F6F1E8;
  background: url('${url('assets/img/hero-parquevida-1920.webp')}') center / cover; }
.og::before { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(15,24,32,.96) 0%, rgba(15,24,32,.86) 46%, rgba(15,24,32,.25) 100%); }
.in { position: relative; padding: 84px 80px; display: grid; gap: 22px; }
.brand { display: flex; align-items: center; gap: 22px; }
.brand svg { width: 112px; height: 112px; }
.name { font-weight: 800; font-variation-settings: 'wght' 800; font-size: 92px; letter-spacing: -.05em; line-height: .9; color: #F0A788; }
.sub { font-weight: 700; font-size: 20px; letter-spacing: .3em; text-transform: uppercase; opacity: .85; margin-top: 12px; }
h1 { margin: 18px 0 0; font-family: Fraunces, serif; font-weight: 500; font-size: 46px; line-height: 1.12; max-width: 720px; }
ul { margin: 6px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 12px; max-width: 760px; }
li { padding: 10px 18px; border-radius: 999px; background: rgba(246,241,232,.12); border: 1px solid rgba(246,241,232,.22); font-size: 22px; font-weight: 600; }
</style></head><body><div class="og"><div class="in">
<div class="brand">${mark}<div><div class="name">fundadores</div><div class="sub">Habitaciones · Armenia</div></div></div>
<h1>Hospedaje en el norte de Armenia, Quindío · Colombia</h1>
<ul><li>Clínica San Rafael · 100 m</li><li>Parque de la Vida · 300 m</li><li>Universidades a pie</li><li>Wi-Fi · cocina · acceso 24 h</li></ul>
</div></div></body></html>`;
const ogFile = path.join(os.tmpdir(), 'fundadores-og.html');
fs.writeFileSync(ogFile, ogHtml);
await page.goto(pathToFileURL(ogFile).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(ROOT, 'assets', 'og.jpg'), type: 'jpeg', quality: 86 });
console.log('✓ og.jpg');
await browser.close();
