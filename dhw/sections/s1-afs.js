// 1 · Agua fría: partes, presión, caudales, simultaneidad y diámetros
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, qc, valve, tap, meter, pipe, pump, chip } from '../lib/water.js';

const hs4 = 'CTE DB HS 4';

export default {
  n: 1, name: 'Agua fría',
  sub: 'Calidad, caudal y presión en cada grifo.',
  slides: [
    {
      layout: 'split', title: 'Las partes de la instalación',
      cite: hs4 + ' · apartado 3',
      fig(F) {
        const g0 = F.at(0);
        // calle y edificio
        line(g0, 20, 560, 880, 560, { color: C.soft, w: 2 });
        el(g0, 'rect', { x: 300, y: 90, width: 540, height: 470, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
        [207, 325, 443].forEach(y => line(g0, 300, y, 840, y, { color: C.line, w: 2 }));
        text(g0, 230, 584, 'calle', { size: 17, color: C.muted });
        // red pública
        pipe(g0, [[20, 600], [260, 600]], C.cold, { w: 9 });
        text(g0, 24, 632, '**red pública**', { size: 19, color: C.cold });
        // acometida
        const g1 = F.at(1);
        pipe(g1, [[200, 600], [200, 520], [330, 520]], C.cold);
        valve(g1, 200, 562, 10, C.cold, true);
        text(g1, 120, 500, '**acometida**', { size: 19, color: C.cold });
        text(g1, 60, 524, 'llave de registro', { size: 16, color: C.muted });
        // contador
        const g2 = F.at(2);
        el(g2, 'rect', { x: 330, y: 478, width: 250, height: 70, rx: 10, fill: C.coldBg, stroke: C.cold, 'stroke-width': 1.6, 'stroke-dasharray': '6 5' });
        pipe(g2, [[330, 520], [600, 520]], C.cold);
        valve(g2, 358, 520, 9, C.cold);
        el(g2, 'rect', { x: 384, y: 510, width: 26, height: 20, fill: '#fff', stroke: C.cold, 'stroke-width': 2.2 });
        line(g2, 384, 530, 410, 510, { color: C.cold, w: 2 });
        meter(g2, 448, 520, 16, C.cold);
        el(g2, 'path', { d: 'M486,510 L504,520 L486,530 z', fill: '#fff', stroke: C.cold, 'stroke-width': 2.2 });
        line(g2, 504, 509, 504, 531, { color: C.cold, w: 2.4 });
        valve(g2, 546, 520, 9, C.cold);
        text(g2, 336, 468, '**contador general**', { size: 18, color: C.cold });
        // grupo de presión
        const g3 = F.at(3);
        el(g3, 'rect', { x: 618, y: 482, width: 60, height: 62, rx: 6, fill: C.coldBg, stroke: C.cold, 'stroke-width': 2.2 });
        text(g3, 648, 518, 'dep.', { size: 15, anchor: 'middle', color: C.cold });
        pipe(g3, [[600, 520], [618, 520]], C.cold);
        pipe(g3, [[678, 520], [760, 520]], C.cold);
        pump(g3, 722, 520, 15, C.cold);
        text(g3, 690, 474, '_grupo de presión_', { size: 16, anchor: 'middle' });
        text(g3, 690, 456, '_(si hace falta)_', { size: 15, anchor: 'middle' });
        // montante y derivaciones
        const g4 = F.at(4);
        pipe(g4, [[760, 520], [790, 520], [790, 130]], C.cold);
        text(g4, 804, 300, '**montante**', { size: 18, color: C.cold });
        [150, 268, 386].forEach((y, k) => {
          const g = F.at(5);
          pipe(g, [[790, y], [380, y]], C.cold, { w: 3 });
          valve(g, 752, y, 8, C.cold);
          [640, 540, 440].forEach(x => { pipe(g, [[x, y], [x, y + 22]], C.cold, { w: 2.4 }); circle(g, x, y + 28, 5, { fill: C.cold }); });
          if (!k) { text(g, 380, y - 12, '**derivación** de planta, con su llave de corte', { size: 16, color: C.cold }); text(g, 420, y + 56, '_aparatos_', { size: 16 }); }
        });
      },
      steps: [
        'Todo empieza en la **red pública**, que es de la compañía.',
        'La **acometida** enlaza la red con el edificio. Tiene una llave de registro en la vía pública.',
        'En el **armario del contador** van, en este orden: llave de corte, **filtro**, contador, grifo de prueba, válvula **antirretorno** y llave de salida.',
        'Si la red no da presión o caudal suficiente, se intercala un **depósito auxiliar y un grupo de presión**. No es obligatorio: depende de la red.',
        'El **montante** sube el agua a cada planta.',
        'Y de él salen las **derivaciones**, cada una con su llave, hasta cada aparato.',
      ],
    },
    {
      layout: 'split', title: 'Lo que hay que garantizar: calidad, caudal y presión',
      cite: hs4 + ' · apartado 2.1.3',
      fig(F) {
        const g0 = F.at(0);
        const x = 140, top = 60, bot = 560, P = p => bot - p / 7 * (bot - top);
        // barra de presiones 0..7 bar
        el(g0, 'rect', { x, y: top, width: 90, height: bot - top, rx: 8, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 });
        for (let p = 0; p <= 7; p++) { line(g0, x - 10, P(p), x, P(p), { color: C.ink2, w: 2 }); text(g0, x - 18, P(p) + 6, String(p), { size: 18, anchor: 'end', color: C.ink2 }); }
        text(g0, x + 45, top - 18, 'bar', { size: 18, anchor: 'middle', color: C.muted });
        const g1 = F.at(1);
        el(g1, 'rect', { x: x + 3, y: P(5), width: 84, height: P(1) - P(5), fill: C.greenBg });
        line(g1, x, P(1), x + 300, P(1), { color: C.green, w: 2.6 });
        text(g1, x + 110, P(1) - 10, '**1 bar** · mínimo en grifos comunes', { size: 20, color: C.green });
        line(g1, x, P(1.5), x + 300, P(1.5), { color: C.green, w: 2, dash: '7 6' });
        text(g1, x + 110, P(1.5) - 10, '**1,5 bar** · fluxores y calentadores', { size: 20, color: C.green });
        const g2 = F.at(2);
        el(g2, 'rect', { x: x + 3, y: P(7) + 3, width: 84, height: P(5) - P(7) - 3, fill: C.hotBg });
        line(g2, x, P(5), x + 300, P(5), { color: C.hot, w: 2.6 });
        text(g2, x + 110, P(5) - 10, '**5 bar** · máximo en cualquier punto', { size: 20, color: C.hot });
        text(g2, x + 110, P(6) + 6, '→ válvula reductora de presión', { size: 19, color: C.hot });
        const g3 = F.at(3);
        el(g3, 'rect', { x: x + 3, y: P(1), width: 84, height: bot - P(1) - 3, fill: C.coldBg });
        text(g3, x + 110, P(0.45) + 6, '→ grupo de presión', { size: 19, color: C.cold });
        const g4 = F.at(4);
        box(g4, 490, 516, 400, 120, { stroke: UPC, sw: 2.4 });
        text(g4, 510, 552, '**Depósito de reserva**, solo si:', { size: 19, color: UPC });
        text(g4, 510, 580, 'el suministro no es continuo, o la punta\nsupera lo que da la red. Entonces: 24 a 48 h\nde consumo y un 20 % de margen.', { size: 16.5, color: C.ink2 });
      },
      steps: [
        'Una red de agua tiene que entregar tres cosas: **calidad** (que no se deteriore en las tuberías), **caudal** y **presión**.',
        'El HS 4 fija la presión **mínima** en el punto de consumo: 1 bar en grifos comunes y 1,5 bar en fluxores y calentadores.',
        'Y también la **máxima**: 5 bar. Por encima hay que reducirla, porque castiga la grifería y hace ruido.',
        'Por debajo de 1 bar en el grifo más desfavorable (el más alto y más lejano) hace falta un **grupo de presión**.',
        'El **depósito de reserva** no es obligatorio. Se pone cuando hay que asegurar el servicio; un aeropuerto suele necesitarlo.',
      ],
    },
    {
      layout: 'text', title: 'Paso 1 · Qué caudal pide cada aparato',
      cite: hs4 + ' · tabla 2.1',
      html: `
        <table class="grid itc" style="width:74%">
          <tr><th>Aparato</th><th>Agua fría (l/s)</th><th>ACS (l/s)</th></tr>
          <tr><td>Lavabo</td><td>0,10</td><td>0,065</td></tr>
          <tr><td>Ducha</td><td>0,20</td><td>0,10</td></tr>
          <tr><td>Inodoro con cisterna</td><td>0,10</td><td>–</td></tr>
          <tr data-step="1"><td>Inodoro con fluxor</td><td><b>1,25</b></td><td>–</td></tr>
          <tr data-step="1"><td>Urinario con grifo temporizado</td><td>0,15</td><td>–</td></tr>
          <tr data-step="2"><td>Fregadero no doméstico</td><td>0,30</td><td>0,20</td></tr>
          <tr data-step="2"><td>Lavavajillas industrial (20 servicios)</td><td>0,25</td><td>0,20</td></tr>
        </table>`,
      steps: [
        'El HS 4 da el **caudal instantáneo mínimo** de cada aparato, en agua fría y en caliente. Es el dato de partida.',
        'En baños públicos el **fluxor** manda: pide doce veces más que una cisterna, aunque durante pocos segundos.',
        'En una cafetería, el ACS se va en **fregaderos y lavavajillas**: 0,20 l/s cada uno.',
      ],
    },
    {
      layout: 'split', title: 'Paso 2 · No todos a la vez: el caudal simultáneo',
      cite: 'UNE 149201 · Guía técnica IDAE de ACS central, tabla 02',
      fig(F) {
        const g0 = F.at(0);
        const X = q => 90 + q / 20 * 450, Y = q => 560 - q / 4 * 400;
        line(g0, 90, 560, 566, 560, { color: C.ink, w: 2.2, arrow: true });
        line(g0, 90, 560, 90, 140, { color: C.ink, w: 2.2, arrow: true });
        for (let q = 0; q <= 20; q += 5) { line(g0, X(q), 560, X(q), 568, { color: C.ink, w: 2 }); text(g0, X(q), 590, String(q), { size: 17, anchor: 'middle', color: C.ink2 }); }
        for (let q = 0; q <= 4; q++) { line(g0, 82, Y(q), 90, Y(q), { color: C.ink, w: 2 }); text(g0, 74, Y(q) + 6, String(q), { size: 17, anchor: 'end', color: C.ink2 }); if (q) line(g0, 90, Y(q), 545, Y(q), { color: C.line2, w: 1.4 }); }
        text(g0, 320, 624, 'suma de todos los aparatos, Q_{T} (l/s)', { size: 18, anchor: 'middle', color: C.muted });
        text(g0, 96, 128, 'caudal de cálculo, Q_{c} (l/s)', { size: 18, color: C.muted });
        const g1 = F.at(1);
        line(g1, X(0), Y(0), X(4), Y(4), { color: C.soft, w: 3, dash: '8 7' });
        text(g1, X(4) + 12, Y(4) + 14, 'todos abiertos:\nQ_{c} = Q_{T}', { size: 17, color: C.muted });
        const g2 = F.at(2);
        const pts = []; for (let q = 0.2; q <= 20.01; q += 0.2) pts.push([X(q), Y(qc(q))]);
        path(g2, 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L'), { color: UPC, w: 4.5, draw: true });
        text(g2, X(14), Y(qc(14)) + 74, '**oficinas, estaciones, aeropuertos**', { size: 18, color: UPC, anchor: 'middle' });
        F.formula(2, 570, 6, 330, 'Q_c = A \\cdot Q_T^{\\,B} + C', [
          ['Q_c', 'caudal de cálculo, l/s'],
          ['Q_T', 'suma de los aparatos, l/s'],
          ['A,\\,C', 'escalan y desplazan la curva'],
          ['B', 'exponente < 1: aplana la curva'],
        ], 330);
        const g3 = F.at(3);
        const q0 = 2.5, c0 = qc(q0);
        line(g3, X(q0), 560, X(q0), Y(c0), { color: C.hot, w: 2.2, dash: '6 5' });
        line(g3, X(q0), Y(c0), 90, Y(c0), { color: C.hot, w: 2.2, dash: '6 5' });
        circle(g3, X(q0), Y(c0), 7, { fill: C.hot });
        text(g3, X(q0) + 14, Y(c0) + 34, '**2,5 l/s instalados → 0,89 l/s**', { size: 19, color: C.hot });
        F.table(4, 590, 352, ['$Q_T$ (l/s)', 'A', 'B', 'C'], [['≤ 20', '0,682', '0,45', '−0,14'], ['> 20', '0,40', '0,54', '0,48']], 300, 36);
        text(F.at(4), 594, 492, '_coeficientes para oficinas,_\n_estaciones y aeropuertos,_\n_con aparatos de menos de 0,5 l/s_', { size: 15.5 });
      },
      steps: [
        'Sumando los caudales de todos los aparatos sale el **caudal instalado**. Pero dimensionar con él sería tirar el dinero.',
        'Esa sería la recta: todos los grifos abiertos a la vez. **No ocurre nunca.**',
        'La norma UNE 149201 da el **caudal simultáneo** con una curva: cuantos más aparatos, menor es la fracción que coincide.',
        'Ejemplo: con **2,5 l/s instalados** en una terminal, $Q_c = 0{,}682 \\cdot 2{,}5^{\\,0{,}45} - 0{,}14 =$ **0,89 l/s**: algo más de un tercio.',
        'A, B y C no tienen sentido físico: son **coeficientes de ajuste** a medidas de consumo real. Cambian con el **tipo de edificio** y con $Q_T$: viviendas, hoteles, hospitales, escuelas… y aeropuertos.',
      ],
    },
    {
      layout: 'split', title: 'Paso 3 · El diámetro sale de la velocidad',
      cite: hs4 + ' · apartado 4.2',
      fig(F) {
        F.formula(0, 30, 10, 500, 'D = \\sqrt{\\dfrac{4\\,Q_c}{\\pi\\,v}}', [['Q_c', 'caudal simultáneo del tramo, m³/s'], ['v', 'velocidad de diseño, m/s']], 230);
        F.table(1, 30, 250, ['Tubería', 'v mínima', 'v máxima', 'de diseño'], [
          ['Metálica', '0,5 m/s', '2,0 m/s', '**≈ 1,5 m/s**'],
          ['Termoplástica y multicapa', '0,5 m/s', '3,5 m/s', '**≈ 2 m/s**'],
        ], 620, 40);
        const g2 = F.at(2);
        // tubería en sección
        el(g2, 'rect', { x: 40, y: 430, width: 480, height: 76, fill: C.coldBg, stroke: C.cold, 'stroke-width': 3 });
        for (let i = 0; i < 4; i++) line(g2, 70 + i * 110, 468, 140 + i * 110, 468, { color: C.cold, w: 3, arrow: true });
        text(g2, 40, 418, '0,89 l/s a 1,5 m/s → **D = 27,5 mm**', { size: 21, color: C.ink });
        text(g2, 40, 540, 'se toma el diámetro comercial superior:\n**cobre 35 × 1** (33 mm interior), v = 1,04 m/s', { size: 18, color: C.ink2, lh: 1.4 });
        const g3 = F.at(3);
        box(g3, 560, 400, 320, 170, { stroke: UPC, sw: 2.4 });
        text(g3, 578, 434, '**Y comprobar la presión**', { size: 20, color: UPC });
        text(g3, 578, 466, 'presión en el origen\n− altura (0,1 bar por metro)\n− pérdidas en tubos y accesorios\n**≥ 1 bar** en el último grifo', { size: 17.5, color: C.ink2, lh: 1.35 });
      },
      steps: [
        'Con el caudal simultáneo de cada tramo, el diámetro sale de fijar una **velocidad**.',
        'El HS 4 acota la velocidad: muy lenta, sedimenta; muy rápida, **ruido, erosión y pérdida de carga**.',
        'Ejemplo: 0,89 l/s a 1,5 m/s piden 27,5 mm. Se elige el **diámetro comercial** inmediatamente superior.',
        'Y con los diámetros elegidos se calcula la pérdida de carga hasta el **grifo más desfavorable**. Si no queda 1 bar, se sube el diámetro o se pone grupo de presión.',
      ],
    },
    {
      layout: 'text', title: 'Materiales y aislamiento',
      cite: hs4 + ' · RITE IT 1.2.4.2',
      html: `
        <table class="grid itc">
          <tr><th>Material</th><th>Dónde se usa</th><th>A tener en cuenta</th></tr>
          <tr><td><b>Cobre</b></td><td>interior, vista o empotrada, diámetros pequeños</td><td>par galvánico con otros metales</td></tr>
          <tr><td><b>Acero inoxidable</b></td><td>vista, salas de máquinas, ACS</td><td>caro; muy resistente y limpio</td></tr>
          <tr data-step="1"><td><b>Polietileno (PE, PE-X)</b></td><td>acometidas, enterrada y empotrada</td><td>dilata mucho; no al sol</td></tr>
          <tr data-step="1"><td><b>Polipropileno (PP-R)</b></td><td>montantes y distribución, AFS y ACS</td><td>unión por termofusión</td></tr>
          <tr data-step="1"><td><b>Multicapa (PE-X/Al/PE-X)</b></td><td>derivaciones interiores</td><td>dilata como el cobre; barrera de oxígeno</td></tr>
          <tr data-step="2"><td><b>Acero galvanizado</b></td><td>solo agua fría, diámetros grandes</td><td>no con ACS: por encima de 60 °C se corroe</td></tr>
        </table>
        <p class="fnote" data-step="3"><b>Aislamiento.</b> Agua fría: para que no condense ni se caliente por encima de 20 °C. ACS y retorno: para no perder calor; el espesor mínimo lo da el RITE según diámetro y temperatura.</p>`,
      steps: [
        'Los **metales** dan rigidez y aguantan temperatura: cobre en diámetros pequeños, inoxidable donde se ve o donde importa la higiene.',
        'Los **plásticos** son hoy lo habitual: ligeros, sin corrosión y con poca pérdida de carga. Ojo a la dilatación.',
        'El **galvanizado** no sirve para ACS: a la temperatura que exige la legionela, pierde la protección.',
        'Y todo va **aislado**: el agua fría para que siga fría y el ACS para que siga caliente. Las dos cosas previenen la legionela.',
      ],
    },
  ],
};
