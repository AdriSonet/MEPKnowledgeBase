// 2 · Dimensionado de la protección contra incendios: rociadores, BIE, hidrantes y abastecimiento
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, FIRE, FIREBG, RAIN, pipe, sprinkler, bie, hydrant } from '../lib/drain.js';
import { tank, pump } from '../lib/water.js';

const en12845 = 'UNE-EN 12845 · Rociadores automáticos';
const ripci = 'RIPCI (RD 513/2017), Anexo I';

export default {
  n: 2, name: 'Dimensionado de la PCI',
  sub: 'Caudal, presión y autonomía: rociadores, BIE e hidrantes.',
  slides: [
    {
      layout: 'split', title: 'Rociadores: una densidad sobre un área',
      cite: en12845 + ' · tabla 3',
      fig(F) {
        F.table(0, 0, 0, ['Riesgo', 'mm/min', 'Área'], [
          ['RL · ligero', '2,25', '84 m²'],
          ['RO1 · ordinario', '5,0', '72 m²'],
          ['RO2', '5,0', '144 m²'],
          ['RO3', '5,0', '216 m²'],
          ['RO4', '5,0', '360 m²'],
          ['REP1–3 · extra', '7,5–12,5', '260 m²'],
        ], 520, 34);
        text(F.at(0), 0, 280, '_sistema mojado · 1 mm/min = 1 l/min por m²_', { size: 15 });
        // red en planta con el área de operación
        const g1 = F.at(1), x0 = 60, y0 = 350, s = 40;
        pipe(g1, [[x0 + 2.5 * s, y0 + 5 * s + 10], [x0 + 2.5 * s, y0 - 10]], FIRE, { w: 6 });
        for (let j = 0; j < 5; j++) {
          const y = y0 + j * s;
          pipe(g1, [[x0 + 2.5 * s, y], [x0 + 18 * s, y]], FIRE, { w: 2.4 });
          for (let i = 0; i < 8; i++) circle(g1, x0 + 4 * s + i * 2 * s, y, 5, { fill: FIRE });
        }
        text(g1, x0 + 2.5 * s, y0 + 5 * s + 34, 'alimentación', { size: 15, anchor: 'middle', color: FIRE });
        const g2 = F.at(2);
        el(g2, 'rect', { x: x0 + 13 * s, y: y0 - 18, width: 5.6 * s, height: 3.4 * s, rx: 8, fill: UPC, opacity: 0.14, stroke: UPC, 'stroke-width': 2.4, 'stroke-dasharray': '8 6' });
        text(g2, x0 + 13 * s, y0 - 30, '**área de operación**: la más desfavorable', { size: 17, color: UPC });
        F.formula(3, 560, 40, 340, 'Q = d \\cdot A', [['d', 'densidad, mm/min = l/(min·m²)'], ['A', 'área de operación, m²']], 220);
      },
      steps: [
        'La norma clasifica el local por **riesgo**: ligero, ordinario o extra. Cada clase tiene una **densidad** de agua y un **área de operación**.',
        'La red es una malla de ramales con rociadores, alimentada por un colector.',
        'Se supone que se abren todos los rociadores de un área, y se coloca en el sitio **más desfavorable**: el más lejano y más alto. Si ahí llega el agua, llega a todas partes.',
        'El caudal de diseño es la **densidad por el área**. Nada más.',
      ],
      notes: 'Ejemplos de clase de riesgo en la norma: RO1 oficinas, hoteles, restaurantes, colegios; RO2 aparcamientos, museos; RO3 grandes almacenes y centros comerciales. Un aeropuerto no aparece como tal: se clasifica por zonas (salas como RO1, comercio como RO3, equipajes RO3 o más) y suele acordarse con la propiedad o la aseguradora.',
    },
    {
      layout: 'split', title: 'Un ejemplo RO2: 12 l/s durante una hora',
      cite: en12845 + ' · tablas 3 y 19',
      fig(F) {
        F.formula(0, 0, 0, 880, 'Q = 5\\ \\tfrac{\\text{l}}{\\text{min}\\cdot\\text{m}^2}\\cdot 144\\ \\text{m}^2 = 720\\ \\text{l/min} = 12\\ \\text{l/s}', [], 100);
        F.formula(1, 0, 120, 880, 'n = \\dfrac{144\\ \\text{m}^2}{12\\ \\text{m}^2} = 12\\ \\text{rociadores}', [], 110);
        F.formula(2, 0, 250, 880, 'V = 720\\ \\text{l/min}\\cdot 60\\ \\text{min} = 43\\ \\text{m}^3 \\quad\\text{(teórico)}', [], 100);
        F.table(3, 0, 380, ['RO2 mojado', 'h ≤ 15 m', '15 < h ≤ 30 m', '30 < h ≤ 45 m'], [['Volumen mínimo de la norma', '**105 m³**', '125 m³', '140 m³']], 880, 40);
        const g4 = F.at(4);
        box(g4, 0, 500, 880, 100, { stroke: UPC, sw: 2.4 });
        text(g4, 22, 538, 'El rociador más lejano da justo la densidad mínima; **los cercanos dan más**,', { size: 18, color: C.ink2 });
        text(g4, 22, 568, 'porque les llega más presión. La tabla de la norma ya lo tiene en cuenta: **se usa la tabla**.', { size: 18, color: C.ink2 });
      },
      steps: [
        'Un local de riesgo **ordinario 2**: 5 mm/min sobre 144 m². Son **720 l/min, 12 l/s**.',
        'Con un rociador cada 12 m² (el máximo en RO), en el área caben **12 rociadores**, y cada uno debe dar al menos 60 l/min.',
        'La autonomía en riesgo ordinario es de **60 minutos**: en teoría, 43 m³.',
        'La norma pide más: **105 m³** si el rociador más alto está a menos de 15 m sobre el más bajo.',
        'La razón: en una red real no todos los rociadores descargan lo mismo. Para el depósito, **manda la tabla**.',
      ],
      notes: 'Altura h: del rociador más alto sobre el más bajo, sin contar la sala de válvulas. Para el diámetro de los tubos hay dos caminos: tablas de sistemas precalculados (diámetro de ramal según el número de rociadores alimentados, tablas 30 y 31 de la norma) o cálculo hidráulico completo, que es lo habitual hoy con software.',
    },
    {
      layout: 'split', title: 'Dónde van: 12 m² y 4 m como máximo',
      cite: en12845 + ' · tabla 19',
      fig(F) {
        const g0 = F.at(0), x0 = 40, y0 = 30, s = 40;   // 40 px por metro
        el(g0, 'rect', { x: x0, y: y0, width: 16 * s, height: 10 * s, fill: '#fff', stroke: C.ink, 'stroke-width': 2.6 });
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = x0 + (2 + i * 4) * s, y = y0 + (1.25 + j * 2.5) * s; circle(g0, x, y, 7, { fill: FIRE }); }
        text(g0, x0 + 8 * s + 40, y0 + 10 * s + 34, 'local de 16 × 10 m', { size: 16, anchor: 'middle', color: C.muted });
        const g1 = F.at(1);
        const ax = x0 + 2 * s, ay = y0 + 1.25 * s;
        line(g1, ax, ay - 22, ax + 4 * s, ay - 22, { color: UPC, w: 2.2, start: true, arrow: true });
        text(g1, ax + 2 * s, ay - 32, '**S ≤ 4,0 m**', { size: 17, anchor: 'middle', color: UPC });
        line(g1, ax + 4 * s + 22, ay, ax + 4 * s + 22, ay + 2.5 * s, { color: UPC, w: 2.2, start: true, arrow: true });
        text(g1, ax + 4 * s + 32, ay + 1.4 * s, '**D = 2,5 m**', { size: 17, color: UPC });
        el(g1, 'rect', { x: ax - 2 * s, y: ay - 1.25 * s, width: 4 * s, height: 2.5 * s, fill: UPC, opacity: 0.12 });
        text(g1, ax, ay + 1.05 * s, '10 m² ≤ 12', { size: 15, anchor: 'middle', color: UPC });
        const g2 = F.at(2);
        line(g2, x0, y0 + 10 * s + 28, ax, y0 + 10 * s + 28, { color: C.hot, w: 2.2, start: true, arrow: true });
        text(g2, x0 + s, y0 + 10 * s + 52, '≤ S/2 a la pared', { size: 15, anchor: 'middle', color: C.hot });
        F.table(3, 0, 520, ['Riesgo', 'Área máx. por rociador', 'Separación máx.'], [['RL · RO · REP', '21 · 12 · 9 m²', '4,6 · 4,0 · 3,7 m']], 880, 34);
      },
      steps: [
        'En planta, los rociadores forman una retícula regular.',
        'En riesgo ordinario, como mucho **4 m** entre rociadores y **12 m²** por rociador. Aquí, 4 × 2,5 m = **10 m²**: cumple, con 16 rociadores.',
        'A la pared, como mucho **la mitad** de la separación: el último rociador también tiene que cubrir hasta el borde.',
        'Cuanto mayor el riesgo, **más apretados**: 21 m² en ligero, 9 m² en extra.',
      ],
      notes: 'Pregunta para la clase: ¿por qué no tres filas? 10 m / 3 = 3,33 m ≤ 4 m, pero 4 × 3,33 = 13,3 m² > 12 m²: no cumple el área. La separación mínima entre rociadores es de 2 m.',
    },
    {
      layout: 'split', title: 'BIE: dos a la vez durante una hora',
      cite: ripci + ' · 5',
      fig(F) {
        F.formula(0, 0, 0, 880, 'Q = 2 \\cdot 85\\ \\text{l/min} = 170\\ \\text{l/min} = 2{,}83\\ \\text{l/s}', [], 96);
        F.formula(1, 0, 110, 880, 'V = 170\\ \\text{l/min}\\cdot 60\\ \\text{min} = 10{,}2\\ \\text{m}^3', [], 96);
        F.formula(2, 0, 220, 880, 'D \\ge \\sqrt{\\dfrac{4\\,Q}{\\pi\\,v}} = \\sqrt{\\dfrac{4\\cdot 0{,}00283}{\\pi\\cdot 3{,}5}} = 32\\ \\text{mm} \\;\\rightarrow\\; \\text{DN 50}', [], 120);
        F.formula(3, 0, 355, 880, 'p = 6{,}05\\cdot 10^{5}\\,\\dfrac{L\\,Q^{1{,}85}}{C^{1{,}85}\\,d^{4{,}87}} = 0{,}55\\ \\text{bar}', [['L', '120 m de tubería equivalente'], ['C', '120, acero · Q en l/min · d = 53 mm']], 210);
        const g4 = F.at(4);
        box(g4, 0, 580, 880, 56, { stroke: FIRE, sw: 2.4 });
        text(g4, 22, 616, 'Bomba: **4 bar** en la BIE + 0,55 de pérdidas + 0,3 de altura ≈ **5 bar** a 170 l/min', { size: 19, color: C.ink2 });
      },
      steps: [
        'La red de BIE se calcula con **las dos más desfavorables** funcionando a la vez: 2 × 85 l/min, **170 l/min**.',
        'Durante **una hora**: una reserva de **10 m³**.',
        'Con la velocidad límite de 3,5 m/s saldría un tubo de 32 mm, pero se toma **DN 50**: va a 1,3 m/s y pierde poca presión.',
        'Las pérdidas, con **Hazen-Williams**, la fórmula de la norma de rociadores: medio bar en todo el recorrido.',
        'La bomba tiene que dar **4 bar en la BIE más lejana**, más las pérdidas y la altura: unos **5 bar**.',
      ],
      notes: 'Con DN 40 (d = 42 mm) las pérdidas serían 1,8 bar y v = 2,1 m/s; con DN 32, 3,7 bar. Presión máxima en la entrada de la BIE: 9 bar.',
    },
    {
      layout: 'split', title: 'Hidrantes: el agua de los bomberos',
      cite: ripci + ' · 3',
      fig(F) {
        const g0 = F.at(0);
        hydrant(g0, 90, 200, 2.2);
        text(g0, 200, 60, '**≥ 500 l/min** por salida', { size: 22, color: FIRE });
        text(g0, 200, 96, 'al menos **60 min** de autonomía', { size: 20, color: C.ink2 });
        text(g0, 200, 130, 'uno con salida de **100 mm**, junto al acceso', { size: 20, color: C.ink2 });
        text(g0, 200, 164, 'a **5–15 m** de la fachada si es privado', { size: 20, color: C.ink2 });
        F.formula(1, 0, 250, 880, 'V = N \\cdot 0{,}5\\ \\tfrac{\\text{m}^3}{\\text{min}} \\cdot T_a', [['N', 'número de salidas que funcionan a la vez'], ['T_a', 'tiempo de autonomía, min']], 200);
        F.formula(2, 0, 470, 880, 'V = 2 \\cdot 0{,}5 \\cdot 60 = 60\\ \\text{m}^3', [], 90);
      },
      steps: [
        'El **hidrante** es para los bomberos: cada salida, al menos **500 l/min**, y la reserva para una hora como mínimo.',
        'El depósito es simplemente **salidas × caudal × tiempo**.',
        'Dos salidas durante una hora: **60 m³**. Mucho más que las BIE: el hidrante abastece a un camión.',
      ],
      notes: 'Distancia de recorrido a un hidrante: menos de 100 m en zona urbana y menos de 40 m en el resto. Presión mínima en la salida: 1 bar si solo se usa para llenar camiones en zona urbana, 5 bar en los demás casos. La tabla de simultaneidad del curso (número de salidas de 70 mm y horas según superficie y riesgo) procede de la antigua normativa de establecimientos industriales.',
    },
    {
      layout: 'text', title: 'Un solo depósito para varios sistemas',
      cite: 'Criterios del curso · UNE 23500',
      html: `
        <table class="grid itc">
          <tr><th>Sistemas que comparten abastecimiento</th><th>Caudal</th><th>Autonomía</th></tr>
          <tr data-step="0"><td><b>BIE + hidrantes</b></td><td>la suma de los dos</td><td>la de los hidrantes</td></tr>
          <tr data-step="1"><td><b>Rociadores + BIE</b></td><td>la suma de los dos</td><td>la de los rociadores</td></tr>
          <tr data-step="2"><td><b>Rociadores + BIE + hidrantes</b></td><td>según la tabla de la norma</td><td>la de los rociadores</td></tr>
        </table>
        <div class="card" data-step="3" style="margin-top:30px"><h4>La idea</h4><p>Los caudales <b>se suman</b>, porque en un incendio todo puede funcionar a la vez. El tiempo es el del sistema <b>más exigente</b>, no la suma.</p></div>`,
      steps: [
        'Si BIE e hidrantes comparten depósito: **se suman los caudales**, y la autonomía es la de los hidrantes.',
        'Con rociadores y BIE, igual: la suma, durante el tiempo de los rociadores.',
        'Con los tres, la norma da directamente el caudal total.',
        'Caudales que se suman, tiempo del más exigente.',
      ],
    },
  ],
};
