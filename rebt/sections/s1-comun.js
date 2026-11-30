// 1 · Reglas comunes: cuadro, criterios de sección, caída de tensión, protección y una calculadora
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, WIRE, bars } from '../lib/elec.js';
import { IZ, PIAS, SECS, GAMMA, sizeCircuit } from '../lib/calc.js';
import { tr } from '../lib/i18n.js';

const c17 = 'ITC-BT-17 · Dispositivos generales de mando y protección';
const c19 = 'ITC-BT-19 · Prescripciones generales de las instalaciones interiores';
const nf = (v, d = 1) => v.toFixed(d).replace('.', ',');

// un aparato modular en el carril DIN
function device(g, x, y, mods, label, sub, { color = C.ink, fill = '#fff', rcd = false } = {}) {
  const w = mods * 48;
  el(g, 'rect', { x, y, width: w - 4, height: 140, rx: 4, fill, stroke: color, 'stroke-width': 2 });
  el(g, 'rect', { x: x + w / 2 - 10, y: y + 40, width: 18, height: 36, rx: 3, fill: color });
  if (rcd) { el(g, 'rect', { x: x + 6, y: y + 100, width: 12, height: 12, rx: 2, fill: '#fff', stroke: color, 'stroke-width': 1.6 }); text(g, x + 12, y + 110, 'T', { size: 10, anchor: 'middle', color, weight: 700 }); }
  text(g, x + w / 2 - 2, y + 24, label, { size: 16, anchor: 'middle', weight: 700, color });
  if (sub) text(g, x + w / 2 - 2, y + 164, sub, { size: 15, anchor: 'middle', color: C.muted });
}

export default {
  n: 1, name: 'Las reglas comunes',
  sub: 'Lo que vale para cualquier instalación interior: el cuadro, cómo se elige una sección y cuánta tensión se puede perder.',
  slides: [
    // ------------------------------------------------------------ el cuadro
    {
      title: 'El cuadro general de mando y protección',
      cite: c17,
      fig(F) {
        const g0 = F.at(0);
        el(g0, 'rect', { x: 34, y: 60, width: 738, height: 380, rx: 14, fill: '#f2f1ec', stroke: C.ink, 'stroke-width': 3 });
        el(g0, 'rect', { x: 50, y: 180, width: 706, height: 14, fill: C.line });
        text(g0, 400, 480, 'envolvente IP 30 · IK 07 · aparatos en posición vertical', { size: 18, anchor: 'middle', color: C.muted });
        const y = 120;
        // ICP en compartimento precintable
        const g1 = F.at(1);
        el(g1, 'rect', { x: 50, y: y - 22, width: 112, height: 216, rx: 8, fill: 'none', stroke: C.hot, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
        device(g1, 60, y, 2, 'ICP', 'precintado', { color: C.hot });
        device(F.at(2), 174, y, 2, 'IGA', '25 A', { color: C.ink });
        device(F.at(3), 272, y, 2, 'ID', '30 mA', { color: UPC, rcd: true });
        const g4 = F.at(4);
        [['10 A', 'C1'], ['16 A', 'C2'], ['25 A', 'C3'], ['20 A', 'C4'], ['16 A', 'C5']].forEach(([a, b], i) => device(g4, 378 + i * 50, y, 1, a, b));
        device(F.at(5), 640, y, 2, 'SPD', 'sobretens.', { color: C.muted });
        const g6 = F.at(6);
        line(g6, 800, 70, 800, 600, { color: C.ink2, w: 2 });
        path(g6, 'M770,600 H860', { color: C.ink, w: 3 });
        text(g6, 815, 625, 'suelo', { size: 16, color: C.muted });
        path(g6, 'M800,600 V250', { color: UPC, w: 2.5, arrow: true, start: true });
        text(g6, 812, 345, '1,4 – 2 m', { size: 20, weight: 700, color: UPC });
        text(g6, 812, 370, 'vivienda', { size: 16, color: C.muted });
        text(g6, 812, 420, '≥ 1 m', { size: 20, weight: 700, color: UPC });
        text(g6, 812, 445, 'local', { size: 16, color: C.muted });
      },
      steps: [
        { say: 'Todo empieza en un cuadro **junto a la puerta de entrada**: nunca en dormitorios ni baños.' },
        { say: 'Primero el **ICP**, interruptor de control de potencia, en un compartimento **precintable**: hoy suele hacer esta función el propio contador.' },
        { say: 'Después el **IGA**, interruptor general automático. **Corte omnipolar**: abre a la vez **todos los conductores activos**, fase y neutro (en trifásico, las tres fases y el neutro). Protege de sobrecargas y cortocircuitos, poder de corte **≥ 4,5 kA**. Su calibre fija la **capacidad** de la instalación.' },
        { say: 'El **interruptor diferencial** protege contra contactos indirectos: **30 mA** en viviendas, e intensidad asignada **≥ la del IGA**.' },
        { say: 'Un **PIA** (pequeño interruptor automático) por circuito: magnetotérmico, también **omnipolar**, y protege **su** cable.' },
        { say: 'Y, si hace falta según la ITC-BT-23, un **protector de sobretensiones**.' },
        { say: 'Altura de los mandos: **entre 1,4 y 2 m** en viviendas, **1 m como mínimo** en locales; y en pública concurrencia, **fuera del alcance del público**.' },
      ],
    },
    // ------------------------------------------------------------ tres condiciones
    {
      title: 'Una sección tiene que cumplir tres condiciones',
      cite: c19,
      fig(F) {
        const g0 = F.at(0);
        // escala de intensidades
        const X = a => 70 + a * 22;
        line(g0, 60, 230, 800, 230, { color: C.ink, w: 2.4, arrow: true });
        text(g0, 800, 262, 'A', { size: 20, color: C.muted, anchor: 'end' });
        [0, 5, 10, 15, 20, 25, 30].forEach(a => { line(g0, X(a), 224, X(a), 236, { color: C.ink, w: 2 }); text(g0, X(a), 262, String(a), { size: 17, anchor: 'middle', color: C.muted }); });
        const mark = (g, a, lab, sub, col, up) => {
          line(g, X(a), 230, X(a), up ? 120 : 330, { color: col, w: 3 });
          circle(g, X(a), 230, 7, { fill: col });
          const t = text(g, X(a), up ? 105 : 360, 'I', { size: 28, weight: 700, anchor: 'middle', color: col, italic: true });
          el(t, 'tspan', { 'baseline-shift': 'sub', 'font-size': 18 }, lab);
          text(g, X(a) + (lab === 'b' ? -14 : lab === 'z' ? 14 : 0), up ? 80 : 386, sub, { size: 17, anchor: lab === 'b' ? 'end' : lab === 'z' ? 'start' : 'middle', color: C.muted });
        };
        mark(F.at(1), 13.0, 'b', 'lo que pide la carga', C.sens, true);
        mark(F.at(2), 16, 'n', 'calibre del PIA', C.ink, false);
        mark(F.at(3), 21, 'z', 'lo que aguanta el cable', C.cold, true);
        F.formula(4, 120, 420, 560, 'I_b \\le I_n \\le I_z', [], 90);
        const g5 = F.at(5);
        box(g5, 60, 530, 360, 80, { label: 'caída de tensión', sub: '≤ 3 % o 5 % (ITC-BT-19)', stroke: C.hot, size: 22 });
        box(g5, 440, 530, 360, 80, { label: 'sección mínima', sub: 'la que fije la ITC del uso', stroke: UPC, size: 22 });
      },
      steps: [
        { say: 'Para cada circuito hay que elegir **dos cosas**: el calibre del automático y la sección del cable.' },
        { say: '$I_b$, **intensidad de empleo**: la corriente que piden los receptores del circuito.' },
        { say: '$I_n$, el **calibre del PIA**: el escalón normalizado igual o superior a $I_b$ (10, 16, 20, 25, 32, 40 A…).' },
        { say: '$I_z$, la **intensidad admisible** del cable: depende de la sección, del aislamiento y de cómo va instalado.' },
        { say: 'La regla de oro: **el automático protege al cable**. Tiene que cumplirse $I_b \\le I_n \\le I_z$.' },
        { say: 'Y además: la **caída de tensión** no debe superar el límite, y la sección no puede bajar del **mínimo** que fije la ITC del uso. Gana la mayor de las tres.' },
      ],
    },
    // ------------------------------------------------------------ intensidades admisibles
    {
      title: 'Intensidad admisible: la tabla 1 de la ITC-BT-19',
      cite: c19 + ' · tabla 1, cobre, aire a 40 °C',
      fig(F) {
        const rows = SECS.slice(0, 8).map((s, i) => [`**${nf(s, s % 1 ? 1 : 0)}**`, ...['B_PVC2', 'B_PVC3', 'B_XLPE2', 'B_XLPE3', 'B2_XLPE3'].map(k => nf(IZ[k][i], IZ[k][i] % 1 ? 1 : 0))]);
        F.table(0, 20, 30, ['S mm²', 'B · PVC 2', 'B · PVC 3', 'B · XLPE 2', 'B · XLPE 3', 'B2 · XLPE 3'], rows, 840, 40, true);
        const hl = (g, x, y, w, h, col) => el(g, 'rect', { x, y, width: w, height: h, rx: 6, fill: 'none', stroke: col, 'stroke-width': 3.5 });
        hl(F.at(1), 20, 30, 140, 362, C.hot);
        hl(F.at(2), 160, 30, 280, 362, UPC);
        hl(F.at(3), 440, 30, 420, 362, C.green);
        const g4 = F.at(4);
        hl(g4, 160, 70, 140, 80, C.ink);
        text(g4, 20, 470, '1,5 mm² · PVC · empotrado → 15 A ≥ 10 A del PIA de alumbrado', { size: 21, color: C.ink2 });
        text(g4, 20, 500, '2,5 mm² · PVC · empotrado → 21 A ≥ 16 A del PIA de tomas', { size: 21, color: C.ink2 });
        text(F.at(5), 20, 560, 'temperatura distinta de 40 °C o varios circuitos juntos → factores de corrección de la UNE', { size: 19, color: C.muted });
      },
      steps: [
        { say: 'La tabla da la intensidad que aguanta un cable de cobre **según cómo va instalado**. Usaremos el método **B**: conductores bajo tubo, empotrado en obra o en superficie.' },
        { say: 'Primero, la **sección** en mm².' },
        { say: 'Aislamiento **PVC** o termoplástico, 70 °C: los cables unipolares H07V-K o H07Z1-K (AS). **2** = monofásico, fase y neutro; **3** = trifásico.' },
        { say: 'Aislamiento **XLPE**, 90 °C: los cables RZ1-K (AS) de 0,6/1 kV. Admiten más corriente con la misma sección.' },
        { say: 'Lectura típica: en una vivienda, 1,5 mm² da **15 A** para un PIA de 10 A, y 2,5 mm² da **21 A** para un PIA de 16 A.' },
        { say: 'Si cambia la temperatura o se agrupan circuitos, se aplican los **factores de corrección** de la norma UNE.' },
      ],
    },
    // ------------------------------------------------------------ caída de tensión
    {
      title: 'Caída de tensión: cuánto se puede perder por el camino',
      cite: c19 + ' · 2.2.2 · ITC-BT-15 · ITC-BT-52',
      fig(F) {
        F.formula(0, 10, 0, 430, 'e = \\dfrac{2\\,L\\,I\\cos\\varphi}{\\gamma\\,S}', [], 104);
        text(F.at(0), 24, 126, 'monofásico, 230 V', { size: 18, weight: 700, color: C.muted });
        F.symbols(0, 10, 134, 880, [
          ['L', 'longitud del circuito, m', 'del plano: hasta el punto **más alejado**'],
          ['I', 'intensidad, A', 'vivienda: la $I_n$ del PIA · resto: la $I_b$'],
          ['\\cos\\varphi', 'factor de potencia', '1 en resistivos · 0,85–0,9 en motores'],
          ['\\gamma', 'conductividad del cobre, m/(Ω·mm²)', '48 con PVC (70 °C) · 44 con XLPE (90 °C)'],
          ['S', 'sección, mm²', 'la que se comprueba o se busca'],
          ['e', 'caída de tensión, V', 'límite: 3 % o 5 % de U'],
        ], 33);
        F.formula(1, 460, 0, 430, 'e = \\dfrac{\\sqrt3\\,L\\,I\\cos\\varphi}{\\gamma\\,S} = \\dfrac{L\\,P}{\\gamma\\,S\\,U}', [], 104);
        text(F.at(1), 474, 126, 'trifásico, 400 V', { size: 18, weight: 700, color: C.muted });
        F.table(2, 10, 398, ['Tramo', 'ΔU máx.'], [
          ['Vivienda, cualquier circuito', '**3 %**'], ['Otros usos: alumbrado', '**3 %**'], ['Otros usos: el resto', '**5 %**'],
          ['Recarga del vehículo eléctrico', '**5 %**'], ['Derivación individual', '1 % · 1,5 %'],
        ], 480, 32);
        const g3 = F.at(3);
        text(g3, 510, 452, '3 % de 230 V = **6,9 V**', { size: 24 });
        text(g3, 510, 488, '5 % de 400 V = **20 V**', { size: 24 });
        F.formula(4, 500, 512, 390, 'S = \\dfrac{2\\,L\\,I\\cos\\varphi}{\\gamma\\,e}', [], 110);
      },
      steps: [
        { say: 'El cable es una resistencia: cuanto **más largo** y **más fino**, más tensión se pierde por el camino.' },
        { say: 'En **trifásico** el factor 2 pasa a ser $\\sqrt3$; con la potencia, $e = LP/(\\gamma S U)$.' },
        { say: 'Los **límites**: 3 % en cualquier circuito de vivienda; en el resto, 3 % en alumbrado y 5 % en los demás usos; la recarga del VE, 5 %.' },
        { say: 'En voltios: **6,9 V** en un circuito monofásico de vivienda; **20 V** en un circuito trifásico de fuerza.' },
        { say: 'Despejando, la **sección mínima por caída de tensión**: se compara con la de intensidad admisible y **gana la mayor**.' },
      ],
    },
    // ------------------------------------------------------------ PE y colores
    {
      title: 'Conductor de protección y colores',
      cite: c19 + ' · 2.2.4 y 2.3, tabla 2',
      fig(F) {
        const g0 = F.at(0);
        const wire = (g, y, col, lab, sub, stripe) => {
          el(g, 'rect', { x: 40, y, width: 420, height: 30, rx: 15, fill: col });
          if (stripe) for (let k = 0; k < 9; k++) el(g, 'rect', { x: 60 + k * 44, y, width: 20, height: 30, fill: stripe });
          el(g, 'rect', { x: 460, y: y + 8, width: 60, height: 14, rx: 3, fill: '#c88a3a' });
          text(g, 545, y + 22, lab, { size: 22, weight: 700 });
          text(g, 545, y + 46, sub, { size: 16, color: C.muted });
        };
        wire(g0, 40, WIRE.L, 'Fase', 'marrón o negro (gris para la tercera fase)');
        wire(F.at(1), 130, WIRE.N, 'Neutro', 'azul claro · misma sección que la fase');
        wire(F.at(2), 220, WIRE.PE, 'Protección (PE)', 'verde-amarillo · en todos los circuitos', WIRE.PEy);
        F.table(3, 40, 330, ['Sección de fase S', 'Sección mínima del PE'], [['S ≤ 16 mm²', '**S**'], ['16 < S ≤ 35 mm²', '**16 mm²**'], ['S > 35 mm²', '**S / 2**']], 520, 38);
      },
      steps: [
        { say: 'Los conductores se identifican **por el color**: las fases, **marrón o negro**; si hay que distinguir tres fases, también **gris**.' },
        { say: 'El **neutro**, azul claro. Y en instalaciones interiores, con la **misma sección** que las fases (armónicos y desequilibrios).' },
        { say: 'El **conductor de protección**, verde-amarillo, acompaña a los activos **en todos los circuitos**, hasta cada punto de luz y cada base.' },
        { say: 'Su sección sale de la **tabla 2**: hasta 16 mm², igual que la fase. En las instalaciones de hoy, casi siempre $S_{PE} = S$.' },
      ],
    },
    // ------------------------------------------------------------ calculadora
    {
      layout: 'text', title: 'Pruébalo: dimensiona un circuito',
      cite: c19 + ' · tabla 1, método B',
      html: `
        <div class="calc">
          <div class="calc-in">
            <div class="row"><span>Sistema</span><div class="pick" data-k="sys"><button data-v="1" class="on">Monofásico 230 V</button><button data-v="3">Trifásico 400 V</button></div></div>
            <div class="row"><span>Cable</span><div class="pick" data-k="ins"><button data-v="PVC" class="on">PVC 70 °C</button><button data-v="XLPE">XLPE 90 °C</button></div></div>
            <div class="row"><span>cos φ</span><div class="pick" data-k="pf"><button data-v="1" class="on">1</button><button data-v="0.9">0,9</button><button data-v="0.85">0,85</button></div></div>
            <div class="row"><span>Límite ΔU</span><div class="pick" data-k="lim"><button data-v="3" class="on">3 %</button><button data-v="5">5 %</button></div></div>
            <div class="row"><span>Potencia</span><input type="range" data-k="P" min="200" max="30000" step="100" value="3450"><b class="v" data-o="P"></b></div>
            <div class="row"><span>Longitud</span><input type="range" data-k="L" min="2" max="120" step="1" value="20"><b class="v" data-o="L"></b></div>
          </div>
          <div class="calc-out"></div>
        </div>`,
      live(node) {
        const st = { sys: 1, ins: 'PVC', pf: 1, lim: 3, P: 3450, L: 20 };
        const out = node.querySelector('.calc-out');
        const draw = () => {
          node.querySelector('[data-o=P]').textContent = st.P.toLocaleString('es-ES') + ' W';
          node.querySelector('[data-o=L]').textContent = st.L + ' m';
          const r = sizeCircuit(st);
          const ok = r.S != null;
          out.innerHTML = `
            <div class="kv"><span>${tr('Intensidad de empleo')}</span><b>I<sub>b</sub> = ${tr(nf(r.Ib))} A</b></div>
            <div class="kv"><span>${tr('Calibre del PIA')}</span><b>I<sub>n</sub> = ${r.In ?? '—'} A</b></div>
            <div class="kv"><span>${tr('Sección por intensidad (I<sub>z</sub> ≥ I<sub>n</sub>)')}</span><b>${r.Siz != null ? tr(nf(r.Siz, r.Siz % 1 ? 1 : 0)) : '> 50'} mm²</b></div>
            <div class="kv"><span>${tr('Sección por caída de tensión')}</span><b>${r.Sdu != null ? tr(nf(r.Sdu, r.Sdu % 1 ? 1 : 0)) : '> 50'} mm²</b></div>
            <div class="kv big2 ${ok ? '' : 'bad'}"><span>${tr('Sección elegida')}</span><b>${ok ? tr(nf(r.S, r.S % 1 ? 1 : 0)) + ' mm²' : tr('fuera de tabla')}</b></div>
            <div class="kv"><span>${tr('con ella')}: I<sub>z</sub> = ${ok ? tr(nf(r.Iz, r.Iz % 1 ? 1 : 0)) + ' A' : '—'}, ΔU = </span><b>${ok ? tr(nf(r.du, 2)) + ' %' : '—'}</b></div>
            <p class="muted small">${tr(r.why)}</p>`;
        };
        node.querySelectorAll('.pick').forEach(p => p.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          p.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
          const k = p.dataset.k; st[k] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; draw();
        }));
        node.querySelectorAll('input[type=range]').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; draw(); }));
        draw();
      },
      notes: 'Calculadora: Ib con la potencia y el cos φ; In = escalón normalizado ≥ Ib; Iz de la tabla 1 de la ITC-BT-19, método B (2 conductores cargados en monofásico, 3 en trifásico); caída de tensión con γ = 48 (PVC) o 44 (XLPE), sección mínima 1,5 mm².',
    },
  ],
};
