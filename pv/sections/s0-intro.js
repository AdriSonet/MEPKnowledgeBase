// 0 · Portada, el camino de la práctica y el caso
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, SUN, PANEL, WARN, DCc, ACc, MOD, INV, SITE, BLD, sun, panelSide, inverter, pvSym, meterSym, f } from '../lib/pv.js';

export default {
  n: 0, name: 'Introducción',
  slides: [
    {
      layout: 'title',
      kicker: 'Prácticas · Instalaciones eléctricas',
      title: 'Fotovoltaica<br>conectada a red',
      sub: 'De la norma al esquema: cuánta potencia pide el CTE, cómo se colocan los módulos respecto al sol y a las sombras, y cómo se reparten, se cablean y se protegen.',
      html: '→ avanza una idea cada vez · S notas del ponente · O vista general · F pantalla completa',
    },
    {
      layout: 'wide', title: 'Seis preguntas, en este orden',
      fig(F) {
        const g0 = F.at(0), GY = 300, RY = 96, bx = 340, bw = 660, M0 = 395, MP = 88, ML = 44, EL = 28;
        const badge = (g, x, y, n) => { circle(g, x, y, 15, { fill: UPC, stroke: '#fff', 'stroke-width': 2 }); text(g, x, y + 6, String(n), { size: 18, weight: 700, anchor: 'middle', color: '#fff' }); };
        // terreno y edificio
        line(g0, 0, GY, 1500, GY, { color: C.ink2, w: 2 });
        el(g0, 'rect', { x: bx, y: RY, width: bw, height: GY - RY, fill: '#fff', stroke: C.ink, 'stroke-width': 2.6 });
        [164, 232].forEach(y => line(g0, bx, y, bx + bw, y, { color: C.ink, w: 1.6 }));
        [bx, bx + bw - 7].forEach(x => el(g0, 'rect', { x, y: RY - 12, width: 7, height: 12, fill: C.ink }));
        [164, 232].forEach(fy => { for (let i = 0; i < 5; i++) el(g0, 'rect', { x: bx + 30 + i * 78, y: fy + 20, width: 40, height: 30, fill: '#e6f0f8', stroke: C.soft, 'stroke-width': 1.2 }); });
        line(g0, bx + bw - 130, RY, bx + bw - 130, GY, { color: C.line, w: 1.4, dash: '5 5' });
        text(g0, bx - 14, 222, 'bloque de viviendas', { size: 16, anchor: 'end', color: C.ink2 }); text(g0, bx - 14, 244, '**1 400 m²**', { size: 17, anchor: 'end' });
        // módulos en cubierta, sol y sombras
        const tops = [];
        for (let i = 0; i < 6; i++) tops.push(panelSide(g0, M0 + i * MP, RY - 4, ML, 30, { ground: RY, w: 7 }));
        sun(g0, 170, 44, 26);
        [0, 3].forEach(i => { const tx = M0 + i * MP + 19, ty = RY - 15; line(g0, tx - 141, ty - 75, tx - 4, ty - 2, { color: SUN, w: 2.6, arrow: true }); });
        tops.forEach(([tx, ty]) => el(g0, 'path', { d: `M${tx},${RY} L${tx + (RY - ty) / Math.tan(EL * Math.PI / 180)},${RY} L${tx},${ty} z`, fill: '#000', opacity: 0.13 }));
        // continua: de los módulos al inversor
        path(g0, `M${M0 + 4},${RY - 1} L916,${RY - 1} L916,112`, { color: DCc, w: 2.6 });
        el(g0, 'rect', { x: 886, y: 112, width: 60, height: 40, rx: 3, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 });
        line(g0, 886, 152, 946, 112, { color: C.ink, w: 1.4 });
        text(g0, 893, 147, '=', { size: 17, weight: 700, color: DCc }); text(g0, 928, 128, '~', { size: 19, weight: 700, color: ACc });
        // alterna: cuadro FV, montante y cuadro del edificio
        line(g0, 946, 132, 958, 132, { color: ACc, w: 2.6 });
        el(g0, 'rect', { x: 958, y: 120, width: 26, height: 24, fill: '#e6f0f8', stroke: ACc, 'stroke-width': 2 });
        path(g0, 'M971,144 L971,256 L946,256', { color: ACc, w: 2.6 });
        el(g0, 'rect', { x: 896, y: 244, width: 50, height: 38, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 });
        [252, 262, 272].forEach(y => line(g0, 904, y, 938, y, { color: C.ink2, w: 1.4 }));
        line(g0, 896, 262, 800, 262, { color: ACc, w: 2, arrow: true });
        text(g0, 792, 267, 'consumos', { size: 15, anchor: 'end', color: ACc });
        // contador y red
        line(g0, 946, 274, 1080, 274, { color: C.ink, w: 2.6 });
        meterSym(g0, 1104, 274);
        line(g0, 1128, 274, 1400, 274, { color: C.ink, w: 2.6 });
        line(g0, 1400, GY, 1400, 120, { color: C.ink2, w: 5 }); line(g0, 1372, 134, 1428, 134, { color: C.ink2, w: 4 });
        [1376, 1424].forEach(x => path(g0, `M${x},134 q${60},26 ${130},10`, { color: C.ink2, w: 1.6 }));
        circle(g0, 1400, 274, 4, { fill: C.ink });
        text(g0, 1400, 106, 'red de distribución', { size: 15, anchor: 'middle', color: C.muted });
        // rótulos con línea de referencia
        const tag = (x, y, t, tx, ty, col = C.ink2) => { line(g0, x, y, tx - 6, ty - 5, { color: C.soft, w: 1.2 }); text(g0, tx, ty, t, { size: 15, color: col }); };
        tag(946, 116, 'inversor', 1024, 100);
        tag(984, 128, 'cuadro de protección FV', 1024, 134, ACc);
        tag(946, 250, 'cuadro del edificio', 1024, 226);
        text(g0, 1104, 318, 'contador', { size: 15, anchor: 'middle', color: C.muted });
        tag(916, 96, 'continua, de los módulos al inversor', 1024, 66, DCc);
        text(g0, 961, 204, 'alterna', { size: 15, color: ACc, anchor: 'end' });
        // las seis preguntas: un número sobre el dibujo y su tarjeta
        const Q = [
          ['1', 'Norma', '¿cuánta potencia\nexige el HE 5?', 40, [300, 180]],
          ['2', 'Sol', '¿qué inclinación y\nqué separación?', 285, [300, 58]],
          ['3', 'Sombras', '¿qué pasa si una\ncélula no ve el sol?', 530, [575, 46]],
          ['4', 'Strings', '¿cuántos módulos\nen serie, y dónde?', 775, [640, 127]],
          ['5', 'Cables y\nprotecciones', '¿qué sección y\nqué calibre?', 1020, [1004, 190]],
          ['6', 'Esquema', '¿cómo se dibuja\ntodo junto?', 1265, [1250, 250]],
        ];
        Q.forEach(([n, t, q, x, [px, py]], i) => {
          const g = F.at(i + 1), cy = 366;
          el(g, 'rect', { x, y: cy, width: 215, height: 180, rx: 14, fill: '#fff', stroke: UPC, 'stroke-width': 2.4 });
          text(g, x + 20, cy + 52, n, { size: 44, weight: 700, color: UPC });
          text(g, x + 62, t.includes('\n') ? cy + 30 : cy + 44, t, { size: 22, weight: 600 });
          text(g, x + 20, cy + 108, q, { size: 19, color: C.ink2, lh: 1.35 });
          badge(g, px, py, n);
        });
        // lo que añade cada pregunta al dibujo
        const g2 = F.at(2);
        line(g2, tops[0][0], RY + 12, M0 + MP, RY + 12, { color: '#a87a12', w: 1.6, arrow: true, start: true }); text(g2, (tops[0][0] + M0 + MP) / 2, RY + 32, 'd', { size: 16, weight: 600, anchor: 'middle', color: '#a87a12' });
        const g3 = F.at(3); line(g3, 572, 60, 558, 88, { color: UPC, w: 1.6 });
        const g4 = F.at(4);
        [[0, UPC, 'string A'], [3, WARN, 'string B']].forEach(([k, col, t]) => {
          for (let i = k; i < k + 3; i++) panelSide(g4, M0 + i * MP, RY - 4, ML, 30, { ground: RY, w: 7, color: col, leg: false });
          text(g4, M0 + (k + 1) * MP + 19 + (k ? 30 : 0), 133, t, { size: 16, weight: 600, anchor: 'middle', color: col });
        });
        const g5 = F.at(5);
        path(g5, `M${M0 + 4},${RY - 1} L916,${RY - 1} L916,112`, { color: DCc, w: 5, opacity: 0.45 });
        path(g5, 'M946,132 L958,132 M971,144 L971,256 L946,256', { color: ACc, w: 6, opacity: 0.4 });
        const g6 = F.at(6);
        el(g6, 'rect', { x: 372, y: 34, width: 1068, height: 292, rx: 14, fill: 'none', stroke: UPC, 'stroke-width': 2, 'stroke-dasharray': '10 8' });
      },
      steps: [
        'Una instalación fotovoltaica conectada a red, entera: **módulos en la cubierta, inversor, un cuadro de protección y el cuadro del edificio**, donde la generación se junta con los consumos y con la red.',
        'Primero, la **norma**: el Código Técnico dice cuánta potencia hay que poner como mínimo.',
        'Después, la **geometría**: la inclinación y la separación entre filas salen de la posición del sol, y esta, de la latitud.',
        'Las **sombras** importan más de lo que parece: una célula tapada frena a todas las que van en serie con ella.',
        'Con el módulo y el inversor elegidos, se decide **cuántos módulos van en cada string** y a qué entrada.',
        'Luego, **secciones de cable y protecciones**, en continua y en alterna.',
        'Y al final todo se junta en un dibujo: el **esquema unifilar**.',
      ],
    },
    {
      layout: 'split', title: 'El caso: un bloque de viviendas en Barcelona',
      fig(F) {
        const g0 = F.at(0), x0 = 60, w = 360, top = 150, fh = 95;
        el(g0, 'rect', { x: x0, y: top, width: w, height: fh * 4, fill: '#fff', stroke: C.ink, 'stroke-width': 2.6 });
        for (let i = 1; i < 4; i++) line(g0, x0, top + i * fh, x0 + w, top + i * fh, { color: C.ink, w: 2 });
        ['P3', 'P2', 'P1', 'PB'].forEach((p, i) => text(g0, x0 + 16, top + i * fh + 56, p + ' · 350 m²', { size: 19, color: C.muted }));
        line(g0, 20, top + fh * 4, 470, top + fh * 4, { color: C.ink2, w: 2 });
        text(g0, x0 + w / 2, top + fh * 4 + 34, '**1 400 m²** construidos', { size: 21, anchor: 'middle' });
        text(g0, x0 + w / 2, top + fh * 4 + 62, `${SITE.name} · latitud ${f(SITE.lat)}° N`, { size: 18, anchor: 'middle', color: C.muted });
        const g1 = F.at(1);
        sun(g1, 420, 50, 22);
        [0, 1].forEach(i => panelSide(g1, x0 + 60 + i * 150, top - 6, 80, 30, { ground: top }));
        text(g1, x0, top - 64, 'cubierta plana no transitable, **350 m²**', { size: 18, color: UPC });
        F.table(2, 500, 120, ['Módulo', MOD.model], [
          ['Potencia', `**${MOD.P} Wp**`], ['Voc / Vmp', `${f(MOD.Voc, 2)} / ${f(MOD.Vmp, 2)} V`], ['Isc / Imp', `${f(MOD.Isc, 2)} / ${f(MOD.Imp, 2)} A`], ['Tamaño', '2 465 × 1 134 mm'],
        ], 390, 36);
        F.table(3, 500, 340, ['Inversor', 'SMA Sunny Tripower'], [
          ['Gama', '**5, 6, 8 y 10 kW**'], ['Conexión', 'trifásico, híbrido'], ['Entradas MPP', '2'], ['Modelo', 'se elige en el ap. 4'],
        ], 390, 36, true);
      },
      steps: [
        'El edificio del ejemplo de clase: **planta baja y tres plantas**, 350 m² cada una, 1 400 m² en total.',
        'La cubierta es **plana y no transitable**, y no hay captadores solares térmicos: está toda libre.',
        'El módulo es un **JA Solar de 625 Wp**, bifacial, de 2,47 × 1,13 m. Grande: hoy son así.',
        'El inversor será un **SMA Sunny Tripower Smart Energy**, híbrido y trifásico. La gama va de 5 a 10 kW: **cuál de ellos, lo dirá el cálculo**.',
      ],
      notes: 'Las dos fichas son de proyectos reales del despacho. El inversor es híbrido (admite batería de alta tensión), pero en la práctica no se conecta batería.',
    },
  ],
};
