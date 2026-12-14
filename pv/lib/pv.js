// Fotovoltaica: datos del ejemplo, geometría solar y símbolos (sol, módulo, aparamenta del unifilar).
import { C, el, text, line, path, circle } from './svg.js';

export const UPC = '#016AB4', SUN = '#e0a21a', SUNBG = '#fbf1d6', PANEL = '#1d3557', CELL = '#27467a';
export const DCc = '#c8442f', ACc = '#016AB4', OK = '#3f7f4f', WARN = '#d98a2b', BAD = '#c8442f', SHADE = '#3a3a3a';

// ---- el caso de la práctica -------------------------------------------------------------------
export const SITE = { name: 'Barcelona', lat: 41.4 };
export const BLD = { S: 1400, Sc: 350, Soc: 0, F: 0.005 };
// JA Solar JAM78D40-625/MB (ficha Global_EN_20221229A)
export const MOD = { model: 'JAM78D40-625/MB', P: 625, Voc: 55.49, Vmp: 46.37, Isc: 14.36, Imp: 13.48, bVoc: -0.26, gP: -0.30, aIsc: 0.046, L: 2.465, W: 1.134, fuse: 30 };
MOD.gVmp = MOD.gP - MOD.aIsc;   // coeficiente de Vmp ≈ coef. Pmáx − coef. Isc
// SMA Sunny Tripower 10.0 Smart Energy (STP10.0-3SE-40, ficha 07/2025)
export const INV = { model: 'STP10.0-3SE-40', Pac: 10, Vmax: 1000, mppMin: 280, mppMax: 800, Vmin: 150, Vstart: 180, IA: 12.5, IB: 25, IscA: 20, IscB: 40, PA: 6000, PB: 12000, Pfv: 15, Iac: 15.2 };
export const T = { min: -10, max: 70 };
export const N = 9, NSTR = 2;

export const vT = (v, coef, t) => v * (1 + coef / 100 * (t - 25));
export const RHO90 = (1 / 56) * (1 + 0.00392 * 70);   // Ω·mm²/m, cobre a 90 °C
// número con coma decimal
export const f = (x, d = 1) => x.toFixed(d).replace('.', ',');

// ---- geometría solar ---------------------------------------------------------------------------
const R = Math.PI / 180;
export const rad = a => a * R, deg = a => a / R;
export const noonElev = (lat, decl) => 90 - lat + decl;
export const kIDAE = lat => 1 / Math.tan(rad(61 - lat));
export const lossIDAE = (beta, lat, alpha = 0) => 100 * (1.2e-4 * (beta - lat + 10) ** 2 + (beta > 15 ? 3.5e-5 * alpha ** 2 : 0));
// fila con el módulo en vertical (lado L en pendiente): altura, sombra y paso entre filas
export function rows(beta, lat, L = MOD.L) {
  const h = L * Math.sin(rad(beta)), d = h * kIDAE(lat), base = L * Math.cos(rad(beta));
  return { h, d, base, pitch: base + d };
}

// ---- dibujos -----------------------------------------------------------------------------------
export function sun(g, x, y, r = 22, color = SUN) {
  const s = el(g, 'g');
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(s, x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), x + Math.cos(a) * (r + 15), y + Math.sin(a) * (r + 15), { color, w: 3 }); }
  circle(s, x, y, r, { fill: color });
  return s;
}
// módulo visto de canto: del punto bajo (x, y), longitud len (px) e inclinación beta; devuelve el punto alto
export function panelSide(g, x, y, len, beta, { color = PANEL, w = 9, leg = true, ground = y } = {}) {
  const x2 = x + len * Math.cos(rad(beta)), y2 = y - len * Math.sin(rad(beta));
  if (leg) { line(g, x2, y2, x2, ground, { color: C.muted, w: 3 }); line(g, x, y, x, ground, { color: C.muted, w: 3 }); }
  line(g, x, y, x2, y2, { color, w, cap: 'butt' });
  return [x2, y2];
}
// arco de ángulo con centro (cx, cy) entre a0 y a1 (grados, antihorario desde el eje +x)
export function arc(g, cx, cy, r, a0, a1, o = {}) {
  const p = a => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return path(g, `M${x0},${y0} A${r},${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${x1},${y1}`, { w: 2, ...o });
}
// módulo de frente con sus células: 6 × 26 medias células (3 zonas de bypass de 2 columnas).
// land: apaisado. shade(col, row) → true si la célula está en sombra. zone(z) → color de la zona.
export function moduleFront(g, x, y, w, h, { land = false, shade = () => false, zone = () => CELL, cols = 6, rws = 26 } = {}) {
  const m = el(g, 'g');
  el(m, 'rect', { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: 5, fill: '#dfe3ea', stroke: C.ink2, 'stroke-width': 1.5 });
  const nx = land ? rws : cols, ny = land ? cols : rws, cw = w / nx, ch = h / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const c = land ? j : i, r = land ? i : j;
    const sh = shade(c, r);
    el(m, 'rect', { x: x + i * cw + 0.8, y: y + j * ch + 0.8, width: cw - 1.6, height: ch - 1.6, fill: sh ? SHADE : zone(Math.floor(c / 2), r < rws / 2 ? 0 : 1) });
  }
  // caja de conexiones en el centro (tres diodos)
  if (land) el(m, 'rect', { x: x + w / 2 - 3, y, width: 6, height: h, fill: '#fff', opacity: 0.55 });
  else el(m, 'rect', { x, y: y + h / 2 - 3, width: w, height: 6, fill: '#fff', opacity: 0.55 });
  return m;
}

// ---- símbolos del esquema unifilar (línea horizontal a la altura y) ------------------------------
const lab = (g, x, y, s, color = C.ink2, size = 14) => text(g, x, y, s, { size, anchor: 'middle', color });
// interruptor automático (magnetotérmico): ocupa de x−16 a x+16
export function breaker(g, x, y, color = ACc, label) {
  line(g, x - 16, y, x + 12, y - 15, { color, w: 2.6 });
  line(g, x + 8, y - 19, x + 16, y - 11, { color, w: 2 }); line(g, x + 16, y - 19, x + 8, y - 11, { color, w: 2 });
  circle(g, x + 16, y, 2.6, { fill: color });
  if (label) lab(g, x, y + 24, label);
}
// interruptor diferencial
export function rcd(g, x, y, color = ACc, label) {
  line(g, x - 16, y, x + 12, y - 15, { color, w: 2.6 });
  circle(g, x + 16, y, 2.6, { fill: color });
  el(g, 'ellipse', { cx: x - 2, cy: y - 4, rx: 6, ry: 12, fill: 'none', stroke: color, 'stroke-width': 2 });
  line(g, x - 2, y + 8, x - 2, y + 18, { color, w: 1.6, dash: '3 3' });
  if (label) lab(g, x, y + 36, label);
}
// seccionador (interruptor de corte en carga)
export function isolator(g, x, y, color = DCc, label) {
  line(g, x - 16, y, x + 12, y - 15, { color, w: 2.6 });
  line(g, x + 16, y - 8, x + 16, y + 8, { color, w: 2.4 });
  if (label) lab(g, x, y + 24, label);
}
export function fuse(g, x, y, color = DCc, label) {
  el(g, 'rect', { x: x - 15, y: y - 6, width: 30, height: 12, fill: '#fff', stroke: color, 'stroke-width': 2 });
  line(g, x - 15, y, x + 15, y, { color, w: 1.6 });
  if (label) lab(g, x, y + 24, label);
}
export function earth(g, x, y, color = OK) {
  line(g, x, y, x, y + 10, { color, w: 2 });
  [[10, 0], [6.5, 5], [3, 10]].forEach(([hw, dy]) => line(g, x - hw, y + 10 + dy, x + hw, y + 10 + dy, { color, w: 2 }));
}
// descargador de sobretensiones colgado de la línea
export function spd(g, x, y, color = ACc, label) {
  circle(g, x, y, 2.8, { fill: color });
  line(g, x, y, x, y + 16, { color, w: 2 });
  el(g, 'rect', { x: x - 9, y: y + 16, width: 18, height: 26, fill: '#fff', stroke: color, 'stroke-width': 2 });
  path(g, `M${x},${y + 20} L${x},${y + 30} M${x - 4},${y + 26} L${x},${y + 31} L${x + 4},${y + 26}`, { color, w: 1.6 });
  line(g, x, y + 42, x, y + 50, { color: OK, w: 2 });
  earth(g, x, y + 46);
  if (label) lab(g, x, y + 84, label);
}
// inversor: caja con diagonal, = y ~
export function inverter(g, x, y, w = 120, h = 90) {
  el(g, 'rect', { x, y: y - h / 2, width: w, height: h, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4, rx: 4 });
  line(g, x, y + h / 2, x + w, y - h / 2, { color: C.ink, w: 1.6 });
  line(g, x + 14, y + h / 2 - 22, x + 40, y + h / 2 - 22, { color: DCc, w: 2.6 }); line(g, x + 14, y + h / 2 - 14, x + 40, y + h / 2 - 14, { color: DCc, w: 2.6 });
  path(g, `M${x + w - 44},${y - h / 2 + 22} q8,-14 15,0 q8,14 15,0`, { color: ACc, w: 2.6 });
}
// símbolo de generador FV (string): rectángulo con la esquina marcada
export function pvSym(g, x, y, w = 64, h = 44, color = PANEL) {
  el(g, 'rect', { x, y: y - h / 2, width: w, height: h, fill: '#eef2f8', stroke: color, 'stroke-width': 2.4 });
  path(g, `M${x},${y - h / 2} L${x + w / 2},${y} L${x},${y + h / 2}`, { color, w: 2 });
}
export function meterSym(g, x, y, label = 'kWh', color = C.ink) {
  el(g, 'rect', { x: x - 24, y: y - 20, width: 48, height: 40, fill: '#fff', stroke: color, 'stroke-width': 2.2, rx: 3 });
  text(g, x, y + 5, label, { size: 14, anchor: 'middle', weight: 600, color });
}
// etiqueta ✓ / ⚠ / ✗
export const mark = s => s === 'ok' ? '**✓**' : s === 'warn' ? '**⚠**' : '**✗**';
