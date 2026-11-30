// 3 · Local comercial tipo: tienda de 120 m² en planta baja, pública concurrencia
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, CIR, LIN, WIRE, room, light, socket, emerg, panel, unifilar } from '../lib/elec.js';

const c28 = 'ITC-BT-28 · Locales de pública concurrencia', c10 = 'ITC-BT-10 · Previsión de cargas', c19 = 'ITC-BT-19';
const ESC = '#8a5a9e', AUX = '#6e6b66';
const X = m => 70 + m * 56, Y = m => 26 + m * 56;

function plan(g) {
  room(g, X, Y, 0, 0, 12, 7.2, { label: 'Sala de ventas', area: '86,4 m²', ly: 6.3 });
  room(g, X, Y, 0, 7.2, 7, 2.8, { label: 'Almacén', area: '19,6 m²' });
  room(g, X, Y, 7, 7.2, 3.5, 2.8, { label: 'Oficina', area: '9,8 m²' });
  room(g, X, Y, 10.5, 7.2, 1.5, 2.8, { label: 'Aseo', area: '4,2', size: 14 });
  // fachada de escaparate y puerta
  el(g, 'rect', { x: X(0.3), y: Y(0) - 4, width: X(5.1) - X(0.3), height: 8, fill: '#cfe3f3', stroke: C.ink, 'stroke-width': 1.5 });
  el(g, 'rect', { x: X(6.9), y: Y(0) - 4, width: X(11.7) - X(6.9), height: 8, fill: '#cfe3f3', stroke: C.ink, 'stroke-width': 1.5 });
  el(g, 'rect', { x: X(5.2), y: Y(0) - 5, width: X(6.8) - X(5.2), height: 10, fill: '#fff' });
  text(g, X(6), Y(0) - 10, 'calle · entrada', { size: 15, anchor: 'middle', color: C.muted });
  // puertas interiores
  el(g, 'rect', { x: X(3), y: Y(7.2) - 4, width: X(4) - X(3), height: 8, fill: '#fff' });
  el(g, 'rect', { x: X(8.2), y: Y(7.2) - 4, width: X(9.1) - X(8.2), height: 8, fill: '#fff' });
}
// luminarias de la sala: 6 × 3, repartidas en tres líneas intercaladas
const SALA = []; [1.6, 3.4, 5.2].forEach((y, r) => [1, 3, 5, 7, 9, 11].forEach((x, c) => SALA.push([x, y, (c + r) % 3])));

export default {
  n: 3, name: 'Local comercial tipo',
  sub: 'Una tienda de 120 m² en planta baja: casi siempre resulta de pública concurrencia, y eso cambia el cuadro, las líneas y los cables.',
  slides: [
    // ------------------------------------------------------------ el local
    {
      title: 'Una tienda de 120 m² a pie de calle',
      cite: c28,
      fig(F) {
        plan(F.at(0));
        panel(F.at(2), X(7.6), Y(8.05), 'CGMP');
        text(F.at(1), X(0), 610, 'sala 86,4 + almacén 19,6 + oficina 9,8 + aseo 4,2 = 120 m²', { size: 20, color: C.ink2 });
      },
      steps: [
        { say: 'El caso: una **tienda** en la planta baja de un edificio, con sala de ventas y escaparate a la calle, almacén, oficina y aseo.' },
        { say: '**120 m²** construidos, la mayor parte abiertos al público.' },
        { say: 'El cuadro va en la **oficina**, cerca de la entrada de la derivación individual y **fuera del alcance del público**.' },
      ],
    },
    // ------------------------------------------------------------ pública concurrencia
    {
      title: '¿Es de pública concurrencia?',
      cite: c28 + ' · 1',
      fig(F) {
        F.formula(0, 10, 0, 820, '\\text{ocupación} = \\dfrac{\\text{superficie útil}}{0{,}8\\ \\text{m}^2/\\text{persona}}', [['', 'sin contar pasillos, vestíbulos ni aseos']], 160);
        F.formula(1, 10, 170, 820, '\\dfrac{86{,}4 + 19{,}6 + 9{,}8}{0{,}8} = 145\\ \\text{personas} \\;>\\; 50', [], 100);
        const g2 = F.at(2);
        const items = [['alumbrado de emergencia', 'en todo el local'], ['cuadro sin acceso al público', 'y una placa por circuito'], ['líneas por grupos', 'salas, escaparates, almacenes…'], ['cables no propagadores', 'de incendio, humos reducidos (AS)']];
        items.forEach(([a, b], i) => {
          const x = 10 + (i % 2) * 420, y = 310 + Math.floor(i / 2) * 140;
          el(g2, 'rect', { x, y, width: 400, height: 118, rx: 14, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
          text(g2, x + 22, y + 50, a, { size: 22, weight: 700, color: UPC });
          text(g2, x + 22, y + 84, b, { size: 18, color: C.muted });
        });
      },
      steps: [
        { say: 'Un **establecimiento comercial** es de pública concurrencia si su ocupación supera las **50 personas**. La ITC-BT-28 la cuenta con **una persona cada 0,8 m²**.' },
        { say: 'Nuestra tienda: **145 personas**. Es de pública concurrencia; de hecho, basta con unos **40 m²** de superficie útil.' },
        { say: 'Consecuencias: **alumbrado de emergencia**, cuadro **inaccesible al público**, líneas separadas **por grupos de dependencias** y **cables AS**, no propagadores del incendio y de baja emisión de humos.' },
      ],
    },
    // ------------------------------------------------------------ previsión
    {
      title: 'Previsión de potencia: el mínimo y lo que hay',
      cite: c10 + ' · 4.1',
      fig(F) {
        F.formula(0, 10, 0, 860, 'P_{mín} = 100\\ \\tfrac{\\text{W}}{\\text{m}^2} \\cdot 120\\ \\text{m}^2 = 12\\,000\\ \\text{W}', [], 100);
        F.table(1, 10, 120, ['Receptores', 'W'], [
          ['Alumbrado sala (18 lum. LED)', '1 300'], ['Escaparate', '600'], ['Rótulo exterior', '300'], ['Alumbrado almacén, oficina, aseo', '400'],
          ['Alumbrado de emergencia', '60'], ['Tomas sala de ventas', '2 000'], ['Tomas almacén y oficina', '1 500'], ['Aseo: termo eléctrico', '1 500'],
          ['Climatización, bomba de calor (III)', '7 500'], ['**Total**', '**15 160**'],
        ], 520, 34);
        // monofásico y trifásico: cómo se toma la fase del embarrado
        const g2 = F.at(2), PH = [WIRE.L, '#1b1b1b', '#8d8d8d'], dot = (x, y) => circle(g2, x, y, 4.5, { fill: C.ink });
        text(g2, 556, 132, 'monofásico · 230 V', { size: 18, weight: 700, color: C.ink });
        line(g2, 570, 156, 770, 156, { color: WIRE.L, w: 4 }); line(g2, 570, 178, 770, 178, { color: WIRE.N, w: 4 });
        text(g2, 562, 162, 'L', { size: 15, weight: 700, anchor: 'end', color: WIRE.L }); text(g2, 562, 184, 'N', { size: 15, weight: 700, anchor: 'end', color: WIRE.N });
        el(g2, 'rect', { x: 772, y: 145, width: 100, height: 44, rx: 8, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
        text(g2, 822, 173, '230 V', { size: 17, weight: 700, anchor: 'middle' });
        text(g2, 556, 232, 'trifásico · 400 V', { size: 18, weight: 700, color: C.ink });
        text(g2, 880, 232, 'embarrado del cuadro', { size: 14, anchor: 'end', color: C.muted, italic: true });
        const bars = [['L1', 254, PH[0]], ['L2', 276, PH[1]], ['L3', 298, PH[2]], ['N', 320, WIRE.N]];
        bars.forEach(([n, y, col]) => { line(g2, 570, y, 880, y, { color: col, w: 6, cap: 'butt' }); text(g2, 562, y + 5, n, { size: 15, weight: 700, anchor: 'end', color: col }); });
        const mono = (x, yPh, col, lab) => {
          line(g2, x - 8, yPh, x - 8, 370, { color: col, w: 2.5 }); dot(x - 8, yPh);
          line(g2, x + 8, 320, x + 8, 370, { color: WIRE.N, w: 2.5 }); dot(x + 8, 320);
          el(g2, 'rect', { x: x - 34, y: 370, width: 68, height: 40, rx: 7, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
          text(g2, x, 396, '230 V', { size: 15, weight: 700, anchor: 'middle' });
          text(g2, x, 430, lab, { size: 14, anchor: 'middle', color: C.muted });
        };
        mono(606, 254, PH[0], 'luz, tomas'); mono(700, 276, PH[1], 'termo');
        [254, 276, 298].forEach((y, k) => { line(g2, 790 + k * 16, y, 790 + k * 16, 372, { color: PH[k], w: 2.5 }); dot(790 + k * 16, y); });
        circle(g2, 806, 392, 24, { fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
        text(g2, 806, 398, 'M 3~', { size: 14, weight: 700, anchor: 'middle' });
        text(g2, 806, 434, 'bomba de calor', { size: 14, anchor: 'middle', color: C.muted });
        text(g2, 556, 462, 'fase–neutro 230 V · entre fases 400 V = √3 · 230', { size: 15, color: C.ink2 });
        const g3 = F.at(3);
        el(g3, 'rect', { x: 550, y: 482, width: 340, height: 140, rx: 14, fill: UPC });
        text(g3, 570, 520, 'IGA 4P 25 A', { size: 26, weight: 700, color: '#fff' });
        text(g3, 570, 556, '15 160 W ÷ (√3 · 400 V) = 21,9 A', { size: 17, color: '#fff' });
        text(g3, 570, 584, '→ escalón siguiente: 25 A', { size: 17, color: '#fff' });
        text(g3, 570, 610, 'capacidad √3 · 400 · 25 = 17,3 kW', { size: 15, color: 'rgba(255,255,255,.85)' });
      },
      steps: [
        { say: 'La ITC-BT-10 fija un **mínimo**: 100 W por m², y nunca menos de 3 450 W. Para 120 m², **12 000 W**.' },
        { say: 'Pero si la demanda real es mayor, manda la real. Sumamos los receptores previstos: **15 160 W**.' },
        { say: 'Pasa de **14 490 W**, el tope del monofásico, y la bomba de calor es trifásica. En **trifásico** llegan tres fases y el neutro al **embarrado** del cuadro: cada receptor monofásico toma **una fase y el neutro** (230 V); uno trifásico, **las tres fases** (400 V).' },
        { say: 'El IGA sale de la intensidad: 15 160 W ÷ ($\\sqrt3$ · 400 V) = **21,9 A**, y el escalón normalizado siguiente es **25 A** (17,3 kW). Las cargas monofásicas se **reparten entre las tres fases**.' },
      ],
    },
    // ------------------------------------------------------------ líneas de alumbrado
    {
      title: 'Las líneas que pide la ITC-BT-28',
      cite: c28 + ' · 4 d) y 6',
      fig(F) {
        plan(F.at(0));
        const g1 = F.at(1);
        SALA.forEach(([x, y]) => light(g1, X(x), Y(y), C.soft, 11));
        const g2 = F.at(2);
        SALA.forEach(([x, y, l]) => light(g2, X(x), Y(y), LIN[l], 11));
        [['A', 0], ['B', 1], ['C', 2]].forEach(([n, l], i) => { light(g2, X(0.4) + i * 120, 612, LIN[l], 9); text(g2, X(0.4) + i * 120 + 16, 618, 'línea ' + n, { size: 16, weight: 700, color: LIN[l] }); });
        const g3 = F.at(3);
        for (let x = 0.8; x < 5; x += 1.05) light(g3, X(x), Y(0.42), ESC, 7);
        for (let x = 7.2; x < 11.8; x += 1.05) light(g3, X(x), Y(0.42), ESC, 7);
        text(g3, X(9.5), Y(0.95), 'escaparate', { size: 15, color: ESC, weight: 700, anchor: 'middle' });
        light(g3, X(1.2), Y(8.6), AUX); light(g3, X(5.8), Y(8.6), AUX); light(g3, X(9.9), Y(7.8), AUX); light(g3, X(11.25), Y(7.75), AUX);
        text(g3, X(9.2), 618, 'almacén · oficina · aseo', { size: 16, weight: 700, color: AUX });
      },
      steps: [
        { say: 'La sala de ventas lleva **18 luminarias**. ¿Cómo se reparten?' },
        { say: '**Regla del tercio**: el corte de una línea no puede dejar sin luz a **más de un tercio** de las lámparas del local.' },
        { say: 'Por tanto, **tres líneas como mínimo**, y **intercaladas**: si cae una, la sala sigue iluminada de forma uniforme.' },
        { say: 'Además, líneas distribuidoras separadas **por grupos**: salas de venta, **escaparates**, **almacenes**, y pasillos y vestíbulos. Y un aparato que consuma **más de 16 A** (la bomba de calor, un horno grande) lleva **su propia línea desde el cuadro**: no puede colgar de un circuito compartido.' },
      ],
    },
    // ------------------------------------------------------------ emergencia
    {
      title: 'Alumbrado de emergencia',
      cite: c28 + ' · 3',
      fig(F) {
        plan(F.at(0));
        panel(F.at(0), X(7.6), Y(8.05), '');
        const g1 = F.at(1);
        [[6, 0.45], [3.5, 7.0], [8.65, 7.0]].forEach(([x, y]) => emerg(g1, X(x), Y(y), 1.2));
        const g2 = F.at(2);
        [[3, 3.6], [9, 3.6], [6, 5.4]].forEach(([x, y]) => emerg(g2, X(x), Y(y), 1.2));
        const g3 = F.at(3);
        [[8.3, 8.05], [11.25, 9.4], [1.2, 9.2]].forEach(([x, y]) => emerg(g3, X(x), Y(y), 1.2));
      },
      steps: [
        { say: '**Todos** los locales de pública concurrencia llevan alumbrado de emergencia. Se enciende solo si falla la red o la tensión baja del **70 %**.' },
        { say: '**Evacuación**: en las salidas, los cambios de dirección y las puertas de paso. **1 lux** en el eje de los recorridos.' },
        { say: '**Ambiente o antipánico**: **0,5 lux** en todo el espacio, para que nadie se quede a oscuras en la sala.' },
        { say: 'Y en el **cuadro** y junto a los **extintores**: **5 lux**. También en los aseos de uso público.' },
        { say: 'Resumen: **1 lx** en los recorridos, **5 lx** en cuadros y extintores, **0,5 lx** antipánico, todo con **1 hora** de autonomía. Lo habitual son **aparatos autónomos** con un circuito propio.' },
      ],
    },
    // ------------------------------------------------------------ unifilar
    {
      layout: 'wide', title: 'El cuadro del local: esquema unifilar',
      cite: c28 + ' · ITC-BT-17 · ITC-BT-24',
      fig(F) {
        const P = '2 × 1,5 + T', T = '2 × 2,5 + T';
        unifilar(F, {
          x0: 70, y0: 4, cw: 103, gap: 26, xc: 170, colH: 70, lab: 15,
          supply: 'DI · RZ1-K (AS) 4 × 10 + T',
          gens: [{ label: 'IGA 4P 25 A', sub: '', step: 0 }],
          groups: [
            { rcd: 'ID 2P 40 A', sub: '30 mA', step: 1, circuits: [
              { name: 'Sala A', pia: '10 A · R', cable: P, color: LIN[0] }, { name: 'Escaparate', pia: '10 A · R', cable: P, color: ESC }, { name: 'Tomas sala', pia: '16 A · R', cable: T, color: CIR.C2 }] },
            { rcd: 'ID 2P 40 A', sub: '30 mA', step: 1, circuits: [
              { name: 'Sala B', pia: '10 A · S', cable: P, color: LIN[1] }, { name: 'Rótulo', pia: '10 A · S', cable: P, color: ESC }, { name: 'Alm.·ofic.·aseo', pia: '10 A · S', cable: P, color: AUX }, { name: 'Tomas alm.', pia: '16 A · S', cable: T, color: CIR.C2 }] },
            { rcd: 'ID 2P 40 A', sub: '30 mA', step: 1, circuits: [
              { name: 'Sala C', pia: '10 A · T', cable: P, color: LIN[2] }, { name: 'Emergencia', pia: '10 A · T', cable: P, color: CIR.EM }, { name: 'Aseo, termo', pia: '16 A · T', cable: T, color: CIR.C5 }] },
            { rcd: 'ID 4P 25 A', sub: '30 mA', step: 2, circuits: [
              { name: 'Climatiz.', pia: '4P 16 A', cable: '4 × 2,5 + T', color: CIR.C9 }] },
          ],
        });
        text(F.at(3), 1490, 548, 'cables H07Z1-K (AS) bajo tubo no propagador de la llama', { size: 17, anchor: 'end', color: C.muted });
      },
      steps: [
        'Del IGA trifásico salen **cuatro diferenciales**: un disparo deja sin servicio solo una parte del local.',
        'Cada fase, **R, S y T**, lleva una de las tres líneas de la sala: si se pierde una fase, la sala conserva dos tercios de la luz. Las cargas quedan **equilibradas**.',
        'La **climatización**, trifásica, con su propio diferencial de 4 polos.',
        'Cables **H07Z1-K (AS)** bajo tubo, y una **placa** junto a cada interruptor indicando su circuito.',
      ],
    },
    // ------------------------------------------------------------ comprobaciones
    {
      title: 'Dos comprobaciones de sección',
      cite: c19 + ' · tabla 1 y 2.2.2',
      fig(F) {
        text(F.at(0), 10, 30, 'Tomas de la sala · 16 A · 30 m · límite 5 %', { size: 22, weight: 700, color: CIR.C2 });
        F.formula(0, 10, 46, 860, 'e = \\dfrac{2 \\cdot 30 \\cdot 16}{48 \\cdot 2{,}5} = 8{,}0\\ \\text{V} = 3{,}5\\,\\% \\;<\\; 5\\,\\%', [], 100);
        text(F.at(1), 10, 200, 'Iz (B · PVC 2): 2,5 mm² → 21 A ≥ 16 A  ✓', { size: 21, color: C.ink2 });
        text(F.at(2), 10, 290, 'Climatización · 7,5 kW · III · cos φ 0,9 · 18 m', { size: 22, weight: 700, color: CIR.C9 });
        F.formula(2, 10, 306, 860, 'I_b = \\dfrac{7\\,500}{\\sqrt3 \\cdot 400 \\cdot 0{,}9} = 12{,}0\\ \\text{A} \\;\\Rightarrow\\; I_n = 16\\ \\text{A}', [], 100);
        text(F.at(3), 10, 460, 'Iz (B · PVC 3): 2,5 mm² → 18,5 A ≥ 16 A  ✓', { size: 21, color: C.ink2 });
        F.formula(3, 10, 480, 860, 'e = \\dfrac{L\\,P}{\\gamma\\,S\\,U} = \\dfrac{18 \\cdot 7\\,500}{48 \\cdot 2{,}5 \\cdot 400} = 2{,}8\\ \\text{V} = 0{,}7\\,\\%', [], 100);
      },
      steps: [
        { say: 'La línea más larga de tomas: **30 m** con el PIA de 16 A. Con 2,5 mm² se pierde un **3,5 %**, por debajo del 5 % de los usos que no son alumbrado.' },
        { say: 'Y la intensidad admisible también se cumple: **21 A ≥ 16 A**.' },
        { say: 'La **climatización**, trifásica: $I_b$ = **12 A**, así que un PIA de **16 A**.' },
        { say: 'Con 2,5 mm²: **18,5 A** admisibles y solo un **0,7 %** de caída. En trifásico, a igual potencia, la corriente y la caída son mucho menores.' },
      ],
    },
  ],
};
