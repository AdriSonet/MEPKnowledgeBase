// 4 · Dimensionado del saneamiento: unidades de descarga, simultaneidad, residuales y pluviales
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, WASTE, RAIN, pipe } from '../lib/drain.js';

const hs5 = 'CTE DB HS 5';

export default {
  n: 4, name: 'Dimensionado del saneamiento',
  sub: 'Unidades de descarga para las residuales, superficie de cubierta para las pluviales.',
  slides: [
    {
      layout: 'split', title: 'Unidades de descarga: cuánto vierte cada aparato',
      cite: hs5 + ' · tabla 4.1',
      fig(F) {
        F.table(0, 0, 0, ['Aparato · uso público', 'UD', 'Ø mín. sifón y derivación'], [
          ['Lavabo', '2', '40 mm'],
          ['Urinario suspendido', '2', '40 mm'],
          ['Ducha', '3', '50 mm'],
          ['Sumidero sifónico', '3', '50 mm'],
          ['Inodoro con cisterna', '5', '100 mm'],
          ['Fregadero de cocina', '6', '50 mm'],
          ['Lavavajillas', '6', '50 mm'],
          ['Inodoro con fluxómetro', '10', '100 mm'],
        ], 880, 40);
        const g1 = F.at(1);
        box(g1, 0, 400, 430, 110, { stroke: UPC, sw: 2.4 });
        text(g1, 20, 438, '**1 UD** = un lavabo de vivienda', { size: 19, color: UPC });
        text(g1, 20, 470, 'el resto, en proporción a cuánta agua\nvierte y con qué frecuencia', { size: 16, color: C.ink2 });
        const g2 = F.at(2);
        box(g2, 450, 400, 430, 110, { stroke: WASTE, sw: 2.4 });
        text(g2, 470, 438, '**Uso público ≈ el doble**', { size: 19, color: WASTE });
        text(g2, 470, 470, 'un lavabo de vivienda vale 1;\nel de un aeropuerto, 2: se usa sin parar', { size: 16, color: C.ink2 });
      },
      steps: [
        'Las residuales no se dimensionan con litros por segundo sino con **unidades de descarga**, UD: un número por aparato que ya incluye cuánta agua vierte y con qué frecuencia.',
        'La referencia es el **lavabo de una vivienda**: 1 UD. Un inodoro con fluxómetro de uso público vale 10.',
        'En **uso público** los valores casi se doblan: el mismo lavabo se usa mucho más a menudo.',
      ],
      notes: 'Para aparatos que no están en la tabla 4.1, la tabla 4.2 asigna UD por diámetro del desagüe: 32 mm → 1, 40 → 2, 50 → 3, 60 → 4, 80 → 5, 100 → 6. Los diámetros de la tabla 4.1 valen para derivaciones individuales de hasta 1,5 m.',
    },
    {
      layout: 'split', title: 'Por qué no se suman caudales: la simultaneidad',
      cite: 'UNE-EN 12056-2 · tabla 3',
      fig(F) {
        const x0 = 90, y0 = 520, W = 760, H = 440, mx = 400, my = 40;
        const X = v => x0 + v / mx * W, Y = q => y0 - q / my * H;
        const g0 = F.at(0);
        line(g0, x0, y0, x0 + W + 10, y0, { color: C.ink2, w: 2 });
        line(g0, x0, y0, x0, y0 - H - 10, { color: C.ink2, w: 2 });
        for (let v = 0; v <= 400; v += 100) { text(g0, X(v), y0 + 26, String(v), { size: 15, anchor: 'middle', color: C.muted }); }
        for (let q = 0; q <= 40; q += 10) { text(g0, x0 - 12, Y(q) + 5, String(q), { size: 15, anchor: 'end', color: C.muted }); line(g0, x0, Y(q), x0 + W, Y(q), { color: C.line2, w: 1 }); }
        text(g0, x0 + W, y0 + 56, 'ΣDU, unidades de descarga instaladas', { size: 16, anchor: 'end', color: C.ink2 });
        text(g0, x0 - 60, y0 - H - 24, 'caudal, l/s', { size: 16, color: C.ink2 });
        const g1 = F.at(1);
        path(g1, `M${X(0)},${Y(0)} L${X(67)},${Y(40)}`, { color: C.hot, w: 3, dash: '8 6' });
        text(g1, X(70), Y(38), 'si todo vertiera a la vez\n(0,6 l/s por DU)', { size: 15, color: C.hot });
        const curve = (K, col, lab, i) => {
          const g = F.at(i);
          const pts = []; for (let v = 0; v <= 400; v += 5) pts.push([X(v), Y(K * Math.sqrt(v))]);
          path(g, 'M' + pts.map(p => p.join(',')).join(' L'), { color: col, w: 4, draw: true });
          text(g, X(400) + 8, Y(K * 20) + 5, lab, { size: 15, color: col });
        };
        curve(0.5, C.green, 'K = 0,5', 2);
        curve(0.7, UPC, 'K = 0,7', 2);
        curve(1.0, WASTE, 'K = 1,0', 3);
        F.formula(2, 560, 0, 320, 'Q_{ww} = K\\,\\sqrt{\\Sigma DU}', [], 90);
        F.table(3, 430, 96, ['K', 'Uso'], [['0,5', 'viviendas, oficinas'], ['0,7', 'hospital, colegio, restaurante'], ['**1,0**', '**aseos públicos**'], ['1,2', 'laboratorios']], 440, 36);
      },
      steps: [
        'Con cien aparatos instalados, ¿cuántos vierten a la vez? Muy pocos.',
        'Si sumáramos el caudal de todos, la tubería sería **enorme** y casi siempre iría vacía.',
        'La norma europea lo expresa con una raíz: el caudal crece con la **raíz cuadrada** de las unidades instaladas, multiplicada por un coeficiente K según el uso.',
        'En **aseos públicos**, como los de una terminal, K = 1: el uso más intenso. Las tablas del CTE ya llevan dentro esta simultaneidad.',
      ],
      notes: 'En UNE-EN 12056-2 las unidades se llaman DU y sus valores dependen del tipo de sistema (I a IV). K depende del uso, no del tipo de sistema. El CTE no usa la fórmula: entra en tablas directamente con las UD.',
    },
    {
      layout: 'split', title: 'Residuales: sumar UD aguas abajo y leer la tabla',
      cite: hs5 + ' · tablas 4.3, 4.4 y 4.5',
      fig(F) {
        F.table(0, 0, 0, ['Ø mm', 'Ramal 2 %', 'Bajante ≤ 3 pl.', 'Colector 2 %'], [
          ['50', '6', '10', '20'],
          ['75', '21', '27', '38'],
          ['90', '60', '135', '130'],
          ['**110**', '**151**', '**360**', '**321**'],
          ['125', '234', '540', '480'],
          ['160', '582', '1 208', '1 056'],
          ['200', '1 150', '2 200', '1 920'],
        ], 880, 38);
        text(F.at(0), 0, 330, '_número máximo de UD que admite cada diámetro_', { size: 15 });
        const g1 = F.at(1);
        box(g1, 0, 370, 280, 150, { stroke: WASTE, sw: 2.4 });
        text(g1, 18, 404, '**1 · Sumar**', { size: 19, color: WASTE });
        text(g1, 18, 434, 'las UD de todo lo\nque vierte aguas arriba\nde cada tramo', { size: 16, color: C.ink2 });
        const g2 = F.at(2);
        box(g2, 300, 370, 280, 150, { stroke: WASTE, sw: 2.4 });
        text(g2, 318, 404, '**2 · Leer la tabla**', { size: 19, color: WASTE });
        text(g2, 318, 434, 'con la pendiente del\ntramo: el primer Ø\nque admite esas UD', { size: 16, color: C.ink2 });
        const g3 = F.at(3);
        box(g3, 600, 370, 280, 150, { stroke: C.hot, sw: 2.4 });
        text(g3, 618, 404, '**3 · Comprobar**', { size: 19, color: C.hot });
        text(g3, 618, 434, 'que no es menor que\nninguno de aguas arriba\n(inodoro → Ø 100)', { size: 16, color: C.ink2 });
      },
      steps: [
        'Tres tablas, una por tipo de tubo: **ramales**, **bajantes** y **colectores**. Cada una da cuántas UD caben en cada diámetro.',
        'El método: en cada tramo, **sumar las UD** de todo lo que vierte aguas arriba.',
        'Entrar en la tabla con la **pendiente** del tramo y tomar el primer diámetro que las admite.',
        'Y comprobar que el diámetro **nunca baja**: si hay un inodoro aguas arriba, nada por debajo de 100 mm.',
      ],
      notes: 'Las bajantes se calculan para que el agua ocupe como mucho 1/3 de la sección y la presión del aire no varíe más de 250 Pa: es la película anular de antes. Los colectores, a media sección, como máximo 3/4. Para bajantes de más de 3 plantas la tabla 4.4 da unos 2 veces más UD (más altura, más velocidad terminal estable) pero limita las UD por planta.',
    },
    {
      layout: 'split', title: 'Pluviales: la superficie, corregida por la lluvia del lugar',
      cite: hs5 + ' · 4.2 y Apéndice B',
      fig(F) {
        F.table(0, 0, 0, ['Superficie de cubierta', 'Sumideros'], [['< 100 m²', '2'], ['100 – 200 m²', '3'], ['200 – 500 m²', '4'], ['> 500 m²', '1 cada 150 m²']], 420, 36);
        F.formula(1, 450, 0, 430, "f = \\dfrac{i}{100}\\qquad S' = f\\cdot S", [['i', 'intensidad pluviométrica, mm/h'], ["S'", 'superficie que se entra en las tablas']], 220);
        F.table(2, 0, 240, ['Ø mm', 'Bajante', 'Colector 2 %'], [['90', '318 m²', '178 m²'], ['110', '580 m²', '323 m²'], ['125', '805 m²', '440 m²'], ['160', '1 544 m²', '862 m²'], ['200', '2 700 m²', '1 510 m²'], ['250', '—', '2 710 m²']], 420, 34);
        F.table(3, 450, 240, ['Isoyeta', '20', '30', '40', '50'], [['Zona A', '65', '**90**', '125', '155'], ['Zona B', '50', '70', '90', '110']], 430, 36);
        text(F.at(3), 450, 380, '_i en mm/h · tabla B.1_\n**Zaragoza: zona A, isoyeta 30 → 90 mm/h**', { size: 16 });
      },
      steps: [
        'Primero, **cuántos sumideros**: dependen solo de la superficie de la cubierta.',
        'Las tablas están hechas para una lluvia de 100 mm/h. Para otro sitio se corrige la superficie con **f = i/100**.',
        'Con la superficie corregida se leen las tablas de **bajantes** y de **colectores**, como con las UD.',
        'La intensidad sale del mapa del Apéndice B: zona y **isoyeta**. Zaragoza: 90 mm/h, así que f = 0,9.',
      ],
      notes: 'Zaragoza: lectura del mapa B.1 (zona A, entre las isoyetas 30 y 40, más cerca de 30). Con isoyeta 40 serían 125 mm/h: conviene comprobarlo. Si la red es mixta, las residuales se pasan a superficie equivalente: hasta 250 UD cuentan como 90 m²; por encima, 0,36 m² por UD, y todo se multiplica por f. Ojo con la tabla 4.9: el valor de 315 mm al 1 % (2 016 m²) parece una errata del texto oficial.',
    },
  ],
};
