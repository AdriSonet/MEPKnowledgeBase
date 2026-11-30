// 4 · Aparcamiento tipo: garaje comunitario de 40 plazas en sótano, con recarga del vehículo eléctrico
import { C, el, text, box, line, path, circle, fan } from '../lib/svg.js';
import { UPC, CIR, LIN, room, light, emerg, panel, unifilar } from '../lib/elec.js';

const c28 = 'ITC-BT-28', c29 = 'ITC-BT-29 · Locales con riesgo de incendio o explosión', c52 = 'ITC-BT-52 · Infraestructura para la recarga de vehículos eléctricos', c10 = 'ITC-BT-10', c47 = 'ITC-BT-47 · Motores';
const VE = '#1f8a8a', VENT = '#8a5a9e';
const X = m => 50 + m * 20, Y = m => 34 + m * 20;

function plan(g, { ve = false } = {}) {
  el(g, 'rect', { x: X(0), y: Y(0), width: X(40) - X(0), height: Y(27) - Y(0), fill: '#fff', stroke: C.ink, 'stroke-width': 4 });
  // plazas: fila superior (16) y doble fila central (2 × 12)
  const stall = (x, y, h) => el(g, 'rect', { x: X(x), y: Y(y), width: 2.5 * 20, height: h * 20, fill: 'none', stroke: C.line, 'stroke-width': 1.5 });
  for (let i = 0; i < 16; i++) stall(i * 2.5, 0, 5);
  for (let i = 0; i < 12; i++) { stall(5 + i * 2.5, 11, 5); stall(5 + i * 2.5, 16, 5); }
  // escalera y rampa
  el(g, 'rect', { x: X(0), y: Y(21.5), width: 4 * 20, height: 5.5 * 20, fill: '#efede7', stroke: C.ink, 'stroke-width': 2.5 });
  text(g, X(2), Y(24.6), 'escalera', { size: 14, anchor: 'middle', color: C.muted });
  el(g, 'rect', { x: X(0) - 5, y: Y(5.5), width: 10, height: 5 * 20, fill: '#fff' });
  path(g, `M${X(-2.2)},${Y(8)} H${X(0.6)}`, { color: C.muted, w: 3, arrow: true });
  text(g, X(-1.2), Y(7.3), 'rampa', { size: 14, anchor: 'middle', color: C.muted });
  text(g, X(20), Y(8.3), 'calle de circulación', { size: 15, anchor: 'middle', color: C.soft });
  text(g, X(22), Y(24.3), 'calle de circulación', { size: 15, anchor: 'middle', color: C.soft });
}
const LUMS = []; [2.5, 8, 16, 24].forEach((y, r) => { for (let k = 0; k < 8; k++) LUMS.push([2.5 + k * 5, y, (k + r) % 3]); });

export default {
  n: 4, name: 'Aparcamiento tipo',
  sub: 'Un garaje comunitario de 40 plazas en sótano: pública concurrencia, ventilación forzada y la recarga del vehículo eléctrico.',
  slides: [
    // ------------------------------------------------------------ el garaje
    {
      title: 'Un garaje comunitario: 40 plazas bajo rasante',
      cite: c10 + ' · 3.4',
      fig(F) {
        plan(F.at(0));
        const g1 = F.at(1);
        [[40, 8], [40, 24]].forEach(([x, y]) => { fan(g1, X(x) - 20, Y(y), 15); });
        text(g1, X(39), Y(4.2), 'extractores', { size: 15, anchor: 'end', color: VENT, weight: 700 });
        panel(F.at(2), X(5), Y(22.4), 'CGMP');
        text(F.at(3), X(0), 610, '40 m × 27 m = 1 080 m² · ventilación forzada', { size: 21, weight: 700, color: UPC });
      },
      steps: [
        { say: 'El caso: el **garaje comunitario** de un edificio de viviendas, una planta bajo rasante con **40 plazas**, rampa y escalera.' },
        { say: 'Al estar enterrado, la **ventilación es forzada**: dos extractores mueven el aire para sacar el CO de los coches.' },
        { say: 'Su cuadro es de **servicios generales**, junto a la escalera.' },
        { say: '**1 080 m²** de superficie.' },
      ],
    },
    // ------------------------------------------------------------ tres ITC
    {
      title: 'Un aparcamiento suma tres ITC',
      cite: c28 + ' · ' + c29 + ' · ' + c52,
      fig(F) {
        const card = (g, y, t, a, b, col) => {
          el(g, 'rect', { x: 10, y, width: 860, height: 170, rx: 16, fill: '#fff', stroke: col, 'stroke-width': 3 });
          text(g, 36, y + 50, t, { size: 28, weight: 700, color: col });
          text(g, 36, y + 96, a, { size: 21, color: C.ink2 });
          text(g, 36, y + 134, b, { size: 18, color: C.muted });
        };
        card(F.at(0), 10, 'ITC-BT-28 · pública concurrencia', 'estacionamiento cerrado y cubierto para más de 5 vehículos', 'alumbrado de emergencia · cables AS · líneas separadas · regla del tercio', UPC);
        card(F.at(1), 215, 'ITC-BT-29 · ¿riesgo de explosión?', 'los garajes son ejemplo de emplazamiento de Clase I', 'salvo que el proyectista justifique que no hay riesgo: ventilación suficiente', C.hot);
        card(F.at(2), 420, 'ITC-BT-52 · recarga del vehículo eléctrico', 'preinstalación: canalizaciones hasta las plazas', 'módulos de reserva en contadores · circuitos y puntos de recarga', VE);
      },
      steps: [
        { say: 'Un estacionamiento **cerrado y cubierto de más de 5 vehículos** es de **pública concurrencia**, sea cual sea su ocupación.' },
        { say: 'La ITC-BT-29 cita los garajes como emplazamiento de **Clase I** (riesgo de explosión por vapores), salvo que se justifique que no hay riesgo. Lo vemos en la siguiente diapositiva.' },
        { say: 'Y la ITC-BT-52 obliga a dejar la **preinstalación para la recarga** del vehículo eléctrico. La recarga solo se admite si el local **no** está clasificado como de riesgo.' },
      ],
    },
    // ------------------------------------------------------------ ITC-BT-29: clases y zonas
    {
      title: 'ITC-BT-29: ¿qué es la Clase I?',
      cite: c29 + ' · 4',
      fig(F) {
        F.table(0, 10, 0, ['Clase', 'Qué puede arder', 'Zonas'], [['**Clase I**', 'gases, vapores o nieblas (gasolina, disolventes)', '0 · 1 · 2'], ['**Clase II**', 'polvo inflamable (harina, serrín…)', '20 · 21 · 22']], 880, 40, false);
        F.table(1, 10, 146, ['Zona', '¿Cuándo hay atmósfera explosiva?'], [['**0**', 'siempre, durante mucho tiempo o con frecuencia'], ['**1**', 'de vez en cuando, en funcionamiento normal'], ['**2**', 'no en funcionamiento normal; si aparece, dura muy poco']], 880, 38, false);
        // garaje en sección
        const g2 = F.at(2), fy = 600;
        line(g2, 10, fy, 600, fy, { color: C.ink, w: 4 }); line(g2, 10, 350, 600, 350, { color: C.ink, w: 4 }); line(g2, 10, 350, 10, fy, { color: C.ink, w: 4 });
        path(g2, `M120,${fy - 22} h300 q16,0 16,-24 v-38 q0,-16 -30,-22 l-56,-10 q-30,-44 -82,-44 h-70 q-44,0 -74,48 q-16,6 -16,30 z`, { color: C.ink2, w: 2.2, fill: '#f4f3ef' });
        circle(g2, 180, fy - 22, 22, { fill: C.ink2 }); circle(g2, 370, fy - 22, 22, { fill: C.ink2 });
        el(g2, 'rect', { x: 12, y: fy - 46, width: 586, height: 44, fill: C.hot, opacity: 0.16 });
        for (let x = 30; x < 590; x += 60) path(g2, `M${x},${fy - 10} q10,-12 20,0 q10,12 20,0`, { color: C.hot, w: 2, opacity: 0.7 });
        text(g2, 300, fy - 200, 'vapores de gasolina:', { size: 17, anchor: 'middle', color: C.hot, weight: 700 });
        text(g2, 300, fy - 178, 'más pesados que el aire, abajo', { size: 17, anchor: 'middle', color: C.hot });
        const g3 = F.at(3);
        el(g3, 'rect', { x: 590, y: fy - 60, width: 14, height: 40, fill: '#fff', stroke: VENT, 'stroke-width': 2.5 });
        [fy - 48, fy - 32].forEach(y => line(g3, 470, y, 585, y, { color: VENT, w: 3, arrow: true }));
        text(g3, 520, 380, 'extracción', { size: 16, anchor: 'middle', color: VENT, weight: 700 });
        text(g3, 520, 400, '(CTE DB HS 3)', { size: 15, anchor: 'middle', color: VENT });
        const g4 = F.at(4);
        el(g4, 'rect', { x: 630, y: 350, width: 260, height: 250, rx: 14, fill: '#fff', stroke: C.hot, 'stroke-width': 2.4 });
        text(g4, 650, 390, 'si se clasificara:', { size: 18, weight: 700, color: C.hot });
        text(g4, 650, 430, '· material antideflagrante', { size: 17 });
        text(g4, 650, 454, '  (protección Ex)', { size: 17, color: C.muted });
        text(g4, 650, 492, '· sin recarga de', { size: 17 });
        text(g4, 650, 516, '  vehículos eléctricos', { size: 17 });
        text(g4, 650, 560, 'con ventilación: no clasificado', { size: 15, color: C.green, weight: 700 });
      },
      steps: [
        { say: 'La ITC-BT-29 trata los locales con **riesgo de incendio o explosión**, en dos **clases** según qué puede arder: **Clase I**, gases, vapores o nieblas; **Clase II**, polvo.' },
        { say: 'Cada clase se divide en **zonas** según cuánto tiempo puede haber atmósfera explosiva: de la **zona 0** (casi siempre) a la **zona 2** (rara y breve).' },
        { say: 'Un garaje es ejemplo de **Clase I** por los **vapores de gasolina**: pesan más que el aire y se acumulan junto al suelo.' },
        { say: 'Pero la ITC deja que el proyectista justifique que **no hay riesgo**. Con la **ventilación** que exige el CTE, los vapores no se acumulan y el garaje queda **no clasificado**: instalación normal.' },
        { say: 'Si se clasificara, el material eléctrico de esa zona tendría que ser **antideflagrante** y **no se podría recargar** vehículos eléctricos.' },
      ],
    },
    // ------------------------------------------------------------ previsión
    {
      title: 'Previsión de potencia: m² y recarga',
      cite: c10 + ' · 3.4 y 5.2 · ' + c52 + ' · 4.1',
      fig(F) {
        F.formula(0, 10, 0, 860, 'P_{garaje} = 20\\ \\tfrac{\\text{W}}{\\text{m}^2} \\cdot 1\\,080\\ \\text{m}^2 = 21\\,600\\ \\text{W}', [], 96);
        text(F.at(0), 24, 124, 'con ventilación natural: 10 W/m²', { size: 17, color: C.muted });
        F.table(1, 10, 150, ['Receptores reales', 'W'], [['Alumbrado, 32 luminarias LED', '1 150'], ['Alumbrado de emergencia', '80'], ['Extractores, 2 × 4 kW', '9 090'], ['Puerta automática', '750'], ['Bomba de achique', '1 100'], ['Tomas de limpieza y central de CO', '2 100'], ['**Total**', '**14 270**']], 470, 34);
        const g1 = F.at(1);
        text(g1, 500, 176, '14 270 < 21 600 W: manda el mínimo', { size: 18, weight: 700, color: C.ink2 });
        el(g1, 'rect', { x: 500, y: 196, width: 390, height: 210, rx: 14, fill: UPC });
        text(g1, 520, 238, 'IGA 4P 32 A', { size: 26, weight: 700, color: '#fff' });
        text(g1, 520, 276, 'I = 21 600 W ÷ (√3 · 400 V)', { size: 18, color: '#fff' });
        text(g1, 520, 304, '   = 31,2 A', { size: 18, color: '#fff', weight: 700 });
        text(g1, 520, 336, '→ escalón siguiente: 32 A', { size: 18, color: '#fff' });
        text(g1, 520, 372, 'capacidad √3 · 400 · 32 = 22,2 kW', { size: 16, color: 'rgba(255,255,255,.85)' });
        F.formula(2, 10, 440, 860, 'P_{VE} = 3\\,680\\ \\text{W} \\cdot 10\\,\\%\\ \\text{de } 40 = 4 \\cdot 3\\,680 = 14\\,720\\ \\text{W}', [], 90);
        F.formula(3, 10, 536, 860, '\\text{con SPL: } 0{,}3 \\cdot 14\\,720 = 4\\,416\\ \\text{W} \\qquad \\text{sin SPL: } 14\\,720\\ \\text{W}', [], 90);
      },
      steps: [
        { say: 'La ITC-BT-10 da un **mínimo por m²**: 10 W/m² con ventilación natural y **20 W/m²** con forzada. Aquí, **21 600 W**.' },
        { say: 'La suma real queda por debajo, así que se toma el mínimo. ¿Por qué **32 A**? 21 600 W ÷ ($\\sqrt3$ · 400 V) = **31,2 A**, y el escalón normalizado siguiente es 32 A. La previsión del REBT se hace en W con cos φ = 1, igual que 230 V × 25 A = 5 750 W en una vivienda.' },
        { say: 'Para la **recarga**, se prevén **3 680 W** por el **10 %** de las plazas: 4 plazas, 14 720 W, que se suman a la carga del edificio.' },
        { say: 'Si se instala un **SPL** (lo vemos ahora), se cuenta solo el **30 %**.' },
      ],
    },
    // ------------------------------------------------------------ SPL
    {
      title: '¿Qué es el SPL?',
      cite: c52 + ' · 2 y 4.1',
      fig(F) {
        const g0 = F.at(0);
        el(g0, 'rect', { x: 40, y: 10, width: 130, height: 60, rx: 8, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
        text(g0, 105, 36, 'CGP', { size: 20, weight: 700, anchor: 'middle' });
        text(g0, 105, 58, 'fusibles', { size: 15, anchor: 'middle', color: C.muted });
        line(g0, 105, 70, 105, 320, { color: C.ink, w: 5 });
        text(g0, 120, 290, 'LGA', { size: 18, weight: 700, color: C.ink2 });
        el(g0, 'rect', { x: 40, y: 320, width: 540, height: 50, rx: 8, fill: '#f2f1ec', stroke: C.ink, 'stroke-width': 2 });
        text(g0, 310, 352, 'centralización de contadores', { size: 18, anchor: 'middle', color: C.ink2 });
        const house = (x, y) => path(g0, `M${x - 26},${y + 44} V${y + 16} L${x},${y - 6} L${x + 26},${y + 16} V${y + 44} Z`, { color: C.ink2, w: 2.2, fill: '#fff' });
        [100, 180, 260].forEach(x => { line(g0, x, 370, x, 400, { color: C.ink, w: 2 }); house(x, 400); });
        text(g0, 180, 466, 'viviendas', { size: 15, anchor: 'middle', color: C.muted });
        [400, 470, 540].forEach(x => { line(g0, x, 370, x, 400, { color: VE, w: 2.5 }); el(g0, 'rect', { x: x - 15, y: 400, width: 30, height: 44, rx: 5, fill: VE }); circle(g0, x, 416, 6, { fill: '#fff' }); });
        text(g0, 470, 466, 'recarga VE', { size: 15, anchor: 'middle', color: VE });
        const g1 = F.at(1);
        el(g1, 'ellipse', { cx: 105, cy: 150, rx: 22, ry: 9, fill: 'none', stroke: UPC, 'stroke-width': 3 });
        el(g1, 'rect', { x: 250, y: 118, width: 200, height: 64, rx: 10, fill: UPC });
        text(g1, 350, 158, 'SPL', { size: 26, weight: 700, anchor: 'middle', color: '#fff' });
        path(g1, 'M127,150 H250', { color: UPC, w: 2.5, dash: '7 5', arrow: true });
        text(g1, 140, 140, 'mide I', { size: 15, color: UPC, weight: 700 });
        const g2 = F.at(2);
        path(g2, 'M450,150 H560 V310', { color: VE, w: 2.5, dash: '7 5', arrow: true });
        text(g2, 572, 230, 'baja o corta', { size: 16, color: VE, weight: 700 });
        text(g2, 572, 252, 'la recarga', { size: 16, color: VE, weight: 700 });
        // curva diaria de la LGA
        const x0 = 60, w = 800, y0 = 596, hh = 112, X = t => x0 + t / 24 * w, Yc = v => y0 - v * hh;
        const homes = t => 0.28 + 0.12 * Math.exp(-((t - 8.5) ** 2) / 3) + 0.42 * Math.exp(-((t - 21) ** 2) / 4);
        const want = t => (t >= 19 || t < 7) ? 0.42 : 0;
        const lim = 0.95, ts = Array.from({ length: 97 }, (_, k) => k / 4);
        const area = (f0, f1) => 'M' + ts.map(t => `${X(t)},${Yc(f1(t))}`).join(' L') + ' L' + ts.slice().reverse().map(t => `${X(t)},${Yc(f0(t))}`).join(' L') + 'Z';
        const g3 = F.at(3);
        line(g3, x0, y0, x0 + w, y0, { color: C.ink, w: 2 });
        [0, 6, 12, 18, 24].forEach(t => text(g3, X(t), y0 + 20, t + ' h', { size: 14, anchor: 'middle', color: C.muted }));
        el(g3, 'path', { d: area(() => 0, homes), fill: C.soft, opacity: 0.55 });
        line(g3, x0, Yc(lim), x0 + w, Yc(lim), { color: C.hot, w: 2.5, dash: '8 6' });
        text(g3, x0 + w, Yc(lim) - 8, 'límite de la LGA', { size: 15, anchor: 'end', color: C.hot, weight: 700 });
        text(g3, X(13), Yc(0.15), 'viviendas', { size: 15, anchor: 'middle', color: C.ink2 });
        const g4 = F.at(4);
        el(g4, 'path', { d: area(homes, t => homes(t) + want(t)), fill: 'none', stroke: VE, 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
        el(g4, 'path', { d: area(homes, t => homes(t) + Math.min(want(t), Math.max(0, lim - homes(t)))), fill: VE, opacity: 0.55 });
        text(g4, X(3.2), Yc(0.62), 'recarga con SPL', { size: 15, anchor: 'middle', color: VE, weight: 700 });
      },
      steps: [
        { say: 'En un edificio, **toda** la potencia pasa por la **línea general de alimentación** (LGA), protegida por los **fusibles de la CGP**. Si se sobrecarga, se funden y **todo el edificio** se queda sin luz.' },
        { say: 'El **SPL**, sistema de protección de la línea general de alimentación, **mide la intensidad** que circula por la LGA en todo momento.' },
        { say: 'Cuando se acerca al límite, **baja la potencia de la recarga** o la desconecta un rato, en vez de dejar que se fundan los fusibles.' },
        { say: 'Las viviendas tienen su **pico por la tarde-noche**, justo cuando la gente llega a casa y enchufa el coche.' },
        { say: 'Con SPL, la recarga **se adapta al hueco** que dejan las viviendas. Por eso la ITC-BT-52 deja contar la recarga con un factor **0,3** si hay SPL, y **1** si no lo hay.' },
      ],
    },
    // ------------------------------------------------------------ alumbrado
    {
      title: 'Alumbrado: tres líneas intercaladas y emergencia',
      cite: c28 + ' · 3.3 y 4 d)',
      fig(F) {
        plan(F.at(0));
        const g1 = F.at(1);
        LUMS.forEach(([x, y, l]) => light(g1, X(x), Y(y), LIN[l], 9));
        [['A', 0], ['B', 1], ['C', 2]].forEach(([n, l], i) => { light(g1, X(0.5) + i * 120, 608, LIN[l], 8); text(g1, X(0.5) + i * 120 + 14, 614, 'línea ' + n, { size: 15, weight: 700, color: LIN[l] }); });
        const g2 = F.at(2);
        [[1, 8], [11, 6.2], [21, 6.2], [31, 6.2], [11, 25.6], [21, 25.6], [31, 25.6], [4.6, 24.4], [5, 21.0]].forEach(([x, y]) => emerg(g2, X(x), Y(y), 1.1));
        emerg(g2, X(25), 608, 1.1); text(g2, X(25) + 18, 614, 'emergencia', { size: 15, weight: 700, color: CIR.EM });
      },
      steps: [
        { say: 'Como pública concurrencia, el alumbrado normal sigue la **regla del tercio**.' },
        { say: '**Tres líneas intercaladas** a lo largo de cada calle: si cae una, el garaje conserva dos tercios de la luz, repartidos.' },
        { say: '**Emergencia** en las calles, la rampa, la salida a la escalera y el cuadro. Obligatoria en garajes de más de 5 plazas, incluidos los **pasillos y escaleras hasta el exterior**.' },
      ],
    },
    // ------------------------------------------------------------ ventilación
    {
      title: 'Ventilación: la línea de un motor',
      cite: c47 + ' · ' + c28 + ' 4 f)',
      fig(F) {
        text(F.at(0), 10, 30, 'Extractor · 4 kW · 400 V · cos φ 0,85 · η 0,88 · 40 m', { size: 22, weight: 700, color: VENT });
        F.formula(0, 10, 46, 860, 'I_n = \\dfrac{4\\,000}{\\sqrt3 \\cdot 400 \\cdot 0{,}85 \\cdot 0{,}88} = 7{,}7\\ \\text{A}', [], 100);
        F.formula(1, 10, 160, 860, 'I_{línea} = 1{,}25 \\cdot I_n = 9{,}7\\ \\text{A}', [], 90);
        text(F.at(2), 10, 300, 'Iz (B2 · XLPE 3): 2,5 mm² → 22 A ≥ 16 A del PIA curva D  ✓', { size: 21, color: C.ink2 });
        F.formula(3, 10, 330, 860, 'e = \\dfrac{\\sqrt3 \\cdot 40 \\cdot 9{,}7 \\cdot 0{,}85}{44 \\cdot 2{,}5} = 5{,}2\\ \\text{V} = 1{,}3\\,\\% \\;<\\; 5\\,\\%', [], 100);
        const g4 = F.at(4);
        el(g4, 'rect', { x: 10, y: 470, width: 860, height: 120, rx: 14, fill: '#fff', stroke: C.hot, 'stroke-width': 2.4 });
        text(g4, 34, 515, 'si también evacúa humos de incendio → servicio de seguridad', { size: 21, weight: 700, color: C.hot });
        text(g4, 34, 555, 'cable resistente al fuego (UNE-EN 50200), por ejemplo SZ1-K (AS+)', { size: 19, color: C.ink2 });
      },
      steps: [
        { say: 'Cada extractor es un **motor trifásico** de 4 kW: con su rendimiento y su factor de potencia pide **7,7 A**.' },
        { say: 'La ITC-BT-47 manda dimensionar la línea de un motor para el **125 %** de su intensidad: **9,7 A**.' },
        { say: 'Con un PIA de curva **D** (aguanta el arranque) de 16 A, el cable de **2,5 mm²** admite 22 A.' },
        { say: 'Y la caída de tensión a 40 m es de **1,3 %**.' },
        { say: 'Si el extractor sirve también para **sacar el humo de un incendio**, es un **servicio de seguridad**: su cable tiene que **seguir funcionando durante el fuego**.' },
      ],
    },
    // ------------------------------------------------------------ esquemas de recarga
    {
      layout: 'wide', title: 'Recarga del vehículo eléctrico: cuatro esquemas',
      cite: c52 + ' · 3',
      fig(F) {
        const W = 340, gap = 33;
        const meter = (g, x, y, col = C.ink, lab = 'kWh') => { el(g, 'rect', { x: x - 30, y: y - 18, width: 60, height: 36, rx: 6, fill: '#fff', stroke: col, 'stroke-width': 2.2 }); text(g, x, y + 6, lab, { size: 14, anchor: 'middle', weight: 700, color: col }); };
        const st = (g, x, y) => { el(g, 'rect', { x: x - 14, y, width: 28, height: 40, rx: 5, fill: VE }); circle(g, x, y + 15, 6, { fill: '#fff' }); };
        const home = (g, x, y) => { path(g, `M${x - 24},${y + 40} V${y + 14} L${x},${y - 6} L${x + 24},${y + 14} V${y + 40} Z`, { color: C.ink2, w: 2.2, fill: '#fff' }); };
        const titles = [['1', 'Colectivo o troncal', 'un contador principal'], ['2', 'Individual', 'contador común vivienda + VE'], ['3', 'Individual', 'un contador por estación'], ['4', 'Circuito adicional', '4a vivienda · 4b garaje']];
        titles.forEach(([n, a, b], i) => {
          const g = F.at(i), x = 10 + i * (W + gap), cx = x + W / 2;
          el(g, 'rect', { x, y: 0, width: W, height: 540, rx: 16, fill: '#fff', stroke: C.line, 'stroke-width': 2 });
          text(g, x + 20, 44, n, { size: 34, weight: 700, color: UPC });
          text(g, x + 56, 38, a, { size: 22, weight: 700 });
          text(g, x + 56, 64, b, { size: 16, color: C.muted });
          line(g, x + 30, 110, x + W - 30, 110, { color: C.ink, w: 5 });
          text(g, x + W - 30, 100, 'LGA', { size: 15, anchor: 'end', color: C.muted, weight: 700 });
          if (i === 0) {
            line(g, cx, 110, cx, 160, { color: C.ink, w: 2.5 }); meter(g, cx, 178, VE);
            line(g, cx, 196, cx, 260, { color: VE, w: 3 });
            line(g, x + 60, 260, x + W - 60, 260, { color: VE, w: 3 });
            [x + 60, cx, x + W - 60].forEach(sx => { line(g, sx, 260, sx, 330, { color: VE, w: 2.5 }); meter(g, sx, 345, C.muted, 'sec.'); line(g, sx, 363, sx, 400, { color: VE, w: 2.5 }); st(g, sx, 400); });
            text(g, cx, 490, 'contadores secundarios si se', { size: 15, anchor: 'middle', color: C.muted });
            text(g, cx, 510, 'reparte el coste entre usuarios', { size: 15, anchor: 'middle', color: C.muted });
          } else if (i === 1) {
            line(g, cx, 110, cx, 160, { color: C.ink, w: 2.5 }); meter(g, cx, 178);
            line(g, cx, 196, cx, 240, { color: C.ink, w: 2.5 });
            line(g, cx - 70, 240, cx + 70, 240, { color: C.ink, w: 2.5 });
            line(g, cx - 70, 240, cx - 70, 340, { color: C.ink, w: 2.5 }); home(g, cx - 70, 350);
            line(g, cx + 70, 240, cx + 70, 400, { color: VE, w: 2.5 }); st(g, cx + 70, 400);
            text(g, cx - 70, 430, 'vivienda', { size: 15, anchor: 'middle', color: C.muted });
          } else if (i === 2) {
            [cx - 70, cx + 70].forEach((sx, k) => {
              line(g, sx, 110, sx, 160, { color: C.ink, w: 2.5 }); meter(g, sx, 178, k ? VE : C.ink);
              line(g, sx, 196, sx, k ? 400 : 340, { color: k ? VE : C.ink, w: 2.5 });
              if (k) st(g, sx, 400); else home(g, sx, 350);
            });
            text(g, cx - 70, 430, 'vivienda', { size: 15, anchor: 'middle', color: C.muted });
          } else {
            line(g, cx - 70, 110, cx - 70, 160, { color: C.ink, w: 2.5 }); meter(g, cx - 70, 178);
            line(g, cx - 70, 196, cx - 70, 250, { color: C.ink, w: 2.5 }); home(g, cx - 70, 260);
            path(g, `M${cx - 46},${290} H${cx - 20} V${400}`, { color: VE, w: 2.5 }); st(g, cx - 20, 400);
            text(g, cx - 70, 330, 'C13', { size: 16, anchor: 'middle', weight: 700, color: VE });
            line(g, cx + 80, 110, cx + 80, 160, { color: C.ink, w: 2.5 }); meter(g, cx + 80, 178);
            line(g, cx + 80, 196, cx + 80, 250, { color: C.ink, w: 2.5 });
            el(g, 'rect', { x: cx + 50, y: 250, width: 60, height: 40, rx: 4, fill: C.ink });
            text(g, cx + 80, 312, 'serv. grales.', { size: 14, anchor: 'middle', color: C.muted });
            line(g, cx + 80, 290, cx + 80, 400, { color: VE, w: 2.5 }); st(g, cx + 80, 400);
            text(g, cx - 45, 470, '4a', { size: 18, anchor: 'middle', weight: 700 }); text(g, cx + 80, 470, '4b', { size: 18, anchor: 'middle', weight: 700 });
          }
        });
      },
      steps: [
        '**Esquema 1**: un **contador principal** para toda la recarga y un circuito colectivo que reparte a las estaciones.',
        '**Esquema 2**: la estación cuelga del **contador de la vivienda**, con un circuito propio desde la centralización.',
        '**Esquema 3**: cada estación tiene **su propio contador**, como un suministro más.',
        '**Esquema 4**: un circuito más de una instalación existente: el **C13** de la vivienda (4a) o los **servicios generales** del garaje (4b).',
      ],
    },
    // ------------------------------------------------------------ circuito colectivo
    {
      title: 'Preinstalación y circuito colectivo',
      cite: c52 + ' · 3.2 y 5 · tabla 2',
      fig(F) {
        F.table(0, 10, 0, ['PIA en origen', 'Potencia (III)', 'Estaciones máx.'], [['16 A', '11 085 W', '3'], ['**32 A**', '**22 170 W**', '**6**'], ['50 A', '34 641 W', '9'], ['63 A', '43 647 W', '12']], 560, 36);
        text(F.at(0), 590, 60, 'estaciones de 3,68 kW', { size: 17, color: C.muted });
        text(F.at(0), 590, 84, 'repartidas entre las 3 fases', { size: 17, color: C.muted });
        text(F.at(1), 10, 250, 'Circuito de 32 A · 6 estaciones · 60 m · cable RZ1-K (AS) en tubo (B2)', { size: 20, weight: 700, color: VE });
        F.table(2, 10, 272, ['Sección', 'Iz (B2 · XLPE 3)', '¿≥ 32 A?', 'ΔU al final'], [['4 mm²', '30 A', '**✗**', '4,7 %'], ['**6 mm²**', '**37 A**', '**✓**', '**3,1 %**']], 700, 38);
        F.formula(3, 10, 400, 860, 'e = \\dfrac{L\\,P}{\\gamma\\,S\\,U} = \\dfrac{60 \\cdot 22\\,170}{44 \\cdot 6 \\cdot 400} = 12{,}6\\ \\text{V} = 3{,}1\\,\\% \\;<\\; 5\\,\\%', [], 100);
        const g4 = F.at(4);
        text(g4, 10, 560, 'preinstalación: tubos por las calles hasta las plazas · reserva en contadores ≥ 20 % de plazas', { size: 18, color: C.muted });
      },
      steps: [
        { say: 'Un **circuito colectivo trifásico** alimenta varias estaciones. La tabla 2 da escalones: con **32 A**, hasta **6 estaciones** de 3,68 kW.' },
        { say: 'Nuestro circuito: 32 A, seis estaciones y **60 m** hasta la última plaza.' },
        { say: 'Por caída de tensión bastaría **4 mm²** (4,7 % < 5 %). Pero 4 mm² solo admite **30 A**: menos que el PIA. Manda la intensidad: **6 mm²**.' },
        { say: 'Con 6 mm² la caída queda en un **3,1 %**. Cable **5G6**: tres fases, neutro y protección.' },
        { say: 'Y la **preinstalación**: canalizaciones por las vías principales hasta las plazas, y módulos de **reserva** en la centralización de contadores.' },
      ],
    },
    // ------------------------------------------------------------ punto de recarga
    {
      title: 'El punto de recarga',
      cite: c52 + ' · 5.4 y 6',
      fig(F) {
        const g0 = F.at(0), fy = 560;
        line(g0, 60, fy, 860, fy, { color: C.ink, w: 4 });
        line(g0, 60, 60, 60, fy, { color: C.ink, w: 6 });
        // coche
        path(g0, `M${340},${fy - 30} h420 q20,0 20,-30 v-60 q0,-20 -40,-28 l-80,-14 q-40,-60 -110,-60 h-110 q-60,0 -100,64 q-20,6 -20,40 z`, { color: C.ink2, w: 2.5, fill: '#f4f3ef' });
        circle(g0, 420, fy - 30, 32, { fill: C.ink2 }); circle(g0, 680, fy - 30, 32, { fill: C.ink2 });
        const s = 220, Hy = m => fy - m * s;
        const g1 = F.at(1);
        el(g1, 'rect', { x: 64, y: Hy(1.25), width: 70, height: 0.4 * s, rx: 10, fill: VE });
        circle(g1, 99, Hy(1.05), 14, { fill: '#fff' });
        path(g1, `M${134},${Hy(1.0)} C${230},${Hy(1.0)} ${260},${Hy(0.5)} ${330},${Hy(0.45)}`, { color: C.ink, w: 4 });
        text(g1, 150, Hy(1.32), 'SAVE · tipo 2', { size: 18, weight: 700, color: VE });
        const g2 = F.at(2);
        [0.6, 1.2].forEach(m => { line(g2, 40, Hy(m), 64, Hy(m), { color: UPC, w: 2 }); text(g2, 34, Hy(m) + 6, String(m).replace('.', ',') + ' m', { size: 16, anchor: 'end', color: UPC, weight: 700 }); });
        path(g2, `M${48},${Hy(0.6)} V${Hy(1.2)}`, { color: UPC, w: 2, arrow: true, start: true });
        const g3 = F.at(3);
        el(g3, 'rect', { x: 200, y: fy - 70, width: 28, height: 70, rx: 6, fill: '#f3c54a', stroke: C.ink, 'stroke-width': 2 });
        text(g3, 214, fy - 82, 'protección AG3', { size: 15, anchor: 'middle', color: C.ink2 });
        const g4 = F.at(4);
        text(g4, 470, 90, 'en el cuadro o en el SAVE:', { size: 19, color: C.muted });
        text(g4, 470, 122, '· PIA propio, circuito dedicado', { size: 20 });
        text(g4, 470, 152, '· ID 30 mA **clase A** por punto', { size: 20 });
        text(g4, 470, 182, '· IP4X · IPX4 · ΔU ≤ 5 %', { size: 20 });
        const g5 = F.at(5);
        text(g5, 470, 230, '· iluminación ≥ **50 lux** en interior', { size: 20 });
        text(g5, 470, 260, '· cartel: no recargar baterías con gases', { size: 20 });
      },
      steps: [
        { say: 'Cada plaza con recarga tiene un **punto de conexión** fijo, junto a la plaza y dentro de una envolvente.' },
        { say: 'Por encima de 3,7 kW, conector **tipo 2**, siempre dentro de un **SAVE** en el modo 3, el habitual en un garaje.' },
        { say: 'Altura: **60 cm como mínimo**; en uso público, **120 cm como máximo**.' },
        { say: 'Donde circulan coches hay riesgo de **impacto (AG3)**: se aleja el equipo o se protege, por ejemplo con un bolardo.' },
        { say: 'Cada punto lleva su **diferencial de 30 mA de clase A**, y el del origen del circuito colectivo es **selectivo**. Grado **IP4X e IPX4**.' },
        { say: 'Y en la zona de recarga, al menos **50 lux** en el suelo.' },
      ],
    },
    // ------------------------------------------------------------ unifilar
    {
      layout: 'wide', title: 'El cuadro del garaje: esquema unifilar',
      cite: c28 + ' · ' + c47 + ' · ' + c52,
      fig(F) {
        const P = '2 × 1,5 + T', T = '2 × 2,5 + T';
        unifilar(F, {
          x0: 70, y0: 4, cw: 122, gap: 30, xc: 175, colH: 56, lab: 15,
          supply: 'DI · RZ1-K (AS) 4 × 16 + T',
          gens: [{ label: 'IGA 4P 32 A', sub: '22,2 kW', step: 0 }],
          groups: [
            { rcd: 'ID 4P 40 A', sub: '30 mA · alumbrado', step: 1, circuits: [
              { name: 'Línea A', pia: '10 A · R', cable: P, color: LIN[0] }, { name: 'Línea B', pia: '10 A · S', cable: P, color: LIN[1] }, { name: 'Línea C', pia: '10 A · T', cable: P, color: LIN[2] }, { name: 'Emergencia', pia: '10 A · R', cable: P, color: CIR.EM }] },
            { rcd: 'ID 4P 40 A', sub: '30 mA · fuerza', step: 2, circuits: [
              { name: 'Puerta', pia: '10 A · S', cable: P, color: CIR.C2 }, { name: 'Achique', pia: '16 A · T', cable: T, color: CIR.C2 }, { name: 'Tomas + CO', pia: '16 A · R', cable: T, color: CIR.C2 }] },
            { rcd: 'ID 4P 25 A', sub: '300 mA · ventilación', step: 3, circuits: [
              { name: 'Extractor 1', pia: '4P 16 A D', cable: '4 × 2,5 + T', color: VENT, extra: 'AS+ si humos' }, { name: 'Extractor 2', pia: '4P 16 A D', cable: '4 × 2,5 + T', color: VENT, extra: 'AS+ si humos' }] },
          ],
        });
        text(F.at(4), 1490, 548, 'la recarga del VE va en su propio cuadro, con su contador principal (esquema 1)', { size: 17, anchor: 'end', color: VE });
      },
      steps: [
        'El cuadro de servicios generales del garaje: **IGA trifásico de 32 A**.',
        '**Alumbrado**: las tres líneas, cada una en una fase, y la emergencia.',
        '**Fuerza**: puerta, bomba de achique, tomas de limpieza y la central de detección de CO.',
        '**Ventilación**: los dos extractores, con PIA de curva D y un diferencial de **300 mA** para evitar disparos intempestivos.',
        'La recarga, en este ejemplo, cuelga de su **propio contador principal**, con el circuito colectivo de 32 A que hemos calculado.',
      ],
    },
  ],
};
