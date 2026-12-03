// Cálculo y símbolos para la clase de agua fría y ACS (CTE DB HS 4, DB HE 4, Guía técnica IDAE de ACS central).
import { C, el, text, line, path, circle } from './svg.js';

export const UPC = '#016AB4';
export const CP = 1.16;                       // Wh/(l·°C)
export const RET = '#d98a2b';                 // retorno / recirculación

// número con coma decimal y espacio fino de millares (i18n lo pasa a punto en inglés)
export const nf = (v, d = 0) => v.toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// caudal simultáneo UNE 149201: Qc = A·Qt^B + C (por defecto oficinas, estaciones, aeropuertos; Qu < 0,5 y Qt ≤ 20 l/s)
export const qc = (QT, A = 0.682, B = 0.45, Cc = -0.14) => Math.max(0, A * Math.pow(QT, B) + Cc);
// potencia de producción instantánea, W
export const pInst = (Qc, Tacs = 50, Taf = 8) => Qc * 3600 * (Tacs - Taf) * CP;
// factor de uso del volumen acumulado
export const fUso = (H, D) => 0.63 + 0.14 * H / D;
// potencia con acumulación, W: Qp litros en la hora punta, V litros de depósito
export const pAcum = ({ Qp, V, Tacs = 60, Tac = 60, Taf = 8, F = 0.91, eta = 0.75 }) => (Qp * (Tacs - Taf) - V * (Tac - Taf) * F) * CP / eta;
// tiempo de recuperación del depósito, h
export const tRec = ({ V, Tac = 60, Taf = 8, P, eta = 0.75 }) => V * (Tac - Taf) * CP / (P * eta);
// diámetro interior, mm, para un caudal (l/s) y una velocidad (m/s)
export const dPipe = (Q, v) => Math.sqrt(4 * Q / 1000 / (Math.PI * v)) * 1000;

// ---- símbolos
let gid = 0;
// depósito vertical estratificado: caliente arriba, frío abajo
export function tank(p, x, y, w, h, { label, sub, hot = C.hot, cold = C.cold, size = 20 } = {}) {
  const svg = p.ownerSVGElement || p, id = 'tk' + (++gid);
  const defs = svg.querySelector('defs') || el(svg, 'defs');
  const lg = el(defs, 'linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 });
  el(lg, 'stop', { offset: '0', 'stop-color': hot, 'stop-opacity': 0.38 });
  el(lg, 'stop', { offset: '0.62', 'stop-color': hot, 'stop-opacity': 0.16 });
  el(lg, 'stop', { offset: '1', 'stop-color': cold, 'stop-opacity': 0.34 });
  const g = el(p, 'g');
  el(g, 'rect', { x, y, width: w, height: h, rx: Math.min(w / 2, 26), fill: `url(#${id})`, stroke: C.ink, 'stroke-width': 2.4 });
  if (label) text(g, x + w / 2, y + h / 2 + (sub ? -4 : 7), label, { size, weight: 700, anchor: 'middle' });
  if (sub) text(g, x + w / 2, y + h / 2 + size * 0.95, sub, { size: size * 0.78, anchor: 'middle', color: C.ink2 });
  return g;
}
// bomba: círculo con triángulo; dir = ángulo en grados del sentido de flujo
export function pump(p, x, y, r = 16, color = C.ink, dir = 0) {
  const g = el(p, 'g', { transform: `rotate(${dir} ${x} ${y})` });
  circle(g, x, y, r, { fill: '#fff', stroke: color, 'stroke-width': 2.4 });
  el(g, 'path', { d: `M${x - r * 0.45},${y - r * 0.6} L${x + r * 0.7},${y} L${x - r * 0.45},${y + r * 0.6} z`, fill: color });
  return g;
}
// válvula (pajarita)
export function valve(p, x, y, s = 11, color = C.ink, vertical = false) {
  const g = el(p, 'g', vertical ? { transform: `rotate(90 ${x} ${y})` } : {});
  el(g, 'path', { d: `M${x - s},${y - s * 0.7} L${x + s},${y + s * 0.7} V${y - s * 0.7} L${x - s},${y + s * 0.7} z`, fill: '#fff', stroke: color, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
  return g;
}
// grifo sobre una tubería que llega por la izquierda a (x, y)
export function tap(p, x, y, color = C.ink, s = 1) {
  const g = el(p, 'g');
  path(g, `M${x},${y} h${14 * s} q${8 * s},0 ${8 * s},${8 * s} v${6 * s}`, { color, w: 3.4 });
  line(g, x + 8 * s, y - 9 * s, x + 8 * s, y, { color, w: 3 });
  line(g, x + 2 * s, y - 9 * s, x + 14 * s, y - 9 * s, { color, w: 3 });
  return g;
}
// intercambiador de placas
export function hx(p, x, y, w = 46, h = 80, color = C.ink) {
  const g = el(p, 'g');
  el(g, 'rect', { x, y, width: w, height: h, rx: 5, fill: '#fff', stroke: color, 'stroke-width': 2.4 });
  for (let i = 1; i < 6; i++) line(g, x + i * w / 6, y + 6, x + i * w / 6, y + h - 6, { color: i % 2 ? C.hot : C.cold, w: 2, opacity: 0.8 });
  return g;
}
// contador
export function meter(p, x, y, r = 15, color = C.ink) {
  const g = el(p, 'g');
  circle(g, x, y, r, { fill: '#fff', stroke: color, 'stroke-width': 2.4 });
  text(g, x, y + 6, 'm³', { size: 14, weight: 700, anchor: 'middle', color });
  return g;
}
// tubería en L con color; pts = [[x,y],...]
export const pipe = (p, pts, color = C.cold, o = {}) => path(p, 'M' + pts.map(q => q.join(',')).join(' L'), { color, w: 4, cap: 'butt', ...o });
// etiqueta de temperatura en pastilla
export function chip(p, x, y, str, color = C.hot, size = 18) {
  const g = el(p, 'g');
  const w = String(str).length * size * 0.6 + 18;
  el(g, 'rect', { x: x - w / 2, y: y - size * 0.85, width: w, height: size * 1.55, rx: size * 0.78, fill: color });
  text(g, x, y + size * 0.3, str, { size, weight: 700, anchor: 'middle', color: '#fff' });
  return g;
}
