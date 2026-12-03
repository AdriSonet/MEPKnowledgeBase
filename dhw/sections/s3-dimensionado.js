// 3 · Dimensionado de la producción de ACS: demanda, instantánea, acumulación, calculadora
import { C, el, text, box, line, path } from '../lib/svg.js';
import { tr } from '../lib/i18n.js';
import { UPC, nf, tank, pAcum, tRec, chip, CP } from '../lib/water.js';

const guia = 'Guía técnica IDAE · Agua caliente sanitaria central';

export default {
  n: 3, name: 'Dimensionar la producción',
  sub: 'Demanda, potencia y volumen de acumulación.',
  slides: [
    {
      layout: 'text', title: 'Paso 4 · La demanda diaria, en litros a 60 °C',
      cite: 'CTE DB HE 4 (2019) · Anejo F',
      html: `
        <table class="grid itc" style="width:80%">
          <tr><th>Uso del edificio</th><th>Litros al día a 60 °C</th><th>por</th></tr>
          <tr><td>Vivienda</td><td><b>28</b></td><td>persona</td></tr>
          <tr><td>Hospital o clínica</td><td><b>55</b></td><td>persona</td></tr>
          <tr><td>Hotel de tres estrellas</td><td><b>41</b></td><td>persona</td></tr>
          <tr data-step="1"><td>Vestuarios y duchas colectivas · gimnasios</td><td><b>21</b></td><td>persona</td></tr>
          <tr data-step="1"><td>Oficinas</td><td><b>2</b></td><td>persona</td></tr>
          <tr data-step="2"><td>Restaurantes</td><td><b>8</b></td><td>persona</td></tr>
          <tr data-step="2"><td>Cafeterías</td><td><b>1</b></td><td>persona</td></tr>
        </table>
        <p class="fnote" data-step="3">La Guía del IDAE (2010) recoge los valores del HE 4 de 2006 (22 l en vivienda, 55 l en hotel de tres estrellas). El método es el mismo: cambia el dato de entrada.</p>`,
      steps: [
        'El HE 4 da la **demanda de referencia** según el uso. Siempre en litros al día **a 60 °C**.',
        'Una ducha de vestuario son 21 l; una persona en una oficina, 2 l: solo se lava las manos.',
        'Para la terminal nos interesan estas dos: **8 l por persona en restaurante** y 1 l en cafetería.',
        'Si consultáis la Guía del IDAE veréis cifras algo distintas: son las de la versión anterior del Código.',
      ],
    },
    {
      layout: 'split', title: 'Litros a otra temperatura: cambia el volumen, no la energía',
      cite: 'CTE DB HE 4 · Anejo F · ' + guia + ', 6.2',
      fig(F) {
        F.formula(0, 20, 0, 560, 'D(T) = D_{60}\\cdot\\dfrac{60 - T_{AF}}{T - T_{AF}}', [['D_{60}', 'demanda a 60 °C, l/día'], ['T_{AF}', 'temperatura del agua fría de red, °C'], ['T', 'temperatura a la que se quiere expresar, °C']], 260);
        const g1 = F.at(1);
        const base = 560, sc = 0.19;
        const bar = (g, x, v, col, bg, a, b) => { el(g, 'rect', { x, y: base - v * sc, width: 130, height: v * sc, fill: bg, stroke: col, 'stroke-width': 2.4 }); text(g, x + 65, base - v * sc - 34, a, { size: 21, weight: 700, anchor: 'middle', color: col }); text(g, x + 65, base - v * sc - 10, b, { size: 17, anchor: 'middle', color: C.ink2 }); };
        line(g1, 20, base, 430, base, { color: C.ink, w: 2 });
        bar(g1, 50, 1000, C.hot, C.hotBg, '1 000 l', 'a 60 °C');
        bar(F.at(2), 250, 1405, '#9a5088', '#f0dcea', '1 405 l', 'a 45 °C');
        F.formula(3, 460, 300, 430, 'E = D\\cdot(T - T_{AF})\\cdot 1{,}16', [['1{,}16', 'Wh/(l·°C): calor específico del agua']], 150);
        const g3 = F.at(3);
        box(g3, 500, 470, 350, 100, { stroke: UPC, sw: 2.4 });
        text(g3, 675, 510, '**60,3 kWh al día**', { size: 26, anchor: 'middle', color: UPC });
        text(g3, 675, 542, 'en los dos casos', { size: 18, anchor: 'middle', color: C.ink2 });
      },
      steps: [
        'Si se quiere la demanda a otra temperatura, se corrige con esta relación de saltos térmicos.',
        'Ejemplo con agua de red a 8 °C: **1 000 l a 60 °C**…',
        '…equivalen a **1 405 l a 45 °C**. Más litros, porque cada uno lleva menos calor.',
        'Pero la **energía es la misma**. Por eso se calcula siempre a 60 °C y no hay que preocuparse de a qué temperatura se usa.',
      ],
    },
    {
      layout: 'split', title: 'Paso 5a · Producción instantánea',
      cite: guia + ' · 6.3',
      fig(F) {
        F.formula(0, 20, 0, 640, 'P = Q_c\\cdot 3\\,600\\cdot(T_{ACS} - T_{AF})\\cdot 1{,}16', [['P', 'potencia del intercambiador, W'], ['Q_c', 'caudal simultáneo de ACS, l/s'], ['T_{ACS}', 'temperatura de producción: 50 °C como mínimo'], ['T_{AF}', 'agua de red en el mes más frío']], 300);
        F.table(1, 20, 330, ['Ejemplo de la Guía', '$Q_c$', 'Potencia', 'por unidad'], [
          ['60 viviendas', '3,18 l/s', '**597 kW**', '10 kW por vivienda'],
          ['Hotel, 100 habitaciones', '4,37 l/s', '**822 kW**', '8,2 kW por habitación'],
          ['Polideportivo, 200 duchas', '6,47 l/s', '**1 216 kW**', '6 kW por ducha'],
        ], 860, 40);
        const g2 = F.at(2);
        box(g2, 20, 520, 860, 84, { stroke: C.hot, sw: 2.4 });
        text(g2, 40, 556, '**Mucha potencia para muy pocos minutos al día**', { size: 21, color: C.hot });
        text(g2, 40, 584, 'en las 60 viviendas, el caudal punta sostenido agotaría el consumo diario en 28 minutos', { size: 17, color: C.ink2 });
      },
      steps: [
        'Sin depósito, la potencia tiene que calentar **el caudal simultáneo en el momento en que pasa**.',
        'Los ejemplos de la Guía, con agua de red a 5 °C: **cientos de kilovatios**. Diez por vivienda, cuando la calefacción pide menos.',
        'Y esa potencia solo se usa **unos minutos al día**. Por eso casi siempre se acumula.',
      ],
    },
    {
      layout: 'split', title: 'Paso 5b · Con acumulación: un balance en la hora punta',
      cite: guia + ' · 6.4',
      fig(F) {
        const g0 = F.at(0);
        const x = 60, y0 = 70, h = 400, w = 150;
        el(g0, 'rect', { x, y: y0, width: w, height: h, fill: C.vapBg, stroke: C.ink, 'stroke-width': 2.4 });
        text(g0, x + w / 2, y0 + h / 2 - 8, 'Energía de la', { size: 19, anchor: 'middle', weight: 700 });
        text(g0, x + w / 2, y0 + h / 2 + 18, 'hora punta', { size: 19, anchor: 'middle', weight: 700 });
        text(g0, x + w / 2, y0 + h + 30, 'Q_{punta} · ΔT · 1,16', { size: 17, anchor: 'middle', color: C.ink2 });
        text(g0, x + w + 44, y0 + h / 2 + 10, '=', { size: 44, anchor: 'middle', weight: 700 });
        const g1 = F.at(1), x2 = x + w + 90, hp = 170;
        el(g1, 'rect', { x: x2, y: y0, width: w, height: hp, fill: C.hotBg, stroke: C.hot, 'stroke-width': 2.4 });
        text(g1, x2 + w / 2, y0 + hp / 2 - 6, 'Generador', { size: 19, anchor: 'middle', weight: 700, color: C.hot });
        text(g1, x2 + w / 2, y0 + hp / 2 + 20, 'durante 1 hora', { size: 16, anchor: 'middle', color: C.ink2 });
        text(g1, x2 + w + 16, y0 + hp / 2 + 6, 'P · 1 h · η', { size: 19, color: C.hot });
        const g2 = F.at(2);
        el(g2, 'rect', { x: x2, y: y0 + hp, width: w, height: h - hp, fill: C.coldBg, stroke: UPC, 'stroke-width': 2.4 });
        text(g2, x2 + w / 2, y0 + hp + (h - hp) / 2 - 6, 'Depósito', { size: 19, anchor: 'middle', weight: 700, color: UPC });
        text(g2, x2 + w / 2, y0 + hp + (h - hp) / 2 + 20, 'ya caliente', { size: 16, anchor: 'middle', color: C.ink2 });
        text(g2, x2 + w + 16, y0 + hp + (h - hp) / 2 + 6, 'V · ΔT · 1,16 · F_{uso}', { size: 19, color: UPC });
        F.formula(3, 20, 520, 870, 'P = \\dfrac{\\left[\\,Q_{punta}\\,(T_{ACS}-T_{AF}) \\;-\\; V\\,(T_{ac}-T_{AF})\\,F_{uso}\\right]\\cdot 1{,}16}{\\eta}', [], 120);
        const g4 = F.at(4);
        box(g4, 590, 56, 300, 150, { stroke: UPC, sw: 2.4 });
        text(g4, 606, 90, '**Las dos reglas prácticas**', { size: 19, color: UPC });
        text(g4, 606, 122, 'hora punta ≈ **50 %** del consumo\ndiario (30 % en polideportivos)\ndepósito ≈ **30 a 50 %** de la punta', { size: 17, color: C.ink2, lh: 1.35 });
      },
      steps: [
        'La idea es un balance de energía en la peor hora del año: lo que se consume en la **hora punta**…',
        '…tiene que salir de lo que el **generador** produce en esa hora (con su rendimiento η, que incluye las pérdidas)…',
        '…más lo que ya estaba **guardado en el depósito**.',
        'Despejando sale la potencia. **Una ecuación y dos incógnitas**: potencia y volumen. Se elige una y sale la otra.',
        'El dato difícil es la punta. A falta de medidas: la mitad del consumo del día en una hora, y un depósito de entre el 30 y el 50 % de esa punta.',
      ],
      notes: 'η ≈ 0,75: rendimiento del sistema de producción (intercambio, acumulación, distribución y recirculación).',
    },
    {
      layout: 'split', title: 'No todo el depósito sirve: factor de uso y tiempo de recuperación',
      cite: guia + ' · 6.4',
      fig(F) {
        const g0 = F.at(0);
        tank(g0, 90, 60, 180, 470, {});
        text(g0, 180, 150, '60 °C', { size: 24, weight: 700, anchor: 'middle', color: C.hot });
        text(g0, 180, 500, 'agua fría', { size: 18, anchor: 'middle', color: C.cold });
        line(g0, 180, 600, 180, 534, { color: C.cold, w: 4, arrow: true });
        line(g0, 180, 58, 180, 14, { color: C.hot, w: 4, arrow: true });
        const g1 = F.at(1);
        el(g1, 'rect', { x: 92, y: 390, width: 176, height: 70, fill: '#d9c3d6', opacity: 0.85 });
        text(g1, 180, 432, 'zona de mezcla', { size: 18, weight: 700, anchor: 'middle', color: '#6d3f82' });
        text(g1, 284, 452, '← tibia: **no se puede usar**', { size: 18, color: '#6d3f82' });
        const g2 = F.at(2);
        line(g2, 50, 60, 50, 530, { color: C.muted, w: 1.6, arrow: true, start: true }); text(g2, 34, 300, 'H', { size: 22, weight: 700, anchor: 'middle', color: C.muted });
        line(g2, 90, 562, 270, 562, { color: C.muted, w: 1.6, arrow: true, start: true }); text(g2, 230, 590, 'D', { size: 22, weight: 700, anchor: 'middle', color: C.muted });
        F.formula(2, 400, 30, 480, 'F_{uso} = 0{,}63 + 0{,}14\\,\\dfrac{H}{D}', [], 110);
        text(g2, 430, 176, 'depósito esbelto, H/D = 2 → **F = 0,91**', { size: 19, color: C.ink2 });
        text(g2, 430, 204, 'depósito bajo, H/D = 1 → **F = 0,77**', { size: 19, color: C.ink2 });
        F.formula(3, 400, 250, 480, 't_{rec} = \\dfrac{V\\,(T_{ac}-T_{AF})\\cdot 1{,}16}{P\\cdot\\eta}', [['t_{rec}', 'horas para recalentar el depósito entero']], 170);
        const g4 = F.at(4);
        box(g4, 420, 500, 440, 100, { stroke: C.hot, sw: 2.4 });
        text(g4, 440, 536, '**Comprobación: t_{rec} ≤ 2 h**', { size: 20, color: C.hot });
        text(g4, 440, 566, 'si sale más, manda este tiempo y la potencia sube', { size: 16.5, color: C.ink2 });
      },
      steps: [
        'El depósito trabaja **estratificado**: sale agua caliente por arriba y entra fría por abajo.',
        'Entre las dos hay una **zona de mezcla** tibia que no sirve.',
        'Cuanto más **esbelto** es el depósito, menos pesa esa zona. De ahí el factor de uso.',
        'Segunda comprobación: cuánto tarda el generador en **recalentar** el depósito cuando se ha vaciado.',
        'Si tarda más de unas **dos horas**, la siguiente punta lo pilla frío: entonces la potencia la fija este tiempo.',
      ],
    },
    {
      layout: 'text', title: 'Un poco de acumulación ahorra mucha potencia',
      cite: guia + ' · 6.5',
      html: `
        <table class="grid itc">
          <tr><th>Ejemplo de la Guía</th><th>Instantánea</th><th>Depósito del 30 %</th><th>del 50 %</th><th>del 100 %</th></tr>
          <tr><td><b>60 viviendas</b></td><td>597 kW</td><td data-step="1">750 l · <b>160 kW</b></td><td data-step="2">1 500 l · <b>84 kW</b></td><td data-step="3">2 500 l · 63 kW</td></tr>
          <tr><td><b>Hotel, 100 habitaciones</b></td><td>822 kW</td><td data-step="1">1 500 l · <b>344 kW</b></td><td data-step="2">3 000 l · <b>193 kW</b></td><td data-step="3">6 000 l · 150 kW</td></tr>
          <tr><td><b>Polideportivo, 200 duchas</b></td><td>1 216 kW</td><td data-step="1">3 000 l · <b>576 kW</b></td><td data-step="2">5 000 l · <b>398 kW</b></td><td data-step="3">10 000 l · 252 kW</td></tr>
        </table>
        <p class="fnote" data-step="3">Los porcentajes se refieren al consumo de la hora punta. En la columna del 100 % la potencia ya no la da el balance, sino el tiempo de calentamiento del depósito (4 h).</p>`,
      steps: [
        'Los tres ejemplos de la Guía, sin depósito.',
        'Con un depósito de solo el **30 % de la punta**, la potencia cae a menos de la mitad; en viviendas, a la cuarta parte.',
        'Con el **50 %**, otra vez la mitad.',
        'A partir de ahí el depósito crece mucho y la potencia apenas baja. Y más agua acumulada es **más riesgo de legionela** y más pérdidas.',
      ],
    },
    {
      layout: 'text', title: 'Pruébalo: potencia frente a volumen',
      cite: guia + ' · 6.4',
      html: `
        <div class="calc">
          <div class="calc-in">
            <div class="row"><span>Demanda</span><input type="range" data-k="D" min="500" max="12000" step="10" value="1630"><b class="v" data-o="D"></b></div>
            <div class="row"><span>Hora punta</span><div class="pick" data-k="fp"><button data-v="0.3">30 % del día</button><button data-v="0.5" class="on">50 % del día</button></div></div>
            <div class="row"><span>Agua de red</span><input type="range" data-k="Taf" min="5" max="20" step="1" value="8"><b class="v" data-o="Taf"></b></div>
            <div class="row"><span>Acumulación</span><div class="pick" data-k="Tac"><button data-v="60" class="on">60 °C</button><button data-v="70">70 °C</button></div></div>
            <div class="row"><span>Depósito</span><input type="range" data-k="V" min="100" max="6000" step="50" value="500"><b class="v" data-o="V"></b></div>
          </div>
          <div class="calc-out"></div>
        </div>`,
      live(node) {
        const st = { D: 1630, fp: 0.5, Taf: 8, Tac: 60, V: 500 };
        const out = node.querySelector('.calc-out');
        const draw = () => {
          node.querySelector('[data-o=D]').textContent = tr(nf(st.D)) + ' l/d';
          node.querySelector('[data-o=Taf]').textContent = st.Taf + ' °C';
          node.querySelector('[data-o=V]').textContent = tr(nf(st.V)) + ' l';
          const Qp = st.D * st.fp, F = 0.91, eta = 0.75;
          const Pb = pAcum({ Qp, V: st.V, Tac: st.Tac, Taf: st.Taf, F, eta });
          const Pt = st.V ? st.V * (st.Tac - st.Taf) * CP / (2 * eta) : 0;      // potencia para recuperar en 2 h
          const P = Math.max(Pb, Pt);
          const t = st.V ? tRec({ V: st.V, Tac: st.Tac, Taf: st.Taf, P, eta }) : 0;
          const why = Pt > Pb ? 'Manda el tiempo de recuperación: el depósito ya es grande para esta punta.'
            : 'Manda el balance de la hora punta: el depósito se recupera a tiempo.';
          out.innerHTML = `
            <div class="kv"><span>${tr('Consumo en la hora punta')}</span><b>${tr(nf(Qp))} l</b></div>
            <div class="kv"><span>${tr('Energía de la hora punta')}</span><b>${tr(nf(Qp * (60 - st.Taf) * CP / 1000, 1))} kWh</b></div>
            <div class="kv"><span>${tr('Depósito sobre la punta')}</span><b>${tr(nf(st.V / Qp * 100))} %</b></div>
            <div class="kv big2"><span>${tr('Potencia del generador')}</span><b>${tr(nf(P / 1000, 1))} kW</b></div>
            <div class="kv"><span>${tr('Tiempo de recuperación')}</span><b>${st.V ? tr(nf(t * 60)) + ' min' : '—'}</b></div>
            <p class="muted small">${tr(why)}</p>`;
        };
        node.querySelectorAll('.pick').forEach(p => p.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          p.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
          st[p.dataset.k] = +b.dataset.v; draw();
        }));
        node.querySelectorAll('input[type=range]').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; draw(); }));
        draw();
      },
      steps: [
        'Mueve el **depósito**: al principio cada litro ahorra mucha potencia; después manda el tiempo de recuperación y ya no compensa.',
      ],
      notes: 'Calculadora: F_uso = 0,91 (H/D = 2), η = 0,75, temperatura de uso 60 °C. La potencia es el mayor de dos valores: el del balance de la hora punta y el necesario para recuperar el depósito en 2 h. Arranca con los datos de la terminal.',
    },
  ],
};
