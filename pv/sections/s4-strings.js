// 4 · Strings: fichas del módulo y del inversor, número de módulos en serie y reparto entre entradas
import { tr, trTex } from '../lib/i18n.js';
import { roofSlides } from './s2-sol.js';
import { C, el, text, box, line, path, circle, poly } from '../lib/svg.js';
import { UPC, SUN, PANEL, OK, WARN, DCc, ACc, MOD, INV, T, N, NSTR, vT, f, pvSym, inverter } from '../lib/pv.js';

const VocC = vT(MOD.Voc, MOD.bVoc, T.min), VmpC = vT(MOD.Vmp, MOD.gVmp, T.min), VmpH = vT(MOD.Vmp, MOD.gVmp, T.max);
const nMaxV = Math.floor(INV.Vmax / VocC), nMaxM = Math.floor(INV.mppMax / VmpC), nMin = Math.ceil(INV.mppMin / VmpH);
const kWp = n => n * MOD.P / 1000;
const tx = s => s.replace(',', '{,}');

const B = t => tr(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const S = {
  n: 4, name: 'Módulos, inversor y strings',
  sub: 'Cuántos módulos van en serie y a qué entrada del inversor.',
  slides: [
    {
      layout: 'split', title: 'Ficha del módulo: qué tabla, qué columna, qué número',
      cite: 'JA Solar ' + MOD.model + ' · tabla de parámetros eléctricos en STC',
      fig(F) {
        F.table(0, 0, 0, ['Tabla STC · columna 625', 'Valor', 'Para qué se usa'], [
          ['Potencia máxima P<sub>máx</sub>', `**${MOD.P} Wp**`, 'potencia pico de la instalación, HE 5'],
          ['Tensión de circuito abierto V<sub>oc</sub>', `**${f(MOD.Voc, 2)} V**`, 'tensión máxima del string, **en frío**'],
          ['Tensión a máxima potencia V<sub>mp</sub>', `**${f(MOD.Vmp, 2)} V**`, 'ventana MPP del inversor, **en caliente**'],
          ['Corriente de cortocircuito I<sub>sc</sub>', `**${f(MOD.Isc, 2)} A**`, 'cables y protecciones (× 1,25)'],
          ['Corriente a máxima potencia I<sub>mp</sub>', `**${f(MOD.Imp, 2)} A**`, 'caída de tensión, corriente útil del inversor'],
        ], 880, 40);
        F.table(2, 0, 258, ['Coeficientes de temperatura', 'Valor', 'Corrige'], [
          ['β, de V<sub>oc</sub>', `**${f(MOD.bVoc, 2)} %/°C**`, 'la tensión de circuito abierto'],
          ['γ, de P<sub>máx</sub>', `**${f(MOD.gP, 2)} %/°C**`, 'la potencia (**no** la tensión)'],
        ], 880, 40);
        const c = (v, d = 2) => f(v, d).replace(',', '{,}');
        F.formula(3, 0, 400, 880, `V_{oc}(${T.min}\\,{}^\\circ\\text{C}) = ${c(MOD.Voc)}\\cdot\\left[1 - \\dfrac{${c(-MOD.bVoc)}}{100}\\cdot(${T.min} - 25)\\right] = \\mathbf{${c(vT(MOD.Voc, MOD.bVoc, T.min))}\\ V}`, [], 112);
        F.formula(3, 0, 514, 880, `V_{mp}(${T.max}\\,{}^\\circ\\text{C}) = ${c(MOD.Vmp)}\\cdot\\left[1 - \\dfrac{${c(-MOD.gVmp, 3)}}{100}\\cdot(${T.max} - 25)\\right] = \\mathbf{${c(vT(MOD.Vmp, MOD.gVmp, T.max))}\\ V}`, [], 112);
      },
      steps: [
        'Una ficha trae varias tablas y varias potencias de la misma serie. La buena es la tabla **STC** (1 000 W/m², célula a 25 °C) y la columna de **nuestro modelo**. La tabla NOCT o NMOT da valores más bajos: no sirve para dimensionar.',
        'Cinco números, y cada uno tiene su uso. Con las **tensiones** se cuentan los módulos en serie; con **I<sub>sc</sub>**, cables y protecciones; con **I<sub>mp</sub>**, la caída de tensión.',
        'Los **coeficientes de temperatura**: cada magnitud tiene el suyo. El error típico es corregir la tensión con el de la potencia. La corriente apenas cambia.',
        'Se corrige a la temperatura **de la célula**, no del aire: −10 °C en un amanecer de invierno, 70 °C a pleno sol de verano. Salen los dos valores que usaremos: **60,54 V** en frío y **39,15 V** en caliente.',
      ],
      notes: 'La ficha no da el coeficiente de Vmp: se toma el de la potencia menos el de la corriente, −0,30 − 0,046 = −0,346 %/°C. Si el módulo es bifacial, la ficha trae además una tabla con ganancia trasera: solo se usa si el suelo refleja de verdad; sobre una cubierta oscura se trabaja con la frontal. Fusible máximo en serie: 30 A (solo importa con tres o más strings en paralelo). Célula a 70 °C: ambiente de 40 °C más unos 30 °C de calentamiento.',
    },
    {
      layout: 'split', title: 'La tensión del módulo baja con el calor',
      fig(F) {
        const x0 = 90, x1 = 860, y0 = 440, y1 = 30, X = t => x0 + (t + 20) / 100 * (x1 - x0), Y = v => y0 - (v - 30) / 35 * (y0 - y1);
        const g0 = F.at(0);
        for (let v = 30; v <= 65; v += 5) { line(g0, x0, Y(v), x1, Y(v), { color: C.line2, w: 1.5 }); text(g0, x0 - 10, Y(v) + 6, v + ' V', { size: 15, anchor: 'end', color: C.muted }); }
        for (let t = -20; t <= 80; t += 10) text(g0, X(t), y0 + 26, t + ' °C', { size: 15, anchor: 'middle', color: C.muted });
        line(g0, x0, y0, x1, y0, { color: C.ink2, w: 2 }); line(g0, x0, y0, x0, y1, { color: C.ink2, w: 2 });
        text(g0, (x0 + x1) / 2, y0 + 54, 'temperatura de la célula', { size: 17, anchor: 'middle' });
        line(g0, X(25), y0, X(25), y1, { color: C.soft, w: 1.5, dash: '5 5' }); text(g0, X(25) + 8, y1 + 14, 'STC', { size: 15, color: C.muted });
        circle(g0, X(25), Y(MOD.Voc), 7, { fill: DCc }); circle(g0, X(25), Y(MOD.Vmp), 7, { fill: UPC });
        text(g0, X(25) + 12, Y(MOD.Voc) - 10, `V_{oc} ${f(MOD.Voc, 2)} V`, { size: 18, color: DCc }); text(g0, X(25) + 12, Y(MOD.Vmp) - 10, `V_{mp} ${f(MOD.Vmp, 2)} V`, { size: 18, color: UPC });
        const g1 = F.at(1);
        line(g1, X(-20), Y(vT(MOD.Voc, MOD.bVoc, -20)), X(80), Y(vT(MOD.Voc, MOD.bVoc, 80)), { color: DCc, w: 3.5 });
        circle(g1, X(T.min), Y(VocC), 9, { fill: '#fff', stroke: DCc, 'stroke-width': 3.5 });
        text(g1, X(T.min) + 16, Y(VocC) - 12, `a −10 °C: **${f(VocC, 2)} V**`, { size: 19, color: DCc });
        const g2 = F.at(2);
        line(g2, X(-20), Y(vT(MOD.Vmp, MOD.gVmp, -20)), X(80), Y(vT(MOD.Vmp, MOD.gVmp, 80)), { color: UPC, w: 3.5 });
        circle(g2, X(T.max), Y(VmpH), 9, { fill: '#fff', stroke: UPC, 'stroke-width': 3.5 });
        text(g2, X(T.max) - 16, Y(VmpH) + 30, `a 70 °C: **${f(VmpH, 2)} V**`, { size: 19, color: UPC, anchor: 'end' });
        circle(g2, X(T.min), Y(VmpC), 6, { fill: UPC }); text(g2, X(T.min) + 12, Y(VmpC) - 12, `${f(VmpC, 2)} V`, { size: 16, color: UPC });
        F.formula(3, 0, 500, 880, 'V(T) = V_{STC}\\cdot\\left[1 + \\dfrac{\\beta}{100}\\cdot(T - 25)\\right]', [], 140);
      },
      steps: [
        'La ficha da las tensiones a 25 °C. Fuera de ahí cambian, y bastante.',
        'El caso frío: un amanecer de invierno a **−10 °C**, con el string aún en vacío. La tensión de circuito abierto sube a **60,5 V** por módulo. Es la que puede romper el inversor.',
        'El caso caliente: mediodía de verano, con la célula a **70 °C**. La tensión de trabajo cae a **39 V**. Si el string se queda corto, el inversor no puede seguir el punto de máxima potencia.',
        'Es una recta: el coeficiente de la ficha por los grados de diferencia con los 25 °C.',
      ],
      notes: 'Temperaturas de cálculo: mínima ambiente histórica del lugar (en Barcelona −10 °C es conservador) y célula a 70 °C (ambiente de 40 °C más unos 30 °C de calentamiento a pleno sol).',
    },
    {
      layout: 'split', title: 'Ficha del inversor: qué se suma y con qué se compara',
      cite: 'SMA ' + INV.model + ' · ficha técnica 07/2025',
      fig(F) {
        F.table(0, 0, 0, ['Ficha · columna del modelo de 10 kW', 'Entrada A', 'Entrada B'], [
          ['Tensión máxima', `**${INV.Vmax} V**`, `**${INV.Vmax} V**`],
          ['Ventana MPP', `${INV.mppMin} – ${INV.mppMax} V`, `${INV.mppMin} – ${INV.mppMax} V`],
          ['Strings que admite', '**1**', '**2**'],
          ['Corriente útil máxima', `**${f(INV.IA, 1)} A**`, `**${INV.IB} A**`],
          ['Corriente de cortocircuito máxima', `**${INV.IscA} A**`, `**${INV.IscB} A**`],
        ], 880, 40);
        // la regla: en serie se suma V, en paralelo se suma I
        const g1 = F.at(1), y = 296;
        text(g1, 10, y - 14, 'En serie se suman las **tensiones**', { size: 20, color: UPC });
        [0, 1, 2].forEach(i => { el(g1, 'rect', { x: 10 + i * 56, y, width: 30, height: 42, rx: 3, fill: PANEL }); if (i) line(g1, 10 + i * 56 - 26, y + 21, 10 + i * 56, y + 21, { color: DCc, w: 3 }); });
        text(g1, 164, y + 27, `…  _${N} módulos_`, { size: 18 });
        text(g1, 10, y + 72, `V = ${N} × ${f(VocC, 2)} = **${f(N * VocC, 1)} V**`, { size: 20 });
        text(g1, 10, y + 100, `I = la de un módulo: **${f(MOD.Imp, 2)} A**`, { size: 20 });
        const px = 460;
        text(g1, px, y - 14, 'En paralelo se suman las **corrientes**', { size: 20, color: UPC });
        [0, 1].forEach(k => { const yy = y + k * 26; el(g1, 'rect', { x: px, y: yy, width: 130, height: 16, rx: 3, fill: PANEL }); line(g1, px + 130, yy + 8, px + 170, yy + 8, { color: DCc, w: 3 }); });
        line(g1, px + 170, y + 8, px + 170, y + 34, { color: DCc, w: 3 }); line(g1, px + 170, y + 21, px + 210, y + 21, { color: DCc, w: 3 });
        text(g1, px + 220, y + 27, '_2 strings a una entrada_', { size: 18 });
        text(g1, px, y + 72, `I = 2 × ${f(MOD.Imp, 2)} = **${f(2 * MOD.Imp, 2)} A**`, { size: 20 });
        text(g1, px, y + 100, 'V = la de un string', { size: 20 });
        const c2 = (v, d = 2) => f(v, d);
        F.table(2, 0, 420, ['Del módulo a la entrada', 'Cuenta', 'Límite de la ficha'], [
          [`V<sub>oc</sub> en frío · ${N} en serie`, `${N} × ${c2(VocC)} = **${c2(N * VocC, 1)} V**`, `≤ ${INV.Vmax} V ✓`],
          ['I<sub>mp</sub> · entrada A, 1 string', `1 × ${c2(MOD.Imp)} = **${c2(MOD.Imp)} A**`, `> ${f(INV.IA, 1)} A útil: recorta ⚠`],
          ['I<sub>mp</sub> · entrada B, 1 string', `1 × ${c2(MOD.Imp)} = **${c2(MOD.Imp)} A**`, `≤ ${INV.IB} A útil ✓`],
          ['I<sub>sc</sub> · A y B, 1 string', `1 × ${c2(MOD.Isc)} = **${c2(MOD.Isc)} A**`, `≤ ${INV.IscA} A y ≤ ${INV.IscB} A ✓`],
        ], 880, 40);
      },
      steps: [
        'Primero, la **columna del modelo**: el HE 5 pide 7 kW y en la cubierta caben más de 17, así que tomamos el de **10 kW**. Los límites de entrada van **por seguidor MPP**, no por inversor, y aquí las dos entradas no son iguales.',
        'La regla para pasar del módulo al inversor: **en serie se suman las tensiones** y la corriente es la de un solo módulo; **en paralelo se suman las corrientes** y la tensión es la de un string. Por eso la entrada B, que admite dos strings, tiene justo el doble de corriente que la A.',
        'Con eso se comprueba cada límite. La corriente **útil** se compara con I<sub>mp</sub>: si se pasa, como en A, el inversor solo recorta. La de **cortocircuito** se compara con I<sub>sc</sub> y es un límite duro: no se supera nunca.',
        '¿Y dos strings en B? 2 × 13,48 = **27 A**, más que los 25 A útiles: recortaría. En cortocircuito, 2 × 14,36 = 28,7 A, dentro de los 40 A.',
      ],
      notes: 'Del lado de alterna: 10 kW, 15,2 A máximos por fase (con ellos se dimensionan el cable y el magnetotérmico) y hasta 15 kWp de módulos. Los 12,5 A por string vienen de módulos de generaciones anteriores; los actuales, de célula grande, dan 13 a 14 A. Dos tipos de límite. Tensión máxima y corriente de cortocircuito máxima son límites duros: superarlos puede dañar el equipo y anula la garantía. La corriente útil máxima es un límite de funcionamiento: si el string puede dar más, el inversor se desplaza en la curva y recorta. En la gama, los modelos de 5, 6 y 8 kW tienen 12,5 A en las dos entradas y MPP mínimo de 210, 250 y 330 V.',
    },
    {
      layout: 'split', title: 'Cuántos módulos caben en un string',
      fig(F) {
        const x0 = 90, x1 = 870, y0 = 400, y1 = 14, n0 = 5, n1 = 18, X = n => x0 + (n - n0) / (n1 - n0) * (x1 - x0), Y = v => y0 - v / 1150 * (y0 - y1);
        const g0 = F.at(0);
        el(g0, 'rect', { x: x0, y: Y(INV.mppMax), width: x1 - x0, height: Y(INV.mppMin) - Y(INV.mppMax), fill: '#e3efe5' });
        text(g0, x0 + 12, Y(INV.mppMax) + 22, `ventana MPP ${INV.mppMin}–${INV.mppMax} V`, { size: 16, color: OK });
        line(g0, x0, Y(INV.Vmax), x1, Y(INV.Vmax), { color: DCc, w: 2.6, dash: '8 6' }); text(g0, x0 + 12, Y(INV.Vmax) - 8, 'tensión máxima 1 000 V', { size: 16, color: DCc });
        for (let v = 0; v <= 1000; v += 200) text(g0, x0 - 10, Y(v) + 6, v + ' V', { size: 15, anchor: 'end', color: C.muted });
        line(g0, x0, y0, x1, y0, { color: C.ink2, w: 2 }); line(g0, x0, y0, x0, y1, { color: C.ink2, w: 2 });
        for (let n = n0 + 1; n < n1; n++) text(g0, X(n), y0 + 26, String(n), { size: 17, anchor: 'middle', color: C.ink2 });
        text(g0, (x0 + x1) / 2, y0 + 54, 'módulos en serie', { size: 17, anchor: 'middle' });
        const g1 = F.at(1);
        for (let n = n0 + 1; n < n1; n++) {
          const ok = n >= nMin && n <= Math.min(nMaxV, nMaxM), col = ok ? OK : DCc;
          el(g1, 'rect', { x: X(n) - 14, y: Y(n * VocC), width: 28, height: Y(n * VmpH) - Y(n * VocC), rx: 5, fill: col, opacity: n === N ? 1 : 0.55 });
        }
        text(g1, x0 + 12, Y(935), 'cada barra: de V_{mp} a 70 °C (abajo)', { size: 15, color: C.ink2 }); text(g1, x0 + 12, Y(935) + 20, 'a V_{oc} a −10 °C (arriba)', { size: 15, color: C.ink2 });
        F.formula(2, 0, 478, 430, tx(`n_{máx} = \\dfrac{1000}{${f(VocC, 2)}} = ${f(INV.Vmax / VocC, 1)} \\rightarrow ${nMaxV}`).replace('1000', '1\\,000'), [], 120);
        text(F.at(2), 10, 622, `_y para no salir de la ventana MPP en frío: 800 / ${f(VmpC, 2)} → ${nMaxM}_`, { size: 15 });
        F.formula(3, 450, 478, 430, tx(`n_{mín} = \\dfrac{280}{${f(VmpH, 2)}} = ${f(INV.mppMin / VmpH, 2)} \\rightarrow ${nMin}`), [], 120);
      },
      steps: [
        'El string tiene que caber en el inversor **con frío y con calor**. Dibujamos la ventana MPP y el límite de 1 000 V.',
        'Para cada número de módulos, una barra: arriba, la tensión en vacío a −10 °C; abajo, la de trabajo a 70 °C. **La barra debe quedar dentro.**',
        'Por arriba: 1 000 V entre 60,5 V da **16 módulos** como máximo. La ventana MPP en frío lo deja en 15.',
        'Por abajo: 280 V entre 39 V da 7,15: hacen falta **8 módulos** como mínimo. Con este inversor, entre 8 y 15.',
      ],
    },
    {
      layout: 'split', title: 'Tres maneras de repartir los módulos',
      fig(F) {
        const row = (n, s) => { const p = kWp(n * s), v = n * VmpH, iB = Math.max(1, s - 1) * MOD.Imp; return { p, v, iB, r: p / INV.Pac }; };
        const a = row(7, 3), b = row(8, 3), c = row(N, NSTR);
        const cg = '<colgroup><col style="width:36%"><col style="width:11%"><col style="width:19%"><col style="width:14%"><col style="width:12%"><col style="width:8%"></colgroup>';
        const b2 = t => tr(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
        const tbl = (i, y, cells, head) => F.html(i, 0, y, 880, head ? 96 : 56, `<table style="table-layout:fixed">${cg}${head ? '<tr style="height:40px">' + head.map(h => `<th>${tr(h)}</th>`).join('') + '</tr>' : ''}<tr style="height:50px">${cells.map(c => `<td>${b2(c)}</td>`).join('')}</tr></table>`, 'fo-states');
        tbl(0, 0, ['**3 × 7** · A: 7 · B: 7 + 7', f(a.p, 2), `${f(a.v, 0)} V **✗**`, `${f(a.iB, 1)} A **⚠**`, f(a.r, 2), '**✗**'], ['Reparto', 'kWp', 'V<sub>mp</sub> a 70 °C', 'I en B', 'CC/CA', '']);
        tbl(1, 104, ['**3 × 8** · A: 8 · B: 8 + 8', f(b.p, 2), `${f(b.v, 0)} V ✓`, `${f(b.iB, 1)} A **⚠**`, `${f(b.r, 2)} **⚠**`, '**⚠**']);
        tbl(2, 168, [`**2 × ${N}** · A: ${N} · B: ${N}`, `**${f(c.p, 2)}**`, `${f(c.v, 0)} V ✓`, `${f(MOD.Imp, 1)} A ✓`, `${f(c.r, 2)} ✓`, '**✓**']);
        // el reparto elegido
        const g2 = F.at(2), ys = [350, 480], cols = [UPC, WARN];
        ys.forEach((y, i) => {
          for (let k = 0; k < N; k++) el(g2, 'rect', { x: 20 + k * 40, y: y - 30, width: 34, height: 60, rx: 3, fill: PANEL });
          line(g2, 20 + N * 40, y, 560, y, { color: DCc, w: 3 });
          line(g2, 560, y, 560, 415 + (i ? 18 : -18), { color: DCc, w: 3 }); line(g2, 560, 415 + (i ? 18 : -18), 640, 415 + (i ? 18 : -18), { color: DCc, w: 3 });
          el(g2, 'rect', { x: 12, y: y - 38, width: N * 40 + 2, height: 76, rx: 6, fill: 'none', stroke: cols[i], 'stroke-width': 3 });
          text(g2, 20, y + 62, `**string ${'AB'[i]}** · ${N} × ${MOD.P} Wp = ${f(kWp(N), 3)} kWp`, { size: 17, color: cols[i] });
          text(g2, 632, 415 + (i ? 40 : -28), 'AB'[i], { size: 17, weight: 700, anchor: 'end', color: cols[i] });
        });
        inverter(g2, 640, 415, 130, 100);
        text(g2, 705, 490, `${INV.Pac} kW`, { size: 17, anchor: 'middle', color: C.muted });
        line(g2, 770, 415, 880, 415, { color: ACc, w: 3, arrow: true });
        const g3 = F.at(3);
        text(g3, 20, 610, `Regla de los apuntes: P_{inversor} ≥ P_{pico} / 1,25 = ${f(c.p / 1.25, 1)} kW → **${INV.Pac} kW** ✓`, { size: 19, color: C.ink2 });
      },
      steps: [
        'Con tres strings de 7 aprovecharíamos las dos conexiones de la entrada B. Pero ya lo hemos visto: **7 módulos se quedan cortos** en verano.',
        'Tres strings de 8 cumplen en tensión, pero son 15 kWp para 10 kW y, en la entrada B, 27 A donde caben 25: el inversor **recortaría** buena parte del año.',
        'Dos strings de 9, **uno en cada entrada**: 11,25 kWp, todo dentro de la ventana y cada fila de la cubierta con su propio seguidor MPP.',
        'Coincide con la regla de los apuntes: el inversor, al menos la potencia pico entre 1,25.',
      ],
      notes: 'Relación CC/CA habitual: entre 0,9 y 1,3. Por encima de 1 no se desperdicia potencia más que unas pocas horas al año, porque el campo casi nunca da su potencia pico (temperatura, suciedad, ángulo). Con 3 × 8 habría que pasar a un inversor mayor.',
    },
    {
      layout: 'text', title: `Comprobación del reparto 2 × ${N}`,
      html: `
        <table class="grid circ">
          <tr><th>Comprobación</th><th>Cálculo</th><th>Resultado</th><th>Límite del inversor</th><th></th></tr>
          <tr data-step="0"><td>Tensión máxima, V<sub>oc</sub> a −10 °C</td><td>${N} × ${f(VocC, 2)}</td><td><b>${f(N * VocC, 1)} V</b></td><td>≤ ${INV.Vmax} V</td><td class="y">✓</td></tr>
          <tr data-step="1"><td>V<sub>mp</sub> a −10 °C</td><td>${N} × ${f(VmpC, 2)}</td><td><b>${f(N * VmpC, 1)} V</b></td><td>≤ ${INV.mppMax} V</td><td class="y">✓</td></tr>
          <tr data-step="1"><td>V<sub>mp</sub> a 70 °C</td><td>${N} × ${f(VmpH, 2)}</td><td><b>${f(N * VmpH, 1)} V</b></td><td>≥ ${INV.mppMin} V</td><td class="y">✓</td></tr>
          <tr data-step="2"><td>Corriente de cortocircuito por entrada</td><td>1 string</td><td><b>${f(MOD.Isc, 2)} A</b></td><td>≤ ${INV.IscA} A (A) · ${INV.IscB} A (B)</td><td class="y">✓</td></tr>
          <tr data-step="3"><td>Corriente de trabajo por entrada</td><td>1 string</td><td><b>${f(MOD.Imp, 2)} A</b></td><td>${f(INV.IA, 1)} A (A) · ${INV.IB} A (B)</td><td class="m">⚠ en A</td></tr>
          <tr data-step="4"><td>Potencia por entrada</td><td>${N} × ${MOD.P}</td><td><b>5 625 W</b></td><td>≤ 6 000 W (A) · 12 000 W (B)</td><td class="y">✓</td></tr>
          <tr data-step="4"><td>Potencia FV y relación CC/CA</td><td>${N * NSTR} × ${MOD.P}</td><td><b>${f(kWp(N * NSTR), 2)} kWp · ${f(kWp(N * NSTR) / INV.Pac, 2)}</b></td><td>≤ ${INV.Pfv} kWp · 0,9 a 1,3</td><td class="y">✓</td></tr>
        </table>
        <p class="fnote" data-step="3">⚠ La entrada A trabaja hasta 12,5 A y el string puede dar 13,48 A: con más de unos <b>${f(INV.IA / MOD.Imp * 1000, 0)} W/m²</b> el inversor recorta un poco. No es un problema de seguridad (el límite duro es I<sub>sc</sub> ≤ 20 A), es una pequeña pérdida en las horas de más sol.</p>`,
      steps: [
        'La primera es la de seguridad: en el amanecer más frío, el string no llega a **545 V**. Lejos de los 1 000.',
        'La tensión de trabajo queda **dentro de la ventana MPP** todo el año: entre 352 y 468 V.',
        'La corriente de cortocircuito, por debajo del máximo de las dos entradas.',
        'Aquí hay un **aviso**: los módulos grandes de hoy dan más corriente de la que aprovecha la entrada A. Hay que saber leerlo: se pierde algo de producción, no se rompe nada.',
        'Potencias por entrada, potencia total y relación CC/CA, dentro de lo que admite el equipo.',
      ],
      notes: 'Si la entrada A recortara demasiado se podría buscar un módulo de menos corriente o un inversor con más corriente por entrada. Con un 7 % de exceso solo en las horas centrales de los días despejados, la pérdida anual es muy pequeña.',
    },
  ],
};

S.slides.push(...roofSlides);
export default S;
