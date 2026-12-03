// 4 · El caso: ACS de la terminal del Practicum (baños públicos y cafeterías), Zaragoza
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, RET, tank, pump, valve, tap, pipe, chip } from '../lib/water.js';
import { plan } from './s0-intro.js';

const guia = 'Guía técnica IDAE · Agua caliente sanitaria central';

export default {
  n: 4, name: 'El caso: la terminal',
  sub: 'Baños públicos y cafeterías, en Zaragoza.',
  slides: [
    {
      layout: 'text', title: 'Demanda: de los metros a los litros',
      cite: 'CTE DB SI 3, tabla 2.1 · DB HE 4, Anejo F',
      html: `
        <table class="grid itc">
          <tr><th>Zona</th><th>Superficie</th><th>Ocupación (DB SI 3)</th><th>Personas</th><th>Demanda unitaria (HE 4)</th><th>Litros al día a 60 °C</th></tr>
          <tr><td><b>Baños públicos</b></td><td>2 × 100 = 200 m²</td><td>3 m²/persona</td><td>67</td><td data-step="1">2 l · como oficinas</td><td data-step="1"><b>134</b></td></tr>
          <tr><td><b>Cafeterías</b></td><td>80 + 200 = 280 m²</td><td>1,5 m²/persona</td><td>187</td><td data-step="2">8 l · como restaurante</td><td data-step="2"><b>1 496</b></td></tr>
          <tr data-step="3"><td><b>Total</b></td><td></td><td></td><td>254</td><td></td><td><b>1 630 l/día</b></td></tr>
        </table>
        <div class="cols" style="grid-template-columns:1fr 1fr; gap:26px; margin-top:26px" data-step="4">
          <div class="card"><h4>Energía en enero</h4><p>1 630 l × (60 − 8) °C × 1,16 = <b>98 kWh al día</b></p></div>
          <div class="card"><h4>Hipótesis, no datos</h4><p class="muted">El HE 4 no tiene fila para una terminal. Asimilar los baños a oficinas y las cafeterías a restaurante es una decisión de proyecto: hay que escribirla y defenderla.</p></div>
        </div>`,
      steps: [
        'Con la superficie y la densidad del **DB SI 3** salen las personas: 67 en los baños y 187 en las cafeterías.',
        'En los baños solo hay lavabos: se asimilan a **oficinas**, 2 l por persona.',
        'Las cafeterías de una terminal dan comidas: se toman como **restaurante**, 8 l por persona. El lado seguro.',
        'En total, **1 630 litros al día a 60 °C**. Casi todo, de las cafeterías.',
        'Con el agua de red de Zaragoza en enero, 8 °C, son **98 kWh al día**. Y la hipótesis se deja por escrito.',
      ],
    },
    {
      layout: 'split', title: 'Caudales: ¿y si fuera instantánea?',
      cite: 'CTE DB HS 4, tabla 2.1 · UNE 149201',
      fig(F) {
        F.table(0, 20, 0, ['Aparatos con ACS', 'n', 'l/s', 'Total'], [
          ['Lavabos (2 núcleos × 10)', '20', '0,065', '1,30 l/s'],
          ['Fregaderos no domésticos', '4', '0,20', '0,80 l/s'],
          ['Lavavajillas industriales', '2', '0,20', '0,40 l/s'],
          ['**Caudal instalado,** $Q_T$', '', '', '**2,50 l/s**'],
        ], 620, 40);
        F.formula(1, 20, 230, 620, 'Q_c = 0{,}682\\cdot 2{,}50^{\\,0{,}45} - 0{,}14 = 0{,}89\\ \\text{l/s}', [], 100);
        F.formula(2, 20, 340, 760, 'P = 0{,}89\\cdot 3\\,600\\cdot(50-8)\\cdot 1{,}16 = 156\\ \\text{kW}', [], 100);
        const g3 = F.at(3);
        box(g3, 20, 480, 860, 110, { stroke: C.hot, sw: 2.4 });
        text(g3, 44, 522, '**156 kW** para dar **98 kWh al día**', { size: 26, color: C.hot });
        text(g3, 44, 558, 'el generador trabajaría a plena potencia menos de 40 minutos al día', { size: 18, color: C.ink2 });
      },
      steps: [
        'Hipótesis de aparatos: diez lavabos por núcleo, y en cada cafetería dos fregaderos y un lavavajillas. **2,5 l/s instalados.**',
        'Con los coeficientes de aeropuertos, el caudal simultáneo es **0,89 l/s**.',
        'Producir eso al instante, de 8 a 50 °C, pide **156 kW**.',
        'Es desproporcionado para la energía que se consume. **Hay que acumular.**',
      ],
    },
    {
      layout: 'split', title: 'Con acumulación: 500 litros y 29 kW',
      cite: guia + ' · 6.4',
      fig(F) {
        const g0 = F.at(0);
        text(g0, 20, 30, 'Hora punta: 50 % de 1 630 l = **815 l**', { size: 22 });
        F.table(1, 20, 60, ['Depósito', '% de la punta', 'Potencia', 'Recuperación', ''], [
          ['250 l', '31 %', '47 kW', '26 min', ''],
          ['**500 l**', '**61 %**', '**29 kW**', '**83 min**', '**← elegido**'],
          ['800 l', '98 %', '7 kW', '9 h', 'no vale'],
        ], 860, 40);
        F.formula(2, 20, 240, 860, 'P = \\dfrac{[\\,815\\,(60-8) - 500\\,(60-8)\\cdot 0{,}91\\,]\\cdot 1{,}16}{0{,}75} = 29\\ \\text{kW}', [], 110);
        const g3 = F.at(3);
        const base = 600, sc = 1.25;
        el(g3, 'rect', { x: 60, y: base - 156 * sc, width: 120, height: 156 * sc, fill: C.hotBg, stroke: C.hot, 'stroke-width': 2.4 });
        text(g3, 120, base - 156 * sc - 10, '**156 kW**', { size: 20, anchor: 'middle', color: C.hot });
        text(g3, 120, base + 24, 'instantánea', { size: 17, anchor: 'middle', color: C.ink2 });
        el(g3, 'rect', { x: 250, y: base - 29 * sc, width: 120, height: 29 * sc, fill: C.coldBg, stroke: UPC, 'stroke-width': 2.4 });
        text(g3, 310, base - 29 * sc - 10, '**29 kW**', { size: 20, anchor: 'middle', color: UPC });
        text(g3, 310, base + 24, 'con 500 l', { size: 17, anchor: 'middle', color: C.ink2 });
        tank(g3, 470, 400, 90, 200, { label: '500 l', sub: '60 °C', size: 18 });
        text(g3, 580, 470, 'Ø 700 × 1 400 mm\nH/D = 2 → F_{uso} = 0,91\nη = 0,75', { size: 17, color: C.ink2, lh: 1.4 });
      },
      steps: [
        'La hora punta, con la regla del 50 %: **815 litros** a 60 °C.',
        'Tres depósitos posibles. El de 800 l casi no necesita potencia, pero **tardaría nueve horas** en recuperarse: no vale.',
        'El 50 % de la punta serían 408 l: se toma el comercial, **500 l**. El balance da **29 kW** y se recupera en 83 minutos.',
        'De 156 a 29 kW: **cinco veces menos potencia** a cambio de medio metro cúbico de agua.',
      ],
    },
    {
      layout: 'split', title: 'La parte renovable: 60 % como mínimo',
      cite: 'CTE DB HE 4 (2019)',
      fig(F) {
        const g0 = F.at(0);
        box(g0, 20, 20, 860, 96, { stroke: UPC, sw: 2.4 });
        text(g0, 40, 58, 'HE 4: **70 %** de la energía anual del ACS, de origen renovable', { size: 21, color: UPC });
        text(g0, 40, 90, '**60 %** si la demanda es menor de 5 000 l/día  →  la terminal: 1 630 l/día → **60 %**', { size: 19, color: C.ink2 });
        const g1 = F.at(1);
        // bomba de calor: 1 eléctrico + 2 ambiente = 3 calor
        box(g1, 340, 220, 220, 150, { stroke: C.ink, sw: 2.6, label: 'Bomba de calor', sub: 'aerotermia', size: 22 });
        line(g1, 150, 250, 326, 278, { color: C.sens, w: 5, arrow: true });
        text(g1, 40, 236, '**1** · electricidad', { size: 21, color: C.sens });
        line(g1, 150, 400, 326, 334, { color: C.green, w: 8, arrow: true });
        text(g1, 40, 436, '**2** · calor del aire exterior', { size: 21, color: C.green });
        text(g1, 40, 462, '_renovable_', { size: 17 });
        line(g1, 566, 295, 800, 295, { color: C.hot, w: 11, arrow: true });
        text(g1, 600, 256, '**3** · calor al ACS', { size: 21, color: C.hot });
        F.formula(2, 400, 400, 480, '1 - \\dfrac{1}{SCOP} = 1 - \\dfrac{1}{3} = 67\\ \\%', [], 110);
        text(F.at(2), 640, 392, 'fracción renovable del calor', { size: 17, anchor: 'middle', color: C.muted });
        const g3 = F.at(3);
        box(g3, 20, 520, 860, 96, { stroke: C.green, sw: 2.4 });
        text(g3, 40, 556, '**Dos condiciones**', { size: 20, color: C.green });
        text(g3, 40, 586, 'SCOP en ACS ≥ 2,5 para que cuente como renovable · y debe producir a **60 °C** con el aire a −3 °C', { size: 17.5, color: C.ink2 });
      },
      steps: [
        'El HE 4 exige que la mayor parte de la energía del ACS sea **renovable**: 70 %, o 60 % en demandas pequeñas como esta.',
        'Una **bomba de calor** toma dos partes de calor del aire por cada parte de electricidad.',
        'Con un rendimiento estacional de 3, el **67 %** del calor es renovable: cumple sin paneles solares térmicos.',
        'Pero no vale cualquiera: tiene que acreditar su **SCOP en ACS** y ser capaz de llegar a 60 °C en invierno. La terminal, además, tiene fotovoltaica en cubierta.',
      ],
      notes: 'Alternativa clásica: captadores solares térmicos con apoyo convencional. Exige acumulación solar, disipación en verano y más mantenimiento.',
    },
    {
      layout: 'split', title: 'El retorno: 500 l/h… y una sorpresa',
      cite: 'CTE DB HS 4 · 4.4 · ' + guia + ', 6.7',
      fig(F) {
        const g0 = F.at(0), s = 7.6, x0 = 40, y0 = 20;
        plan(g0, x0, y0, s, { labels: false });
        const P = (x, y) => [x0 + x * s, y0 + y * s];
        el(g0, 'rect', { x: x0 + 40 * s, y: y0 + 33 * s, width: 7 * s, height: 6 * s, fill: UPC });
        text(g0, x0 + 48 * s, y0 + 40.6 * s, 'sala técnica', { size: 15, color: UPC });
        const g1 = F.at(1);
        pipe(g1, [P(47, 35), P(60, 35), P(60, 27)], C.hot);
        pipe(g1, [P(60, 35), P(70, 35), P(70, 32)], C.hot);
        pipe(g1, [P(60, 27), P(60, 18), P(70, 18), P(70, 14)], C.hot);
        pipe(g1, [P(40, 35), P(10, 35), P(10, 14)], C.hot);
        text(g1, x0 + 27 * s, y0 + 22.6 * s, 'ida ≈ 120 m, con su retorno en paralelo', { size: 17, anchor: 'middle', color: C.hot });
        F.table(2, 20, 360, ['Condición del HS 4', 'Caudal'], [
          ['Pérdidas de la ida: 120 m × 10 W/m ÷ (3 °C × 1,16)', '345 l/h'],
          ['10 % del caudal simultáneo (0,89 l/s)', '320 l/h'],
          ['250 l/h por columna × 2 ramales', '**500 l/h**'],
        ], 600, 38);
        const g3 = F.at(3);
        box(g3, 640, 360, 250, 164, { stroke: RET, sw: 2.4 });
        text(g3, 656, 394, '**Pérdidas del anillo**', { size: 19, color: RET });
        text(g3, 656, 424, '240 m × 10 W/m\n= 2,4 kW × 24 h\n= **58 kWh al día**', { size: 18, color: C.ink2, lh: 1.35 });
        const g4 = F.at(4);
        box(g4, 20, 540, 870, 76, { stroke: C.hot, sw: 2.4 });
        text(g4, 40, 572, 'La demanda eran **98 kWh al día**: el anillo añade un **60 %**', { size: 21, color: C.hot });
        text(g4, 40, 600, 'aislar más, acercar la producción al consumo o producir en dos puntos', { size: 17, color: C.ink2 });
      },
      steps: [
        'Los consumos están en los dos extremos de la terminal. Con la sala técnica en el centro, hay unos **120 m de ida**.',
        'Más de 15 m: **retorno obligatorio**, en paralelo con la ida.',
        'El caudal de recirculación es el mayor de tres condiciones. Aquí manda el mínimo por columna: **500 l/h**.',
        'El anillo, ida y retorno, pierde del orden de **2,4 kW de forma continua**. Es una estimación con 10 W por metro de tubería aislada.',
        'Al día son 58 kWh, **más de la mitad de la demanda**. En un edificio extenso con poco consumo, el trazado importa tanto como el generador.',
      ],
    },
    {
      layout: 'wide', title: 'El esquema de la instalación',
      fig(F) {
        const g0 = F.at(0);
        box(g0, 30, 276, 200, 160, { stroke: C.ink, sw: 2.6, label: 'Bomba de calor', sub: '≈ 30 kW · SCOP ≥ 2,5', size: 22 });
        const g1 = F.at(1);
        tank(g1, 360, 130, 150, 300, {});
        text(g1, 435, 200, '500 l', { size: 24, weight: 700, anchor: 'middle' });
        text(g1, 435, 226, '60 °C', { size: 18, anchor: 'middle', color: C.ink2 });
        pipe(g1, [[230, 320], [360, 320]], C.hot, { arrow: true });
        pipe(g1, [[360, 392], [230, 392]], C.sens, { arrow: true });
        pump(g1, 296, 392, 14, C.sens, 180);
        path(g1, 'M372,320 h60 q22,12 0,24 h-36 q-22,12 0,24 h36 q22,12 0,24 h-60', { color: C.hot, w: 3 });
        text(g1, 435, 458, 'interacumulador', { size: 17, anchor: 'middle', color: C.ink2 });
        pipe(g1, [[435, 540], [435, 430]], C.cold, { arrow: true });
        text(g1, 450, 530, 'agua fría de red · 8 °C', { size: 17, color: C.cold });
        const g2 = F.at(2);
        pipe(g2, [[435, 130], [435, 70], [1400, 70]], C.hot);
        chip(g2, 560, 46, '≥ 50 °C', C.hot, 16);
        const zone = (g, x, a, b, col) => {
          box(g, x, 150, 250, 110, { stroke: col, sw: 2.4 });
          text(g, x + 125, 196, a, { size: 22, weight: 700, anchor: 'middle', color: col });
          text(g, x + 125, 228, b, { size: 16.5, anchor: 'middle', color: C.ink2 });
          pipe(g, [[x + 125, 70], [x + 125, 150]], C.hot, { w: 3, arrow: true });
        };
        zone(g2, 640, 'Baños públicos', '20 lavabos · grifo termostático', '#9a5a14');
        zone(g2, 1000, 'Cafeterías', '4 fregaderos · 2 lavavajillas', '#6d3f82');
        const g3 = F.at(3);
        pipe(g3, [[1400, 70], [1440, 70], [1440, 340], [510, 340]], RET, { dash: '10 7', arrow: true });
        pump(g3, 900, 340, 15, RET, 180);
        text(g3, 1150, 326, '**retorno** · 500 l/h · ≥ 50 °C a la llegada', { size: 18, anchor: 'middle', color: RET });
        const g4 = F.at(4);
        F.table(4, 620, 376, ['Elemento', 'Dato para elegir modelo'], [
          ['Bomba de calor', '≥ 29 kW con agua a 60 °C y aire a −3 °C'],
          ['Interacumulador', '500 l · inoxidable · boca de limpieza · 70 °C'],
          ['Bomba de retorno', '0,5 m³/h · cuerpo de bronce o inoxidable'],
        ], 840, 34);
      },
      steps: [
        'La producción: una **bomba de calor aerotérmica** de unos 30 kW.',
        'Calienta un **interacumulador de 500 l** a 60 °C. El agua fría entra por abajo.',
        'La distribución sale a más de 50 °C hacia los **baños** y las **cafeterías**. En los lavabos, grifería termostática.',
        'El **retorno** cierra el anillo: 500 l/h y, como mínimo, 50 °C al volver al depósito.',
        'Con estos tres datos se va al catálogo. El ejercicio pide un **modelo real** de cada elemento: se elige el primero que los cumple.',
      ],
    },
  ],
};
