// 0 · Portada, dónde empieza la instalación interior y el método
import { C, el, text, box, line, path } from '../lib/svg.js';
import { UPC } from '../lib/elec.js';

export default {
  n: 0, name: 'Introducción',
  slides: [
    {
      layout: 'title',
      title: 'Distribución interior<br>en baja tensión',
      sub: 'Cómo pasar de las ITC del Reglamento Electrotécnico para Baja Tensión al cuadro y los circuitos de una vivienda, un local y un aparcamiento.',
      html: '→ avanza una idea cada vez · S notas del ponente · O vista general · F pantalla completa · L idioma',
    },
    {
      layout: 'wide', title: 'De la red al enchufe: dónde empieza la instalación interior',
      cite: 'REBT · ITC-BT-12 a 17 (enlace), ITC-BT-19 a 27 (interior)',
      fig(F) {
        const items = [
          ['Red de', 'distribución', 'compañía'], ['CGP', 'caja general', 'ITC-BT-13'], ['LGA', 'línea general', 'ITC-BT-14'],
          ['Contadores', 'centralización', 'ITC-BT-16'], ['DI', 'derivación individual', 'ITC-BT-15'], ['CGMP', 'cuadro general', 'ITC-BT-17'], ['Circuitos', 'interiores', 'ITC-BT-19, 25…'],
        ];
        const w = 180, gap = 30, y = 150, x0 = 18;
        const X = i => x0 + i * (w + gap);
        items.forEach(([a, b, c], i) => {
          const g = F.at(0), x = X(i);
          box(g, x, y, w, 130, { stroke: i >= 5 ? UPC : C.ink2, sw: i >= 5 ? 3 : 2 });
          text(g, x + w / 2, y + 48, a, { size: 27, weight: 700, anchor: 'middle', color: i >= 5 ? UPC : C.ink });
          text(g, x + w / 2, y + 80, b, { size: 19, anchor: 'middle', color: C.ink2 });
          text(g, x + w / 2, y + 108, c, { size: 16, anchor: 'middle', color: C.muted });
          if (i) line(g, x - gap + 4, y + 65, x - 6, y + 65, { color: C.soft, w: 3, arrow: true });
        });
        // llaves
        const brace = (g, i1, i2, yy, col, label, up = false) => {
          const xa = X(i1) + 6, xb = X(i2) + w - 6, d = up ? -1 : 1;
          path(g, `M${xa},${yy} v${12 * d} H${xb} v${-12 * d}`, { color: col, w: 3 });
          text(g, (xa + xb) / 2, yy + (up ? -24 : 46), label, { size: 24, weight: 700, anchor: 'middle', color: col });
        };
        brace(F.at(1), 0, 0, y + 150, C.muted, 'compañía');
        brace(F.at(1), 1, 4, y + 150, C.ink2, 'instalación de enlace');
        brace(F.at(2), 5, 6, y + 150, UPC, 'instalación interior: hoy');
        const g3 = F.at(3);
        el(g3, 'rect', { x: X(5) - 8, y: y - 14, width: 2 * w + gap + 16, height: 158, rx: 18, fill: 'none', stroke: UPC, 'stroke-width': 2, 'stroke-dasharray': '8 7' });
        text(g3, X(5) + w + gap / 2, y - 30, 'empieza en el cuadro, junto a la puerta', { size: 21, anchor: 'middle', color: UPC });
      },
      steps: [
        'La energía llega de la **red de distribución** y pasa por una cadena de piezas, cada una con su ITC.',
        'Hasta el contador y la **derivación individual** es la **instalación de enlace** (ITC-BT-12 a 17).',
        'Desde el **cuadro general de mando y protección** hacia dentro es la **instalación interior**: eso es lo que diseñamos hoy.',
        'Su origen es el cuadro: **todo se calcula desde ahí** hasta el punto de utilización más alejado.',
      ],
    },
    {
      layout: 'wide', title: 'Siempre los mismos seis pasos',
      fig(F) {
        const st = [
          ['1', '¿Qué es?', 'uso del local →\nqué ITC aplican'], ['2', '¿Cuánta potencia?', 'previsión de carga\nITC-BT-10'],
          ['3', 'El cuadro', 'IGA, diferenciales\nITC-BT-17'], ['4', 'Los circuitos', 'cuántos y cuáles\nITC-BT-25, 28, 52'],
          ['5', 'Las secciones', 'intensidad y caída\nde tensión · ITC-BT-19'], ['6', 'El unifilar', 'todo en un\nesquema'],
        ];
        const w = 224, gap = 28, y = 110;
        st.forEach(([n, a, b], i) => {
          const g = F.at(i), x = 14 + i * (w + gap);
          box(g, x, y, w, 190, { stroke: i === 5 ? UPC : C.ink, sw: 2.4 });
          text(g, x + 20, y + 48, n, { size: 32, weight: 700, color: UPC });
          text(g, x + 20, y + 96, a, { size: 25, weight: 700 });
          text(g, x + 20, y + 130, b, { size: 19, color: C.muted });
          if (i) line(F.at(i), x - gap + 4, y + 95, x - 6, y + 95, { color: C.soft, w: 3, arrow: true });
        });
        const g = F.at(6);
        [['vivienda', 'ITC-BT-25, 26, 27'], ['local comercial', 'ITC-BT-28'], ['aparcamiento', 'ITC-BT-28, 29, 52']].forEach(([a, b], i) => {
          const x = 180 + i * 400;
          el(g, 'rect', { x, y: 380, width: 340, height: 100, rx: 14, fill: UPC });
          text(g, x + 170, y + 318, a, { size: 28, weight: 700, anchor: 'middle', color: '#fff' });
          text(g, x + 170, y + 352, b, { size: 19, anchor: 'middle', color: 'rgba(255,255,255,.85)' });
        });
      },
      steps: [
        { say: 'Primero, **qué tipo de local es**: eso decide qué ITC hay que leer.' },
        { say: 'Después, **cuánta potencia** hay que prever: lo fija la ITC-BT-10 con mínimos por vivienda o por m².' },
        { say: 'Con la potencia se elige el **cuadro**: interruptor general, diferenciales y su ubicación.' },
        { say: 'Luego se reparten los receptores en **circuitos**: la ITC de cada uso dice cuántos como mínimo.' },
        { say: 'Cada circuito se dimensiona: **sección** por intensidad admisible y por **caída de tensión**.' },
        { say: 'Y todo se resume en el **esquema unifilar**: el documento que se entrega.' },
        { say: 'Aplicaremos los seis pasos a **tres casos tipo**: una vivienda, un local comercial y un aparcamiento.' },
      ],
    },
    {
      layout: 'text', title: 'Qué ITC leer en cada caso',
      cite: 'REBT, RD 842/2002 y modificaciones',
      html: `
        <table class="grid itc">
          <tr><th>Paso</th><th>Vivienda</th><th>Local comercial</th><th>Aparcamiento</th></tr>
          <tr><td><b>1 · Clasificar</b></td><td>vivienda: ITC-BT-25 y 26</td><td data-step="1">¿pública concurrencia? ITC-BT-28</td><td data-step="2">&gt; 5 plazas: ITC-BT-28 · ¿riesgo? ITC-BT-29</td></tr>
          <tr><td><b>2 · Potencia</b></td><td>5 750 / 9 200 W · ITC-BT-10</td><td data-step="1">100 W/m², mín. 3 450 W</td><td data-step="2">10 o 20 W/m² + recarga VE</td></tr>
          <tr><td><b>3 · Cuadro</b></td><td>ITC-BT-17 · junto a la puerta</td><td data-step="1">ITC-BT-17 y 28 · sin acceso al público</td><td data-step="2">ITC-BT-17, 28 y 52</td></tr>
          <tr><td><b>4 · Circuitos</b></td><td>C1 a C5 (C6 a C13) · ITC-BT-25</td><td data-step="1">por grupos de dependencias · ITC-BT-28</td><td data-step="2">alumbrado, ventilación, recarga · ITC-BT-28, 47, 52</td></tr>
          <tr><td><b>5 · Secciones</b></td><td>tabla 1 ITC-BT-25 · ΔU 3 %</td><td data-step="1">ITC-BT-19 · ΔU 3 % alumbrado, 5 % resto</td><td data-step="2">ITC-BT-19 · recarga ΔU 5 %</td></tr>
          <tr><td><b>Especial</b></td><td>baño: volúmenes ITC-BT-27</td><td data-step="1">alumbrado de emergencia, cables AS</td><td data-step="2">emergencia, cables AS, VE</td></tr>
        </table>`,
      steps: [
        'La **vivienda** es el caso más reglado: la ITC-BT-25 lo da casi todo hecho.',
        'El **local comercial** sigue las reglas generales y, si es de **pública concurrencia**, la ITC-BT-28.',
        'El **aparcamiento** suma tres: pública concurrencia, posible riesgo de incendio y la **recarga del vehículo eléctrico**.',
      ],
    },
  ],
};
