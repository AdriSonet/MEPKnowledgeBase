// 1 · Normativa: qué hay que comprobar y cuánta potencia pide el HE 5
import { C, el, text, box, line } from '../lib/svg.js';
import { UPC, OK, WARN, MOD, BLD, N, NSTR, f } from '../lib/pv.js';

const he5 = 'CTE DB-HE · sección HE 5 (versión de 2022)';
const P1 = BLD.F * BLD.S, P2 = 0.1 * (0.5 * BLD.Sc - BLD.Soc), Pmin = Math.min(P1, P2);
const nMin = Math.ceil(Pmin * 1000 / MOD.P), Pinst = N * NSTR * MOD.P / 1000;

export default {
  n: 1, name: 'Normativa',
  sub: 'Qué normas hay que mirar y cuánta potencia exige el Código Técnico.',
  slides: [
    {
      layout: 'text', title: 'Qué normas hay que mirar',
      html: `
        <table class="grid itc">
          <tr><th>Norma</th><th>Qué fija</th><th>En la práctica</th></tr>
          <tr data-step="0"><td><b>CTE DB-HE 5</b></td><td>Si el edificio debe generar electricidad renovable, y la <b>potencia mínima</b></td><td>Apartado 1 de la memoria</td></tr>
          <tr data-step="1"><td><b>REBT · ITC-BT-40</b></td><td>Instalaciones generadoras: cables al <b>125 %</b>, caída de tensión <b>≤ 1,5 %</b>, protecciones de la interconexión</td><td>Cables y cuadros</td></tr>
          <tr data-step="1"><td>REBT · ITC-BT-19, 22, 24</td><td>Intensidades admisibles, sobreintensidades y contactos indirectos, como en cualquier circuito</td><td>Cables y cuadros</td></tr>
          <tr data-step="2"><td><b>RD 244/2019</b></td><td>Autoconsumo: con o sin excedentes, individual o colectivo, compensación</td><td>Tipo de instalación y contador</td></tr>
          <tr data-step="2"><td>RD 1699/2011</td><td>Conexión a red de instalaciones de pequeña potencia</td><td>Punto de conexión</td></tr>
          <tr data-step="3"><td>UNE-HD 60364-7-712</td><td>La parte de <b>continua</b>: seccionamiento, sobretensiones, cable solar</td><td>Lado CC</td></tr>
          <tr data-step="3"><td>Pliego IDAE</td><td>Pérdidas por <b>orientación, inclinación y sombras</b>; distancia entre filas</td><td>Colocación de los módulos</td></tr>
        </table>`,
      steps: [
        'El **HE 5** es el que obliga: dice si hay que poner fotovoltaica y cuánta.',
        'El **REBT** dice cómo: la ITC-BT-40 trata las instalaciones generadoras y el resto de ITC se aplican igual que en cualquier circuito.',
        'Los reales decretos de **autoconsumo y conexión** definen la relación con la red y con la compañía.',
        'Para la parte de continua y para la geometría, las referencias son la **UNE-HD 60364-7-712** y el **Pliego de Condiciones Técnicas del IDAE**.',
      ],
      notes: 'Además puede haber ordenanza solar municipal y condiciones de la distribuidora. El Pliego del IDAE (2011) no es de obligado cumplimiento, pero es la referencia habitual para pérdidas y distancias.',
    },
    {
      layout: 'split', title: 'HE 5: ¿le toca a mi edificio?',
      cite: he5 + ' · ámbito de aplicación',
      fig(F) {
        const g0 = F.at(0);
        const cases = [['Edificio nuevo', 60], ['Ampliación', 240], ['Reforma íntegra\no cambio de uso', 420]];
        cases.forEach(([t, y]) => { el(g0, 'rect', { x: 20, y, width: 300, height: 120, rx: 14, fill: '#fff', stroke: C.ink, 'stroke-width': 2.2 }); text(g0, 170, t.includes('\n') ? y + 54 : y + 68, t, { size: 24, weight: 600, anchor: 'middle' }); });
        const g1 = F.at(1);
        cases.forEach(([, y]) => line(g1, 320, y + 60, 500, 300, { color: UPC, w: 2.6, arrow: true }));
        el(g1, 'rect', { x: 505, y: 215, width: 370, height: 170, rx: 14, fill: '#e6f0f8', stroke: UPC, 'stroke-width': 2.6 });
        text(g1, 690, 278, 'más de **1 000 m²**', { size: 30, anchor: 'middle', color: UPC });
        text(g1, 690, 318, 'construidos (o ampliados)', { size: 21, anchor: 'middle', color: C.ink2 });
        text(g1, 690, 356, 'cualquier uso, también vivienda', { size: 18, anchor: 'middle', color: C.muted });
        const g2 = F.at(2);
        el(g2, 'rect', { x: 505, y: 440, width: 370, height: 100, rx: 14, fill: '#e3efe5', stroke: OK, 'stroke-width': 2.6 });
        text(g2, 690, 484, 'Nuestro bloque: **1 400 m²**', { size: 24, anchor: 'middle', color: OK });
        text(g2, 690, 516, 'nuevo → **aplica**', { size: 22, anchor: 'middle', color: OK });
        line(g2, 690, 385, 690, 436, { color: OK, w: 2.6, arrow: true });
      },
      steps: [
        'La sección HE 5 se aplica en tres situaciones: **obra nueva, ampliación y reforma íntegra o cambio de uso**.',
        'En las tres, con el mismo umbral: **más de 1 000 m² construidos**. Desde 2022 incluye el uso residencial.',
        'El edificio del ejemplo tiene 1 400 m²: **hay que instalar fotovoltaica**.',
      ],
      notes: 'Antes de 2022 el umbral era de 3 000 m² y la vivienda quedaba fuera. Comprobad siempre la versión vigente del DB-HE en codigotecnico.org.',
    },
    {
      layout: 'split', title: 'HE 5: la potencia mínima es la menor de dos',
      cite: he5 + ' · cuantificación de la exigencia',
      fig(F) {
        F.formula(0, 0, 0, 880, 'P_1 = F_{pr,el}\\cdot S', [], 90);
        F.formula(1, 0, 105, 880, 'P_2 = 0{,}1\\cdot\\left(0{,}5\\cdot S_c - S_{oc}\\right)', [], 90);
        F.formula(2, 0, 210, 880, 'P_{\\min} = \\min\\left(P_1,\\ P_2\\right)\\quad[\\text{kW}]', [], 90);
        F.symbols(3, 0, 330, 880, [
          ['F_{pr,el}', 'factor de producción', '**0,005** vivienda · **0,010** otros usos, kW/m²'],
          ['S', 'superficie construida', 'del edificio, m²'],
          ['S_c', 'cubierta no transitable', 'o accesible solo para conservación, m²'],
          ['S_{oc}', 'cubierta ocupada', 'por captadores solares térmicos, m²'],
        ], 46);
      },
      steps: [
        'La primera potencia es **proporcional al tamaño**: un factor por la superficie construida.',
        'La segunda es **lo que cabe**: 100 W por cada metro cuadrado de la mitad de la cubierta, descontando lo que ocupe la solar térmica.',
        'La exigencia es **la menor de las dos**: nadie está obligado a poner más de lo que le cabe en la cubierta.',
        'El factor vale **5 W/m² en vivienda** y 10 W/m² en el resto de usos.',
      ],
    },
    {
      layout: 'split', title: 'En nuestro edificio: 7 kW como mínimo',
      cite: he5,
      fig(F) {
        F.formula(0, 0, 0, 880, `P_1 = 0{,}005\\cdot 1\\,400 = ${f(P1, 0)}\\ \\text{kW}`, [], 86);
        F.formula(1, 0, 100, 880, `P_2 = 0{,}1\\cdot(0{,}5\\cdot 350 - 0) = ${f(P2, 1).replace(',', '{,}')}\\ \\text{kW}`, [], 86);
        F.formula(2, 0, 200, 880, `P_{\\min} = ${f(Pmin, 0)}\\ \\text{kW}\\ \\Rightarrow\\ \\dfrac{7\\,000}{625} = 11{,}2 \\rightarrow ${nMin}\\ \\text{módulos}`, [], 100);
        // barras
        const g3 = F.at(3), x0 = 210, s = 34, y0 = 360;
        const bars = [['mínimo HE 5', Pmin, C.muted], ['instalamos', Pinst, UPC], ['lo que cabe (P₂)', P2, C.line]];
        bars.forEach(([t, v, col], i) => {
          const y = y0 + i * 62;
          text(g3, x0 - 14, y + 28, t, { size: 19, anchor: 'end', color: C.ink2 });
          el(g3, 'rect', { x: x0, y, width: v * s, height: 42, rx: 5, fill: col });
          text(g3, x0 + v * s + 12, y + 28, `**${f(v, v % 1 ? 2 : 0)} kW**`, { size: 20, color: i === 1 ? UPC : C.ink2 });
        });
        text(g3, x0, y0 + 3 * 62 + 16, `_${N * NSTR} módulos × ${MOD.P} Wp = ${f(Pinst, 2)} kWp: lo justificamos en el apartado 4_`, { size: 16 });
      },
      steps: [
        'Por superficie construida: **7 kW**.',
        'Por cubierta: **17,5 kW**. La cubierta no limita.',
        'El mínimo es **7 kW**: con módulos de 625 Wp, doce módulos.',
        'El mínimo es un mínimo, y la cubierta admite bastante más. Acabaremos instalando **18 módulos, 11,25 kWp**: el porqué de ese número sale en el apartado 4, al encajar los módulos con el inversor.',
      ],
      notes: 'Con el criterio de RD 244/2019 la potencia instalada es la del inversor (10 kW); con la potencia pico, 11,25 kWp. Las dos superan los 7 kW. El mínimo del HE 5 rara vez coincide con lo que conviene económicamente: el autoconsumo suele justificar más potencia.',
    },
  ],
};
