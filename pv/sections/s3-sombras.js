// 3 · Sombras: células en serie, diodos de bypass, media célula y la curva con dos picos
import { shadeSlides } from './s2-sol.js';
import { C, el, text, box, line, path, circle, poly } from '../lib/svg.js';
import { UPC, SUN, PANEL, CELL, OK, WARN, DCc, SHADE, MOD, N, moduleFront, f } from '../lib/pv.js';

const ZC = ['#27467a', '#2f7a6b', '#7a4a8a'];
const zone = z => ZC[z];
// diodo horizontal con el cátodo a la derecha
function diode(g, x, y, color = C.ink, on = false) {
  el(g, 'path', { d: `M${x - 11},${y - 11} L${x + 9},${y} L${x - 11},${y + 11} z`, fill: on ? color : '#fff', stroke: color, 'stroke-width': 2.2 });
  line(g, x + 9, y - 12, x + 9, y + 12, { color, w: 2.6 });
}
// curva P–V de un string de 9 módulos (27 zonas) con k zonas sombreadas al 30 %
function pv(k) {
  const n = 3 * N, vo = MOD.Voc / 3, a = (MOD.Voc - MOD.Vmp) / 3 / -Math.log(1 - MOD.Imp / MOD.Isc), pts = [];
  for (let i = 0; i <= 700; i++) {
    const I = i <= 400 ? MOD.Isc * i / 400 * 0.999 : MOD.Isc * (1 - 0.001 * Math.pow(10, -(i - 400) / 25));
    const v = isc => I < isc ? Math.max(vo + a * Math.log(1 - I / isc), -0.6) : -0.6;
    const V = (n - k) * v(MOD.Isc) + k * v(0.3 * MOD.Isc);
    if (V >= 0) pts.push([V, V * I]);
  }
  pts.push([0, 0]);
  return pts.sort((p, q) => p[0] - q[0]);
}

const S = {
  n: 3, name: 'Sombras y bypass',
  sub: 'Cuánto se separan las filas según la latitud, y cómo se defiende el módulo de una sombra.',
  slides: [
    {
      layout: 'split', title: 'Células en serie: manda la más débil',
      fig(F) {
        const n = 9, s = 74, x0 = 40, y = 190, sh = 5;
        const row = (g, shaded, I, col) => {
          if (shaded) line(g, x0 - 34, y + s / 2, x0 + n * (s + 16) + 30, y + s / 2, { color: '#fbfaf7', w: 14, cap: 'butt' });
          for (let i = 0; i < n - 1; i++) line(g, x0 + i * (s + 16) + s, y + s / 2, x0 + (i + 1) * (s + 16), y + s / 2, { color: col, w: I });
          line(g, x0 - 30, y + s / 2, x0, y + s / 2, { color: col, w: I }); line(g, x0 + n * (s + 16) - 16, y + s / 2, x0 + n * (s + 16) + 20, y + s / 2, { color: col, w: I, arrow: true });
          for (let i = 0; i < n; i++) el(g, 'rect', { x: x0 + i * (s + 16), y, width: s, height: s, rx: 6, fill: shaded && i === sh ? SHADE : CELL });
        };
        const g0 = F.at(0); row(g0, false, 7, DCc);
        text(F.at(0), x0, 130, 'Cada célula da unos **0,6 V**; en serie se suman las tensiones.', { size: 22 });
        text(g0, x0, y + s + 46, `La corriente es la misma en todas: **${f(MOD.Imp, 1)} A** a pleno sol.`, { size: 22, color: DCc });
        const g1 = F.at(1); row(g1, true, 2.5, DCc);
        text(g1, x0 + sh * (s + 16) + s / 2, y - 38, 'en sombra', { size: 17, anchor: 'middle', color: C.ink2 });
        text(g1, x0, y + s + 82, 'Una célula en sombra genera menos corriente… y **limita a todas**.', { size: 22, color: DCc });
        const g2 = F.at(2);
        circle(g2, x0 + sh * (s + 16) + s / 2, y + s / 2, 62, { fill: 'none', stroke: DCc, 'stroke-width': 4, 'stroke-dasharray': '7 6' });
        text(g2, x0, y + s + 118, 'Y pasa a **consumir**: se calienta. Es el **punto caliente**.', { size: 22 });
        const g3 = F.at(3);
        el(g3, 'rect', { x: x0, y: 470, width: 820, height: 110, rx: 12, fill: '#e6f0f8', stroke: UPC, 'stroke-width': 2.4 });
        text(g3, x0 + 24, 514, 'Como una tubería con un tramo estrecho: el caudal de toda la línea', { size: 21, color: C.ink2 });
        text(g3, x0 + 24, 546, 'es el que deja pasar **el tramo más estrecho**.', { size: 21, color: C.ink2 });
      },
      steps: [
        'Un módulo son muchas células **en serie**: las tensiones se suman y la corriente es la misma en todas.',
        'La corriente de una célula es proporcional a la luz que recibe. Si una queda en sombra, **toda la serie baja a su corriente**.',
        'Peor aún: las células iluminadas fuerzan corriente a través de la sombreada, que disipa potencia en vez de generarla.',
        'La imagen útil es la de una tubería: **manda el tramo más estrecho**.',
      ],
    },
    {
      layout: 'split', title: 'Diodos de bypass: el módulo son tres zonas',
      cite: 'JA Solar JAM78D40 · 156 medias células (6 × 26), 3 diodos',
      fig(F) {
        const mx = 60, my = 30, mw = 250, mh = 543;
        moduleFront(F.at(0), mx, my, mw, mh);
        moduleFront(F.at(1), mx, my, mw, mh, { zone });
        text(F.at(0), mx + mw / 2, my + mh + 36, '6 × 26 medias células', { size: 18, anchor: 'middle', color: C.muted });
        const g1 = F.at(1), sy = 300, bx = [420, 580, 740];
        line(g1, 380, sy, 880, sy, { color: C.ink, w: 2.4 });
        bx.forEach((x, z) => {
          el(g1, 'rect', { x, y: sy - 32, width: 110, height: 64, rx: 8, fill: ZC[z] });
          text(g1, x + 55, sy + 7, `zona ${z + 1}`, { size: 19, anchor: 'middle', color: '#fff', weight: 600 });
          path(g1, `M${x - 14},${sy} L${x - 14},${sy - 90} L${x + 124},${sy - 90} L${x + 124},${sy}`, { color: C.muted, w: 2 });
          diode(g1, x + 55, sy - 90, C.muted);
        });
        text(g1, 630, sy - 130, 'un diodo en paralelo con cada zona', { size: 19, anchor: 'middle', color: C.ink2 });
        text(g1, 630, sy + 70, 'cada zona: 2 columnas, 52 medias células', { size: 17, anchor: 'middle', color: C.muted });
        const g2 = F.at(2);
        el(g2, 'ellipse', { cx: mx + 36, cy: my + mh - 90, rx: 30, ry: 20, fill: SHADE, transform: `rotate(-30 ${mx + 36} ${my + mh - 90})` });
        text(g2, mx + 76, my + mh - 84, 'una hoja', { size: 18, color: '#fff', weight: 600 });
        const x = bx[0];
        path(g2, `M380,${sy} L${x - 14},${sy} L${x - 14},${sy - 90} L${x + 124},${sy - 90} L${x + 124},${sy} L880,${sy}`, { color: DCc, w: 5, arrow: true });
        diode(g2, x + 55, sy - 90, DCc, true);
        el(g2, 'rect', { x, y: sy - 32, width: 110, height: 64, rx: 8, fill: '#fff', opacity: 0.6 });
        [1, 2].forEach(z => { el(g2, 'rect', { x: bx[z], y: sy - 32, width: 110, height: 64, rx: 8, fill: ZC[z] }); text(g2, bx[z] + 55, sy + 7, `zona ${z + 1}`, { size: 19, anchor: 'middle', color: '#fff', weight: 600 }); });
        const g3 = F.at(3);
        el(g3, 'rect', { x: 400, y: 440, width: 470, height: 120, rx: 12, fill: '#e6f0f8', stroke: UPC, 'stroke-width': 2.4 });
        text(g3, 635, 486, 'La corriente **salta** la zona sombreada:', { size: 21, anchor: 'middle', color: C.ink2 });
        text(g3, 635, 524, 'el módulo da **2/3** de su tensión y de su potencia', { size: 21, anchor: 'middle', color: UPC });
      },
      steps: [
        'Las células van **en serie**: la que recibe menos sol limita la corriente de todas. Nuestro módulo tiene **156 medias células**, en 6 columnas de 26.',
        'Por dentro está dividido en **tres zonas** de dos columnas, a lo largo del lado largo. Cada zona tiene un **diodo de bypass** en paralelo, en la caja de conexiones.',
        'Si una hoja tapa una célula, el diodo de esa zona conduce y la corriente del string **la rodea**.',
        'Se pierde un tercio del módulo, no el string entero, y la célula sombreada deja de calentarse.',
      ],
      notes: 'En un módulo de media célula cada zona son dos mitades en paralelo (la de arriba y la de abajo), de 26 medias células en serie cada una. Las cajas de conexión van en el centro.',
    },
    {
      layout: 'wide', title: 'Vertical u horizontal: depende de por dónde entra la sombra',
      fig(F) {
        const g0 = F.at(0);
        // vertical
        moduleFront(g0, 110, 20, 200, 434, { zone, shade: (c, r) => r >= 23 });
        text(g0, 210, 490, 'en **vertical**', { size: 22, anchor: 'middle' });
        // horizontal
        moduleFront(g0, 520, 150, 434, 200, { zone, land: true, shade: (c, r) => c === 5 });
        text(g0, 737, 490, 'en **horizontal**', { size: 22, anchor: 'middle' });
        text(g0, 530, 60, 'La misma franja de sombra en el borde inferior:\nla que da la fila de delante en invierno.', { size: 20, color: C.ink2, lh: 1.4 });
        const g1 = F.at(1);
        text(g1, 210, 522, 'la franja toca las **3 zonas**', { size: 19, anchor: 'middle', color: DCc });
        const g2 = F.at(2);
        text(g2, 737, 522, 'la franja toca **1 zona**: su diodo la puentea', { size: 19, anchor: 'middle', color: OK });
        const bars = [['célula entera, vertical', 0, DCc, 1], ['media célula, vertical', 50, WARN, 3], ['horizontal', 67, OK, 2]];
        text(F.at(1), 1040, 110, 'Potencia que queda (aprox.)', { size: 19, color: C.muted });
        bars.forEach(([t, v, col, st], i) => {
          const g = F.at(st), y = 140 + i * 104;
          text(g, 1040, y + 24, t, { size: 20 });
          el(g, 'rect', { x: 1040, y: y + 36, width: 400, height: 34, rx: 5, fill: C.line2 });
          el(g, 'rect', { x: 1040, y: y + 36, width: Math.max(4, v * 4), height: 34, rx: 5, fill: col });
          text(g, 1040 + Math.max(4, v * 4) + 12, y + 60, `**${v} %**`, { size: 21, color: col });
        });
      },
      steps: [
        'Una franja de sombra en el borde de abajo: es justo la que proyecta **la fila de delante** cuando el sol está bajo.',
        'En vertical, la franja cruza las **tres zonas**. Con un módulo antiguo de célula entera, los tres diodos conducen y el módulo no da nada.',
        'En horizontal, la franja cae sobre **una sola zona**: se puentea y quedan dos tercios.',
        'El módulo de **media célula** mejora el caso vertical: la mitad de arriba es un circuito en paralelo que sigue trabajando, y queda aproximadamente la mitad.',
      ],
      notes: 'Son valores orientativos para una franja que tapa por completo la fila inferior de células. La regla práctica: colocad el módulo de modo que la sombra previsible avance tapando zonas de bypass de una en una.',
    },
    {
      layout: 'split', title: 'En el string: una curva con dos picos',
      fig(F) {
        const x0 = 90, x1 = 860, y0 = 500, y1 = 40, X = v => x0 + v / 520 * (x1 - x0), Y = p => y0 - p / 6000 * (y0 - y1);
        const g0 = F.at(0);
        for (let p = 0; p <= 6000; p += 1000) { line(g0, x0, Y(p), x1, Y(p), { color: C.line2, w: 1.5 }); text(g0, x0 - 10, Y(p) + 6, p ? `${p / 1000} kW` : '0', { size: 15, anchor: 'end', color: C.muted }); }
        for (let v = 0; v <= 500; v += 100) text(g0, X(v), y0 + 26, v + ' V', { size: 15, anchor: 'middle', color: C.muted });
        line(g0, x0, y0, x1, y0, { color: C.ink2, w: 2 }); line(g0, x0, y0, x0, y1, { color: C.ink2, w: 2 });
        text(g0, (x0 + x1) / 2, y0 + 56, 'tensión del string de 9 módulos', { size: 17, anchor: 'middle' });
        const A = pv(0), B = pv(3), top = c => c.reduce((m, p) => p[1] > m[1] ? p : m);
        poly(g0, A.map(([v, p]) => [X(v), Y(p)]), { color: UPC, w: 4 });
        const ma = top(A); circle(g0, X(ma[0]), Y(ma[1]), 8, { fill: UPC });
        text(g0, X(ma[0]) - 16, Y(ma[1]) - 12, `sin sombra: **${f(ma[1] / 1000, 2)} kW**`, { size: 19, anchor: 'end', color: UPC });
        const g1 = F.at(1);
        poly(g1, B.map(([v, p]) => [X(v), Y(p)]), { color: DCc, w: 4 });
        const mg = top(B), ml = top(B.filter(p => p[0] > 445));
        const g2 = F.at(2);
        circle(g2, X(mg[0]), Y(mg[1]), 8, { fill: DCc });
        text(g2, X(mg[0]) - 22, Y(mg[1]) - 10, `máximo **global**: ${f(mg[1] / 1000, 2)} kW`, { size: 18, anchor: 'end', color: DCc });
        circle(g2, X(ml[0]), Y(ml[1]), 8, { fill: '#fff', stroke: DCc, 'stroke-width': 3 });
        text(g2, X(ml[0]) - 16, Y(ml[1]) + 34, `máximo **local**: ${f(ml[1] / 1000, 2)} kW`, { size: 18, color: DCc, anchor: 'end' });
        text(g1, x0 + 20, y1 + 20, 'con un módulo de los 9 en sombra parcial', { size: 17, color: DCc });
        const g3 = F.at(3);
        text(g3, x0, 600, 'El seguidor MPP debe **barrer toda la curva** para encontrar el pico bueno (en SMA: ShadeFix).', { size: 19, color: C.ink2 });
      },
      steps: [
        'La curva potencia-tensión de un string sin sombras tiene **un solo máximo**. El inversor lo busca y se queda ahí: es el seguimiento del punto de máxima potencia, el MPPT.',
        'Con un módulo sombreado, la curva se deforma: **aparecen dos picos**.',
        'En uno, los diodos puentean el módulo sombreado y el resto trabaja a tope. En el otro, todo el string baja a la corriente de la sombra.',
        'Un seguidor sencillo puede quedarse en el pico equivocado. Los inversores actuales **barren la curva** periódicamente para no perder el máximo global.',
      ],
      notes: 'Curvas calculadas con un modelo sencillo de un diodo, ajustado a Voc, Vmp, Isc e Imp de la ficha; la zona sombreada recibe el 30 % de la luz. Sirven para ver la forma, no para dimensionar.',
    },
    {
      layout: 'text', title: 'Cinco reglas para que la sombra no se coma la producción',
      html: `
        <div class="checks">
          <div class="chk" data-step="0"><b>1</b><span><b>Evitarla</b>: separar las filas (d = k · h) y alejarse de petos, chimeneas y casetones.</span></div>
          <div class="chk" data-step="1"><b>2</b><span>Si es inevitable, que tape <b>las menos zonas de bypass</b> posibles: elegir vertical u horizontal según por dónde entra.</span></div>
          <div class="chk" data-step="2"><b>3</b><span><b>Un string, una orientación y una inclinación.</b> Orientaciones distintas, a entradas MPP distintas.</span></div>
          <div class="chk" data-step="3"><b>4</b><span>Strings en paralelo en la misma entrada: <b>el mismo número de módulos</b>.</span></div>
          <div class="chk" data-step="4"><b>5</b><span>Sombras irregulares que no se pueden evitar: <b>optimizadores o microinversores</b>, módulo a módulo.</span></div>
        </div>`,
      steps: [
        'La mejor sombra es la que no existe: se resuelve **en el plano de cubierta**, no en el cuadro.',
        'Cuando no se puede evitar, se **orienta el módulo** para que la sombra avance zona a zona.',
        'Los módulos de un string trabajan con la misma corriente: deben **ver el mismo sol**.',
        'Y los strings en paralelo, con la misma tensión: deben tener **los mismos módulos**.',
        'La electrónica a nivel de módulo es el último recurso: funciona, pero cuesta y añade puntos de fallo.',
      ],
    },
  ],
};

// Cuatro diapositivas de sombras: separación entre filas (2) y bypass (2).
const KEEP = ['Diodos de bypass: el módulo son tres zonas', 'Vertical u horizontal: depende de por dónde entra la sombra'];
S.slides = [...shadeSlides, ...S.slides.filter(x => KEEP.includes(x.title))];
export default S;
