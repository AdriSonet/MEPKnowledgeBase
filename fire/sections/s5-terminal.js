// 5 · La práctica: ejercicio 5 del Practicum (PCI de la terminal en dos plantas, 9 675 m²) y su saneamiento
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, FIRE, FIREBG, WASTE, RAIN, pipe, bie, extinguisher, grate } from '../lib/drain.js';

export default {
  n: 5, name: 'La práctica: la terminal',
  sub: 'Ejercicio 5: los medios de protección contra incendios y su depósito. Después, el saneamiento.',
  slides: [
    {
      layout: 'split', title: 'Ejercicio 5: la terminal en dos plantas',
      cite: 'Practicum · ejercicio 5',
      fig(F) {
        const s = 5.6, x0 = 60, yP1 = 60, yPB = 370;
        const g0 = F.at(0);
        el(g0, 'rect', { x: x0, y: yP1, width: 85 * s, height: 45 * s, fill: '#eef2f8', stroke: C.ink, 'stroke-width': 2.4 });
        el(g0, 'rect', { x: x0, y: yPB, width: 130 * s, height: 45 * s, fill: '#f3ece8', stroke: C.ink, 'stroke-width': 2.4 });
        text(g0, x0, yP1 - 16, 'planta primera · 85 × 45 m', { size: 17, color: C.ink2, weight: 700 });
        text(g0, x0, yPB - 16, 'planta baja · 130 × 45 m', { size: 17, color: C.ink2, weight: 700 });
        const g1 = F.at(1);
        text(g1, x0 + 42.5 * s, yP1 + 22.5 * s + 8, '3 825 m²', { size: 26, anchor: 'middle', color: UPC, weight: 700 });
        text(g1, x0 + 65 * s, yPB + 22.5 * s + 8, '5 850 m²', { size: 26, anchor: 'middle', color: UPC, weight: 700 });
        const g2 = F.at(2);
        line(g2, x0 + 130 * s + 30, yP1, x0 + 130 * s + 30, yPB + 45 * s, { color: UPC, w: 2.2, start: true, arrow: true });
        text(g2, x0 + 130 * s + 44, (yP1 + yPB + 45 * s) / 2 - 10, '9 675 m²', { size: 22, color: UPC, weight: 700 });
        text(g2, x0 + 130 * s + 44, (yP1 + yPB + 45 * s) / 2 + 18, 'en total', { size: 17, color: C.muted });
      },
      steps: [
        'El enunciado: **definir los medios de protección** de la terminal y **dimensionar el depósito** que garantice su autonomía.',
        'Dos plantas: **5 850 m²** la baja y **3 825 m²** la primera. Las suponemos de 130 × 45 m y de 85 × 45 m.',
        'En total, **9 675 m²** de pública concurrencia, con una altura de evacuación de unos 5 m.',
      ],
      notes: 'Las dimensiones en planta son una hipótesis para poder dibujar: 85 × 45 = 3 825 m² y 130 × 45 = 5 850 m². El enunciado solo da las superficies. La planta baja incluye la recogida de equipajes, las cafeterías, la zona comercial y el alquiler de coches.',
    },
    {
      layout: 'text', title: 'Ejercicio 5: qué medios le tocan',
      cite: 'CTE DB SI 4, tabla 1.1 · DB SI 3, tabla 2.1',
      html: `
        <table class="grid itc">
          <tr><th>Instalación</th><th>Condición</th><th>Terminal: 9 675 m², dos plantas</th></tr>
          <tr data-step="0"><td><b>Extintores</b></td><td>siempre, a ≤ 15 m de recorrido</td><td class="y">Sí · unos 36, más los de los locales de riesgo</td></tr>
          <tr data-step="1"><td><b>BIE 25 mm</b></td><td>S &gt; 500 m²</td><td class="y">Sí</td></tr>
          <tr data-step="1"><td><b>Detección</b></td><td>S &gt; 1 000 m²</td><td class="y">Sí · en las dos plantas</td></tr>
          <tr data-step="1"><td><b>Alarma con megafonía</b></td><td>ocupación &gt; 500 personas</td><td class="y">Sí · ≥ 968 personas, incluso a 10 m²/persona</td></tr>
          <tr data-step="2"><td><b>Columna seca</b></td><td>altura de evacuación &gt; 24 m</td><td class="n">No · unos 5 m</td></tr>
          <tr data-step="3"><td><b>Hidrante exterior</b></td><td>&gt; 1 persona cada 5 m² y 2 000–10 000 m²</td><td class="m">Uno · vale uno público a &lt; 100 m de la fachada</td></tr>
          <tr data-step="4"><td><b>Rociadores</b></td><td>altura &gt; 80 m · cocinas &gt; 50 kW</td><td class="m">No por el CTE · sí por criterio de proyecto</td></tr>
        </table>`,
      steps: [
        'Extintores, siempre. Con una retícula de unos 21 m: **21 en la planta baja y 15 en la primera**.',
        'Por superficie y ocupación: **BIE, detección y alarma con megafonía**. Aun contando 10 m² por persona, salen 968 ocupantes.',
        'Con dos plantas, la altura de evacuación ronda los 5 m: **no hay columna seca**.',
        'El **hidrante** depende de la densidad: las cafeterías y los vestíbulos la suben. Con menos de 10 000 m², **uno**, y puede ser de la red pública.',
        'Los **rociadores** no los pide el CTE, pero en una terminal los suelen exigir la propiedad o la aseguradora. Calculamos las dos respuestas.',
      ],
      notes: 'DB SI 3, tabla 2.1: zonas de público en terminales de transporte, 10 m²/persona; vestíbulos generales en planta baja, 2; público sentado en cafeterías, 1,5. Con 10 m²/persona la densidad no llega a 1 persona cada 5 m², así que el hidrante no sería obligatorio; con los vestíbulos y las cafeterías puede pasar. Como el enunciado lo pide y el aeropuerto lo necesita para los bomberos, se incluye. Nota (3) de la tabla 1.1: cuentan los hidrantes de la vía pública a menos de 100 m de la fachada accesible.',
    },
    {
      layout: 'split', title: 'Ejercicio 5: dieciséis BIE en dos plantas',
      cite: 'RIPCI, Anexo I · 5',
      fig(F) {
        const s = 5.6, x0 = 60, yP1 = 50, yPB = 360;
        const floor = (g, y0, w, fill, label) => {
          el(g, 'rect', { x: x0, y: y0, width: w * s, height: 45 * s, fill, stroke: C.ink, 'stroke-width': 2.4 });
          text(g, x0, y0 - 14, label, { size: 16, color: C.muted });
        };
        const g0 = F.at(0);
        floor(g0, yP1, 85, '#fff', 'planta primera · 85 × 45 m');
        floor(g0, yPB, 130, '#fff', 'planta baja · 130 × 45 m');
        const g1 = F.at(1);
        const place = (y0, w, xs) => {
          const cid = 'clipE' + Math.random().toString(36).slice(2, 7);
          const cp = el(F.svg.querySelector('defs'), 'clipPath', { id: cid });
          el(cp, 'rect', { x: x0, y: y0, width: w * s, height: 45 * s });
          const gc = el(g1, 'g', { 'clip-path': `url(#${cid})` });
          const pts = xs.flatMap(x => [[x, 11], [x, 34]]);
          pts.forEach(([x, y]) => el(gc, 'circle', { cx: x0 + x * s, cy: y0 + y * s, r: 25 * s, fill: FIRE, opacity: 0.07, stroke: FIRE, 'stroke-width': 1.2, 'stroke-dasharray': '6 5' }));
          pts.forEach(([x, y]) => bie(g1, x0 + x * s - 10, y0 + y * s - 11, 0.28));
        };
        place(yP1, 85, [14, 42, 70]);
        place(yPB, 130, [13, 39, 65, 91, 117]);
        text(g1, x0 + 85 * s + 24, yP1 + 22.5 * s + 6, '6 BIE', { size: 22, color: FIRE, weight: 700 });
        text(g1, x0 + 130 * s - 4, yPB + 45 * s + 32, '10 BIE', { size: 22, anchor: 'end', color: FIRE, weight: 700 });
      },
      steps: [
        'Las dos plantas, a la misma escala.',
        'Con la regla de antes, dos filas por planta: **6 BIE arriba y 10 abajo**, a 26–28 m entre ellas, menos de los 50 m del RIPCI.',
        'Se calcula con las **2 más desfavorables** a la vez: **170 l/min y 10,2 m³**. Están en la planta primera, así que la bomba sube a unos **5,5 bar**.',
      ],
      notes: 'Las BIE más desfavorables son las dos más alejadas de la bomba en la planta primera: unos 5 m más de altura (0,5 bar) sobre el cálculo de una planta. La tubería general sigue siendo DN 50. No olvidar una BIE a menos de 5 m de cada salida de planta.',
    },
    {
      layout: 'split', title: 'Ejercicio 5: el depósito, con y sin rociadores',
      cite: 'RIPCI, Anexo I · UNE-EN 12845 · UNE 23500',
      fig(F) {
        F.table(0, 0, 0, ['Sistema', 'Caudal', 'Tiempo', 'Volumen'], [
          ['BIE 25: 2 × 85 l/min', '170 l/min', '60 min', '**10,2 m³**'],
          ['Hidrante: 2 salidas × 500 l/min', '1 000 l/min', '60 min', '**60 m³**'],
        ], 880, 40);
        F.table(1, 0, 150, ['Rociadores RO2', 'Caudal', 'Tiempo', 'Volumen'], [
          ['5 mm/min × 144 m²', '720 l/min', '60 min', '**105 m³** (tabla)'],
        ], 880, 40);
        const g2 = F.at(2);
        box(g2, 0, 300, 420, 250, { stroke: UPC, sw: 2.4 });
        text(g2, 24, 342, 'A · lo que exige el CTE', { size: 21, color: UPC, weight: 700 });
        text(g2, 24, 384, 'BIE + hidrante', { size: 18, color: C.ink2 });
        text(g2, 24, 430, '10,2 + 60 ≈ **70 m³**', { size: 26, color: C.ink });
        text(g2, 24, 480, 'agua útil: 6 × 5 × 2,5 m', { size: 18, color: C.ink2 });
        text(g2, 24, 512, '= 75 m³', { size: 18, color: C.muted });
        const g3 = F.at(3);
        box(g3, 460, 300, 420, 250, { stroke: FIRE, sw: 2.4 });
        text(g3, 484, 342, 'B · con rociadores', { size: 21, color: FIRE, weight: 700 });
        text(g3, 484, 384, 'rociadores + BIE + hidrante', { size: 18, color: C.ink2 });
        text(g3, 484, 430, '105 + 10,2 + 60 ≈ **175 m³**', { size: 26, color: C.ink });
        text(g3, 484, 480, 'agua útil: 10 × 7,2 × 2,5 m', { size: 18, color: C.ink2 });
        text(g3, 484, 512, '= 180 m³', { size: 18, color: C.muted });
      },
      steps: [
        'Cada sistema pide **caudal × tiempo**: las BIE, 10 m³; el hidrante, 60 m³.',
        'Si hay rociadores RO2, la tabla de la UNE-EN 12845 pide **105 m³** solo para ellos.',
        'Respuesta mínima, la del CTE: **unos 70 m³**, un depósito de 6 × 5 m con 2,5 m de agua útil.',
        'Con rociadores, **unos 175 m³**. Si el hidrante se conecta a la red pública, el depósito baja a **115 m³**.',
      ],
      notes: 'Hipótesis: riesgo ordinario RO2 (zonas de público, equipajes y comercios) y menos de 15 m entre el rociador más alto y el más bajo. Los volúmenes se suman, del lado de la seguridad: en un incendio todo puede funcionar a la vez. La altura útil no cuenta el resguardo superior ni el fondo por debajo de la aspiración. Conviene dividir el depósito en dos compartimentos para poder limpiar uno sin dejar el edificio sin agua. Grupo de bombeo según UNE 23500: bomba principal, bomba de reserva (diésel o eléctrica con otra fuente) y jockey. En la opción B, el caudal de la bomba sería de unos 720 + 170 + 1 000 = 1 890 l/min, unos 113 m³/h.',
    },
    {
      layout: 'text', title: 'Ejercicio 5: la respuesta en una tabla',
      cite: 'CTE DB SI 4 · RIPCI · UNE-EN 12845',
      html: `
        <table class="grid itc">
          <tr><th>Medio</th><th>Planta baja</th><th>Planta primera</th><th>Total</th></tr>
          <tr data-step="0"><td><b>Extintores 21A-113B</b></td><td>21</td><td>15</td><td><b>36</b></td></tr>
          <tr data-step="0"><td><b>BIE 25 mm</b></td><td>10</td><td>6</td><td><b>16</b></td></tr>
          <tr data-step="1"><td><b>Detectores de humo</b> (≈ 60 m² cada uno)</td><td>98</td><td>64</td><td><b>162</b></td></tr>
          <tr data-step="1"><td><b>Pulsadores y alarma con megafonía</b></td><td colspan="2">a ≤ 25 m de recorrido</td><td><b>Sí</b></td></tr>
          <tr data-step="2"><td><b>Hidrante exterior</b></td><td colspan="2">junto al acceso de los bomberos</td><td><b>1</b></td></tr>
          <tr data-step="3"><td><b>Rociadores RO2</b> (12 m² cada uno, opción B)</td><td>488</td><td>319</td><td><b>807</b></td></tr>
          <tr data-step="4"><td><b>Depósito</b></td><td colspan="2">A: 6 × 5 × 2,5 m · B: 10 × 7,2 × 2,5 m</td><td><b>70 / 175 m³</b></td></tr>
        </table>`,
      steps: [
        'Extintores y BIE, planta a planta: **36 y 16**.',
        'Detección en todo el edificio: unos **160 detectores**, y pulsadores con megafonía.',
        'Un **hidrante** fuera, en el acceso de los bomberos.',
        'Si se ponen rociadores: unos **800**, a 12 m² cada uno.',
        'Y el depósito: **70 m³** con el CTE estricto, **175 m³** con rociadores.',
      ],
      notes: 'Los números son de predimensionado: el número real de extintores y BIE sale de colocarlos en el plano con la distribución interior y los recorridos reales. A los extintores hay que sumar los de los locales de riesgo especial (cocinas, cuadros eléctricos: de CO₂ junto a los cuadros).',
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
        'Tomamos la cubierta del módulo de embarque, de 85 × 42 m: una **cubierta plana** de 3 570 m².',
        'Más de 500 m²: un sumidero cada 150 m². **24 sumideros**, en dos líneas.',
        'Cada bajante recoge dos: 298 m², que con **f = 0,9** cuentan como 268 m². La tabla da **Ø 90** (admite 318).',
        'Los colectores crecen a medida que recogen bajantes: **160, 200 y 250 mm**. El diámetro nunca baja, siempre sube.',
      ],
      notes: 'Comprobación: 3 570 / 150 = 23,8 → 24 sumideros. 4 sumideros = 595 m² × 0,9 = 536 m² → Ø 160 (862); Ø 125 solo admite 440. 8 sumideros = 1 190 × 0,9 = 1 071 → Ø 200 (1 510). 12 sumideros = 1 785 × 0,9 = 1 607 → Ø 200 no basta (1 510): Ø 250 (2 710). Con lluvia de Barcelona (zona B, i ≈ 110 mm/h) los diámetros serían algo mayores.',
    },
  ],
};
