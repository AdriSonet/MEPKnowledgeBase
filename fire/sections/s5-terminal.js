// 5 · El caso: la terminal del Practicum en Zaragoza (85 × 42 m, una planta, 3 570 m²)
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, FIRE, FIREBG, WASTE, RAIN, pipe, bie, extinguisher, grate } from '../lib/drain.js';

// planta esquemática de la terminal a escala s px/m, origen (x0, y0)
function plan(g, x0, y0, s) {
  const R = (x, y, w, h, fill, stroke = C.soft, sw = 1.2) => el(g, 'rect', { x: x0 + x * s, y: y0 + y * s, width: w * s, height: h * s, fill, stroke, 'stroke-width': sw });
  R(0, 0, 85, 42, '#fff', C.ink, 2.6);
  R(0, 0, 55, 10, '#f3ece8'); R(0, 14, 55, 16, '#eef2f8'); R(0, 30, 27, 4, '#f6f3df');
  R(0, 10, 20, 4, '#f1e3f3'); R(65, 22, 20, 10, '#f1e3f3');
  R(65, 4, 10, 10, '#f6e3d2'); R(55, 22, 10, 10, '#f6e3d2');
  const T = (x, y, str) => text(g, x0 + x * s, y0 + y * s, str, { size: 14, anchor: 'middle', color: C.muted });
  T(27, 5.6, 'sala de embarque'); T(27, 22.6, 'recogida de equipajes');
  T(70, 9.6, 'baños 1'); T(60, 27.6, 'baños 2'); T(75, 27.6, 'cafetería 2'); T(10, 12.6, 'cafetería 1');
}

export default {
  n: 5, name: 'El caso: la terminal',
  sub: '85 × 42 m en una planta, en Zaragoza: qué le toca y cuánto sale.',
  slides: [
    {
      layout: 'text', title: 'Qué le pide el DB SI 4 a la terminal',
      cite: 'CTE DB SI 4, tabla 1.1 · DB SI 3, tabla 2.1',
      html: `
        <table class="grid itc">
          <tr><th>Instalación</th><th>Condición (pública concurrencia)</th><th>Terminal: 3 570 m², una planta</th></tr>
          <tr data-step="0"><td><b>Extintores</b></td><td>siempre, a ≤ 15 m de recorrido</td><td class="y">Sí · unos 10, más los de los locales de riesgo</td></tr>
          <tr data-step="1"><td><b>BIE 25 mm</b></td><td>S &gt; 500 m²</td><td class="y">Sí</td></tr>
          <tr data-step="1"><td><b>Detección</b></td><td>S &gt; 1 000 m²</td><td class="y">Sí · humo, ≈ 60 m² por detector</td></tr>
          <tr data-step="2"><td><b>Alarma con megafonía</b></td><td>ocupación &gt; 500 personas</td><td class="m">Según la ocupación del DB SI 3</td></tr>
          <tr data-step="3"><td><b>Columna seca</b></td><td>altura de evacuación &gt; 24 m</td><td class="n">No · planta baja</td></tr>
          <tr data-step="3"><td><b>Hidrantes</b></td><td>solo salas de espectáculos</td><td class="n">No por DB SI · el aeropuerto tiene su red</td></tr>
          <tr data-step="4"><td><b>Rociadores</b></td><td>altura &gt; 80 m · cocinas &gt; 50 kW</td><td class="m">No en general · revisar las cocinas</td></tr>
        </table>`,
      steps: [
        'Extintores, siempre. En 85 × 42 m, una retícula de unos 21 m deja todo punto a menos de 15 m: **unos 10**.',
        'Por superficie, la terminal necesita **BIE** y **detección automática**.',
        'La **alarma con megafonía** depende de la ocupación: con el DB SI 3 se cuentan las personas zona por zona.',
        'Una sola planta: ni **columna seca** ni, por el DB SI, **hidrantes**.',
        'Y **rociadores**, no por norma. Solo habría que mirar las cocinas de las cafeterías, si pasan de 50 kW.',
      ],
      notes: 'En DB SI 3, las zonas de público de terminales de transporte se ocupan a 10 m²/persona. La decisión de poner rociadores en una terminal suele venir de la propiedad o de la aseguradora, no del CTE.',
    },
    {
      layout: 'split', title: 'Seis BIE para cubrir la planta',
      cite: 'RIPCI, Anexo I · 5',
      fig(F) {
        const s = 9.6, x0 = 20, y0 = 40;
        const g0 = F.at(0); plan(g0, x0, y0, s);
        text(g0, x0, y0 - 14, 'planta de la terminal, 85 × 42 m', { size: 15, color: C.muted });
        const pts = [[14, 17], [42, 17], [70, 17], [14, 35], [42, 35], [70, 35]];
        const g1 = F.at(1);
        const cid = 'clipT' + Math.random().toString(36).slice(2, 7);
        const cp = el(F.svg.querySelector('defs'), 'clipPath', { id: cid });
        el(cp, 'rect', { x: x0, y: y0, width: 85 * s, height: 42 * s });
        const gc = el(g1, 'g', { 'clip-path': `url(#${cid})` });
        pts.forEach(([x, y]) => el(gc, 'circle', { cx: x0 + x * s, cy: y0 + y * s, r: 25 * s, fill: FIRE, opacity: 0.07, stroke: FIRE, 'stroke-width': 1.4, 'stroke-dasharray': '6 5' }));
        pts.forEach(([x, y]) => bie(g1, x0 + x * s - 13, y0 + y * s - 15, 0.38));
        const g2 = F.at(2);
        line(g2, x0 + 14 * s, y0 + 42 * s + 30, x0 + 42 * s, y0 + 42 * s + 30, { color: FIRE, w: 2.2, start: true, arrow: true });
        text(g2, x0 + 28 * s, y0 + 42 * s + 56, '28 m < 50 m entre BIE', { size: 16, anchor: 'middle', color: FIRE });
        F.table(3, 0, 560, ['Q', 'Reserva', 'Tubería', 'Bomba'], [['2 × 85 = 170 l/min', '10,2 m³', 'DN 50', '≈ 5 bar']], 880, 34);
      },
      steps: [
        'La planta de la terminal: 85 por 42 metros, todo en planta baja.',
        'Cada BIE cubre 25 m de radio. Con **dos filas de tres**, todo punto queda cubierto con margen, porque la distancia se mide por recorrido, no en línea recta.',
        'Entre BIE vecinas, 28 m: por debajo de los **50 m** del RIPCI. Y cada salida debe tener una a menos de 5 m.',
        'El cálculo es el de antes: **170 l/min, 10 m³ de reserva, DN 50 y unos 5 bar** en la bomba.',
      ],
    },
    {
      layout: 'split', title: 'Los baños: de aparatos a diámetros',
      cite: 'CTE DB HS 5 · tablas 4.1, 4.3 y 4.5',
      fig(F) {
        F.table(0, 0, 0, ['Un núcleo de baños', 'n', 'UD', 'Total'], [
          ['Inodoro con cisterna', '8', '5', '40'],
          ['Urinario suspendido', '4', '2', '8'],
          ['Lavabo', '10', '2', '20'],
          ['Sumidero sifónico', '2', '3', '6'],
          ['**Núcleo**', '', '', '**74 UD**'],
        ], 880, 36);
        F.table(1, 0, 240, ['Tramo', 'UD', 'Tabla al 2 % (admite)', 'Ø elegido'], [
          ['Ramal de 8 inodoros', '40', '4.3 · 90 mm (60)', '**110** · inodoro ≥ 100'],
          ['Ramal de 10 lavabos', '20', '4.3 · 75 mm (21)', '**75**'],
          ['Colector del núcleo', '74', '4.5 · 90 mm (130)', '**110** · no baja'],
        ], 880, 38);
        F.table(2, 0, 430, ['Colector general enterrado', 'UD', 'Tabla 4.5 al 2 %', 'Ø'], [['2 núcleos + 2 cafeterías (36 UD)', '184', '110 admite 321', '**110**']], 880, 40);
        const g3 = F.at(3);
        box(g3, 0, 560, 880, 60, { stroke: WASTE, sw: 2.4 });
        text(g3, 20, 597, 'Las cafeterías, antes, por un **separador de grasas**. Y una sola planta: **no hay bajantes** de residuales.', { size: 18, color: C.ink2 });
      },
      steps: [
        'Hipótesis por núcleo: 8 inodoros, 4 urinarios, 10 lavabos y 2 sumideros. Con los valores de uso público, **74 UD**.',
        'Tramo a tramo: el ramal de lavabos sale de 75 mm; el de inodoros, por tabla, de 90, pero un inodoro **nunca va por debajo de 100**: 110 en PVC.',
        'El colector general, con los dos núcleos y las cafeterías, suma 184 UD: **110 mm** al 2 % sobra.',
        'Detalle de la terminal: es una planta, así que todo va directamente a **colectores enterrados**.',
      ],
      notes: 'Las cafeterías: 4 fregaderos de cocina y 2 lavavajillas de uso público, 6 UD cada uno: 36 UD. Son las mismas hipótesis de aparatos que en la clase de ACS.',
    },
    {
      layout: 'split', title: 'La cubierta: 3 570 m² de lluvia de Zaragoza',
      cite: 'CTE DB HS 5 · tablas 4.6, 4.8 y 4.9 · Apéndice B',
      fig(F) {
        const s = 9.6, x0 = 20, y0 = 20;
        const g0 = F.at(0);
        el(g0, 'rect', { x: x0, y: y0, width: 85 * s, height: 42 * s, fill: '#f4f7fb', stroke: C.ink, 'stroke-width': 2.6 });
        text(g0, x0 + 42.5 * s, y0 + 21 * s, 'cubierta plana · 3 570 m²', { size: 20, anchor: 'middle', color: C.muted });
        const g1 = F.at(1);
        for (let i = 0; i < 12; i++) for (const y of [8, 34]) grate(g1, x0 + (85 / 24 + i * 85 / 12) * s, y0 + y * s, 8, RAIN);
        text(g1, x0 + 85 * s, y0 + 42 * s + 26, '24 sumideros', { size: 16, anchor: 'end', color: RAIN });
        const g2 = F.at(2);
        for (let i = 0; i < 6; i++) for (const y of [8, 34]) circle(g2, x0 + (85 / 12 + i * 85 / 6) * s, y0 + y * s, 9, { fill: RAIN });
        text(g2, x0, y0 + 42 * s + 26, '12 bajantes Ø 90 · cada una 2 sumideros', { size: 16, color: RAIN });
        F.table(3, 0, 470, ['Colector (una fachada)', '1-2 bajantes', '3-4 bajantes', '5-6 bajantes'], [['Superficie × 0,9', '536 m²', '1 071 m²', '1 607 m²'], ['Ø al 2 % (tabla 4.9)', '**160**', '**200**', '**250**']], 880, 38);
      },
      steps: [
        'Toda la terminal es una **cubierta plana** de 3 570 m².',
        'Más de 500 m²: un sumidero cada 150 m². **24 sumideros**, en dos líneas.',
        'Cada bajante recoge dos: 298 m², que con **f = 0,9** cuentan como 268 m². La tabla da **Ø 90** (admite 318).',
        'Los colectores crecen a medida que recogen bajantes: **160, 200 y 250 mm**. El diámetro nunca baja, siempre sube.',
      ],
      notes: 'Comprobación: 3 570 / 150 = 23,8 → 24 sumideros. 4 sumideros = 595 m² × 0,9 = 536 m² → Ø 160 (862); Ø 125 solo admite 440. 8 sumideros = 1 190 × 0,9 = 1 071 → Ø 200 (1 510). 12 sumideros = 1 785 × 0,9 = 1 607 → Ø 200 no basta (1 510): Ø 250 (2 710). Con lluvia de Barcelona (zona B, i ≈ 110 mm/h) los diámetros serían algo mayores.',
    },
  ],
};
