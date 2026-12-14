// 5 · Cables y protecciones, en continua y en alterna
import { tr, trTex } from '../lib/i18n.js';
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, PANEL, OK, WARN, DCc, ACc, MOD, INV, N, RHO90, f, pvSym, inverter, breaker, rcd, isolator, fuse, spd, earth } from '../lib/pv.js';

export const LEN = { A: 22, B: 34, ca1: 3, ca2: 25 };
export const SDC = 6, SAC = 4, IZDC = 70, IZAC = { 2.5: 22, 4: 30, 6: 37 }, IN = 20;
const Vs = N * MOD.Vmp, Ib = 1.25 * MOD.Isc;
const sMin = L => 2 * L * MOD.Imp * RHO90 / (0.015 * Vs);
export const duDC = (L, S = SDC) => 100 * 2 * L * MOD.Imp * RHO90 / S / Vs;
export const duAC = (S = SAC, L = LEN.ca1 + LEN.ca2) => 100 * Math.sqrt(3) * INV.Iac * L * RHO90 / S / 400;
const itc40 = 'REBT · ITC-BT-40, apartado 5';
const tx = s => s.replace(/,/g, '{,}');
const dashBox = (g, x, y, w, h, label, col = C.ink2) => { el(g, 'rect', { x, y, width: w, height: h, rx: 8, fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '10 7' }); text(g, x + 10, y - 10, label, { size: 17, weight: 600, color: col }); };

export default {
  n: 5, name: 'Cables y protecciones',
  sub: 'Secciones por intensidad y por caída de tensión; qué protege cada aparato.',
  slides: [
    {
      layout: 'split', title: 'Cable de continua: dos criterios',
      cite: itc40 + ' · UNE-HD 60364-7-712',
      fig(F) {
        F.formula(0, 0, 0, 880, 'I_b = 1{,}25\\cdot I_{sc}\\ \\le\\ I_z', [], 86);
        F.formula(1, 0, 100, 880, '\\Delta U\\,(\\%) = \\dfrac{2\\cdot L\\cdot I_{mp}\\cdot\\rho}{S\\cdot V_{string}}\\cdot 100\\ \\le\\ 1{,}5\\,\\%', [], 110);
        F.symbols(2, 0, 222, 880, [
          ['I_z', 'intensidad admisible del cable', 'tabla del fabricante o del REBT, con sus factores'],
          ['L', 'longitud de ida, m', 'del plano: del string al inversor'],
          ['\\rho', 'resistividad del cobre', `a 90 °C: **${f(RHO90, 4)}** Ω·mm²/m`],
          ['S', 'sección, mm²', 'lo que buscamos'],
          ['V_{string}', 'tensión del string', `$n\\cdot V_{mp}$ = ${f(Vs, 0)} V`],
        ], 44);
        const g3 = F.at(3);
        el(g3, 'rect', { x: 0, y: 536, width: 880, height: 92, rx: 12, fill: '#e6f0f8', stroke: UPC, 'stroke-width': 2.4 });
        text(g3, 24, 572, 'En continua casi siempre **manda la caída de tensión**: las corrientes son pequeñas', { size: 20, color: C.ink2 });
        text(g3, 24, 602, 'y los recorridos por cubierta, largos. El factor 2 es la ida y la vuelta.', { size: 20, color: C.ink2 });
      },
      steps: [
        'Primer criterio, el térmico: el cable debe soportar el **125 % de la corriente de cortocircuito** del string. Un módulo puede superar su Isc de ficha con sol muy fuerte y reflejos.',
        'Segundo, la **caída de tensión**: lo que se pierde en el cable es producción que no llega. El límite habitual es el 1,5 %.',
        'Los datos salen del plano, de la ficha y de las tablas. La resistividad se toma **en caliente**: el cable de cubierta trabaja a mucha temperatura.',
        'En la práctica, el criterio térmico se cumple de sobra y la sección la decide la caída de tensión.',
      ],
    },
    {
      layout: 'split', title: 'Nuestros dos strings: el cálculo pide 4 mm²; ponemos 6',
      fig(F) {
        const r = L => [`${L} m`, `${f(Ib, 2)} A`, `${f(sMin(L), 2)} → ${sMin(L) > 2.5 ? "4" : "2,5"} mm²`, `**${SDC} mm²**`, `${IZDC} A ✓`, `**${f(duDC(L), 2)} %** ✓`];
        const a = r(LEN.A), b = r(LEN.B), names = ['Longitud hasta el inversor', 'I_b = 1,25 · I_sc', 'Sección mínima por ΔU → normalizada', 'Sección adoptada', 'I_z (cable solar al aire)', 'Caída de tensión'];
        const rowsT = names.map((n, i) => [n.replace(/_(\w+)/g, '<sub>$1</sub>'), a[i], b[i]]);
        const cg = '<colgroup><col style="width:46%"><col style="width:27%"><col style="width:27%"></colgroup>';
        const b2 = t => tr(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
        const tbl = (i, y, rws, head) => F.html(i, 0, y, 880, rws.length * 46 + (head ? 46 : 6), `<table style="table-layout:fixed">${cg}${head ? '<tr style="height:40px"><th></th><th>String A</th><th>String B</th></tr>' : ''}${rws.map(r => `<tr style="height:46px">${r.map(c => `<td>${b2(c)}</td>`).join('')}</tr>`).join('')}</table>`, 'fo-states');
        tbl(0, 0, rowsT.slice(0, 2), true); tbl(1, 142, rowsT.slice(2, 4)); tbl(2, 238, rowsT.slice(4));
        F.formula(1, 0, 350, 880, tx(`S_B \\ge \\dfrac{2\\cdot ${LEN.B}\\cdot ${f(MOD.Imp, 2)}\\cdot ${f(RHO90, 4)}}{0,015\\cdot ${f(Vs, 0)}} = ${f(sMin(LEN.B), 2)}\\ \\text{mm}^2`), [], 100);
        const g3 = F.at(3);
        el(g3, 'rect', { x: 0, y: 500, width: 880, height: 120, rx: 12, fill: '#fff', stroke: DCc, 'stroke-width': 2.4 });
        text(g3, 24, 544, `**2 × (1 × ${SDC} mm²) H1Z2Z2-K**`, { size: 26, color: DCc });
        text(g3, 24, 578, 'cable solar unipolar, 1,5 kV CC, doble aislamiento, resistente a UV · UNE-EN 50618', { size: 18, color: C.ink2 });
        text(g3, 24, 604, '_positivo y negativo, con conectores del mismo tipo que los del módulo (MC4)_', { size: 16 });
      },
      steps: [
        'La fila A queda a 22 m del inversor; la B, a 34 m. La intensidad de diseño es la misma: **18 A**.',
        'Por caída de tensión, la fila B necesita 3,3 mm²: la normalizada es 4 mm². Ninguna norma fija una sección mínima para el string, así que 4 mm² **cumplen**. Aun así adoptamos **6 mm²**, que es la práctica habitual.',
        'Con 6 mm², el criterio térmico **sobra** (unos 70 A admisibles) y la caída queda en el 0,5 % y el 0,8 %: menos pérdidas durante 25 años y margen si el recorrido real resulta más largo.',
        'Y la designación, completa: no basta con escribir «Cu». En continua el cable es **H1Z2Z2-K**.',
      ],
      notes: 'Por qué 6 mm² si 4 cumplen: la diferencia de coste es pequeña, las longitudes de proyecto son estimadas (con 6 mm² se llega a unos 61 m con el 1,5 %; con 4 mm², a 41 m) y unificar secciones simplifica la obra. El REBT (ITC-BT-40) y el Pliego del IDAE solo exigen el 125 % y el 1,5 %; si la propiedad o la distribuidora piden un mínimo, manda ese. La intensidad admisible del cable solar depende del fabricante y de la temperatura ambiente: comprobadla en su ficha.',
    },
    {
      layout: 'split', title: 'Cable de alterna: la corriente sale de la ficha',
      cite: itc40 + ' · ITC-BT-19 y 22',
      fig(F) {
        F.formula(0, 0, 0, 880, tx(`I_{z} \\ge 1{,}25\\cdot I_{CA,máx} = 1,25\\cdot ${f(INV.Iac, 1)} = ${f(1.25 * INV.Iac, 1)}\\ \\text{A}`), [], 86);
        F.formula(1, 0, 100, 880, tx(`I_b \\le I_n \\le I_z:\\quad ${f(INV.Iac, 1)} \\le \\mathbf{${IN}} \\le ${IZAC[SAC]}\\ \\text{A}`), [], 86);
        F.formula(2, 0, 200, 880, '\\Delta U\\,(\\%) = \\dfrac{\\sqrt{3}\\cdot I\\cdot L\\cdot\\rho}{S\\cdot 400}\\cdot 100\\ \\le\\ 1{,}5\\,\\%', [], 110);
        F.table(3, 0, 336, ['Sección', 'I_z en tubo', `ΔU en ${LEN.ca1 + LEN.ca2} m`, ''], [2.5, 4, 6].map(S => [S === SAC ? `**${f(S, S % 1 ? 1 : 0)} mm²**` : `${f(S, S % 1 ? 1 : 0)} mm²`, `${IZAC[S]} A`, `${f(duAC(S), 2)} %`, duAC(S) <= 1.5 ? (S === SAC ? '**✓ adoptada**' : '✓') : '**✗** supera el 1,5 %']), 880, 44);
        const g4 = F.at(4);
        el(g4, 'rect', { x: 0, y: 530, width: 880, height: 92, rx: 12, fill: '#fff', stroke: ACc, 'stroke-width': 2.4 });
        text(g4, 24, 572, `**RZ1-K (AS) 5G${SAC}**`, { size: 26, color: ACc });
        text(g4, 300, 572, '3 fases + neutro + protección · 0,6/1 kV', { size: 18, color: C.ink2 });
        text(g4, 24, 602, '_libre de halógenos (AS): obligatorio en las zonas comunes del edificio_', { size: 16 });
      },
      steps: [
        'En alterna la corriente no se calcula con P / (√3 · U): se toma la **corriente máxima de salida de la ficha**, 15,2 A. Y la ITC-BT-40 pide que el cable aguante el **125 %**: 19 A.',
        'La protección se elige como siempre: entre la corriente de la línea y la que admite el cable. Un magnetotérmico de **20 A**.',
        'La caída de tensión, con la fórmula trifásica. El 1,5 % se cuenta **desde el inversor hasta el punto de conexión** con la instalación del edificio.',
        'Con 28 m de recorrido, 2,5 mm² cumplen por intensidad pero **no por caída de tensión**. Hacen falta 4 mm².',
        'La línea completa: tres fases, neutro y conductor de protección.',
      ],
      notes: 'Recorrido: 3 m del inversor al cuadro de protección de la FV y 25 m hasta el cuadro de servicios comunes, en tubo. Intensidades admisibles de la ITC-BT-19 para cable multiconductor de cobre con aislamiento XLPE en tubo. La caída está calculada con el conductor a 90 °C, el caso más desfavorable.',
    },
    {
      layout: 'wide', title: 'Protecciones en continua: casi todas vienen en el inversor',
      cite: 'UNE-HD 60364-7-712',
      fig(F) {
        const g0 = F.at(0), ys = [150, 270];
        ys.forEach((y, i) => {
          pvSym(g0, 60, y, 90, 56);
          text(g0, 105, y - 40, `string ${'AB'[i]} · ${N} módulos`, { size: 17, anchor: 'middle', color: C.ink2 });
          line(g0, 150, y, 800, y, { color: DCc, w: 3 });
          [200, 216].forEach(x => el(g0, 'rect', { x, y: y - 7, width: 12, height: 14, fill: '#fff', stroke: DCc, 'stroke-width': 2 }));
        });
        text(g0, 214, 318, 'conectores MC4', { size: 16, anchor: 'middle', color: C.muted });
        text(g0, 330, 132, `2 × (1 × ${SDC} mm²) H1Z2Z2-K`, { size: 17, anchor: 'middle', color: DCc });
        dashBox(g0, 610, 70, 420, 330, 'INVERSOR');
        inverter(g0, 880, 210, 120, 110);
        ys.forEach(y => { line(g0, 800, y, 840, y, { color: DCc, w: 3 }); line(g0, 840, y, 840, 210 + (y < 210 ? -20 : 20), { color: DCc, w: 3 }); line(g0, 840, 210 + (y < 210 ? -20 : 20), 880, 210 + (y < 210 ? -20 : 20), { color: DCc, w: 3 }); });
        const g1 = F.at(1);
        ys.forEach(y => { el(g1, 'rect', { x: 645, y: y - 22, width: 50, height: 30, fill: '#fbfaf7' }); isolator(g1, 670, y, DCc); });
        text(g1, 624, 216, 'seccionador de CC', { size: 16, color: DCc });
        const g2 = F.at(2);
        spd(g2, 770, 270, DCc);
        text(g2, 770, 366, 'descargador tipo II', { size: 16, anchor: 'middle', color: DCc });
        text(g2, 770, 386, '(en cada entrada)', { size: 14, anchor: 'middle', color: C.muted });
        const g3 = F.at(3);
        ys.forEach(y => { el(g3, 'rect', { x: 478, y: y - 12, width: 44, height: 24, fill: '#fbfaf7' }); fuse(g3, 500, y, C.muted); });
        text(g3, 500, 216, '¿fusibles? aquí no', { size: 17, anchor: 'middle', color: C.muted });
        F.table(3, 1060, 60, ['Strings en paralelo', '(n − 1) · 1,25 · I<sub>sc</sub>', 'Fusibles'], [
          ['1', '0 A', 'no'], ['2', `${f(Ib, 1)} A ≤ ${MOD.fuse} A`, 'no'], ['3', `${f(2 * Ib, 1)} A > ${MOD.fuse} A`, '**sí**, gPV'],
        ], 430, 44);
        const g4 = F.at(4);
        ys.forEach(y => { line(g4, 105, y + 28, 105, y + 44, { color: OK, w: 2 }); });
        line(g4, 105, 314, 105, 460, { color: OK, w: 2.4 }); line(g4, 105, 460, 940, 460, { color: OK, w: 2.4 }); line(g4, 940, 265, 940, 460, { color: OK, w: 2.4 });
        earth(g4, 400, 460);
        text(g4, 424, 492, '**marcos y estructura** unidos a la tierra del edificio', { size: 18, color: OK });
        text(g4, 1060, 300, 'Además, el inversor **vigila el aislamiento**\ndel campo antes de conectarse cada mañana.', { size: 18, color: C.ink2, lh: 1.4 });
      },
      steps: [
        'Del string salen dos cables, positivo y negativo, con conectores rápidos. Un campo fotovoltaico **no se puede apagar**: mientras haya luz, hay tensión.',
        'Por eso hace falta un **seccionador de continua** para poder trabajar en el inversor. El nuestro lo trae integrado.',
        'Y un **descargador de sobretensiones** de tipo II en continua: los cables de cubierta son una buena antena para las tormentas. También viene integrado.',
        'Los **fusibles de string** protegen contra la corriente inversa de los otros strings en paralelo. Con uno o dos strings por entrada no hacen falta; con tres, sí.',
        'Y la **puesta a tierra**: los marcos de los módulos y la estructura, unidos entre sí y a la red de tierra del edificio.',
      ],
      notes: 'Si el inversor no lleva seccionador o descargadores, van en una caja de continua junto a él. Los fusibles de string son de tipo gPV, de la tensión del sistema, en los dos polos, con calibre entre 1,5·Isc y el fusible máximo del módulo. Si los cables de CC son largos (más de unos 10 m entre módulos e inversor) conviene un segundo descargador junto a los módulos.',
    },
    {
      layout: 'wide', title: 'Protecciones en alterna: un cuadro en cada extremo',
      cite: itc40 + ' · ITC-BT-22, 23 y 24',
      fig(F) {
        const y = 210, g0 = F.at(0);
        inverter(g0, 40, y, 130, 110);
        text(g0, 105, y + 84, '**dentro del inversor**', { size: 17, anchor: 'middle', color: C.ink2 });
        text(g0, 105, y + 110, 'vigilancia de red (anti-isla)', { size: 16, anchor: 'middle', color: C.muted });
        text(g0, 105, y + 134, 'vigilancia de corriente de fuga', { size: 16, anchor: 'middle', color: C.muted });
        line(g0, 170, y, 330, y, { color: ACc, w: 3.5 });
        text(g0, 235, y - 14, `5G${SAC} · ${LEN.ca1} m`, { size: 16, anchor: 'middle', color: ACc });
        dashBox(g0, 300, 90, 400, 300, 'CUADRO CA DE LA FOTOVOLTAICA', ACc);
        line(g0, 330, y, 700, y, { color: ACc, w: 3.5 });
        const cut = (g, x) => el(g, 'rect', { x: x - 18, y: y - 22, width: 36, height: 30, fill: '#fbfaf7' });
        const g1 = F.at(1); cut(g1, 400); breaker(g1, 400, y, ACc);
        text(g1, 400, y + 44, `**4P ${IN} A**`, { size: 18, anchor: 'middle', color: ACc }); text(g1, 400, y + 68, 'curva C', { size: 16, anchor: 'middle', color: C.muted });
        const g2 = F.at(2); cut(g2, 520); rcd(g2, 520, y, ACc);
        text(g2, 520, y + 44, '**4P 25 A**', { size: 18, anchor: 'middle', color: ACc }); text(g2, 520, y + 68, '100 mA · tipo A', { size: 16, anchor: 'middle', color: C.muted });
        const g3 = F.at(3); spd(g3, 630, y, ACc); text(g3, 630, y + 104, 'tipo 2', { size: 16, anchor: 'middle', color: C.muted });
        const g4 = F.at(4);
        line(g4, 700, y, 900, y, { color: ACc, w: 3.5 });
        text(g4, 800, y - 14, `RZ1-K (AS) 5G${SAC} · ${LEN.ca2} m`, { size: 16, anchor: 'middle', color: ACc });
        dashBox(g4, 900, 90, 400, 300, 'CUADRO DE SERVICIOS COMUNES');
        line(g4, 900, y, 1230, y, { color: ACc, w: 3.5 });
        cut(g4, 980); rcd(g4, 980, y, ACc); text(g4, 980, y + 44, '**4P 25 A**', { size: 18, anchor: 'middle', color: ACc }); text(g4, 980, y + 68, '300 mA · selectivo', { size: 16, anchor: 'middle', color: C.muted });
        cut(g4, 1110); breaker(g4, 1110, y, ACc); text(g4, 1110, y + 44, '**4P 25 A**', { size: 18, anchor: 'middle', color: ACc }); text(g4, 1110, y + 68, 'curva C', { size: 16, anchor: 'middle', color: C.muted });
        line(g4, 1230, 120, 1230, 330, { color: C.ink, w: 8, cap: 'butt' });
        text(g4, 1244, 112, 'embarrado', { size: 15, color: C.muted });
        [150, 290].forEach(yy => line(g4, 1230, yy, 1290, yy, { color: C.ink2, w: 2, arrow: true }));
        line(g4, 1230, y, 1460, y, { color: C.ink, w: 3.5, arrow: true });
        text(g4, 1400, y - 14, 'contador y red', { size: 16, anchor: 'middle', color: C.ink2 });
        const tips = [
          [1, 300, 'I_{b} ≤ I_{n} ≤ I_{z}: protege el **cable**'], [2, 300, '**tipo A**: detecta fugas con componente continua'],
          [3, 300, 'sobretensiones que llegan **por la red**'], [4, 900, '300 mA selectivo aguas arriba de 100 mA: **solo dispara el de la avería**'],
        ];
        tips.forEach(([st, x, t]) => text(F.at(st), x, 450 + (st < 4 ? (st - 1) * 32 : 0), t, { size: 18, color: C.ink2 }));
      },
      steps: [
        'El inversor ya trae dos protecciones que exige la conexión a red: si la red cae, **se desconecta solo**, y vigila las corrientes de fuga del campo.',
        'Junto a él, un cuadro propio. Primero, el **magnetotérmico**: 20 A, entre los 15,2 A de la línea y los 30 A del cable.',
        'Después, el **diferencial**. Los fabricantes piden como mínimo el tipo A, porque un inversor puede dar fugas con componente continua que un tipo AC no ve.',
        'Y un **descargador de sobretensiones** en alterna.',
        'En el otro extremo, en el cuadro del edificio, la línea se protege otra vez: es un circuito más, que también recibe tensión **desde la red**. El diferencial de aquí debe ser **selectivo** respecto al del cuadro fotovoltaico.',
      ],
      notes: 'Selectividad entre diferenciales: el de aguas arriba, de tipo S (retardado) y con al menos tres veces la sensibilidad del de aguas abajo. En esquema TT, RA·IΔn ≤ 50 V: con 300 mA, la resistencia de tierra debe ser menor de 166 Ω. El poder de corte de los magnetotérmicos se justifica con la corriente de cortocircuito del punto: aquí la aporta la red, no el inversor (que apenas supera su corriente nominal).',
    },
  ],
};
