// 1 · Protección contra incendios: qué es, qué medios hay y cómo funcionan
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, FIRE, FIREBG, RAIN, pipe, sprinkler, spray, flame, bie, extinguisher, hydrant, detector } from '../lib/drain.js';
import { tank, pump, valve } from '../lib/water.js';
import { section } from './s0-intro.js';

const si4 = 'CTE DB SI 4 · Instalaciones de protección contra incendios';

export default {
  n: 1, name: 'Protección contra incendios',
  sub: 'Prevenir, detectar y apagar: qué medios hay y cómo funciona cada uno.',
  slides: [
    {
      layout: 'wide', title: 'Tres niveles de protección: prevenir, detectar y extinguir',
      cite: 'CTE DB SI · RIPCI (RD 513/2017)',
      fig(F) {
        const g0 = F.at(0);
        // línea de tiempo de un incendio
        line(g0, 40, 420, 1460, 420, { color: C.ink2, w: 2, arrow: true });
        text(g0, 1450, 452, 'tiempo', { size: 16, anchor: 'end', color: C.muted });
        path(g0, 'M40,410 C300,408 420,400 520,370 C640,330 760,220 900,120 L1100,60', { color: FIRE, w: 4, draw: true });
        text(g0, 1110, 70, 'tamaño del fuego', { size: 17, color: FIRE });
        flame(g0, 300, 410, 0.5); flame(g0, 900, 140, 1.1);
        const layer = (g, x, w, col, title, sub) => {
          el(g, 'rect', { x, y: 470, width: w, height: 80, rx: 10, fill: '#fff', stroke: col, 'stroke-width': 2.4 });
          text(g, x + 18, 502, `**${title}**`, { size: 20, color: col });
          text(g, x + 18, 530, sub, { size: 15, color: C.ink2 });
        };
        layer(F.at(1), 40, 440, C.ink2, 'Protección pasiva', 'sectores, recorridos de evacuación, estructura');
        line(F.at(1), 40, 440, 1460, 440, { color: C.ink2, w: 1, dash: '4 6' });
        layer(F.at(2), 500, 400, UPC, 'Detección y alarma', 'detectores, pulsadores, sirenas');
        line(F.at(2), 520, 370, 520, 450, { color: UPC, w: 2.4 });
        text(F.at(2), 530, 360, 'se detecta', { size: 16, color: UPC });
        layer(F.at(3), 920, 540, FIRE, 'Extinción', 'extintores, BIE, rociadores, hidrantes, columna seca');
        line(F.at(3), 700, 300, 700, 450, { color: FIRE, w: 2.4 });
        text(F.at(3), 710, 290, 'se ataca', { size: 16, color: FIRE });
        const g4 = F.at(4);
        el(g4, 'rect', { x: 40, y: 20, width: 560, height: 120, rx: 12, fill: '#fff', stroke: FIRE, 'stroke-width': 2.4 });
        text(g4, 64, 58, 'Hoy: la **extinción con agua**', { size: 22, color: FIRE });
        text(g4, 64, 90, 'es una instalación de fontanería: tuberías,\nbombas, depósitos, caudal y presión.', { size: 17, color: C.ink2 });
      },
      steps: [
        'Un incendio crece muy despacio al principio y muy deprisa después. Todo el diseño consiste en **actuar en la parte lenta**.',
        'La **protección pasiva** es del edificio: sectores, puertas, recorridos de evacuación, estructura que aguanta.',
        'La **detección y alarma** acorta el tiempo hasta que alguien sabe que hay fuego: avisa para evacuar y para atacarlo.',
        'La **extinción** es lo que apaga: extintores, mangueras, rociadores.',
        'De todo eso, hoy nos ocupa la parte que es **fontanería**: la extinción con agua.',
      ],
    },
    {
      layout: 'wide', title: 'Cinco medios de extinción, de la mano al automático',
      cite: si4 + ' · RIPCI, Anexo I',
      fig(F) {
        const g0 = F.at(0);
        const S = section(g0, 360, 760);
        const items = [
          [1, 'Extintor', 'manual · los primeros\nminutos', g => extinguisher(g, S.x0 + 80, 465, 1.1)],
          [2, 'BIE', 'manguera conectada a\nla red, siempre en carga', g => { bie(g, S.x0 + 160, 260, 0.9); }],
          [3, 'Rociadores', 'automáticos: detectan,\navisan y apagan', g => { pipe(g, [[S.x0 + 300, 126], [S.x0 + 620, 126]], FIRE, { w: 4 }); [340, 440, 540].forEach(x => sprinkler(g, S.x0 + x, 132, 0.9)); }],
          [4, 'Columna seca', 'tubo vacío para los\nbomberos · edificios altos', g => { pipe(g, [[S.x0 + S.w - 60, 470], [S.x0 + S.w - 60, 140]], C.ink2, { w: 5, dash: '10 6' }); el(g, 'rect', { x: S.x0 + S.w + 6, y: 440, width: 30, height: 26, fill: '#fff', stroke: FIRE, 'stroke-width': 2.4 }); }],
          [5, 'Hidrante', 'exterior, red de la\ncalle o del recinto', g => hydrant(g, 220, 470, 1)],
        ];
        const pos = [[40, 60], [40, 200], [1180, 60], [1180, 200], [40, 340]];
        items.forEach(([i, a, b, draw], k) => {
          const g = F.at(i);
          draw(g);
          const [x, y] = pos[k];
          text(g, x, y + 26, `**${i} · ${a}**`, { size: 22, color: FIRE });
          text(g, x, y + 54, b, { size: 16, color: C.ink2 });
        });
      },
      steps: [
        'Una sección de edificio, de abajo arriba.',
        'El **extintor**: manual, para los primeros minutos. Ninguno a más de 15 m de cualquier punto.',
        'La **BIE**, boca de incendio equipada: una manguera en un armario, conectada a una red **siempre en carga**. La usan los ocupantes formados.',
        'Los **rociadores**: una red de tuberías en el techo que se abre sola sobre el fuego. Detectan, avisan y apagan.',
        'La **columna seca** es un tubo vacío: los bomberos conectan su camión abajo y sacan agua arriba. Para edificios de más de 24 m.',
        'El **hidrante** está fuera: es la toma de agua de los bomberos, en la calle o en el recinto.',
      ],
    },
    {
      layout: 'text', title: '¿Cuándo es obligatorio cada medio? Uso pública concurrencia',
      cite: 'CTE DB SI 4, tabla 1.1 (versión de 2025) · RIPCI (RD 513/2017), Anexo I',
      html: `
        <table class="grid itc">
          <tr><th>Instalación</th><th>Cuándo (DB SI 4, tabla 1.1)</th><th>Cómo (RIPCI, Anexo I)</th></tr>
          <tr data-step="0"><td><b>Extintores</b></td><td>Siempre: uno de eficacia 21A-113B a ≤ 15 m de recorrido de todo origen de evacuación</td><td>Parte superior a 0,80–1,20 m del suelo</td></tr>
          <tr data-step="1"><td><b>BIE</b></td><td>Si la superficie construida &gt; 500 m² · tipo 25 mm</td><td>2 BIE a la vez 1 h · BIE 25: 85 l/min a 4 bar · ≤ 50 m entre BIE</td></tr>
          <tr data-step="2"><td><b>Detección</b></td><td>Si la superficie construida &gt; 1 000 m²</td><td>Diseño según UNE 23007-14</td></tr>
          <tr data-step="2"><td><b>Alarma</b></td><td>Si la ocupación &gt; 500 personas, con megafonía</td><td>Pulsadores a ≤ 25 m de recorrido</td></tr>
          <tr data-step="3"><td><b>Columna seca</b></td><td>Si la altura de evacuación &gt; 24 m</td><td>DN 80, salidas de 45 mm en planta</td></tr>
          <tr data-step="3"><td><b>Hidrantes</b></td><td>En general, si hay más de 1 persona cada 5 m² y 2 000–10 000 m² construidos: uno hasta 10 000 m². En pública concurrencia, además, cines, teatros, auditorios y discotecas de 500–10 000 m²</td><td>≥ 500 l/min por salida durante ≥ 1 h</td></tr>
          <tr data-step="4"><td><b>Rociadores</b></td><td>No por superficie en este uso: solo si la altura de evacuación &gt; 80 m, o en cocinas &gt; 50 kW</td><td>Diseño según UNE-EN 12845</td></tr>
        </table>`,
      steps: [
        'El **extintor** es obligatorio siempre: a 15 m de recorrido como mucho.',
        'Las **BIE**, en pública concurrencia, a partir de **500 m²** construidos.',
        'La **detección**, a partir de **1 000 m²**; la **alarma**, con más de 500 ocupantes.',
        'La **columna seca** depende de la altura; los **hidrantes**, de la densidad de ocupación y de la superficie.',
        'Y los **rociadores**, que mucha gente da por supuestos, **no los exige** el DB SI en pública concurrencia por superficie. En comercial, sí: más de 1 500 m² con carga de fuego alta.',
      ],
      notes: 'El DB SI 4 dice CUÁNDO hay que poner cada instalación (según el uso y el tamaño); el RIPCI dice CÓMO deben ser (caudales, presiones, distancias, mantenimiento) y remite a las normas UNE de diseño: UNE 23500 (abastecimiento de agua), UNE-EN 12845 (rociadores), UNE 23007-14 (detección), UNE-EN 671 (BIE). Una terminal de aeropuerto se trata en la práctica como pública concurrencia; en DB SI 3 las zonas de público de terminales de transporte se ocupan a 10 m²/persona. Comercial: BIE > 500 m², alarma > 1 000 m², detección > 2 000 m², hidrantes 1 000–10 000 m², rociadores si la superficie de venta > 1 500 m² y la carga de fuego > 500 MJ/m².',
    },
    {
      layout: 'split', title: 'El rociador: una ampolla que se rompe a 68 °C',
      cite: 'UNE-EN 12845 · UNE-EN 12259-1',
      fig(F) {
        const g0 = F.at(0);
        line(g0, 20, 60, 880, 60, { color: C.ink2, w: 2 });
        pipe(g0, [[20, 80], [880, 80]], FIRE, { w: 6 });
        const xs = [150, 330, 510, 690];
        xs.forEach(x => { pipe(g0, [[x, 80], [x, 100]], FIRE, { w: 4 }); sprinkler(g0, x, 108, 1.3); });
        text(g0, 20, 40, 'red **mojada**: los tubos llenos de agua a presión', { size: 17, color: C.ink2 });
        // detalle
        const g1 = F.at(1);
        el(g1, 'rect', { x: 600, y: 190, width: 280, height: 200, rx: 12, fill: '#fff', stroke: C.line, 'stroke-width': 1.6 });
        sprinkler(g1, 740, 240, 3);
        text(g1, 790, 270, 'ampolla de\nlíquido', { size: 15, color: FIRE });
        text(g1, 620, 370, 'roja = 68 °C (la habitual)', { size: 15, color: C.ink2 });
        // fuego
        const g2 = F.at(2);
        flame(g2, 330, 545, 1.3);
        for (let i = 0; i < 5; i++) path(g2, `M${300 + i * 15},${470} q-10,-60 ${20 - i * 10},-${130 + i * 20}`, { color: C.soft, w: 2.4, dash: '4 6', opacity: 0.6 });
        text(g2, 380, 520, 'gases calientes\nsuben al techo', { size: 16, color: C.ink2 });
        const g3 = F.at(3);
        el(g3, 'ellipse', { cx: 330, cy: 121, rx: 6, ry: 11, fill: '#fbfaf7' });
        sprinkler(g3, 330, 108, 1.3, { burst: true });
        spray(g3, 330, 140, 380, 300);
        text(g3, 420, 200, 'solo se abre\n**el que está encima**', { size: 18, color: RAIN });
        const g4 = F.at(4);
        el(g4, 'rect', { x: 20, y: 572, width: 860, height: 56, rx: 10, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
        text(g4, 40, 607, 'Por eso no se dimensiona para todos los rociadores: solo para **los que se abrirán**.', { size: 19, color: C.ink2 });
      },
      steps: [
        'Una red de rociadores es una malla de tuberías en el techo, **llena de agua a presión** y cerrada.',
        'Cada rociador está taponado por una **ampolla de vidrio** con un líquido que se dilata. La roja revienta a **68 °C**.',
        'Cuando hay un fuego, los gases calientes suben y se acumulan bajo el techo.',
        'La ampolla que está **justo encima** revienta, y solo ese rociador se abre. La caída de presión hace sonar la alarma.',
        'Idea clave para el cálculo: **no se abren todos**. Se dimensiona para el grupo de rociadores que se abrirá en el peor sitio.',
      ],
      notes: 'Sistemas: mojado (lo habitual), seco (tubos con aire, para locales con riesgo de helada), acción previa (detección + rociador) y diluvio (rociadores abiertos, riesgos especiales).',
    },
    {
      layout: 'split', title: 'BIE y detección: lo que cubre cada uno',
      cite: 'RIPCI, Anexo I · UNE 23007-14',
      fig(F) {
        const g0 = F.at(0);
        const cx = 210, cy = 230, R = 170;     // 6,8 px/m → 25 m
        el(g0, 'circle', { cx, cy, r: R, fill: FIREBG, stroke: FIRE, 'stroke-width': 2, 'stroke-dasharray': '8 6' });
        bie(g0, cx - 22, cy - 26, 0.6);
        line(g0, cx, cy, cx + R * 0.8, cy - R * 0.6, { color: FIRE, w: 2.4, arrow: true });
        text(g0, cx + 60, cy - 70, '**25 m**', { size: 20, color: FIRE });
        text(g0, cx - R, cy + R + 40, '20 m de manguera + 5 m de chorro', { size: 16, color: C.ink2 });
        const g1 = F.at(1);
        F.table(1, 20, 470, ['BIE', 'Manguera', 'Caudal mín.', 'Presión mín.'], [['**25 mm**', 'semirrígida', '85 l/min', '4 bar'], ['**45 mm**', 'plana', '160 l/min', '3,5 bar']], 470, 36);
        // detección
        const g2 = F.at(2), dx = 520, dy = 120, s = 6;
        el(g2, 'rect', { x: dx, y: dy, width: 50 * s, height: 50 * s, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
        text(g2, dx, dy - 14, 'una sala de 50 × 50 m', { size: 15, color: C.muted });
        for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const x = dx + (i + 0.5) * 50 * s / 6, y = dy + (j + 0.5) * 50 * s / 6; circle(g2, x, y, 4.5, { fill: C.vap }); }
        text(g2, dx, dy + 50 * s + 30, '**humo**: ≈ 60–80 m² por detector', { size: 16, color: C.vap });
        text(g2, dx, dy + 50 * s + 54, '**calor**: ≈ 20–30 m² · más lento', { size: 16, color: FIRE });
      },
      steps: [
        'La **BIE** cubre un círculo: la manguera, de 20 m, más unos 5 m de chorro. **25 m** de radio.',
        'Dos tamaños: la de **25 mm**, semirrígida, que puede usar cualquiera, con **85 l/min a 4 bar**; la de **45 mm**, plana, para riesgos altos, con **160 l/min a 3,5 bar**.',
        'Los **detectores** también cubren una superficie: uno de humo cada 60 a 80 m², según la altura y el tamaño de la sala. Los de calor, menos, y más tarde.',
      ],
      notes: 'Caudales y presiones del RIPCI de 2017 (Anexo I, sección 1.ª, apartado 5). Los apuntes antiguos dan 1,6 y 3,2 l/s a 3,5 bar: son valores anteriores. Además: como mucho 50 m entre BIE vecinas, una BIE a menos de 5 m de cada salida de sector, y la boquilla a 1,50 m del suelo como máximo. Detección (UNE 23007-14, techo plano): humo 60 m² por detector en salas de más de 80 m² y hasta 6 m de altura, 80 m² entre 6 y 12 m; calor 20 m² (30 m² en salas de hasta 30 m²).',
    },
    {
      layout: 'wide', title: 'Cómo llega el agua: reserva, bombas y red',
      cite: 'UNE 23500 · Sistemas de abastecimiento de agua contra incendios',
      fig(F) {
        const g0 = F.at(0);
        tank(g0, 40, 150, 200, 260, { label: 'Reserva', sub: 'm³ para 1 h', size: 24 });
        text(g0, 40, 130, '**depósito** propio', { size: 18 });
        const g1 = F.at(1);
        const ps = [['principal', 'eléctrica', 360, 220], ['reserva', 'diésel', 360, 340]];
        ps.forEach(([a, b, x, y]) => { pipe(g1, [[240, y], [x - 26, y]], FIRE, { w: 5 }); pump(g1, x, y, 24, FIRE); pipe(g1, [[x + 26, y], [520, y], [520, 280]], FIRE, { w: 5 }); text(g1, x, y + 52, `**${a}**`, { size: 16, anchor: 'middle' }); text(g1, x, y + 72, b, { size: 14, anchor: 'middle', color: C.muted }); });
        const g2 = F.at(2);
        pump(g2, 450, 110, 16, C.ink2); pipe(g2, [[240, 170], [300, 170], [300, 110], [434, 110]], C.ink2, { w: 3 }); pipe(g2, [[466, 110], [520, 110], [520, 280]], C.ink2, { w: 3 });
        text(g2, 450, 76, '**jockey**: mantiene la presión', { size: 15, anchor: 'middle', color: C.ink2 });
        const g3 = F.at(3);
        pipe(g3, [[520, 280], [1460, 280]], FIRE, { w: 6 });
        [700, 900].forEach(x => { pipe(g3, [[x, 280], [x, 200]], FIRE, { w: 4 }); bie(g3, x - 24, 120, 0.7); });
        pipe(g3, [[1100, 280], [1100, 140], [1440, 140]], FIRE, { w: 4 });
        [1160, 1260, 1360].forEach(x => sprinkler(g3, x, 146, 0.9));
        text(g3, 700, 330, 'red de BIE', { size: 16, color: FIRE });
        text(g3, 1100, 330, 'puesto de control y red de rociadores', { size: 16, color: FIRE });
        valve(g3, 1100, 230, 12, FIRE, true);
        const g4 = F.at(4);
        el(g4, 'rect', { x: 40, y: 440, width: 1420, height: 90, rx: 12, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
        text(g4, 64, 478, 'Dimensionar es responder a dos preguntas: **¿cuánto caudal y a qué presión?** (bombas y tuberías)', { size: 20, color: C.ink2 });
        text(g4, 64, 508, 'y **¿durante cuánto tiempo?** (volumen del depósito).', { size: 20, color: C.ink2 });
      },
      steps: [
        'Si la red de la calle no garantiza caudal y presión, la instalación tiene su propia **reserva de agua**.',
        'Un **grupo de bombeo** contra incendios: una bomba principal eléctrica y otra de reserva, normalmente **diésel**, que funciona aunque se corte la luz.',
        'Una bomba pequeña, la **jockey** o bomba auxiliar de mantenimiento de presión, repone las pequeñas fugas para que la red esté siempre a presión. Así, una caída de presión significa que se ha abierto algo de verdad, y entonces arranca la bomba principal.',
        'De ahí salen la red de **BIE** y, por su puesto de control, la de **rociadores**.',
        'Y el dimensionado se reduce a dos preguntas: **caudal y presión**, y **autonomía**.',
      ],
    },
  ],
};
