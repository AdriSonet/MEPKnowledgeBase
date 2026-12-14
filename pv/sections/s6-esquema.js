// 6 · El esquema unifilar, el resumen del ejemplo y el ejercicio
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, PANEL, OK, WARN, DCc, ACc, MOD, INV, N, NSTR, SITE, T, vT, f, rows, pvSym, inverter, breaker, rcd, spd, earth, meterSym } from '../lib/pv.js';
import { LEN, SDC, SAC, IN, duDC, duAC } from './s5-cables.js';

const kWp = N * NSTR * MOD.P / 1000, R30 = rows(30, SITE.lat);
const dashBox = (g, x, y, w, h, label, col = C.ink2) => { el(g, 'rect', { x, y, width: w, height: h, rx: 8, fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '10 7' }); text(g, x + w / 2, y - 10, label, { size: 15, weight: 600, color: col, anchor: 'middle' }); };

export default {
  n: 6, name: 'El esquema y el resumen',
  sub: 'Todo lo calculado, en un dibujo. Y ahora, vosotros.',
  slides: [
    {
      layout: 'wide', title: 'El esquema unifilar, pieza a pieza',
      fig(F) {
        const yA = 150, yB = 290, y = 220, cols = [UPC, WARN];
        const cut = (g, x) => el(g, 'rect', { x: x - 18, y: y - 22, width: 36, height: 30, fill: '#fbfaf7' });
        // 0 · strings
        const g0 = F.at(0);
        [yA, yB].forEach((yy, i) => {
          pvSym(g0, 30, yy, 80, 52, cols[i]);
          text(g0, 30, yy - 54, `**STRING ${'AB'[i]}** · ${N} módulos`, { size: 16, color: cols[i] });
          text(g0, 30, yy - 34, `${N} × ${MOD.P} Wp = ${f(N * MOD.P / 1000, 2)} kWp`, { size: 15, color: C.ink2 });
        });
        // 1 · cables de continua
        const g1 = F.at(1);
        [yA, yB].forEach((yy, i) => {
          const yi = y + (i ? 22 : -22);
          path(g1, `M110,${yy} L400,${yy} L400,${yi} L470,${yi}`, { color: DCc, w: 3 });
          [250, 262].forEach(x => line(g1, x - 4, yy + 8, x + 4, yy - 8, { color: DCc, w: 2 }));
          text(g1, 256, yy + 28, `2×(1×${SDC} mm²) H1Z2Z2-K · ${[LEN.A, LEN.B][i]} m`, { size: 14, anchor: 'middle', color: DCc });
        });
        // 2 · inversor
        const g2 = F.at(2);
        inverter(g2, 470, y, 130, 120);
        text(g2, 478, y - 16, 'A', { size: 14, weight: 700, color: UPC }); text(g2, 478, y + 28, 'B', { size: 14, weight: 700, color: WARN });
        text(g2, 535, y - 92, `**INVERSOR SMA ${INV.model}**`, { size: 16, anchor: 'middle' });
        text(g2, 535, y - 72, `${INV.Pac} kW trifásico`, { size: 15, anchor: 'middle', color: C.ink2 });
        text(g2, 535, y + 84, 'seccionador CC y', { size: 14, anchor: 'middle', color: C.muted }); text(g2, 535, y + 102, 'descargadores integrados', { size: 14, anchor: 'middle', color: C.muted });
        // 3 · cuadro de CA
        const g3 = F.at(3);
        line(g3, 600, y, 930, y, { color: ACc, w: 3 });
        [640, 650, 660].forEach(x => line(g3, x - 4, y + 8, x + 4, y - 8, { color: ACc, w: 2 }));
        text(g3, 648, y - 16, `5G${SAC}`, { size: 14, anchor: 'middle', color: ACc });
        dashBox(g3, 690, 130, 240, 220, 'CUADRO CA FV', ACc);
        cut(g3, 740); breaker(g3, 740, y, ACc); text(g3, 740, y + 30, `4×${IN} A`, { size: 14, anchor: 'middle', color: ACc }); text(g3, 740, y + 48, 'C', { size: 14, anchor: 'middle', color: ACc });
        cut(g3, 820); rcd(g3, 820, y, ACc); text(g3, 820, y + 30, '4×25 A', { size: 14, anchor: 'middle', color: ACc }); text(g3, 820, y + 48, '100 mA A', { size: 14, anchor: 'middle', color: ACc });
        spd(g3, 895, y, ACc);
        // 4 · línea y cuadro del edificio
        const g4 = F.at(4);
        line(g4, 930, y, 1290, y, { color: ACc, w: 3 });
        [985, 995, 1005].forEach(x => line(g4, x - 4, y + 8, x + 4, y - 8, { color: ACc, w: 2 }));
        text(g4, 995, y - 16, `RZ1-K (AS) 5G${SAC}`, { size: 14, anchor: 'middle', color: ACc }); text(g4, 995, y + 30, `${LEN.ca2} m`, { size: 14, anchor: 'middle', color: ACc });
        dashBox(g4, 1060, 130, 270, 220, 'CUADRO SERVICIOS COMUNES');
        cut(g4, 1110); rcd(g4, 1110, y, ACc); text(g4, 1110, y + 30, '4×25 A', { size: 14, anchor: 'middle', color: ACc }); text(g4, 1110, y + 48, '300 mA S', { size: 14, anchor: 'middle', color: ACc });
        cut(g4, 1200); breaker(g4, 1200, y, ACc); text(g4, 1200, y + 30, '4×25 A', { size: 14, anchor: 'middle', color: ACc }); text(g4, 1200, y + 48, 'C', { size: 14, anchor: 'middle', color: ACc });
        line(g4, 1290, 150, 1290, 330, { color: DCc, w: 8, cap: 'butt' });
        [170, 310].forEach(yy => line(g4, 1290, yy, 1322, yy, { color: C.ink2, w: 2, arrow: true }));
        // 5 · contador y red
        const g5 = F.at(5);
        line(g5, 1290, y, 1396, y, { color: C.ink, w: 3 });
        meterSym(g5, 1420, y);
        line(g5, 1444, y, 1495, y, { color: C.ink, w: 3, arrow: true });
        text(g5, 1425, y - 34, 'EQUIPO DE MEDIDA', { size: 14, anchor: 'middle', weight: 600 }); text(g5, 1420, y + 44, 'de compañía', { size: 14, anchor: 'middle', color: C.muted });
        text(g5, 1474, y + 26, 'RED', { size: 15, anchor: 'middle', weight: 600, color: C.muted });
        // 6 · comunicaciones y tierra
        const g6 = F.at(6);
        path(g6, `M535,${y + 110} L535,440 L1360,440 L1360,${y + 4}`, { color: '#3d86d6', w: 2.4, dash: '9 7' });
        el(g6, 'rect', { x: 1310, y: 410, width: 100, height: 56, rx: 5, fill: '#fff', stroke: '#3d86d6', 'stroke-width': 2 });
        text(g6, 1360, 434, 'ENERGY', { size: 14, anchor: 'middle', weight: 600, color: '#3d86d6' }); text(g6, 1360, 452, 'METER', { size: 14, anchor: 'middle', weight: 600, color: '#3d86d6' });
        circle(g6, 1360, y, 6, { fill: 'none', stroke: '#3d86d6', 'stroke-width': 2.4 });
        text(g6, 900, 430, 'UTP cat. 6 · mide lo que el edificio toma de la red o vierte', { size: 15, anchor: 'middle', color: '#3d86d6' });
        line(g6, 70, yB + 26, 70, 400, { color: OK, w: 2.2 }); earth(g6, 70, 400);
        text(g6, 90, 420, 'marcos y estructura a tierra', { size: 15, color: OK });
      },
      steps: [
        'A la izquierda, los generadores: **dos strings**, cada uno con su número de módulos y su potencia.',
        'De cada string, su línea de continua con la **designación completa**: conductores, sección, tipo de cable.',
        'El **inversor**, con el modelo y la potencia, y cada string en su entrada.',
        'El **cuadro de alterna** de la fotovoltaica: magnetotérmico, diferencial y descargador, con calibre, curva y sensibilidad.',
        'La línea hasta el **cuadro del edificio**, donde la generación se junta con los consumos en el embarrado.',
        'El **equipo de medida** de la compañía, bidireccional, y la red.',
        'Y lo que no es potencia: el **medidor de energía** que dice al inversor qué está pasando en el punto de conexión, y la tierra.',
      ],
      notes: 'Un unifilar se lee de izquierda a derecha, de la generación a la red, y cada elemento lleva escrito lo necesario para comprarlo: nada de «cable Cu» o «diferencial». El medidor de energía permite gestionar el autoconsumo, limitar el vertido si lo exige la distribuidora y cargar una batería.',
    },
    {
      layout: 'text', title: 'El ejemplo, en una tabla',
      html: `
        <table class="grid circ">
          <tr><th>Paso</th><th>Resultado</th><th>De dónde sale</th></tr>
          <tr data-step="0"><td><b>1 · Norma</b></td><td>HE 5 aplica (1 400 m²). Mínimo <b>7 kW</b></td><td>mín (0,005 · S ; 0,1 · (0,5 · S<sub>c</sub> − S<sub>oc</sub>))</td></tr>
          <tr data-step="1"><td><b>2 · Geometría</b></td><td>Sur, 30°, dos filas a <b>${f(R30.pitch, 2)} m</b> de paso</td><td>d = k · h, con k = 1 / tan (61° − φ) = 2,81</td></tr>
          <tr data-step="2"><td><b>3 · Sombras</b></td><td>Cada fila, un string en su propia entrada MPP</td><td>una orientación y un sombreado por string</td></tr>
          <tr data-step="3"><td><b>4 · Strings</b></td><td><b>${N * NSTR} módulos, ${f(kWp, 2)} kWp</b>, en 2 × ${N}; inversor de ${INV.Pac} kW</td><td>${f(N * vT(MOD.Voc, MOD.bVoc, T.min), 0)} V en frío ≤ 1 000 V; ${f(N * vT(MOD.Vmp, MOD.gVmp, T.max), 0)} V en caliente ≥ 280 V</td></tr>
          <tr data-step="4"><td><b>5 · Continua</b></td><td>2 × (1 × ${SDC} mm²) H1Z2Z2-K; sin fusibles</td><td>1,25 · I<sub>sc</sub> = 18 A; ΔU ${f(duDC(LEN.A), 2)} % y ${f(duDC(LEN.B), 2)} %</td></tr>
          <tr data-step="5"><td><b>5 · Alterna</b></td><td>RZ1-K (AS) 5G${SAC}; 4P ${IN} A + diferencial 100 mA tipo A</td><td>15,2 ≤ ${IN} ≤ 30 A; ΔU ${f(duAC(), 2)} %</td></tr>
          <tr data-step="6"><td><b>Producción</b></td><td>entre <b>${Math.round(kWp * 1150 / 100) / 10}</b> y <b>${Math.round(kWp * 1500 / 100) / 10} MWh al año</b></td><td>1 150 a 1 500 kWh por kWp; afinar con PVGIS</td></tr>
        </table>`.replace(/(\d)\.(\d) MWh|(\d)\.(\d)<\/b> y/g, m => m.replace('.', ',')),
      steps: [
        'La norma: el edificio está obligado, y el mínimo son 7 kW.',
        'La geometría: 30° al sur y 5,60 m entre filas para que no se den sombra en invierno.',
        'Las sombras: una fila, un string, una entrada.',
        'Los strings: 18 módulos en dos series de 9, dentro de las ventanas del inversor de 10 kW.',
        'La continua: 6 mm² de cable solar, aunque el cálculo se conforma con 4.',
        'La alterna: 4 mm², un magnetotérmico de 20 A y un diferencial de tipo A.',
        'Y lo que produce: con los valores de los apuntes, entre 13 y 17 MWh al año. PVGIS lo afina con la radiación real del sitio.',
      ],
      notes: 'PVGIS (re.jrc.ec.europa.eu/pvg_tools) es gratuito: se introduce la ubicación, la potencia pico, la inclinación y el acimut, y devuelve la producción mensual y la inclinación óptima.',
    },
    {
      layout: 'text', title: 'Antes de dar por bueno un proyecto fotovoltaico',
      html: `
        <div class="checks">
          <div class="chk" data-step="0"><b>1</b><span>¿Se cumple la <b>potencia mínima del HE 5</b>, y cabe en la cubierta con sus separaciones?</span></div>
          <div class="chk" data-step="1"><b>2</b><span>¿La tensión del string <b>en frío</b> queda por debajo de la máxima del inversor, y <b>en caliente</b> dentro de la ventana MPP?</span></div>
          <div class="chk" data-step="2"><b>3</b><span>¿Cada string tiene <b>una sola orientación</b> y los que van en paralelo, los mismos módulos?</span></div>
          <div class="chk" data-step="3"><b>4</b><span>¿Los cables soportan el <b>125 %</b> y la caída de tensión no pasa del <b>1,5 %</b>?</span></div>
          <div class="chk" data-step="4"><b>5</b><span>¿El esquema dice <b>lo mismo que el cálculo y que la planta</b>: módulos, secciones, calibres?</span></div>
        </div>`,
      steps: [
        'Primero la norma y el sitio.',
        'Después, la compatibilidad eléctrica entre módulos e inversor, **con las dos temperaturas extremas**.',
        'El reparto: lo que comparte corriente o tensión debe ver el mismo sol.',
        'Los cables, con sus dos criterios.',
        'Y la coherencia: la mayoría de los errores de un proyecto fotovoltaico son **rótulos que no cuadran** entre planos.',
      ],
    },
    {
      layout: 'text', title: 'Ahora vosotros',
      html: `
        <div class="cols" style="--n:2; font-size:24px">
          <div class="card" data-step="0"><h4>El edificio</h4><p>
            Oficinas en <b>Sevilla</b> (37,4° N)<br>
            <b>2 400 m²</b> construidos en 3 plantas<br>
            Cubierta plana no transitable de <b>800 m²</b><br>
            <b>100 m²</b> ocupados por captadores térmicos<br>
            El mismo módulo de 625 Wp</p></div>
          <div class="card" data-step="1"><h4>Lo que se pide</h4><p>
            <b>1.</b> Potencia mínima según el HE 5<br>
            <b>2.</b> Inclinación y paso entre filas<br>
            <b>3.</b> Inversor, número de strings y módulos por string<br>
            <b>4.</b> Secciones de continua y de alterna<br>
            <b>5.</b> Protecciones y esquema unifilar</p></div>
        </div>
        <p class="fnote" data-step="2">Pistas: el uso ya no es vivienda (F<sub>pr,el</sub> cambia), el sol de Sevilla está más alto (k cambia) y un solo inversor de esta gama no basta (máximo 15 kWp): hay que poner varios o buscar uno mayor.</p>`,
      steps: [
        'El mismo método con otro edificio: oficinas, en Sevilla, con parte de la cubierta ocupada.',
        'Los cinco pasos, en el mismo orden.',
        'Tres cosas cambian respecto al ejemplo. Encontradlas antes de empezar a calcular.',
      ],
      notes: 'Solución orientativa: P1 = 0,010 · 2 400 = 24 kW; P2 = 0,1 · (0,5 · 800 − 100) = 30 kW; mínimo 24 kW → 39 módulos (24,4 kWp). k = 1/tan(61° − 37,4°) = 2,29. Con inversores de esta gama, por ejemplo dos de 10 kW con 2 × 10 módulos cada uno (25 kWp), comprobando tensiones con la temperatura mínima de Sevilla.',
    },
    {
      layout: 'text', title: 'Bibliografía',
      html: `
        <div class="cols" style="--n:2; font-size:21px; line-height:1.38">
          <div class="card"><h4>Normativa</h4><p>
            CTE <b>DB-HE</b> Ahorro de energía, sección HE 5 · codigotecnico.org<br>
            <b>REBT</b>, Real Decreto 842/2002: ITC-BT-40, 19, 22, 23 y 24<br>
            <b>Real Decreto 244/2019</b>, autoconsumo de energía eléctrica<br>
            Real Decreto 1699/2011, conexión a red de pequeña potencia<br>
            UNE-HD 60364-7-712 · instalaciones fotovoltaicas<br>
            UNE-EN 50618 · cables para sistemas fotovoltaicos</p></div>
          <div class="card"><h4>Para calcular y entender</h4><p>
            IDAE. <i>Pliego de Condiciones Técnicas de Instalaciones Conectadas a Red</i> (PCT-C-REV, 2011) · idae.es<br>
            <b>PVGIS</b>, Comisión Europea: radiación y producción por ubicación · re.jrc.ec.europa.eu<br>
            Apuntes de la asignatura, tema 4.3: dimensionado de instalaciones fotovoltaicas<br>
            Fichas técnicas: JA Solar JAM78D40 600-625/MB; SMA Sunny Tripower Smart Energy 5.0–10.0</p></div>
        </div>`,
      steps: ['La norma dice **cuánto y con qué límites**; las fichas, **qué admite cada equipo**.'],
    },
  ],
};
