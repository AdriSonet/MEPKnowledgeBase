// 2 · Vivienda tipo: piso de 90 m², tres dormitorios, electrificación básica
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, CIR, room, light, socket, panel, unifilar } from '../lib/elec.js';

const c10 = 'ITC-BT-10 · Previsión de cargas', c25 = 'ITC-BT-25 · Instalaciones interiores en viviendas', c27 = 'ITC-BT-27 · Locales que contienen una bañera o ducha';
const nf = (v, d = 1) => v.toFixed(d).replace('.', ',');
// plano: 62 px por metro
const X = m => 66 + m * 62, Y = m => 34 + m * 62;

function plan(g) {
  room(g, X, Y, 0, 0, 6, 4, { label: 'Salón-comedor', area: '24 m²' });
  room(g, X, Y, 6, 0, 3.5, 4, { label: 'Dormitorio 1', area: '14 m²' });
  room(g, X, Y, 9.5, 0, 2.5, 5, { label: 'Dorm. 2', area: '12,5 m²' });
  room(g, X, Y, 0, 4, 3, 1, { label: 'Vestíbulo', area: '', size: 15, ly: 4.55 });
  room(g, X, Y, 3, 4, 6.5, 1, { label: 'Pasillo · 6,5 m', size: 15, ly: 4.55 });
  room(g, X, Y, 0, 5, 3, 3.4, { label: 'Cocina', area: '10,2 m²' });
  room(g, X, Y, 3, 5, 1.7, 3.4, { label: 'Baño 1', area: '5,8', size: 15 });
  room(g, X, Y, 4.7, 5, 1.5, 3.4, { label: 'Baño 2', area: '5,1', size: 15 });
  room(g, X, Y, 6.2, 5, 2.8, 3.4, { label: 'Dorm. 3', area: '9,5 m²' });
  room(g, X, Y, 9, 5, 3, 3.4, { label: 'Terraza', area: '10,2 m²', dash: true });
  // puerta de entrada
  el(g, 'rect', { x: X(0) - 5, y: Y(4.15), width: 10, height: Y(4.85) - Y(4.15), fill: '#fff' });
  path(g, `M${X(-0.9)},${Y(4.5)} H${X(-0.1)}`, { color: C.muted, w: 2.5, arrow: true });
}

function legend(g, y = 600) {
  const items = [['C1', 'punto de luz', CIR.C1, 'L'], ['C2', 'tomas uso general', CIR.C2], ['C3', 'cocina y horno', CIR.C3], ['C4', 'lavadora, lavavajillas, termo', CIR.C4], ['C5', 'baño y encimera', CIR.C5]];
  let x = 40;
  items.forEach(([c, t, col, L]) => {
    if (L) light(g, x, y - 6, col, 9); else socket(g, x, y, col, 'down', 10);
    text(g, x + 16, y, c, { size: 16, weight: 700, color: col });
    x += 44 + t.length * 7.2 + 18;
    text(g, x - t.length * 7.2 - 22, y, t, { size: 14, color: C.muted });
  });
}

export default {
  n: 2, name: 'Vivienda tipo',
  sub: 'Un piso de 90 m² con tres dormitorios: la ITC-BT-25 da los circuitos, las secciones y los puntos de cada estancia.',
  slides: [
    // ------------------------------------------------------------ el piso
    {
      title: 'Un piso de 90 m² y tres dormitorios',
      cite: c10,
      fig(F) {
        plan(F.at(0));
        const g1 = F.at(1);
        text(g1, X(0), 592, 'superficie útil ≈ 90 m²  ≤ 160 m²', { size: 22, weight: 700, color: UPC });
        const g2 = F.at(2);
        text(g2, X(0), 622, 'sin calefacción eléctrica ni aire acondicionado previstos', { size: 19, color: C.muted });
        panel(F.at(3), X(0.5), Y(4.25), 'CGMP');
      },
      steps: [
        { say: 'Nuestro caso: un **piso** en un edificio de viviendas, con salón, tres dormitorios, cocina, dos baños y terraza.' },
        { say: 'La superficie útil es de unos **90 m²**: por debajo del umbral de **160 m²** de la ITC-BT-10.' },
        { say: 'No se prevé calefacción eléctrica ni aire acondicionado: **electrificación básica**.' },
        { say: 'El cuadro va en el **vestíbulo, junto a la puerta**, como pide la ITC-BT-17.' },
      ],
    },
    // ------------------------------------------------------------ grado de electrificación
    {
      title: 'Grado de electrificación: básica o elevada',
      cite: c10 + ' · 2 · ' + c25,
      fig(F) {
        const card = (g, x, col, t, p, iga, circ) => {
          el(g, 'rect', { x, y: 20, width: 400, height: 300, rx: 16, fill: '#fff', stroke: col, 'stroke-width': 3 });
          text(g, x + 26, 66, t, { size: 30, weight: 700, color: col });
          text(g, x + 26, 132, p, { size: 46, weight: 700 });
          text(g, x + 26, 176, 'potencia mínima a prever', { size: 17, color: C.muted });
          text(g, x + 26, 230, iga, { size: 24, weight: 700, color: C.ink2 });
          text(g, x + 26, 280, circ, { size: 20, color: C.muted });
        };
        card(F.at(0), 20, UPC, 'Básica', '5 750 W', 'IGA 25 A', 'circuitos C1 a C5');
        card(F.at(1), 460, C.hot, 'Elevada', '9 200 W', 'IGA 40 A', 'C1 a C5 + C6 a C13');
        const g2 = F.at(2);
        ['calefacción eléctrica o aire acondicionado', 'superficie útil > 160 m²', 'más de un circuito de algún tipo (C1…C5)', 'automatización o recarga de VE (unifamiliar)'].forEach((s, i) => {
          text(g2, 480, 380 + i * 30, '· ' + s, { size: 18, color: C.ink2 });
        });
        text(g2, 470, 345, 'pasa a elevada si hay…', { size: 17, color: C.hot, weight: 700 });
        F.table(3, 20, 340, ['IGA', 'Potencia (230 V)'], [['25 A', '5 750 W'], ['32 A', '7 360 W'], ['40 A', '9 200 W'], ['50 A', '11 500 W'], ['63 A', '14 490 W']], 380, 36);
      },
      steps: [
        { say: '**Básica**: los electrodomésticos habituales, sin obras posteriores. Mínimo **5 750 W** a 230 V, es decir, un IGA de **25 A**.' },
        { say: '**Elevada**: mínimo **9 200 W**, IGA de **40 A**, y circuitos adicionales.' },
        { say: 'Se pasa a elevada con **calefacción eléctrica o aire acondicionado**, más de **160 m²**, o si hace falta duplicar algún circuito.' },
        { say: 'La potencia prevista es la **capacidad de la instalación**, y la fija el **calibre del IGA**: $P = 230 \\cdot I_n$. Nuestro piso: **25 A, 5 750 W**.' },
      ],
    },
    // ------------------------------------------------------------ tabla de circuitos
    {
      layout: 'text', title: 'Los circuitos de la ITC-BT-25',
      cite: c25 + ' · tabla 1',
      html: `
        <table class="grid circ">
          <tr><th>Circuito</th><th>Uso</th><th>P por toma</th><th>Fs</th><th>Fu</th><th>PIA</th><th>Máx. puntos</th><th>Sección</th><th>Tubo</th></tr>
          <tr><td style="color:${CIR.C1}"><b>C1</b></td><td>Iluminación</td><td>200 W</td><td>0,75</td><td>0,5</td><td><b>10 A</b></td><td>30</td><td><b>1,5 mm²</b></td><td>16 mm</td></tr>
          <tr><td style="color:${CIR.C2}"><b>C2</b></td><td>Tomas de uso general y frigorífico</td><td>3 450 W</td><td>0,2</td><td>0,25</td><td><b>16 A</b></td><td>20</td><td><b>2,5 mm²</b></td><td>20 mm</td></tr>
          <tr><td style="color:${CIR.C3}"><b>C3</b></td><td>Cocina y horno</td><td>5 400 W</td><td>0,5</td><td>0,75</td><td><b>25 A</b></td><td>2</td><td><b>6 mm²</b></td><td>25 mm</td></tr>
          <tr><td style="color:${CIR.C4}"><b>C4</b></td><td>Lavadora, lavavajillas y termo</td><td>3 450 W</td><td>0,66</td><td>0,75</td><td><b>20 A</b></td><td>3</td><td><b>4 mm²</b></td><td>20 mm</td></tr>
          <tr><td style="color:${CIR.C5}"><b>C5</b></td><td>Baño y bases auxiliares de cocina</td><td>3 450 W</td><td>0,4</td><td>0,5</td><td><b>16 A</b></td><td>6</td><td><b>2,5 mm²</b></td><td>20 mm</td></tr>
          <tr data-step="1" class="el"><td><b>C8 · C9</b></td><td>Calefacción · aire acondicionado</td><td colspan="3">hasta 5 750 W por circuito</td><td><b>25 A</b></td><td>—</td><td><b>6 mm²</b></td><td>25 mm</td></tr>
          <tr data-step="1" class="el"><td><b>C10</b></td><td>Secadora</td><td>3 450 W</td><td>1</td><td>0,75</td><td><b>16 A</b></td><td>1</td><td><b>2,5 mm²</b></td><td>20 mm</td></tr>
          <tr data-step="1" class="el"><td><b>C6 · C7 · C11 · C12 · C13</b></td><td colspan="8">más luz (cada 30 puntos) · más tomas (cada 20, o &gt; 160 m²) · domótica · otro C3, C4 o C5 · recarga del VE</td></tr>
        </table>`,
      steps: [
        'Electrificación básica: **cinco circuitos**, cada uno con su PIA y su sección mínima, para conductores de **PVC bajo tubo empotrado**.',
        'La elevada añade los circuitos **C6 a C13**. Y siempre: **un diferencial por cada cinco circuitos**.',
      ],
    },
    // ------------------------------------------------------------ I = n Ia Fs Fu
    {
      layout: 'text',
      title: '¿Cuánta corriente pide un circuito?',
      cite: c25 + ' · 3 y tabla 1',
      html: (() => {
        const K = { n: '#016AB4', ia: '#d98a2b', fs: '#3f7f4f', fu: '#8a5a9e', i: '#c8442f' };
        const hd = (k, sym, txt, st) => `<th data-step="${st}" style="background:${K[k]}">${sym}<br><span class="th-sub">${txt}</span></th>`;
        const rows = [
          ['C1', 'iluminación', CIR.C1, '30', '200 W → 0,87 A', '0,75', '0,5', '9,8', '10'],
          ['C2', 'tomas uso general', CIR.C2, '20', '3 450 W → 15 A', '0,2', '0,25', '15,0', '16'],
          ['C3', 'cocina y horno', CIR.C3, '2', '5 400 W → 23,5 A', '0,5', '0,75', '17,6', '25'],
          ['C10', 'secadora', C.muted, '1', '3 450 W → 15 A', '1', '0,75', '11,3', '16'],
        ];
        return `
        <div class="nform">$$I = {\\color{${K.n}}n} \\cdot {\\color{${K.ia}}I_a} \\cdot {\\color{${K.fs}}F_s} \\cdot {\\color{${K.fu}}F_u}$$</div>
        <table class="grid ftab">
          <tr><th>Circuito</th>${hd('n', 'n', 'nº de tomas', 1)}${hd('ia', 'P → I<sub>a</sub>', 'por toma, ÷ 230 V', 2)}${hd('fs', 'F<sub>s</sub>', 'simultaneidad', 3)}${hd('fu', 'F<sub>u</sub>', 'utilización', 4)}${hd('i', 'I', 'resultado', 5)}<th data-step="6">PIA</th></tr>
          <tr class="srcrow"><td>de dónde sale</td><td data-step="1">tabla 1: máx. nº de puntos</td><td data-step="2">tabla 1: potencia por toma</td><td data-step="3">tabla 1: F<sub>s</sub></td><td data-step="4">tabla 1: F<sub>u</sub></td><td data-step="5">n · I<sub>a</sub> · F<sub>s</sub> · F<sub>u</sub></td><td data-step="6">tabla 1: interruptor</td></tr>
          ${rows.map(([c, u, col, n, ia, fs, fu, I, pia]) => `<tr><td><b style="color:${col}">${c}</b> <span class="muted">${u}</span></td><td data-step="1" style="color:${K.n}"><b>${n}</b></td><td data-step="2" style="color:${K.ia}">${ia}</td><td data-step="3" style="color:${K.fs}">${fs}</td><td data-step="4" style="color:${K.fu}">${fu}</td><td data-step="5" style="color:${K.i}"><b>${I} A</b></td><td data-step="6"><b>≤ ${pia} A ✓</b></td></tr>`).join('')}
        </table>
        <p class="fnote" data-step="6">C4 y C5, con el máximo de tomas, dan 22,3 A y 18 A: el reglamento fija igualmente 20 A y 16 A (manda la tabla).</p>`;
      })(),
      steps: [
        'La ITC-BT-25 no suma potencias sin más: multiplica **cuatro factores**, y todos salen de su **tabla 1**.',
        '**n**: cuántas tomas o puntos tiene el circuito. Para dimensionarlo se toma el **máximo** que admite la tabla: 30 luces, 20 tomas…',
        '$I_a$: la corriente de **una** toma. La tabla da la potencia prevista por toma y se divide por **230 V**: 3 450 W ÷ 230 V = 15 A.',
        '$F_s$, **simultaneidad**: qué fracción de las tomas se usa **a la vez**. En el C2, 0,2: de 20 tomas, solo 4 al mismo tiempo.',
        '$F_u$, **utilización**: a qué fracción de su potencia trabaja cada aparato. En el C2, 0,25: lo normal es que un aparato no llegue a los 3 450 W de la base.',
        'Se multiplica todo: C1 da **9,8 A**, C2 **15 A**, C3 **17,6 A** y la secadora **11,3 A**.',
        'Y se compara con el **PIA** de la tabla: todos quedan por debajo. Por eso los máximos son 30 luces y 20 tomas: es lo que cabe en 10 y 16 A.',
      ],
    },
    // ------------------------------------------------------------ puntos de utilización
    {
      title: 'Puntos de utilización, estancia por estancia',
      cite: c25 + ' · tabla 2',
      fig(F) {
        plan(F.at(0)); legend(F.at(0));
        const L = (g, x, y, c = CIR.C1) => light(g, X(x), Y(y), c);
        const S = (g, x, y, c, w, m) => socket(g, X(x), Y(y), c, w, 10, m);
        // 1 · vestíbulo, pasillo, timbre
        const g1 = F.at(1);
        L(g1, 2.5, 4.5); S(g1, 0.5, 5, CIR.C2, 'down');
        L(g1, 4.6, 4.5); L(g1, 7.9, 4.5); S(g1, 5.6, 4, CIR.C2, 'up'); S(g1, 8.8, 5, CIR.C2, 'down');
        el(g1, 'rect', { x: X(-0.55), y: Y(3.7), width: 14, height: 14, fill: CIR.C1 });
        text(g1, X(-0.48), Y(3.55), 'timbre', { size: 13, anchor: 'middle', color: CIR.C1 });
        // 2 · salón
        const g2 = F.at(2);
        L(g2, 1.3, 2); L(g2, 4.7, 2);
        S(g2, 0, 1, CIR.C2, 'left'); S(g2, 0, 3, CIR.C2, 'left'); S(g2, 2.5, 0, CIR.C2, 'up'); S(g2, 5, 0, CIR.C2, 'up');
        // 3 · dormitorios
        const g3 = F.at(3);
        L(g3, 6.9, 0.9); L(g3, 8.6, 0.9); S(g3, 6, 2, CIR.C2, 'left'); S(g3, 9.5, 1, CIR.C2, 'right'); S(g3, 9.5, 3, CIR.C2, 'right');
        L(g3, 10.75, 1.5); L(g3, 10.75, 3.5); S(g3, 12, 1, CIR.C2, 'right'); S(g3, 12, 4, CIR.C2, 'right'); S(g3, 10.75, 0, CIR.C2, 'up');
        L(g3, 7.6, 5.7); S(g3, 9, 6.2, CIR.C2, 'right'); S(g3, 7.6, 8.4, CIR.C2, 'down'); S(g3, 6.2, 7.6, CIR.C2, 'left');
        // 4 · cocina
        const g4 = F.at(4);
        L(g4, 0.9, 5.6); L(g4, 2.1, 5.6);
        S(g4, 3, 5.5, CIR.C2, 'right'); S(g4, 3, 6.3, CIR.C2, 'right');
        S(g4, 2.2, 8.4, CIR.C3, 'down');
        S(g4, 0, 5.9, CIR.C4, 'left'); S(g4, 0, 6.7, CIR.C4, 'left'); S(g4, 0, 7.5, CIR.C4, 'left');
        S(g4, 3, 7.2, CIR.C5, 'right'); S(g4, 3, 7.95, CIR.C5, 'right'); S(g4, 0.7, 8.4, CIR.C5, 'down');
        // 5 · baños y terraza
        const g5 = F.at(5);
        L(g5, 3.85, 5.8); S(g5, 3.5, 5, CIR.C5, 'up');
        L(g5, 5.45, 5.8); S(g5, 5.9, 5, CIR.C5, 'up');
        L(g5, 10, 5.45); L(g5, 11.4, 5.45);
      },
      steps: [
        { say: 'La tabla 2 fija el **mínimo de puntos** por estancia. Luz: **uno hasta 10 m², dos si es mayor**. Tomas: **una cada 6 m²**, con un mínimo de tres.' },
        { say: '**Vestíbulo**: una luz y una base. **Pasillo** de 6,5 m: una luz cada 5 m, conmutadores en cada acceso, y **dos bases** por pasar de 5 m. Y el **timbre** en el acceso.' },
        { say: '**Salón** de 24 m²: dos luces y 24 / 6 = **cuatro bases**. La del televisor es múltiple pero cuenta como una.' },
        { say: '**Dormitorios**: 14 m² → 2 luces y 3 bases; 12,5 m² → 2 y 3; 9,5 m² → 1 y 3 (mínimo).' },
        { say: '**Cocina**: dos luces, **dos bases C2** (frigorífico y extractor), **C3** para cocina y horno, **tres C4** y **tres C5** sobre la encimera, a más de 0,5 m del fregadero y de la placa.' },
        { say: '**Baños**: una luz y **una base C5** cada uno, fuera de los volúmenes prohibidos. **Terraza** de 10,2 m²: dos luces.' },
      ],
    },
    // ------------------------------------------------------------ recuento
    {
      title: 'Contamos por circuito: ¿bastan cinco?',
      cite: c25 + ' · tablas 1 y 2',
      fig(F) {
        const rows = [['C1', 17, 30, CIR.C1, 'luces + timbre'], ['C2', 18, 20, CIR.C2, 'bases uso general'], ['C3', 1, 2, CIR.C3, 'cocina y horno'], ['C4', 3, 3, CIR.C4, 'lavadora, lavavajillas, termo'], ['C5', 5, 6, CIR.C5, 'baños y encimera']];
        const x0 = 120, W = 560, sc = W / 30;
        rows.forEach(([c, n, mx, col, t], i) => {
          const g = F.at(i), y = 30 + i * 104;
          text(g, 20, y + 34, c, { size: 26, weight: 700, color: col });
          el(g, 'rect', { x: x0, y, width: mx * sc, height: 46, rx: 6, fill: '#fff', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
          el(g, 'rect', { x: x0, y, width: n * sc, height: 46, rx: 6, fill: col, opacity: 0.85 });
          text(g, x0 + mx * sc + 16, y + 32, `${n} de ${mx}  ✓`, { size: 22, weight: 700, color: C.green });
          text(g, x0, y + 72, t, { size: 16, color: C.muted });
        });
        const g5 = F.at(5);
        el(g5, 'rect', { x: 20, y: 560, width: 820, height: 64, rx: 12, fill: '#fff', stroke: UPC, 'stroke-width': 2.5 });
        text(g5, 430, 601, '5 circuitos · 1 diferencial · electrificación básica', { size: 24, weight: 700, anchor: 'middle', color: UPC });
      },
      steps: [
        { say: '**C1**: 17 puntos de luz contando el timbre. El límite es **30**: sobra margen.' },
        { say: '**C2**: 18 bases. El límite es **20**: estamos cerca. Con un dormitorio más haría falta un **C7**, y la vivienda pasaría a elevada.' },
        { say: '**C3**: una toma de 25 A para cocina y horno.' },
        { say: '**C4**: tres bases, justo el máximo. Si se quieren más aparatos, otro circuito **C12**.' },
        { say: '**C5**: cinco bases de seis.' },
        { say: 'Bastan **cinco circuitos**, y con cinco basta **un diferencial**. El piso queda en **electrificación básica**.' },
      ],
    },
    // ------------------------------------------------------------ baño
    {
      title: 'El baño: cuatro volúmenes alrededor del agua',
      cite: c27,
      fig(F) {
        const s = 140, ox = 70, fy = 592, Xb = m => ox + m * s, Yb = m => fy - m * s;
        const g0 = F.at(0);
        line(g0, ox, Yb(2.6), ox, fy, { color: C.ink, w: 5 });
        line(g0, ox - 10, fy, Xb(5.0), fy, { color: C.ink, w: 4 });
        line(g0, ox, Yb(2.6), Xb(5.0), Yb(2.6), { color: C.soft, w: 2, dash: '8 6' });
        text(g0, Xb(4.95), Yb(2.6) - 10, 'techo 2,60 m', { size: 15, anchor: 'end', color: C.muted });
        // bañera
        path(g0, `M${Xb(0)},${Yb(0.55)} H${Xb(1.7)} V${Yb(0.08)} Q${Xb(1.7)},${fy} ${Xb(1.6)},${fy} H${Xb(0.1)} Q${Xb(0)},${fy} ${Xb(0)},${Yb(0.08)} Z`, { color: C.ink, w: 3, fill: '#fff' });
        const zone = (g, x1, y1, x2, y2, fill, lab, op = 0.55) => {
          el(g, 'rect', { x: Xb(x1), y: Yb(y2), width: Xb(x2) - Xb(x1), height: Yb(y1) - Yb(y2), fill, opacity: op });
          if (lab) text(g, (Xb(x1) + Xb(x2)) / 2, (Yb(y1) + Yb(y2)) / 2 + 8, lab, { size: 24, weight: 700, anchor: 'middle', color: C.ink });
        };
        zone(F.at(1), 0, 0.02, 1.7, 0.53, '#1f5fa8', 'V0', 0.6);
        zone(F.at(2), 0, 0.55, 1.7, 2.25, '#4d8ad0', 'V1');
        const g3 = F.at(3);
        zone(g3, 1.7, 0, 2.3, 2.25, '#9cc0e8', 'V2'); zone(g3, 0, 2.25, 1.7, 2.6, '#9cc0e8', '');
        const g4 = F.at(4);
        zone(g4, 2.3, 0, 4.7, 2.25, '#d7e6f6', 'V3', 0.75); zone(g4, 1.7, 2.25, 4.7, 2.6, '#d7e6f6', '', 0.75);
        // cotas
        const dim = (g, x1, x2, y, t) => { path(g, `M${Xb(x1)},${y} H${Xb(x2)}`, { color: C.ink2, w: 1.6, arrow: true, start: true }); text(g, (Xb(x1) + Xb(x2)) / 2, y - 8, t, { size: 16, anchor: 'middle', color: C.ink2 }); };
        dim(F.at(3), 1.7, 2.3, 626, '0,6 m'); dim(F.at(4), 2.3, 4.7, 626, '2,4 m');
        const g2 = F.at(2);
        path(g2, `M${Xb(-0.25)},${fy} V${Yb(2.25)}`, { color: C.ink2, w: 1.6, arrow: true, start: true });
        text(g2, Xb(-0.3), Yb(1.2), '2,25 m', { size: 16, anchor: 'end', color: C.ink2 });
        // base C5 del baño
        const g5 = F.at(5);
        el(g5, 'rect', { x: Xb(4.15) - 16, y: Yb(1.1) - 16, width: 32, height: 32, rx: 6, fill: '#fff', stroke: CIR.C5, 'stroke-width': 2.4 });
        socket(g5, Xb(4.15), Yb(1.1) + 8, CIR.C5, 'down', 10);
        text(g5, Xb(4.15), Yb(1.1) - 26, 'base C5', { size: 16, weight: 700, anchor: 'middle', color: CIR.C5 });
        text(g5, Xb(4.15), Yb(1.1) + 44, 'ID 30 mA', { size: 15, anchor: 'middle', color: C.muted });
        F.table(6, 470, 4, ['', 'IP', 'Mecanismos y bases'], [['**V0**', 'IPX7', 'no'], ['**V1**', 'IPX4', 'no (solo MBTS 12 V)'], ['**V2**', 'IPX4', 'no (MBTS, afeitadoras)'], ['**V3**', '—', '**sí**, con ID 30 mA']], 420, 36);
      },
      steps: [
        { say: 'En un baño la ITC-BT-27 define **volúmenes** alrededor de la bañera o ducha. Las mamparas y los falsos techos **no** cuentan como barrera.' },
        { say: '**Volumen 0**: el interior de la bañera. Solo aparatos hechos para estar ahí, IPX7.' },
        { say: '**Volumen 1**: encima de la bañera, hasta **2,25 m**. Sin mecanismos; solo aparatos fijos a MBTS de 12 V o protegidos con diferencial de 30 mA.' },
        { say: '**Volumen 2**: una franja de **0,6 m** alrededor del volumen 1. Todavía sin bases de enchufe, salvo las de afeitadora.' },
        { say: '**Volumen 3**: 2,4 m más allá. Aquí **ya se permiten bases**, protegidas con diferencial de **30 mA**.' },
        { say: 'Así que la **base C5 del baño** va en el volumen 3 o fuera de los volúmenes. Y se hace una **conexión equipotencial** de las partes metálicas.' },
        { say: 'Resumen de la tabla 1: cuanto más cerca del agua, **más IP y menos aparatos**.' },
      ],
    },
    // ------------------------------------------------------------ unifilar
    {
      layout: 'wide', title: 'El cuadro de la vivienda: esquema unifilar',
      cite: c25 + ' · ITC-BT-17 · ITC-BT-26',
      fig(F) {
        unifilar(F, {
          x0: 110, y0: 10, cw: 220, xc: 330, colH: 74, lab: 21,
          supply: 'derivación individual · 2 × 10 mm² + T',
          gens: [{ label: 'ICP', sub: 'control de potencia', step: 0, color: C.hot }, { label: 'IGA 2P 25 A', sub: 'poder de corte 4,5 kA', step: 1 }, { label: 'ID 2P 40 A · 30 mA', sub: '≥ IGA · protege los 5 circuitos', rcd: true, step: 2, color: UPC }],
          busStep: 2,
          groups: [{ step: 3, circuits: [
            { name: 'C1 · iluminación', pia: 'PIA 10 A', cable: '2 × 1,5 + T · Ø16', color: CIR.C1 },
            { name: 'C2 · tomas', pia: 'PIA 16 A', cable: '2 × 2,5 + T · Ø20', color: CIR.C2 },
            { name: 'C3 · cocina, horno', pia: 'PIA 25 A', cable: '2 × 6 + T · Ø25', color: CIR.C3 },
            { name: 'C4 · lavad., termo', pia: 'PIA 20 A', cable: '2 × 4 + T · Ø20', color: CIR.C4 },
            { name: 'C5 · baño, cocina', pia: 'PIA 16 A', cable: '2 × 2,5 + T · Ø20', color: CIR.C5 },
          ] }],
        });
        text(F.at(4), 1490, 545, 'conductores H07V-K o H07Z1-K (AS), 450/750 V, bajo tubo empotrado', { size: 17, anchor: 'end', color: C.muted });
      },
      steps: [
        'Llega la **derivación individual** y pasa por el **ICP**, la función de control de potencia.',
        'El **IGA** de 25 A: la capacidad del piso, 5 750 W.',
        'Un **diferencial** de 40 A y 30 mA: su intensidad asignada no puede ser menor que la del IGA.',
        'De la barra salen los **cinco circuitos**, cada uno con su PIA, su sección y su tubo según la tabla 1.',
        'El instalador fija en el cuadro una **placa** con su nombre, la fecha y la intensidad del IGA.',
      ],
    },
    // ------------------------------------------------------------ caída de tensión
    {
      title: 'Caída de tensión: ¿hasta dónde llega cada circuito?',
      cite: c25 + ' · 3 · ΔU ≤ 3 %',
      fig(F) {
        F.formula(0, 10, 0, 520, 'L_{máx} = \\dfrac{e\\,\\gamma\\,S}{2\\,I_n} = \\dfrac{6{,}9 \\cdot 48 \\cdot S}{2\\,I_n}', [], 110);
        const rows = [['C1', 6.9 * 48 * 1.5 / 20, CIR.C1, '1,5 · 10 A', 18], ['C2', 6.9 * 48 * 2.5 / 32, CIR.C2, '2,5 · 16 A', 16], ['C3', 6.9 * 48 * 6 / 50, CIR.C3, '6 · 25 A', 8], ['C4', 6.9 * 48 * 4 / 40, CIR.C4, '4 · 20 A', 9], ['C5', 6.9 * 48 * 2.5 / 32, CIR.C5, '2,5 · 16 A', 12]];
        const x0 = 110, sc = 14, y0 = 150;
        const ax = F.at(1);
        [0, 10, 20, 30, 40].forEach(m => { line(ax, x0 + m * sc, y0 - 12, x0 + m * sc, y0 + 5 * 74, { color: C.line2, w: 1.5 }); text(ax, x0 + m * sc, y0 + 5 * 74 + 24, m + ' m', { size: 15, anchor: 'middle', color: C.muted }); });
        rows.forEach(([c, Lm, col, t, real], i) => {
          const y = y0 + i * 74;
          text(ax, 20, y + 30, c, { size: 24, weight: 700, color: col });
          el(ax, 'rect', { x: x0, y, width: Lm * sc, height: 42, rx: 5, fill: col, opacity: 0.85 });
          text(ax, x0 + Lm * sc + 12, y + 28, nf(Lm) + ' m', { size: 20, weight: 700 });
          text(ax, x0 + Lm * sc + 96, y + 28, t, { size: 15, color: C.muted });
          const g2 = F.at(2);
          line(g2, x0 + real * sc, y - 6, x0 + real * sc, y + 48, { color: C.ink, w: 3.5 });
        });
        text(F.at(2), x0 + 18 * sc, y0 - 22, '▼ punto más alejado del piso', { size: 15, color: C.ink, anchor: 'middle' });
        const g3 = F.at(3);
        el(g3, 'rect', { x: x0, y: y0 + 5 * 74 + 50, width: 6.9 * 48 * 2.5 / 20 * sc, height: 30, rx: 5, fill: CIR.C1, opacity: 0.4 });
        text(g3, x0 + 6.9 * 48 * 2.5 / 20 * sc + 12, y0 + 5 * 74 + 72, 'C1 con 2,5 mm²: 41,4 m', { size: 18, weight: 700, color: CIR.C1 });
      },
      steps: [
        { say: 'En viviendas la caída se calcula con la **intensidad del PIA** y hasta el **punto más alejado**. Al revés: ¿qué longitud máxima admite cada circuito con el 3 %?' },
        { say: 'Con las secciones de la tabla: C1 llega a **24,8 m**, C2 y C5 a **25,9 m**, C4 a 33 m y C3 a casi 40 m.' },
        { say: 'En nuestro piso el punto más alejado de cada circuito está **por debajo**: las secciones mínimas sirven.' },
        { say: 'En una vivienda grande, con el C1 a más de 25 m, se sube a **2,5 mm²** o se parte el circuito.' },
      ],
    },
    // ------------------------------------------------------------ elevada
    {
      layout: 'wide', title: 'Y si lleva aire acondicionado: electrificación elevada',
      cite: c25 + ' · 2.3.2',
      fig(F) {
        unifilar(F, {
          x0: 110, y0: 10, cw: 180, gap: 50, xc: 290, colH: 72, lab: 20,
          supply: 'derivación individual · 2 × 16 mm² + T',
          gens: [{ label: 'ICP', sub: '', step: 0, color: C.hot }, { label: 'IGA 2P 40 A', sub: '9 200 W', step: 0 }],
          groups: [
            { rcd: 'ID 40 A · 30 mA', step: 1, circuits: [
              { name: 'C1 · iluminación', pia: '10 A', cable: '2 × 1,5 + T', color: CIR.C1 },
              { name: 'C2 · tomas', pia: '16 A', cable: '2 × 2,5 + T', color: CIR.C2 },
              { name: 'C3 · cocina', pia: '25 A', cable: '2 × 6 + T', color: CIR.C3 }] },
            { rcd: 'ID 40 A · 30 mA', step: 2, circuits: [
              { name: 'C4 · lavadora', pia: '20 A', cable: '2 × 4 + T', color: CIR.C4 },
              { name: 'C5 · baño', pia: '16 A', cable: '2 × 2,5 + T', color: CIR.C5 },
              { name: 'C9 · aire acond.', pia: '25 A', cable: '2 × 6 + T', color: CIR.C9 }] },
          ],
        });
      },
      steps: [
        'Con aire acondicionado, la vivienda pasa a **elevada**: mínimo **9 200 W**, IGA de **40 A**, y la derivación individual se recalcula.',
        'Se añade el circuito **C9**: 25 A y 6 mm², hasta 5 750 W.',
        'Ahora hay **seis circuitos**: con más de cinco hacen falta **dos diferenciales**, cada uno de **40 A**, no menos que el IGA.',
      ],
    },
  ],
};
