// Símbolos y colores de la clase de protección contra incendios y saneamiento.
import { C, el, text, line, path, circle } from './svg.js';

export const UPC = '#016AB4';
export const FIRE = '#c8442f';          // incendio, red de PCI
export const FIREBG = '#f6e3df';
export const WASTE = '#7a5a3a';         // aguas residuales
export const WASTEBG = '#efe6dc';
export const RAIN = '#3d86d6';          // aguas pluviales
export const RAINBG = '#e1ebf7';
export const AIR = '#6aa36f';           // aire de ventilación
export const nf = (v, d = 0) => v.toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// tubería gruesa con color; pts = [[x,y],...]
export const pipe = (p, pts, color = WASTE, o = {}) => path(p, 'M' + pts.map(q => q.join(',')).join(' L'), { color, w: 5, cap: 'butt', ...o });

// sifón en U visto en sección: entra por arriba a la izquierda en (x, y), sale a la derecha a la altura de la corona
// seal = altura del cierre hidráulico en px; devuelve { out: [x, y] }
// el tubo se dibuja con dos paredes (grosor tw) y el agua dentro, hasta la corona si level = 1
export function trap(p, x, y, { w = 44, depth = 70, seal = 34, color = WASTE, water = RAIN, sw = 5, level = 1, tw } = {}) {
  const g = el(p, 'g');
  tw ??= Math.max(8, w * 0.42);
  const r = w / 2, bot = y + depth, crown = bot - seal - r;     // la salida está a la altura de la corona
  const d = `M${x},${y} V${bot} a${r},${r} 0 0 0 ${w},0 V${crown} H${x + w + 70}`;
  path(g, d, { color, w: tw + sw, cap: 'butt' });
  path(g, d, { color: '#fff', w: tw, cap: 'butt' });
  // agua: de la corona (level 1) hacia abajo, en las dos ramas de la U
  const weir = crown + tw / 2, dipIn = bot + r - tw / 2;      // vertedero de salida y techo del codo
  const wl = weir + (bot - weir) * (1 - level);
  path(g, `M${x},${wl} V${bot} a${r},${r} 0 0 0 ${w},0 V${wl}`, { color: water, w: tw, cap: 'butt', opacity: 0.55 });
  return { g, out: [x + w + 70, crown], crown, dip: bot + r, bot, weir, dipIn, tw };
}

// rociador (sprinkler) colgante: tubo, ampolla y deflector, centrado en (x, y)
export function sprinkler(p, x, y, s = 1, { bulb = FIRE, burst = false } = {}) {
  const g = el(p, 'g');
  line(g, x, y - 16 * s, x, y, { color: C.ink, w: 4 * s, cap: 'butt' });
  el(g, 'path', { d: `M${x - 7 * s},${y} L${x - 4 * s},${y + 20 * s} M${x + 7 * s},${y} L${x + 4 * s},${y + 20 * s}`, stroke: C.ink, 'stroke-width': 2.4 * s, fill: 'none' });
  if (!burst) el(g, 'ellipse', { cx: x, cy: y + 10 * s, rx: 2.8 * s, ry: 7 * s, fill: bulb });
  line(g, x - 12 * s, y + 21 * s, x + 12 * s, y + 21 * s, { color: C.ink, w: 3 * s });
  return g;
}

// abanico de agua bajo un rociador abierto
export function spray(p, x, y, h = 120, wdt = 110, color = RAIN) {
  const g = el(p, 'g', { opacity: 0.8 });
  for (let i = -3; i <= 3; i++) path(g, `M${x},${y} Q${x + i * wdt / 9},${y + h * 0.35} ${x + i * wdt / 6},${y + h}`, { color, w: 2, dash: '5 7' });
  return g;
}

// llama
export function flame(p, x, y, s = 1) {
  const g = el(p, 'g');
  el(g, 'path', { d: `M${x},${y} c${-26 * s},0 ${-30 * s},${-30 * s} ${-14 * s},${-52 * s} c${2 * s},${14 * s} ${10 * s},${16 * s} ${12 * s},${10 * s} c${-4 * s},${-16 * s} ${4 * s},${-30 * s} ${14 * s},${-38 * s} c${-2 * s},${18 * s} ${22 * s},${30 * s} ${18 * s},${54 * s} c${-2 * s},${16 * s} ${-14 * s},${26 * s} ${-30 * s},${26 * s} z`, fill: FIRE });
  el(g, 'path', { d: `M${x},${y} c${-12 * s},0 ${-14 * s},${-14 * s} ${-6 * s},${-26 * s} c${2 * s},${8 * s} ${8 * s},${8 * s} ${8 * s},${4 * s} c${0},${-8 * s} ${4 * s},${-14 * s} ${8 * s},${-18 * s} c${2 * s},${10 * s} ${8 * s},${16 * s} ${6 * s},${26 * s} c${-1 * s},${8 * s} ${-8 * s},${14 * s} ${-16 * s},${14 * s} z`, fill: '#f2b33d' });
  return g;
}

// armario de BIE (boca de incendio equipada) visto de frente, esquina superior izquierda (x, y)
export function bie(p, x, y, s = 1) {
  const g = el(p, 'g');
  el(g, 'rect', { x, y, width: 70 * s, height: 80 * s, rx: 4 * s, fill: '#fff', stroke: FIRE, 'stroke-width': 3 * s });
  circle(g, x + 35 * s, y + 38 * s, 22 * s, { fill: 'none', stroke: FIRE, 'stroke-width': 6 * s });
  circle(g, x + 35 * s, y + 38 * s, 9 * s, { fill: FIRE });
  text(g, x + 35 * s, y + 76 * s, 'BIE', { size: 12 * s, weight: 700, anchor: 'middle', color: FIRE });
  return g;
}

// extintor
export function extinguisher(p, x, y, s = 1) {
  const g = el(p, 'g');
  el(g, 'rect', { x: x - 10 * s, y: y - 44 * s, width: 20 * s, height: 44 * s, rx: 8 * s, fill: FIRE });
  el(g, 'rect', { x: x - 4 * s, y: y - 52 * s, width: 8 * s, height: 8 * s, fill: C.ink });
  path(g, `M${x + 4 * s},${y - 50 * s} q${16 * s},${-2 * s} ${16 * s},${14 * s}`, { color: C.ink, w: 2.5 * s });
  return g;
}

// hidrante de columna
export function hydrant(p, x, y, s = 1) {
  const g = el(p, 'g');
  el(g, 'rect', { x: x - 12 * s, y: y - 56 * s, width: 24 * s, height: 56 * s, rx: 4 * s, fill: FIRE });
  el(g, 'path', { d: `M${x - 14 * s},${y - 56 * s} q${14 * s},${-18 * s} ${28 * s},0 z`, fill: FIRE });
  el(g, 'rect', { x: x - 22 * s, y: y - 40 * s, width: 44 * s, height: 10 * s, rx: 3 * s, fill: FIRE });
  el(g, 'rect', { x: x - 18 * s, y: y - 2 * s, width: 36 * s, height: 6 * s, fill: C.ink2 });
  return g;
}

// detector de techo (humo o calor), colgado bajo un techo en y
export function detector(p, x, y, s = 1, kind = 'humo') {
  const g = el(p, 'g');
  el(g, 'path', { d: `M${x - 18 * s},${y} h${36 * s} l${-6 * s},${12 * s} h${-24 * s} z`, fill: '#fff', stroke: C.ink, 'stroke-width': 2 * s });
  circle(g, x, y + 12 * s, 4 * s, { fill: kind === 'humo' ? C.vap : FIRE });
  return g;
}

// sumidero o rejilla en planta (cuadrado con rejilla)
export function grate(p, x, y, s = 14, color = RAIN) {
  const g = el(p, 'g');
  el(g, 'rect', { x: x - s, y: y - s, width: 2 * s, height: 2 * s, fill: '#fff', stroke: color, 'stroke-width': 2.4 });
  for (let i = -1; i <= 1; i++) line(g, x - s + 4, y + i * s / 2, x + s - 4, y + i * s / 2, { color, w: 1.6 });
  return g;
}

// gota de lluvia
export function rainDrops(p, x0, y0, w, h, n = 14, color = RAIN) {
  const g = el(p, 'g', { opacity: 0.7 });
  for (let i = 0; i < n; i++) {
    const x = x0 + ((i * 53) % w), y = y0 + ((i * 37) % h);
    line(g, x, y, x - 6, y + 18, { color, w: 2.4 });
  }
  return g;
}
