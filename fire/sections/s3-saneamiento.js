// 3 · Saneamiento: qué agua sale del edificio, cómo baja y por qué hay que ventilarla
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, WASTE, WASTEBG, RAIN, RAINBG, AIR, pipe, trap, grate } from '../lib/drain.js';
import { pump, valve } from '../lib/water.js';

const hs5 = 'CTE DB HS 5 · Evacuación de aguas';

// una bajante vista en sección: tubo de x a x+w, de y1 a y2
function stackTube(g, x, y1, y2, w = 46) {
  el(g, 'rect', { x, y: y1, width: w, height: y2 - y1, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
}

export default {
  n: 3, name: 'Saneamiento',
  sub: 'Por dónde sale el agua, cómo baja y por qué necesita aire.',
  slides: [
    {
      layout: 'wide', title: 'Tres aguas, y una decisión: ¿juntas o separadas?',
      cite: hs5 + ' · 3.2',
      fig(F) {
        const card = (g, x, title, sub, col, bg) => { box(g, x, 10, 440, 120, { stroke: col, fill: bg, sw: 2.4 }); text(g, x + 22, 52, title, { size: 25, weight: 700, color: col }); text(g, x + 22, 86, sub, { size: 17, color: C.ink2, lh: 1.3 }); };
        card(F.at(0), 20, 'Residuales', 'inodoros, lavabos, duchas, fregaderos…\nmateria orgánica: huelen y fermentan', WASTE, WASTEBG);
        card(F.at(1), 520, 'Pluviales', 'cubiertas, patios y terrazas\nlimpias: a la red o a aprovechamiento', RAIN, RAINBG);
        card(F.at(2), 1020, 'Industriales', 'cocinas industriales, talleres, garajes…\ngrasas, aceites, químicos: tratar antes', C.sens, '#f8ebd9');
        // separativa frente a mixta
        const g3 = F.at(3), y = 230;
        text(g3, 20, y, '**Red separativa** · dos tubos hasta la calle', { size: 22, color: UPC });
        pipe(g3, [[40, y + 60], [640, y + 60]], WASTE, { w: 7, arrow: true });
        pipe(g3, [[40, y + 120], [640, y + 120]], RAIN, { w: 7, arrow: true });
        text(g3, 660, y + 66, 'colector de residuales', { size: 18, color: WASTE });
        text(g3, 660, y + 126, 'colector de pluviales', { size: 18, color: RAIN });
        const g4 = F.at(4), x2 = 920;
        text(g4, x2, y, '**Red mixta** · se juntan al final', { size: 22, color: UPC });
        pipe(g4, [[x2, y + 60], [x2 + 260, y + 60], [x2 + 300, y + 90]], WASTE, { w: 7 });
        pipe(g4, [[x2, y + 120], [x2 + 260, y + 120], [x2 + 300, y + 100]], RAIN, { w: 7 });
        el(g4, 'rect', { x: x2 + 300, y: y + 62, width: 70, height: 70, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
        path(g4, `M${x2 + 318},${y + 80} v30 a8,8 0 0 0 16,0 v-14`, { color: C.ink2, w: 2.4 });
        pipe(g4, [[x2 + 370, y + 97], [x2 + 470, y + 97]], C.ink2, { w: 8, arrow: true });
        text(g4, x2, y + 165, 'arqueta **sifónica**: los gases de la alcantarilla\nno suben por las bajantes de pluviales', { size: 16, color: C.ink2 });
        const g5 = F.at(5);
        box(g5, 20, 440, 1440, 90, { stroke: UPC, sw: 2.4 });
        text(g5, 44, 478, 'Dentro del edificio, **siempre separadas**. Fuera, depende de la red municipal: si la calle tiene dos colectores, el edificio entrega dos.', { size: 21, color: C.ink2 });
        text(g5, 44, 510, '_Las pluviales separadas se pueden aprovechar (riego, inodoros) y no sobrecargan la depuradora cuando llueve._', { size: 17 });
      },
      steps: [
        'Las **residuales** son las de los aparatos: llevan materia orgánica, huelen y fermentan.',
        'Las **pluviales** son la lluvia de cubiertas y patios: casi limpias, pero llegan de golpe y en gran cantidad.',
        'Las **industriales** llevan grasas o químicos y necesitan un tratamiento antes de salir. En una terminal, la cocina de una cafetería.',
        'Una red **separativa** las lleva por tubos distintos hasta la calle.',
        'En una red **mixta** se juntan al final, siempre con un **cierre hidráulico** entre medias.',
        'La regla práctica: dentro del edificio, **separadas**; la unión, si la hay, en el último punto antes de salir.',
      ],
    },
    {
      layout: 'wide', title: 'El recorrido: del aparato a la alcantarilla',
      cite: hs5 + ' · 3.3 · Elementos de la red',
      fig(F) {
        const g0 = F.at(0);
        // plantas
        [120, 270, 420].forEach(y => line(g0, 60, y, 900, y, { color: C.line, w: 2 }));
        line(g0, 60, 470, 1460, 470, { color: C.ink2, w: 2 });
        text(g0, 1300, 462, 'rasante', { size: 15, color: C.muted });
        // aparato + sifón + derivación (planta 2)
        const ap = (g, y) => { el(g, 'rect', { x: 120, y: y - 70, width: 70, height: 26, rx: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 2 }); return trap(g, 140, y - 44, { w: 26, depth: 24, seal: 12, sw: 4 }); };
        const t = ap(g0, 270);
        text(g0, 120, 180, '**aparato**', { size: 17 });
        text(g0, 200, 262, '**sifón**', { size: 16, color: WASTE });
        const g1 = F.at(1);
        pipe(g1, [[t.out[0], t.out[1]], [560, t.out[1] + 14]], WASTE, { w: 4 });
        text(g1, 300, t.out[1] - 14, '**derivación** · con pendiente', { size: 16, color: WASTE });
        const t2 = ap(g1, 420); pipe(g1, [t2.out, [560, t2.out[1] + 14]], WASTE, { w: 4 });
        const g2 = F.at(2);
        pipe(g2, [[580, 60], [580, 500]], WASTE, { w: 8 });
        text(g2, 600, 200, '**bajante**', { size: 19, color: WASTE });
        line(g2, 580, 60, 580, 30, { color: AIR, w: 3, arrow: true });
        text(g2, 594, 40, 'ventilación primaria', { size: 15, color: AIR });
        const g3 = F.at(3);
        pipe(g3, [[580, 500], [600, 520], [900, 536]], WASTE, { w: 7 });
        el(g3, 'rect', { x: 900, y: 500, width: 60, height: 60, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
        text(g3, 640, 566, '**colector** enterrado\npendiente ≥ 2 %', { size: 16, color: WASTE });
        text(g3, 930, 590, '**arqueta**', { size: 16, anchor: 'middle' });
        const g4 = F.at(4);
        pipe(g4, [[960, 536], [1160, 546]], WASTE, { w: 7 });
        el(g4, 'rect', { x: 1160, y: 500, width: 80, height: 76, fill: '#fff', stroke: C.ink, 'stroke-width': 2.8 });
        text(g4, 1200, 610, '**pozo general**', { size: 16, anchor: 'middle' });
        pipe(g4, [[1240, 550], [1460, 560]], C.ink2, { w: 9, arrow: true });
        text(g4, 1300, 530, 'acometida', { size: 15, color: C.muted });
        el(g4, 'ellipse', { cx: 1440, cy: 560, rx: 22, ry: 34, fill: 'none', stroke: C.ink2, 'stroke-width': 2.4 });
        text(g4, 1440, 612, 'alcantarilla', { size: 15, anchor: 'middle', color: C.muted });
        const g5 = F.at(5);
        el(g5, 'rect', { x: 760, y: 0, width: 700, height: 140, rx: 14, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
        text(g5, 784, 38, 'El agua **siempre baja**: de cada aparato a la calle,', { size: 20, color: C.ink2 });
        text(g5, 784, 68, 'los tubos **solo crecen** aguas abajo,', { size: 20, color: C.ink2 });
        text(g5, 784, 98, 'y en cada cambio de dirección, una **tapa para limpiar**.', { size: 20, color: C.ink2 });
        F.svg.querySelectorAll(':scope > g').forEach(g => g.setAttribute('transform', 'translate(100,0) scale(0.88)'));
      },
      steps: [
        'Todo empieza en el **aparato**, y justo debajo, en su **sifón**: un tapón de agua que impide que los gases suban a la habitación.',
        'La **derivación** lleva el agua de cada aparato, con pendiente, hasta la bajante.',
        'La **bajante** es el tubo vertical que recoge todas las plantas. Arriba sale por la cubierta: es su **ventilación primaria**.',
        'Abajo, un codo suave la entrega al **colector**, colgado del techo del sótano o enterrado, y las **arquetas** permiten registrarlo.',
        'El último registro es el **pozo general**; desde él, la acometida a la **alcantarilla**.',
        'Tres reglas que no fallan: el agua siempre baja, los diámetros nunca disminuyen y todo tramo se puede **limpiar**.',
      ],
    },
    {
      layout: 'split', title: 'Una bajante no va llena: lleva un tubo de aire dentro',
      cite: 'Wyly y Eaton (1961), NBS · UNE-EN 12056-2',
      fig(F) {
        const g0 = F.at(0), x = 160, w = 60;
        stackTube(g0, x, 40, 520, w);
        pipe(g0, [[40, 120], [x, 150]], WASTE, { w: 6 });
        text(g0, 30, 100, 'entrada de agua', { size: 16, color: WASTE });
        // película anular
        const g1 = F.at(1);
        path(g1, `M${x + 2},150 C${x + 22},200 ${x + 8},230 ${x + 8},300 L${x + 8},520`, { color: RAIN, w: 9, opacity: 0.7 });
        path(g1, `M${x + w - 2},170 C${x + w - 14},220 ${x + w - 8},240 ${x + w - 8},300 L${x + w - 8},520`, { color: RAIN, w: 9, opacity: 0.7 });
        text(g1, x + w + 20, 250, 'el agua se pega a la pared\nen una **película anular**', { size: 18, color: RAIN });
        // velocidad terminal
        const g2 = F.at(2);
        line(g2, x - 20, 200, x - 20, 330, { color: C.ink2, w: 2, start: true, arrow: true });
        text(g2, x - 30, 270, '≈ 3–5 m', { size: 16, anchor: 'end', color: C.ink2 });
        text(g2, x + w + 20, 340, '…y deja de acelerar: **velocidad terminal**\n(unos 3–5 m/s, el rozamiento\ncon la pared frena la caída)', { size: 18, color: C.ink2 });
        // núcleo de aire
        const g3 = F.at(3);
        for (let y = 90; y < 500; y += 52) line(g3, x + w / 2, y, x + w / 2, y + 30, { color: AIR, w: 3, arrow: true });
        text(g3, x + w + 20, 450, 'en el centro, **aire** arrastrado\nhacia abajo: hay que reponerlo\npor arriba', { size: 18, color: AIR });
        // perfil de presiones
        const g4 = F.at(4), px = 700;
        line(g4, px, 40, px, 530, { color: C.ink2, w: 1.6 });
        text(g4, px, 30, 'presión del aire', { size: 15, anchor: 'middle', color: C.muted });
        text(g4, px - 60, 560, '−', { size: 26, anchor: 'middle', color: UPC });
        text(g4, px + 60, 560, '+', { size: 26, anchor: 'middle', color: C.hot });
        path(g4, `M${px},50 C${px - 10},120 ${px - 110},150 ${px - 120},200 C${px - 120},280 ${px - 60},340 ${px - 30},400 C${px},440 ${px + 60},480 ${px + 110},515`, { color: UPC, w: 4, draw: true });
        text(g4, px - 130, 230, 'succión', { size: 16, anchor: 'end', color: UPC });
        text(g4, px + 100, 480, 'sobrepresión\nen el pie', { size: 16, color: C.hot });
        // resalto en el pie
        const g5 = F.at(5);
        pipe(g5, [[x, 520], [x, 560], [x + 380, 580]], WASTE, { w: 8 });
        el(g5, 'path', { d: `M${x + 60},560 q40,-24 90,-6 q40,10 120,16 v14 h-210 z`, fill: RAIN, opacity: 0.45 });
        text(g5, x + 80, 620, '**resalto hidráulico**: el agua frena de golpe', { size: 17, color: C.ink2 });
      },
      steps: [
        'Sigamos el agua de un lavabo que entra en la bajante.',
        'No cae por el centro: se pega a la pared y baja formando una **película anular**.',
        'Acelera durante los primeros metros y alcanza una **velocidad terminal**: el rozamiento con la pared impide que siga acelerando.',
        'En el centro queda un **núcleo de aire** que el agua arrastra hacia abajo. Ese aire tiene que entrar por algún sitio.',
        'Resultado: **depresión** en la parte alta, donde entra el agua, y **sobrepresión** en el pie.',
        'Al girar a horizontal el agua frena de golpe, con un **resalto hidráulico** que puede taponar el tubo y empujar el aire hacia arriba.',
      ],
      notes: 'Wyly, R. S.; Eaton, H. N. (1961). Capacities of stacks in sanitary drainage systems for buildings. NBS Monograph 31. Es el origen de la regla de que la bajante solo puede ir llena en una fracción de su sección (del orden de 1/4 a 1/3).',
    },
    {
      layout: 'split', title: 'El sifón: un tapón de agua entre la casa y la alcantarilla',
      cite: hs5 + ' · 3.3.1.1',
      fig(F) {
        const g0 = F.at(0);
        const t = trap(g0, 240, 80, { w: 130, depth: 250, seal: 150, sw: 6, tw: 44 });
        text(g0, 180, 70, 'del aparato', { size: 18, color: C.ink2 });
        text(g0, t.out[0] + 10, t.out[1] - 16, 'a la red', { size: 18, color: C.ink2 });
        const g1 = F.at(1);
        // corona y fondo
        line(g1, 200, t.weir, 540, t.weir, { color: C.hot, w: 2, dash: '7 6' });
        line(g1, 200, t.dipIn, 540, t.dipIn, { color: C.hot, w: 2, dash: '7 6' });
        line(g1, 560, t.weir, 560, t.dipIn, { color: C.hot, w: 2.4, start: true, arrow: true });
        text(g1, 576, (t.weir + t.dipIn) / 2 + 6, '**cierre hidráulico**', { size: 20, color: C.hot });
        text(g1, 576, (t.weir + t.dipIn) / 2 + 34, '50 a 100 mm', { size: 18, color: C.ink2 });
        const g2 = F.at(2);
        line(g2, t.out[0] + 40, t.out[1] - 60, t.out[0] - 10, t.out[1] - 20, { color: AIR, w: 3, arrow: true });
        text(g2, t.out[0] - 60, t.out[1] - 80, 'gases de la red', { size: 17, color: AIR });
        circle(g2, 300, t.crown - 40, 18, { fill: 'none', stroke: C.hot, 'stroke-width': 3 });
        line(g2, 287, t.crown - 53, 313, t.crown - 27, { color: C.hot, w: 3 });
        const g3 = F.at(3), y3 = 500;
        const kinds = [['sifón en S o en P', 'cada aparato'], ['bote sifónico', 'varios aparatos\nde un baño'], ['sumidero sifónico', 'suelos y\ncubiertas'], ['arqueta sifónica', 'antes de\nunir redes']];
        kinds.forEach(([a, b], i) => { box(g3, 10 + i * 220, y3, 205, 92, { stroke: WASTE, sw: 2 }); text(g3, 22 + i * 220, y3 + 32, `**${a}**`, { size: 17, color: WASTE }); text(g3, 22 + i * 220, y3 + 58, b, { size: 15, color: C.ink2 }); });
      },
      steps: [
        'Cada aparato vierte a través de un **sifón**: un tubo en U que siempre se queda con agua.',
        'La altura de agua entre el vertedero de salida y el codo es el **cierre hidráulico**. El CTE pide al menos **50 mm** (70 mm en aparatos de uso discontinuo) y no más de **100 mm**: menos se vacía, más retiene suciedad.',
        'Ese tapón de agua deja pasar el agua sucia pero **no el aire de la red**: sin él, los olores y los gases entrarían en el baño.',
        'Hay sifones **individuales**, **botes sifónicos** que sirven a varios aparatos, **sumideros sifónicos** y **arquetas sifónicas**.',
      ],
    },
    {
      layout: 'wide', title: 'Tres maneras de vaciar un sifón',
      cite: hs5 + ' · 3.3.3 · Sistemas de ventilación',
      fig(F) {
        const panel = (i, title, sub, draw) => {
          const g = F.at(i + 1), x = 20 + i * 490;
          box(g, x, 0, 460, 480, { stroke: C.line, sw: 1.6 });
          text(g, x + 20, 40, `**${title}**`, { size: 23, color: UPC });
          text(g, x + 20, 400, sub, { size: 17, color: C.ink2, lh: 1.3 });
          draw(g, x);
        };
        const tube = (g, x, h = 300) => el(g, 'rect', { x, y: 60, width: 40, height: h, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 });
        panel(0, 'Compresión', 'mucha agua baja a la vez y forma un **pistón**\nque empuja el aire de abajo: el aire\n**sale por el sifón** de las plantas bajas', (g, x) => {
          tube(g, x + 330);
          el(g, 'rect', { x: x + 332, y: 140, width: 36, height: 46, fill: RAIN, opacity: 0.7 });
          line(g, x + 350, 196, x + 350, 270, { color: C.hot, w: 3, arrow: true });
          const t = trap(g, x + 80, 230, { w: 40, depth: 50, seal: 24, sw: 3, tw: 14, level: 0.35 });
          pipe(g, [t.out, [x + 330, t.out[1] + 12]], WASTE, { w: 4 });
          line(g, x + 320, t.out[1] + 22, x + 200, t.out[1] + 12, { color: C.hot, w: 3, arrow: true });
          for (let k = 0; k < 3; k++) circle(g, x + 88 + k * 9, 212 - k * 16, 5 - k, { fill: 'none', stroke: C.hot, 'stroke-width': 2 });
          text(g, x + 30, 200, 'burbujeo', { size: 15, color: C.hot });
        });
        panel(1, 'Aspiración', 'el pistón de agua pasa por delante\nde una derivación y deja **depresión detrás**:\nel sifón de esa planta se **succiona**', (g, x) => {
          tube(g, x + 330);
          el(g, 'rect', { x: x + 332, y: 230, width: 36, height: 46, fill: RAIN, opacity: 0.7 });
          text(g, x + 350, 200, '−', { size: 34, anchor: 'middle', color: UPC });
          const t = trap(g, x + 80, 110, { w: 40, depth: 50, seal: 24, sw: 3, tw: 14, level: 0.3 });
          pipe(g, [t.out, [x + 330, t.out[1] + 12]], WASTE, { w: 4 });
          line(g, x + 200, t.out[1] + 22, x + 320, t.out[1] + 30, { color: UPC, w: 3, arrow: true });
        });
        panel(2, 'Autosifonamiento', 'una derivación **larga y estrecha** se llena\nentera: el propio aparato, al vaciarse,\n**arrastra el agua** de su sifón', (g, x) => {
          tube(g, x + 390);
          const t = trap(g, x + 50, 130, { w: 40, depth: 50, seal: 24, sw: 3, tw: 14, level: 0.25 });
          pipe(g, [t.out, [x + 390, t.out[1] + 50]], WASTE, { w: 14 });
          pipe(g, [t.out, [x + 390, t.out[1] + 50]], RAIN, { w: 10, opacity: 0.8 });
          text(g, x + 200, t.out[1] + 80, 'tubo lleno de agua', { size: 15, color: RAIN });
        });
        const g4 = F.at(4);
        el(g4, 'rect', { x: 20, y: 500, width: 1440, height: 54, rx: 10, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
        text(g4, 740, 534, 'Las tres tienen la misma cura: **dejar entrar o salir aire** cerca del sifón, para que la presión no lo empuje ni lo chupe.', { size: 20, anchor: 'middle', color: C.ink2 });
      },
      steps: [
        'Un sifón bien hecho solo falla por una razón: **diferencias de presión** del aire dentro de la red. Hay tres.',
        '**Compresión**: una descarga grande forma un pistón de agua que comprime el aire de abajo, y el aire escapa burbujeando por los sifones de las plantas bajas.',
        '**Aspiración**: al pasar el pistón, deja depresión detrás y **chupa** el agua de los sifones de las plantas altas.',
        '**Autosifonamiento**: si la derivación es larga y estrecha, el agua del propio aparato llena el tubo y arrastra el cierre. Por eso el CTE limita longitudes y pendientes.',
        'Y la solución común es **ventilar**: dar al aire un camino que no pase por el sifón.',
      ],
    },
    {
      layout: 'split', title: 'Ventilación: primaria, secundaria y terciaria',
      cite: hs5 + ' · 3.3.3',
      fig(F) {
        const col = (g, x, label, floors = 4) => {
          el(g, 'rect', { x, y: 70, width: 26, height: 430, fill: '#fff', stroke: WASTE, 'stroke-width': 2.4 });
          line(g, x + 13, 70, x + 13, 34, { color: AIR, w: 3, arrow: true });
          text(g, x + 13, 538, label, { size: 18, weight: 700, anchor: 'middle', color: UPC });
          for (let i = 0; i < floors; i++) { const y = 150 + i * 105; pipe(g, [[x - 80, y - 10], [x, y]], WASTE, { w: 3 }); }
        };
        const roof = g => { line(g, 30, 90, 880, 90, { color: C.ink2, w: 2 }); text(g, 860, 80, 'cubierta', { size: 15, anchor: 'end', color: C.muted }); };
        const g0 = F.at(0); roof(g0);
        col(g0, 150, 'primaria');
        line(g0, 190, 90, 190, 50, { color: C.ink2, w: 1.6, start: true, arrow: true });
        text(g0, 198, 66, '≥ 1,3 m', { size: 15, color: C.ink2 });
        const g1 = F.at(1);
        col(g1, 400, 'secundaria');
        el(g1, 'rect', { x: 450, y: 50, width: 16, height: 450, fill: '#fff', stroke: AIR, 'stroke-width': 2.4 });
        [180, 390].forEach(y => pipe(g1, [[426, y + 20], [450, y]], AIR, { w: 3 }));
        const g2 = F.at(2);
        col(g2, 670, 'terciaria');
        el(g2, 'rect', { x: 720, y: 50, width: 16, height: 450, fill: '#fff', stroke: AIR, 'stroke-width': 2.4 });
        for (let i = 0; i < 4; i++) { const y = 150 + i * 105; pipe(g2, [[600, y - 10], [600, y - 40], [720, y - 40]], AIR, { w: 2.4 }); }
        const g3 = F.at(3);
        circle(g3, 163, 590, 14, { fill: '#fff', stroke: AIR, 'stroke-width': 3 });
        text(g3, 190, 596, '**válvula de aireación**: deja entrar aire, no lo deja salir', { size: 17, color: C.ink2 });
      },
      steps: [
        'La **primaria** es la bajante prolongada por encima de la cubierta: al menos 1,3 m, o 2 m si la cubierta es transitable. Obligatoria siempre; basta en edificios de **menos de 7 plantas** (11 si la bajante va sobredimensionada).',
        'La **secundaria** es una columna de aire paralela, unida a la bajante cada pocas plantas: evita la compresión y la aspiración. Hace falta a partir de **7 plantas**.',
        'La **terciaria** ventila cada sifón uno a uno: para edificios de **más de 14 plantas** o con derivaciones de **más de 5 m**.',
        'Donde no se puede subir a la cubierta, una **válvula de aireación** deja entrar el aire cuando hay depresión y se cierra cuando hay presión.',
      ],
    },
    {
      layout: 'split', title: 'La red pequeña: un baño público',
      cite: hs5 + ' · 3.3.1.2',
      fig(F) {
        const g0 = F.at(0), sx = 40, sy = 20, S = 58;        // 58 px por metro
        el(g0, 'rect', { x: sx, y: sy, width: 10 * S, height: 7 * S, fill: '#fff', stroke: C.ink, 'stroke-width': 3 });
        text(g0, sx + 10 * S + 14, sy + 7 * S, 'planta\n10 × 7 m', { size: 15, color: C.muted });
        const bx = sx + 4.4 * S, by = sy + 4.6 * S;
        circle(g0, bx, by, 13, { fill: WASTE });
        text(g0, bx - 20, by + 6, 'bajante', { size: 16, anchor: 'end', color: WASTE });
        const g1 = F.at(1);
        for (let i = 0; i < 4; i++) { const x = sx + 0.8 * S + i * 1.1 * S; el(g1, 'rect', { x: x - 15, y: sy + 8, width: 30, height: 40, rx: 13, fill: '#fff', stroke: C.ink2, 'stroke-width': 2 }); pipe(g1, [[x, sy + 48], [x, sy + 1.1 * S]], WASTE, { w: 4 }); }
        pipe(g1, [[sx + 0.8 * S, sy + 1.1 * S], [bx, sy + 1.1 * S], [bx, by - 13]], WASTE, { w: 6 });
        text(g1, bx + 14, sy + 1.9 * S, 'inodoros: colector de 100 mm;\nel primero, a **≤ 1 m** de la\nbajante o con manguetón propio', { size: 15, color: C.ink2 });
        const g2 = F.at(2), gx = sx + 7.4 * S, gy = sy + 5.2 * S;
        for (let i = 0; i < 5; i++) { const x = sx + 5.8 * S + i * 0.8 * S; el(g2, 'ellipse', { cx: x, cy: sy + 6.5 * S, rx: 19, ry: 13, fill: '#fff', stroke: C.ink2, 'stroke-width': 2 }); pipe(g2, [[x, sy + 6.5 * S - 13], [gx, gy + 14]], WASTE, { w: 2 }); }
        grate(g2, gx, gy, 14, WASTE);
        pipe(g2, [[gx - 14, gy], [bx + 13, by]], WASTE, { w: 4 });
        text(g2, gx - 24, gy - 44, '**bote sifónico**\na ≤ 2 m de la bajante', { size: 15, anchor: 'end', color: C.ink2 });
        F.table(3, 0, 450, ['Derivación', 'Longitud', 'Pendiente'], [
          ['lavabo, fregadero (sifón propio)', '≤ 4 m', '2,5 – 5 %'],
          ['ducha, bañera', '—', '≤ 10 %'],
          ['bote sifónico → bajante', '≤ 2 m', '2 – 4 %'],
        ], 880, 34);
      },
      steps: [
        'Un núcleo de baños como los de la terminal: la **bajante** en el centro, y alrededor, los aparatos.',
        'Los **inodoros** son los que más agua vierten de golpe: van con colector propio de 100 mm, lo más cerca posible de la bajante.',
        'Los **lavabos** pueden juntarse en un **bote sifónico**, que tiene que estar a menos de 2 m de la bajante.',
        'El CTE fija longitudes y pendientes máximas: son las que evitan el **autosifonamiento** que acabamos de ver.',
      ],
    },
    {
      layout: 'wide', title: 'Bajo el edificio: colectores, arquetas y pozo general',
      cite: hs5 + ' · 3.3.1.4 y 3.3.1.5',
      fig(F) {
        const g0 = F.at(0);
        line(g0, 20, 120, 1460, 120, { color: C.ink2, w: 2 });
        text(g0, 230, 108, 'suelo de planta baja', { size: 15, color: C.muted });
        const arq = (g, x, y, lab) => { el(g, 'rect', { x: x - 30, y: y - 30, width: 60, height: 70, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 }); if (lab) text(g, x, y + 66, lab, { size: 15, anchor: 'middle', color: C.ink2 }); };
        // bajantes que llegan
        [[150, 200], [520, 230]].forEach(([x, y]) => pipe(g0, [[x, 20], [x, y]], WASTE, { w: 6 }));
        arq(g0, 150, 230, 'a pie de bajante');
        const g1 = F.at(1);
        pipe(g1, [[180, 240], [490, 250]], WASTE, { w: 6 });
        arq(g1, 520, 260, 'de paso');
        pipe(g1, [[550, 270], [860, 280]], WASTE, { w: 6 });
        line(g1, 200, 300, 480, 310, { color: C.ink2, w: 1.6, start: true, arrow: true });
        text(g1, 340, 340, '≤ 15 m entre registros · pendiente ≥ 2 %', { size: 16, anchor: 'middle', color: C.ink2 });
        const g2 = F.at(2);
        // separador de grasas de la cocina
        pipe(g2, [[890, 20], [890, 160]], C.sens, { w: 5 });
        el(g2, 'rect', { x: 840, y: 160, width: 110, height: 80, fill: '#f8ebd9', stroke: C.sens, 'stroke-width': 2.4 });
        el(g2, 'rect', { x: 842, y: 162, width: 106, height: 16, fill: C.sens, opacity: 0.6 });
        text(g2, 960, 180, '**separador de grasas**', { size: 15, color: C.sens });
        text(g2, 960, 200, 'cocina de la cafetería', { size: 14, color: C.muted });
        pipe(g2, [[950, 220], [1060, 290]], WASTE, { w: 6 });
        const g3 = F.at(3);
        arq(g3, 1090, 300, '');
        pipe(g3, [[860, 280], [1060, 296]], WASTE, { w: 6 });
        el(g3, 'rect', { x: 1060, y: 270, width: 60, height: 100, fill: '#fff', stroke: C.ink, 'stroke-width': 3 });
        text(g3, 1090, 400, '**pozo general**', { size: 16, anchor: 'middle' });
        text(g3, 1090, 420, 'último registro, dentro de la parcela', { size: 14, anchor: 'middle', color: C.muted });
        pipe(g3, [[1120, 330], [1440, 350]], C.ink2, { w: 8, arrow: true });
        text(g3, 1300, 330, 'acometida a la red pública', { size: 15, anchor: 'middle', color: C.muted });
        const g4 = F.at(4);
        el(g4, 'rect', { x: 20, y: 450, width: 1440, height: 90, rx: 12, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
        text(g4, 44, 488, 'Las **arquetas** se ponen a pie de bajante, en cada encuentro, en cada cambio de dirección y cada 15 m como mucho.', { size: 20, color: C.ink2 });
        text(g4, 44, 518, '_A una arqueta no deben llegar más de tres colectores: debilitarían sus paredes._', { size: 17 });
      },
      steps: [
        'Cada bajante entrega en una **arqueta a pie de bajante**: un pozo pequeño, registrable, donde empieza el colector.',
        'Los colectores enterrados van con **pendiente de al menos el 2 %**, y entre dos registros no puede haber más de **15 m**.',
        'Las aguas con grasa de una cocina pasan antes por un **separador de grasas**: si llegan a la red, se solidifican y la atascan.',
        'Todo acaba en el **pozo general**, el último registro dentro de la parcela, y de ahí a la red pública.',
        'Arquetas en cada encuentro, cada cambio de dirección y cada 15 m: el colector tiene que poder **limpiarse** entero.',
      ],
    },
    {
      layout: 'split', title: 'Cuando la alcantarilla está más alta: bombeo',
      cite: hs5 + ' · 3.3.2',
      fig(F) {
        const g0 = F.at(0);
        line(g0, 20, 120, 880, 120, { color: C.ink2, w: 2 });
        text(g0, 30, 108, 'calle', { size: 15, color: C.muted });
        el(g0, 'ellipse', { cx: 820, cy: 200, rx: 30, ry: 44, fill: 'none', stroke: C.ink2, 'stroke-width': 2.4 });
        text(g0, 820, 270, 'alcantarilla', { size: 15, anchor: 'middle', color: C.muted });
        line(g0, 20, 330, 560, 330, { color: C.ink2, w: 2 });
        text(g0, 30, 318, 'sótano', { size: 15, color: C.muted });
        pipe(g0, [[60, 340], [60, 400], [260, 420]], WASTE, { w: 6 });
        text(g0, 70, 460, 'red del sótano,\npor debajo de la acometida', { size: 15, color: C.ink2 });
        const g1 = F.at(1);
        el(g1, 'rect', { x: 260, y: 380, width: 260, height: 220, fill: '#fff', stroke: C.ink, 'stroke-width': 3 });
        el(g1, 'rect', { x: 262, y: 470, width: 256, height: 128, fill: WASTE, opacity: 0.25 });
        pump(g1, 330, 560, 22, C.ink, -90); pump(g1, 450, 560, 22, C.ink, -90);
        text(g1, 390, 630, '**pozo de bombeo** · dos bombas', { size: 16, anchor: 'middle' });
        const g2 = F.at(2);
        pipe(g2, [[330, 538], [330, 270], [390, 240]], WASTE, { w: 5 });
        pipe(g2, [[450, 538], [450, 270], [390, 240], [390, 160], [700, 160], [700, 200], [790, 200]], WASTE, { w: 5 });
        valve(g2, 330, 340, 11, C.ink, true); valve(g2, 450, 340, 11, C.ink, true);
        text(g2, 470, 346, 'antirretorno\ny corte', { size: 14, color: C.ink2 });
        text(g2, 410, 148, 'impulsión: sube por encima de la acometida', { size: 14, color: C.ink2 });
        const g3 = F.at(3);
        pipe(g3, [[285, 380], [285, 60]], AIR, { w: 3, arrow: true });
        text(g3, 295, 80, 'ventilación propia', { size: 15, color: AIR });
      },
      steps: [
        'Si parte de la red queda **por debajo de la acometida**, el agua no puede salir por gravedad.',
        'Se recoge en un **pozo de bombeo**, con **dos bombas** iguales como mínimo, cada una para el 125 % del caudal: si una falla, la otra mantiene el servicio. Van al grupo electrógeno o a una batería de 24 h.',
        'Cada bomba lleva **antirretorno y llave de corte**, y la impulsión sube por encima de la cota de la calle antes de bajar a la acometida.',
        'El pozo tiene su propia **ventilación**. Regla de oro: bombear solo lo que esté por debajo; lo demás, por gravedad.',
      ],
    },
    {
      layout: 'text', title: 'Materiales y depuración',
      cite: hs5 + ' · 6 · Productos de construcción',
      html: `
        <div class="cols" style="--n:2">
          <div class="card" data-step="0"><h4>PVC</h4><p>El más económico, liso, unión pegada o con junta. <b>Dilata mucho</b>: necesita manguitos de dilatación. Hace <b>ruido</b> en bajantes.</p></div>
          <div class="card" data-step="1"><h4>Polipropileno multicapa</h4><p>Más resistente al impacto y al calor; las capas densas lo hacen <b>insonoro</b>. Más caro y <b>no apto enterrado</b>.</p></div>
        </div>
        <p data-step="2" style="margin-top:28px">Abrazaderas cada <b>1 m</b> como máximo en horizontal, y un <b>tapón de registro</b> al final de cada ramal largo.</p>
        <div class="card" data-step="3" style="margin-top:22px"><h4>¿Depuradora propia?</h4><p>Solo si no hay alcantarillado y el edificio vierte a un cauce. Por etapas: <b>desbaste</b> (sólidos), <b>decantación</b> (lo pesado cae, las grasas flotan), <b>digestión biológica</b> y, opcional, <b>cloración</b>. Siempre con <b>bypass</b> a la red para averías.</p></div>`,
      steps: [
        'El **PVC** es el material de referencia: barato y liso, pero dilata y suena.',
        'En bajantes junto a zonas silenciosas se usa **polipropileno multicapa** insonorizado.',
        'Dos detalles de obra: sujeción cada metro y **registros** al final de los ramales.',
        'Una terminal en un aeropuerto suele tener alcantarillado. Si no lo hubiera, haría falta una **depuradora**.',
      ],
    },
  ],
};
