// Símbolos eléctricos para los planos y los esquemas unifilares de la clase.
import { C, el, text, line, path, circle } from './svg.js';

export const UPC = '#016AB4';
// un color por circuito, el mismo en planos, tablas y esquemas
export const CIR = { C1: '#d98a2b', C2: '#2f6fc0', C3: '#c8442f', C4: '#3f7f4f', C5: '#8a5a9e', C9: '#1f8a8a', EM: '#2e9a4a' };
// tres líneas de alumbrado intercaladas (regla del tercio, ITC-BT-28)
export const LIN = ['#d98a2b', '#2f6fc0', '#c8442f'];
export const WIRE = { L: '#7a4a24', N: '#3d86d6', PE: '#3f9a3f', PEy: '#e3c21a' };

// ---------- planos
// un recinto: muros gruesos, nombre y superficie
export function room(g, X, Y, x, y, w, h, { label, area, dash, size = 17, ly } = {}) {
  el(g, 'rect', { x: X(x), y: Y(y), width: X(x + w) - X(x), height: Y(y + h) - Y(y), fill: dash ? '#f7f6f2' : '#fff', stroke: C.ink, 'stroke-width': dash ? 1.6 : 3.2, 'stroke-dasharray': dash ? '7 6' : null });
  const cx = X(x + w / 2), cy = ly != null ? Y(ly) : Y(y + h / 2);
  if (label) text(g, cx, cy - (area ? 4 : -6), label, { size, anchor: 'middle', weight: 600, color: C.ink2 });
  if (area) text(g, cx, cy + size, area, { size: size * 0.85, anchor: 'middle', color: C.muted });
}
// punto de luz: círculo con aspa
export function light(g, x, y, color = C.ink, r = 10) {
  const k = r * 0.7;
  circle(g, x, y, r, { fill: '#fff', stroke: color, 'stroke-width': 2.6 });
  line(g, x - k, y - k, x + k, y + k, { color, w: 2.2 });
  line(g, x - k, y + k, x + k, y - k, { color, w: 2.2 });
}
// base de enchufe: semicírculo apoyado en el muro (wall = lado del muro: 'up' | 'down' | 'left' | 'right')
export function socket(g, x, y, color = C.ink, wall = 'down', r = 12, mark) {
  const rot = { down: 0, left: 90, up: 180, right: 270 }[wall];
  const s = el(g, 'g', { transform: `rotate(${rot} ${x} ${y})` });
  const b = y - 5;                                                          // un poco dentro del muro
  el(s, 'path', { d: `M${x - r},${b} A${r},${r} 0 0 1 ${x + r},${b} Z`, fill: color, stroke: '#fff', 'stroke-width': 1.5 });
  line(s, x - r - 4, b + 1, x + r + 4, b + 1, { color, w: 3, cap: 'butt' });
  if (mark) text(g, x, y + 4, mark, { size: 11, anchor: 'middle', color: '#fff', weight: 700 });
}
// luminaria de emergencia: rectángulo verde con una E
export function emerg(g, x, y, s = 1) {
  el(g, 'rect', { x: x - 11 * s, y: y - 7 * s, width: 22 * s, height: 14 * s, rx: 2, fill: CIR.EM, stroke: '#fff', 'stroke-width': 1.2 });
  text(g, x, y + 4.5 * s, 'E', { size: 12 * s, anchor: 'middle', color: '#fff', weight: 700 });
}
// cuadro eléctrico en planta
export function panel(g, x, y, label = 'CGMP', w = 34, h = 16) {
  el(g, 'rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: C.ink, rx: 2 });
  if (label) text(g, x, y - h / 2 - 7, label, { size: 15, anchor: 'middle', weight: 700, color: C.ink });
}

// ---------- esquema unifilar
// interruptor automático (vertical, de y a y + h); rcd = diferencial (toroide en la parte baja)
export function breaker(g, x, y, { h = 62, color = C.ink, rcd = false, w = 2.4 } = {}) {
  const a = y + h * 0.3, b = y + h * 0.72;
  line(g, x, y, x, a, { color, w });
  line(g, x - 5, a - 5, x + 5, a + 5, { color, w: 2 });                    // aspa del contacto fijo (automático)
  line(g, x - 5, a + 5, x + 5, a - 5, { color, w: 2 });
  line(g, x, b, x - h * 0.22, a + 2, { color, w });                       // contacto móvil abierto
  line(g, x, b, x, y + h, { color, w });
  if (rcd) {
    el(g, 'ellipse', { cx: x, cy: y + h * 0.86, rx: 11, ry: 5, fill: 'none', stroke: color, 'stroke-width': 2 });
    path(g, `M${x + 11},${y + h * 0.86} h12 V${a + 10} H${x - h * 0.1}`, { color, w: 1.4, dash: '4 3' });
  }
  return y + h;
}

// un esquema unifilar completo, de arriba abajo.
// spec = { x0, y0, supply, gens: [{ label, sub, rcd, step }], bus, groups: [{ rcd, sub, step, circuits: [{ name, pia, cable, color, extra }] }], cw, gap }
export function unifilar(F, spec) {
  const { x0 = 110, y0 = 30, cw = 150, gap = 34, step0 = 0, colH = 60, lab = 16 } = spec;
  const g0 = F.at(step0);
  // acometida
  line(g0, x0, y0, x0, y0 + 26, { color: C.ink, w: 2.6 });
  text(g0, x0 + 16, y0 + 18, spec.supply, { size: lab + 1, color: C.muted });
  let y = y0 + 26;
  for (const d of spec.gens) {
    const g = F.at(d.step ?? step0);
    breaker(g, x0, y, { h: colH, rcd: d.rcd, color: d.color ?? C.ink });
    text(g, x0 + 30, y + colH * 0.52, d.label, { size: lab + 4, weight: 700, color: d.color ?? C.ink });
    if (d.sub) text(g, x0 + 30, y + colH * 0.52 + lab + 6, d.sub, { size: lab, color: C.muted });
    y += colH + 8;
    if (d !== spec.gens.at(-1)) line(g, x0, y - 8, x0, y, { color: C.ink, w: 2.4 });
  }
  const yB = y + 6;
  // columnas
  let cx = spec.xc ?? x0 + 120;
  const cols = [];
  for (const gr of spec.groups) {
    const gx = cx;
    gr.circuits.forEach(c => { cols.push({ ...c, x: cx, gr }); cx += cw; });
    gr.x1 = gx; gr.x2 = cx - cw; cx += gap;
  }
  const last = cols.at(-1).x;
  line(F.at(spec.busStep ?? step0), x0, y - 8, x0, yB, { color: C.ink, w: 2.4 });
  line(F.at(spec.busStep ?? step0), x0, yB, spec.groups.some(gr => gr.rcd) ? spec.groups.at(-1).x1 : last, yB, { color: C.ink, w: 3.4 });
  for (const gr of spec.groups) {
    const g = F.at(gr.step ?? step0);
    let yS = yB;
    if (gr.rcd) {
      breaker(g, gr.x1, yB, { h: colH, rcd: true, color: UPC });
      text(g, gr.x1 + 26, yB + colH * 0.5, gr.rcd, { size: lab + 2, weight: 700, color: UPC });
      if (gr.sub) text(g, gr.x1 + 26, yB + colH * 0.5 + lab + 4, gr.sub, { size: lab, color: C.muted });
      yS = yB + colH + 12;
      line(g, gr.x1, yS - 12, gr.x1, yS, { color: C.ink, w: 2.4 });
      if (gr.x2 > gr.x1) line(g, gr.x1, yS, gr.x2, yS, { color: C.ink, w: 3 });
    }
    gr.yS = yS;
  }
  for (const c of cols) {
    const g = F.at(c.step ?? c.gr.step ?? step0), col = c.color ?? C.ink;
    const yE = breaker(g, c.x, c.gr.yS, { h: colH - 6, color: C.ink });
    line(g, c.x, yE, c.x, yE + 18, { color: col, w: 3, arrow: true });
    const rows = [[c.name, { weight: 700, color: col }], [c.pia, { color: C.ink }], [c.cable, { color: C.muted }], ...(c.extra ? [[c.extra, { color: C.muted }]] : [])];
    rows.forEach(([t, o], k) => text(g, c.x, yE + 44 + k * (lab + 4), t, { size: lab, anchor: 'middle', ...o }));
  }
  return { yB, cols };
}

// barras horizontales con un límite: items = [[etiqueta, valor, color, nota]]
export function bars(g, x, y, items, { max, w = 560, bh = 34, gap = 22, unit = '', fmt = v => v.toFixed(1).replace('.', ','), labW = 110 } = {}) {
  items.forEach(([lab, v, col, note], i) => {
    const yy = y + i * (bh + gap);
    text(g, x, yy + bh * 0.68, lab, { size: 20, weight: 700, color: col });
    el(g, 'rect', { x: x + labW, y: yy, width: Math.max(2, v / max * w), height: bh, rx: 4, fill: col, opacity: 0.85 });
    text(g, x + labW + v / max * w + 10, yy + bh * 0.68, fmt(v) + unit, { size: 19, weight: 600 });
    if (note) text(g, x + labW + v / max * w + 90, yy + bh * 0.68, note, { size: 16, color: C.muted });
  });
}
