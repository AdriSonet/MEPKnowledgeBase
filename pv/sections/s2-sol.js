// 2 · El sol y la geometría: altura solar, inclinación, latitud y separación entre filas
import { tr, trTex } from '../lib/i18n.js';
import { C, el, text, box, line, path, circle, poly } from '../lib/svg.js';
import { UPC, SUN, SUNBG, PANEL, OK, WARN, DCc, MOD, SITE, sun, panelSide, arc, rad, noonElev, kIDAE, lossIDAE, rows, f } from '../lib/pv.js';

const idae = 'IDAE · Pliego de Condiciones Técnicas de instalaciones conectadas a red';
const LAT = SITE.lat;
const E = { inv: noonElev(LAT, -23.45), eq: noonElev(LAT, 0), ver: noonElev(LAT, 23.45) };
const R30 = rows(30, LAT);
// las estructuras son piezas estándar: la inclinación se redondea a múltiplos de 5°
const B5 = lat => Math.round((lat - 10) / 5) * 5;
// haz de rayos que llega a un módulo de canto
function rays(g, x, y, len, beta, elev, n = 4, L = 150, color = SUN) {
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, px = x + t * len * Math.cos(rad(beta)), py = y - t * len * Math.sin(rad(beta));
    line(g, px - L * Math.cos(rad(elev)), py - L * Math.sin(rad(elev)), px - 5 * Math.cos(rad(elev)), py - 5 * Math.sin(rad(elev)), { color, w: 2.4, arrow: true });
  }
}

const S = {
  n: 2, name: 'El sol y la inclinación',
  sub: 'Por qué los módulos se inclinan, y por qué el ángulo depende de la latitud.',
  slides: [
    {
      layout: 'wide', title: 'El sol de mediodía sube y baja con las estaciones',
      fig(F) {
        const g0 = F.at(0), cx = 560, cy = 500, r = 400;
        line(g0, 60, cy, 1000, cy, { color: C.ink2, w: 2.4 });
        text(g0, 70, cy + 30, 'SUR', { size: 18, weight: 600, color: C.muted });
        text(g0, 990, cy + 30, 'NORTE', { size: 18, weight: 600, color: C.muted, anchor: 'end' });
        circle(g0, cx, cy, 7, { fill: C.ink });
        text(g0, cx, cy + 30, `${SITE.name}, ${f(LAT)}° N`, { size: 18, anchor: 'middle' });
        arc(g0, cx, cy, r, 180, 90, { color: C.line, dash: '6 6' });
        const P = e => [cx - r * Math.cos(rad(e)), cy - r * Math.sin(rad(e))];
        const S = [['21 de diciembre', E.inv, '#5b7fa8', 1], ['equinoccios', E.eq, SUN, 2], ['21 de junio', E.ver, DCc, 3]];
        S.forEach(([name, e, col, st]) => {
          const g = F.at(st), [x, y] = P(e);
          line(g, x, y, cx - 14 * Math.cos(rad(e)), cy - 14 * Math.sin(rad(e)), { color: col, w: 3, arrow: true });
          sun(g, x, y, 20, col);
          arc(g, cx, cy, 70 + st * 34, 180, 180 - e, { color: col, w: 2.6 });
          text(g, x - 36, y - 26, `${name} · **${f(e, 0)}°**`, { size: 20, color: col, anchor: 'end' });
        });
        F.formula(4, 1050, 20, 440, '\\gamma_s = 90^\\circ - \\varphi + \\delta', [['\\gamma_s', 'altura del sol a mediodía'], ['\\varphi', 'latitud del lugar'], ['\\delta', 'declinación: de −23,45° (dic.) a +23,45° (jun.)']], 250);
        F.table(5, 1050, 300, ['A mediodía', 'δ', 'γ<sub>s</sub>'], [['Invierno', '−23,45°', `**${f(E.inv, 1)}°**`], ['Equinoccios', '0°', `**${f(E.eq, 1)}°**`], ['Verano', '+23,45°', `**${f(E.ver, 1)}°**`]], 440, 40);
      },
      steps: [
        'Miramos hacia el oeste desde Barcelona: el sur queda a la izquierda. A mediodía el sol está siempre **sobre el sur**; lo que cambia es **a qué altura**.',
        'El 21 de diciembre apenas se levanta **25°** sobre el horizonte.',
        'En los equinoccios, **49°**.',
        'Y el 21 de junio, **72°**: casi encima.',
        'La cuenta es una resta: 90° menos la latitud, más la **declinación**, que es la inclinación del eje de la Tierra vista desde el sol.',
        'Entre el invierno y el verano hay **47° de diferencia**. Un módulo fijo no puede mirar al sol todo el año: hay que elegir.',
      ],
      notes: 'Declinación aproximada: δ = 23,45°·sen(360·(284 + n)/365), con n el día del año. Fuera del mediodía el sol está más bajo y desplazado al este o al oeste (acimut).',
    },
    {
      layout: 'split', title: 'El módulo se inclina para mirar al sol de frente',
      fig(F) {
        const g0 = F.at(0), gy = 250;
        line(g0, 20, gy, 420, gy, { color: C.ink2, w: 2 });
        panelSide(g0, 150, gy - 8, 200, 0, { ground: gy, leg: false });
        rays(g0, 150, gy - 8, 200, 0, E.inv, 4, 170);
        text(g0, 250, gy + 36, 'horizontal, en invierno', { size: 19, anchor: 'middle', color: C.muted });
        text(g0, 250, gy + 66, `capta sen 25° = **${f(100 * Math.sin(rad(E.inv)), 0)} %**`, { size: 21, anchor: 'middle' });
        const g1 = F.at(1), b = 90 - E.inv;
        line(g1, 480, gy, 880, gy, { color: C.ink2, w: 2 });
        panelSide(g1, 640, gy, 200, b, { ground: gy, leg: false });
        rays(g1, 640, gy, 200, b, E.inv, 4, 170);
        text(g1, 680, gy + 36, `inclinado ${f(b, 0)}°: perpendicular`, { size: 19, anchor: 'middle', color: C.muted });
        text(g1, 680, gy + 66, 'capta el **100 %**', { size: 21, anchor: 'middle', color: OK });
        F.table(2, 0, 360, ['Para mirar al sol de mediodía', 'Sol', 'Inclinación β = 90° − γ<sub>s</sub>'], [
          ['Invierno', `${f(E.inv, 0)}°`, `**${f(90 - E.inv, 0)}°**`], ['Equinoccios', `${f(E.eq, 0)}°`, `**${f(90 - E.eq, 0)}°** (= latitud)`], ['Verano', `${f(E.ver, 0)}°`, `**${f(90 - E.ver, 0)}°**`],
        ], 880, 38);
        const g3 = F.at(3);
        el(g3, 'rect', { x: 0, y: 540, width: 880, height: 84, rx: 12, fill: '#e6f0f8', stroke: UPC, 'stroke-width': 2.4 });
        text(g3, 440, 576, `Óptimo anual: β ≈ φ − 10° = ${f(LAT - 10, 0)}° → se monta a **${B5(LAT)}°** (estructuras de 5 en 5°)`, { size: 22, anchor: 'middle', color: UPC });
        text(g3, 440, 606, 'algo más tumbado que la latitud, porque en verano hay muchas más horas de sol', { size: 17, anchor: 'middle', color: C.muted });
      },
      steps: [
        'La potencia que capta un módulo depende de **cuánto haz de sol intercepta**. Tumbado, en invierno, solo el 42 %.',
        'Si se inclina hasta quedar **perpendicular a los rayos**, lo intercepta todo.',
        'Pero esa inclinación cambia cada día: **65° en invierno, 18° en verano**. En los equinoccios coincide con la latitud.',
        'Para un módulo fijo se toma un compromiso. El IDAE lo fija en la **latitud menos 10°**: unos 31° en Barcelona. Las estructuras se fabrican con ángulos **de 5 en 5°**, así que se monta a **30°**.',
      ],
      notes: 'Para instalaciones aisladas con consumo de invierno el óptimo es φ + 10°; para consumos de verano (riego, climatización), φ − 20°. PVGIS da el óptimo con datos reales de radiación; para Barcelona, entre 35° y 38°.',
    },
    {
      layout: 'split', title: 'Salirse del óptimo cuesta poco… hasta cierto punto',
      cite: idae + ' · anexo II',
      fig(F) {
        const g0 = F.at(0), x0 = 90, x1 = 860, y0 = 470, y1 = 40, X = b => x0 + b / 90 * (x1 - x0), Y = p => y0 - p / 40 * (y0 - y1);
        for (let p = 0; p <= 40; p += 10) { line(g0, x0, Y(p), x1, Y(p), { color: C.line2, w: 1.5 }); text(g0, x0 - 12, Y(p) + 6, p + ' %', { size: 16, anchor: 'end', color: C.muted }); }
        for (let b = 0; b <= 90; b += 15) { line(g0, X(b), y0, X(b), y0 + 7, { color: C.ink2, w: 1.5 }); text(g0, X(b), y0 + 28, b + '°', { size: 16, anchor: 'middle', color: C.muted }); }
        line(g0, x0, y0, x1, y0, { color: C.ink2, w: 2 }); line(g0, x0, y0, x0, y1, { color: C.ink2, w: 2 });
        text(g0, (x0 + x1) / 2, y0 + 58, 'inclinación β', { size: 18, anchor: 'middle' });
        text(g0, x0 + 10, y1 + 6, 'pérdidas respecto al óptimo', { size: 17, color: C.muted });
        const curve = (a, from = 0) => { const pts = []; for (let b = from; b <= 90; b += 1) { const p = lossIDAE(b, LAT, a); if (p <= 40) pts.push([X(b), Y(p)]); } return pts; };
        poly(g0, curve(0), { color: UPC, w: 4 });
        text(g0, X(67), Y(13.6), '**sur** (α = 0°)', { size: 18, color: UPC });
        const g1 = F.at(1);
        [[B5(LAT), 0, -16, 'middle'], [15, 14, -12, 'start'], [10, -12, 26, 'end']].forEach(([b, dx, dy, an]) => { circle(g1, X(b), Y(lossIDAE(b, LAT)), 7, { fill: '#fff', stroke: UPC, 'stroke-width': 3 }); text(g1, X(b) + dx, Y(lossIDAE(b, LAT)) + dy, `${f(b, 0)}°: **${f(lossIDAE(b, LAT), 1)} %**`, { size: 17, anchor: an, color: UPC }); });
        const g2 = F.at(2);
        poly(g2, curve(45, 16), { color: WARN, w: 4 });
        text(g2, X(68) - 14, Y(lossIDAE(68, LAT, 45)), '**sureste o suroeste** (α = 45°)', { size: 18, color: WARN, anchor: 'end' });
        const g3 = F.at(3);
        line(g3, x0, Y(10), x1, Y(10), { color: DCc, w: 2, dash: '8 6' });
        text(g3, x1, Y(10) + 22, 'límite IDAE, caso general: 10 %', { size: 16, anchor: 'end', color: DCc });
        F.html(4, 0, 548, 880, 90, '<div class="note-box" style="text-align:center">$\\text{Pérdidas}\\,(\\%) = 100\\cdot\\left[1{,}2\\cdot10^{-4}\\,(\\beta-\\varphi+10)^2 + 3{,}5\\cdot10^{-5}\\,\\alpha^2\\right]$ &nbsp; (β &gt; 15°)</div>'.replace(/\$([^$]+)\$/, (_, m) => window.katex ? katex.renderToString(trTex(m), { throwOnError: false }) : m));
      },
      steps: [
        'El Pliego del IDAE da una fórmula para las pérdidas por inclinación. Es una **parábola muy plana** alrededor del óptimo.',
        'Con 15° se pierde un **3 %**; con 10°, un 5 %. Tumbar los módulos sale barato.',
        'La orientación también cuenta, con el acimut al cuadrado: a **45° del sur**, un 7 % más.',
        'El Pliego limita las pérdidas por orientación e inclinación al **10 %** en el caso general (20 % en superposición, 40 % en integración arquitectónica).',
        'Esta es la fórmula: β es la inclinación, φ la latitud y α el acimut, todo en grados.',
      ],
      notes: 'Para β ≤ 15° el Pliego usa solo el primer término (la orientación apenas importa en módulos casi horizontales). El HE 5 vigente ya no fija límites de pérdidas: el Pliego del IDAE sigue siendo la referencia de buena práctica.',
    },
    {
      layout: 'wide', title: 'La misma fila, en tres latitudes',
      cite: idae + ' · distancia mínima entre filas',
      fig(F) {
        const gy = 330, h = 84;
        const sites = [['Barcelona', 41.4, 520, 0], ['Sevilla', 37.4, 30, 1], ['París', 48.9, 1010, 2]];
        sites.forEach(([name, lat, x, st]) => {
          const g = F.at(st), beta = B5(lat), len = h / Math.sin(rad(beta)), k = kIDAE(lat), d = k * h;
          line(g, x, gy, x + 470, gy, { color: C.ink2, w: 2 });
          const [tx, ty] = panelSide(g, x + 10, gy, len, beta, { ground: gy, leg: false });
          line(g, tx, ty, tx, gy, { color: C.muted, w: 2, dash: '4 4' });
          el(g, 'path', { d: `M${tx},${gy} L${tx + d},${gy} L${tx},${ty} z`, fill: '#000', opacity: 0.08 });
          line(g, tx - 60 * Math.cos(rad(61 - lat)), ty - 60 * Math.sin(rad(61 - lat)), tx + d, gy, { color: SUN, w: 3 });
          if (tx + d + 40 < x + 470) panelSide(g, tx + d, gy, Math.min(len, (x + 470 - tx - d) / Math.cos(rad(beta))), beta, { ground: gy, leg: false, color: '#8fa3bf' });
          line(g, tx, gy + 18, tx + d, gy + 18, { color: C.ink, w: 1.6, arrow: true, start: true });
          text(g, tx + d / 2, gy + 44, `d = **${f(k, 2)}** · h`, { size: 20, anchor: 'middle' });
          text(g, x + 10, 50, `**${name}**`, { size: 28, color: UPC });
          text(g, x + 10, 82, `latitud ${f(lat, 1)}° N`, { size: 19, color: C.muted });
          text(g, x + 10, 420, `sol de mediodía en invierno: **${f(noonElev(lat, -23.45), 0)}°**`, { size: 19, color: C.ink2 });
          text(g, x + 10, 450, `φ − 10° = ${f(lat - 10, 0)}° → se monta a **${beta}°**`, { size: 19, color: C.ink2 });
          text(g, x + 10, 480, `ángulo de cálculo 61° − φ: **${f(61 - lat, 1)}°**`, { size: 19, color: C.ink2 });
        });
      },
      steps: [
        'En Barcelona, con la altura h del borde superior de la fila, la sombra de invierno pide separar las filas **2,8 veces h**.',
        'En Sevilla, cuatro grados más al sur, el sol de invierno está más alto: **2,3 veces**. Es el 2,27 del ejemplo de los apuntes.',
        'En París el sol de diciembre no pasa de 18°: la separación sube a **4,7 veces**. Más al norte, las filas inclinadas dejan de tener sentido y los módulos se tumban.',
      ],
      notes: 'En las tres figuras h es la misma (84 px) y la inclinación es la óptima de cada sitio redondeada a 5°. Cuanto mayor es la latitud, más inclinado el módulo (más h para la misma longitud) y además más larga la sombra: los dos efectos se suman.',
    },
    {
      layout: 'split', title: 'Sombra entre filas: la distancia mínima',
      cite: idae + ' · anexo III',
      fig(F) {
        const g0 = F.at(0), gy = 470, len = 230, b = 30, e = 61 - LAT;
        line(g0, 20, gy, 890, gy, { color: C.ink2, w: 2 });
        const [tx, ty] = panelSide(g0, 110, gy, len, b, { ground: gy, leg: false });
        const d = (gy - ty) * kIDAE(LAT);
        panelSide(g0, tx + d, gy, len, b, { ground: gy, leg: false });
        sun(g0, tx - 300 * Math.cos(rad(e)), ty - 300 * Math.sin(rad(e)) + 10, 20);
        line(g0, tx - 262 * Math.cos(rad(e)), ty - 262 * Math.sin(rad(e)) + 10, tx + d, gy, { color: SUN, w: 3 });
        el(g0, 'path', { d: `M${tx},${gy} L${tx + d},${gy} L${tx},${ty} z`, fill: '#000', opacity: 0.08 });
        arc(g0, 110, gy, 60, 0, b, { color: PANEL }); text(g0, 180, gy - 12, 'β', { size: 20, color: PANEL });
        const g1 = F.at(1);
        line(g1, tx, ty, tx, gy, { color: DCc, w: 2.6, dash: '6 5' });
        text(g1, tx + 10, (ty + gy) / 2 + 6, '**h**', { size: 24, color: DCc });
        line(g1, tx, gy + 22, tx + d, gy + 22, { color: UPC, w: 2.2, arrow: true, start: true });
        text(g1, tx + d / 2, gy + 52, '**d**', { size: 24, color: UPC, anchor: 'middle' });
        arc(g1, tx + d, gy, 90, 180, 180 - e, { color: SUN, w: 2.6 });
        text(g1, tx + d - 100, gy - 10, '61° − φ', { size: 19, color: '#a87a12', anchor: 'end' });
        F.formula(2, 380, 20, 500, 'd = \\dfrac{h}{\\tan(61^\\circ - \\varphi)} = k\\cdot h', [['h', 'altura del obstáculo: L · sen β'], ['k', `en Barcelona: 1 / tan 19,6° = **${f(kIDAE(LAT), 2)}**`]], 210);
        const g3 = F.at(3);
        text(g3, 20, 590, 'Garantiza **4 horas de sol** alrededor del mediodía del **solsticio de invierno**: el peor día del año.', { size: 20, color: C.ink2 });
      },
      steps: [
        'Las filas se dan sombra unas a otras cuando el sol está bajo. El **peor momento** es el invierno.',
        'Lo que importa es la **altura h** del borde superior de la fila de delante y la **distancia d** hasta el pie de la de detrás.',
        'El Pliego del IDAE lo resume en un factor: **d = k · h**, con un ángulo de cálculo de 61° menos la latitud.',
        'Ese ángulo es la altura del sol unas **dos horas antes y después del mediodía** del 21 de diciembre: si entonces no hay sombra, no la hay el resto del año en las horas que cuentan.',
      ],
      notes: 'A mediodía del solsticio el sol está a 66,5° − φ; el ángulo de 61° − φ es algo menor, para cubrir las horas centrales. En cubiertas con poco espacio se aceptan separaciones menores asumiendo pérdidas en diciembre y enero, que es cuando menos se produce: hay que justificarlo con una simulación (PVGIS, PVsyst).',
    },
    {
      layout: 'split', title: 'Nuestra cubierta: dos filas de nueve',
      fig(F) {
        const g0 = F.at(0), s = 30, x0 = 60, y0 = 50, W = 25 * s, H = 14 * s;
        el(g0, 'rect', { x: x0, y: y0, width: W, height: H, fill: '#f6f4ef', stroke: C.ink, 'stroke-width': 2.6 });
        text(g0, x0 + W / 2, y0 + H + 30, 'cubierta 25 × 14 m = 350 m²', { size: 18, anchor: 'middle', color: C.muted });
        line(g0, x0 + W + 40, y0 + 90, x0 + W + 40, y0 + 20, { color: C.ink, w: 2.6, arrow: true }); text(g0, x0 + W + 40, y0 + 116, 'N', { size: 20, weight: 700, anchor: 'middle' });
        const len = 9 * MOD.W * s, xs = x0 + (W - len) / 2, yS = y0 + H - 1.5 * s;   // borde sur de la fila 1
        const rowsY = [yS - R30.base * s, yS - R30.base * s - R30.pitch * s];
        const cols = [UPC, WARN];
        const g1 = F.at(1), g2 = F.at(2), g3 = F.at(3);
        rowsY.forEach((y, r) => {
          el(g2, 'rect', { x: xs, y: y - R30.d * s, width: len, height: R30.d * s, fill: '#000', opacity: 0.1 });
          for (let i = 0; i < 9; i++) el(g1, 'rect', { x: xs + i * MOD.W * s + 1, y, width: MOD.W * s - 2, height: R30.base * s, fill: PANEL, stroke: '#fff', 'stroke-width': 1 });
          el(g3, 'rect', { x: xs - 5, y: y - 5, width: len + 10, height: R30.base * s + 10, fill: 'none', stroke: cols[r], 'stroke-width': 4, rx: 4 });
          text(g3, xs + len + 20, y + R30.base * s / 2 + 7, `**string ${'AB'[r]}**`, { size: 20, color: cols[r] });
        });
        text(g1, xs - 14, rowsY[0] + 40, '9 módulos\nen vertical', { size: 16, color: C.ink2, anchor: 'end' });
        line(g2, xs - 30, rowsY[0], xs - 30, rowsY[1], { color: C.ink, w: 1.6, arrow: true, start: true });
        text(g2, xs - 40, (rowsY[0] + rowsY[1]) / 2 + 6, `paso ${f(R30.pitch, 2)} m`, { size: 17, anchor: 'end' });
        text(g2, xs + len / 2, rowsY[0] - R30.d * s / 2 + 6, `sombra de invierno: d = ${f(R30.d, 2)} m`, { size: 16, anchor: 'middle', color: C.ink2 });
        F.table(2, 60, 520, ['β', 'h = L · sen β', 'd = k · h', 'proyección L · cos β', 'paso'], [['30°', `${f(R30.h, 2)} m`, `**${f(R30.d, 2)} m**`, `${f(R30.base, 2)} m`, `**${f(R30.pitch, 2)} m**`]], 750, 38);
      },
      steps: [
        'La cubierta mide 25 × 14 m, con el lado largo de este a oeste. Dejamos metro y medio al peto.',
        'Colocamos **dos filas de nueve módulos**, en vertical e inclinados 30°, mirando al sur.',
        'Con L = 2,465 m, la fila levanta **1,23 m**. La distancia mínima es 2,81 × 1,23 = **3,46 m** y el paso entre filas, 5,60 m.',
        'Cada fila será **un string**. No es casualidad: si alguna vez la fila de delante sombrea a la de detrás, solo se resiente ese string.',
      ],
      notes: 'Faltaría comprobar la sombra del peto, de la caja de escalera y de los edificios vecinos: se hace con el diagrama de trayectorias solares del Pliego del IDAE o con una simulación 3D.',
    },
    {
      layout: 'split', title: 'Más tumbado, más potencia por metro de cubierta',
      fig(F) {
        const R = [10, 15, 20, 25, 30, 35].map(b => { const r = rows(b, LAT); return [b, r, MOD.P / (MOD.W * r.pitch), lossIDAE(b, LAT)]; });
        F.table(0, 0, 0, ['β', 'h', 'd', 'paso', 'Wp por m² de cubierta', 'pérdidas'], R.map(([b, r, w, p]) => [`**${b}°**`, `${f(r.h, 2)} m`, `${f(r.d, 2)} m`, `${f(r.pitch, 2)} m`, `**${f(w, 0)}**`, `${f(p, 1)} %`]), 880, 40);
        const g1 = F.at(1), x0 = 60, y0 = 560, mx = 150;
        R.forEach(([b, r, w, p], i) => {
          const x = x0 + i * 130, hh = w / mx * 220;
          el(g1, 'rect', { x, y: y0 - hh, width: 90, height: hh, rx: 5, fill: b === 30 ? UPC : '#9fbfdc' });
          text(g1, x + 45, y0 - hh - 10, f(w, 0), { size: 20, weight: 600, anchor: 'middle', color: UPC });
          text(g1, x + 45, y0 + 26, b + '°', { size: 19, anchor: 'middle' });
        });
        text(g1, 815, 400, 'Wp por m²\nde cubierta', { size: 16, color: C.muted });
        const g2 = F.at(2);
        R.forEach(([b, r, w, p], i) => text(g2, x0 + i * 130 + 45, y0 + 54, `${p < 0.05 ? '' : '−'}${f(p, 1)} %`, { size: 18, anchor: 'middle', color: DCc }));
        text(g2, 815, y0 + 54, 'por módulo', { size: 15, color: DCc });
      },
      steps: [
        'Repetimos la cuenta con otras inclinaciones. Al tumbar el módulo baja h, y con ella la separación.',
        'A 30° caben unos **100 Wp por metro cuadrado**; a 10°, un 50 % más.',
        'Y cada módulo produce solo un 5 % menos. Por eso en cubiertas donde **falta sitio** se instala a 10° o 15°, y a 30° solo donde sobra.',
      ],
      notes: 'Por debajo de 10° la lluvia deja de limpiar el vidrio. Otra opción cuando falta espacio es la disposición este-oeste a 10°, sin separación entre filas: menos producción por módulo, mucha más por metro cuadrado y una curva diaria más ancha.',
    },
  ],
};

// Las diapositivas de separación entre filas se enseñan en la sección de sombras, y la cubierta del caso,
// al final del reparto en strings (cuando ya se sabe que son 2 × 9).
const pick = t => S.slides.splice(S.slides.findIndex(x => x.title === t), 1)[0];
export const shadeSlides = [pick('La misma fila, en tres latitudes'), pick('Sombra entre filas: la distancia mínima')];
export const roofSlides = [pick('Nuestra cubierta: dos filas de nueve'), pick('Más tumbado, más potencia por metro de cubierta')];
export default S;
