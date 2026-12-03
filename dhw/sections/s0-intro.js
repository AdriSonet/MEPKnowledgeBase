// 0 · Portada, el recorrido del agua, el método y el caso
import { C, el, text, box, line, path } from '../lib/svg.js';
import { UPC, RET } from '../lib/water.js';

// planta esquemática de la terminal del Practicum (85 × 42 m), a escala s px/m con origen (x0, y0)
export function plan(g, x0, y0, s, { labels = true, hi = true } = {}) {
  const R = (x, y, w, h, fill, stroke = C.soft, sw = 1.2) => el(g, 'rect', { x: x0 + x * s, y: y0 + y * s, width: w * s, height: h * s, fill, stroke, 'stroke-width': sw });
  R(0, 0, 85, 42, '#fff', C.ink, 2.4);
  R(0, 0, 55, 10, '#f3d3d0');            // embarque (contacto)
  R(65, 0, 20, 5, '#f8e3e3');            // embarque (remoto)
  R(75, 5, 10, 9, '#f8e3e3');
  R(0, 14, 55, 16, '#cfdcf0');           // recogida de equipajes
  R(0, 30, 27, 4, '#f6f0b8');            // zona comercial
  R(17, 36, 14, 5, '#dcebc9');           // alquiler de coches
  const caf = hi ? '#e9c8ee' : '#f1e3f3', ban = hi ? '#f2c9a5' : '#f6e3d2';
  R(0, 10, 20, 4, caf, hi ? '#8a5a9e' : C.soft, hi ? 2.4 : 1.2);      // cafetería 1
  R(65, 22, 20, 10, caf, hi ? '#8a5a9e' : C.soft, hi ? 2.4 : 1.2);    // cafetería 2
  R(65, 4, 10, 10, ban, hi ? RET : C.soft, hi ? 2.4 : 1.2);           // baños 1
  R(55, 22, 10, 10, ban, hi ? RET : C.soft, hi ? 2.4 : 1.2);          // baños 2
  if (labels) {
    const T = (x, y, str, o = {}) => text(g, x0 + x * s, y0 + y * s, str, { size: 16, anchor: 'middle', color: C.ink2, ...o });
    T(27, 5.8, 'sala de embarque');
    T(27, 22.8, 'recogida de equipajes');
    T(13, 32.8, 'zona comercial', { size: 14 });
  }
}

export default {
  n: 0, name: 'Introducción',
  slides: [
    {
      layout: 'title',
      title: 'Agua fría y<br>agua caliente sanitaria',
      sub: 'Cómo se diseña y se dimensiona la instalación de agua de un edificio: del contador al grifo, y del generador de calor al depósito de ACS.',
      html: '→ avanza una idea cada vez · S notas del ponente · O vista general · F pantalla completa · L idioma',
    },
    {
      layout: 'wide', title: 'Del contador al grifo: dos redes que nacen de la misma acometida',
      cite: 'CTE DB HS 4 · Suministro de agua',
      fig(F) {
        const w = 190, h = 110, gap = 44, y = 70, x0 = 20;
        const X = i => x0 + i * (w + gap);
        const cold = [['Red pública', 'compañía'], ['Acometida', 'llave de registro'], ['Contador', 'filtro · antirretorno'], ['Presión', 'depósito y grupo, si hace falta'], ['Distribución', 'montantes y derivaciones'], ['Aparatos', 'grifos, cisternas…']];
        cold.forEach(([a, b], i) => {
          const g = F.at(i < 3 ? 0 : 1), x = X(i);
          box(g, x, y, w, h, { stroke: C.cold, sw: 2.6 });
          text(g, x + w / 2, y + 48, a, { size: 25, weight: 700, anchor: 'middle', color: C.cold });
          text(g, x + w / 2, y + 80, b, { size: 16, anchor: 'middle', color: C.muted });
          if (i) line(g, x - gap + 5, y + h / 2, x - 7, y + h / 2, { color: C.cold, w: 3.4, arrow: true });
        });
        text(F.at(0), x0, y - 22, '**AFS** · agua fría sanitaria', { size: 22, color: C.cold });
        // ACS
        const g2 = F.at(2), y2 = 330;
        const hot = [['Producción', 'caldera o bomba de calor'], ['Acumulación', 'depósito a 60 °C'], ['Distribución', 'a 50 °C como mínimo']];
        path(g2, `M${X(3) + w / 2},${y + h} V${y2 + h / 2} H${X(2) + w + 8}`, { color: C.cold, w: 3.4, arrow: true, dash: '9 7' });
        text(g2, X(3) + w / 2 + 14, y + h + 60, 'una derivación exclusiva\nalimenta la producción', { size: 17, color: C.muted });
        hot.forEach(([a, b], i) => {
          const x = X(2 - i) ;
          box(g2, x, y2, w, h, { stroke: C.hot, sw: 2.6 });
          text(g2, x + w / 2, y2 + 48, a, { size: 25, weight: 700, anchor: 'middle', color: C.hot });
          text(g2, x + w / 2, y2 + 80, b, { size: 16, anchor: 'middle', color: C.muted });
        });
        line(g2, X(2) - 7, y2 + h / 2, X(1) + w + 9, y2 + h / 2, { color: C.hot, w: 3.4, arrow: true });
        line(g2, X(1) - 7, y2 + h / 2, X(0) + w + 9, y2 + h / 2, { color: C.hot, w: 3.4, arrow: true });
        text(g2, x0, y2 - 22, '**ACS** · agua caliente sanitaria', { size: 22, color: C.hot });
        const g3 = F.at(3);
        path(g3, `M${X(0) + w / 2},${y2 + h} V${y2 + h + 56} H${X(1) + w / 2} V${y2 + h + 8}`, { color: RET, w: 3.4, arrow: true, dash: '9 7' });
        text(g3, X(0) + w / 2 + 16, y2 + h + 88, '**retorno**: el agua que no se consume vuelve al depósito', { size: 19, color: RET });
        const g4 = F.at(4);
        el(g4, 'rect', { x: X(3) - 10, y: y2 - 4, width: 3 * w + 2 * gap + 20, height: h + 8, rx: 16, fill: '#fff', stroke: UPC, 'stroke-width': 2.4, 'stroke-dasharray': '8 7' });
        text(g4, X(3) + 14, y2 + 34, 'Hoy: **los dos dimensionados**', { size: 24, color: UPC });
        text(g4, X(3) + 14, y2 + 68, 'tuberías → caudal simultáneo, velocidad y presión', { size: 19, color: C.ink2 });
        text(g4, X(3) + 14, y2 + 96, 'producción → demanda, potencia y volumen', { size: 19, color: C.ink2 });
      },
      steps: [
        'El agua llega de la **red pública** por la acometida y se mide en el **contador**: ahí empieza la instalación del edificio.',
        'Si la presión de la red no basta, se añade un **grupo de presión**; después, montantes y derivaciones hasta cada aparato.',
        'Del agua fría sale una derivación exclusiva hacia la **producción de ACS**: se calienta, se acumula y se distribuye por una red propia.',
        'Como los grifos están lejos, un **circuito de retorno** mantiene caliente toda la red.',
        'En esta hora veremos **cómo se dimensionan las dos cosas**: las tuberías y la producción.',
      ],
    },
    {
      layout: 'wide', title: 'El método, en seis pasos',
      fig(F) {
        const st = [
          ['1', 'Aparatos', 'qué hay y qué caudal\npide cada uno · HS 4'], ['2', 'Simultaneidad', 'no todos a la vez:\ncaudal de cálculo'],
          ['3', 'Tuberías', 'diámetro por velocidad,\ncomprobar la presión'], ['4', 'Demanda de ACS', 'litros al día a 60 °C\nHE 4'],
          ['5', 'Producción', 'potencia y volumen\nde acumulación'], ['6', 'Retorno y renovable', 'recirculación · 60–70 %\nde origen renovable'],
        ];
        const w = 224, gap = 28, y = 110;
        st.forEach(([n, a, b], i) => {
          const g = F.at(i), x = 14 + i * (w + gap), col = i < 3 ? C.cold : C.hot;
          box(g, x, y, w, 190, { stroke: col, sw: 2.6 });
          text(g, x + 20, y + 48, n, { size: 32, weight: 700, color: col });
          text(g, x + 20, y + 96, a, { size: i === 5 ? 20 : 24, weight: 700 });
          text(g, x + 20, y + 130, b, { size: 18, color: C.muted });
          if (i) line(g, x - gap + 4, y + 95, x - 6, y + 95, { color: C.soft, w: 3, arrow: true });
        });
        const g = F.at(6);
        el(g, 'rect', { x: 330, y: 372, width: 840, height: 104, rx: 14, fill: UPC });
        text(g, 750, 414, 'El caso: la terminal del Practicum', { size: 28, weight: 700, anchor: 'middle', color: '#fff' });
        text(g, 750, 450, 'ACS para los baños públicos y las cafeterías · Ejercicio 4', { size: 20, anchor: 'middle', color: 'rgba(255,255,255,.88)' });
      },
      steps: [
        { say: 'Primero, **el inventario**: qué aparatos hay y qué caudal mínimo exige el HS 4 para cada uno.' },
        { say: 'Después, la **simultaneidad**: nunca se abren todos los grifos a la vez.' },
        { say: 'Con el caudal de cálculo se eligen los **diámetros** y se comprueba que la **presión** llega al último grifo.' },
        { say: 'Para el agua caliente, lo primero es la **demanda diaria** a 60 °C, que da el HE 4.' },
        { say: 'Con ella se decide la pareja **potencia y volumen de acumulación**: el corazón de la clase.' },
        { say: 'Y se cierra con el **retorno** y con la parte de la energía que debe ser **renovable**.' },
        { say: 'Lo aplicaremos todo a la **terminal** que venís trabajando en el Practicum.' },
      ],
    },
    {
      layout: 'split', title: 'El caso: la terminal del Practicum',
      cite: 'Practicum · Ejercicio 4 (ACS)',
      fig(F) {
        const s = 8.6, x0 = 60, y0 = 60;
        plan(F.at(0), x0, y0, s, { hi: false });
        const g1 = F.at(1);
        plan(g1, x0, y0, s, { hi: true });
        const L = (g, x, y, a, b, col) => { text(g, x0 + x * s, y0 + y * s, a, { size: 17, weight: 700, anchor: 'middle', color: col }); text(g, x0 + x * s, y0 + y * s + 20, b, { size: 15, anchor: 'middle', color: C.ink2 }); };
        L(g1, 70, 8.4, 'baños', '10 × 10 m', '#9a5a14');
        L(g1, 60, 26.4, 'baños', '10 × 10 m', '#9a5a14');
        L(g1, 75, 26.4, 'cafetería', '20 × 10 m', '#6d3f82');
        L(g1, 10, 11.9, 'cafetería · 20 × 4 m', '', '#6d3f82');
        const dim = (g, xa, xb, y, str) => { line(g, x0 + xa * s, y0 + y * s, x0 + xb * s, y0 + y * s, { color: C.muted, w: 1.6, arrow: true, start: true }); text(g, x0 + (xa + xb) / 2 * s, y0 + y * s - 8, str, { size: 16, anchor: 'middle', color: C.muted }); };
        dim(F.at(0), 0, 85, -2.2, '85 m');
        text(F.at(0), x0 + 85 * s + 12, y0 + 21 * s, '42 m', { size: 16, color: C.muted });
        text(F.at(0), x0, y0 + 42 * s + 30, 'Zaragoza · agua de red: 8 °C en enero', { size: 18, color: C.muted });
        F.table(2, 30, 478, ['Uso', 'Superficie', 'Ocupación DB SI 3', 'Personas', 'HE 4 a 60 °C'], [
          ['Baños públicos', '2 × 100 m²', '3 m²/persona', '**67**', '**2 l/pers. · día**'],
          ['Cafeterías', '80 + 200 m²', '1,5 m²/persona', '**187**', '**8 l/pers. · día**'],
        ], 860, 40);
      },
      steps: [
        'Es la misma **terminal de Zaragoza** de los ejercicios de cargas y de climatización: 85 × 42 m en una planta.',
        'El ACS debe servir a los **dos núcleos de baños públicos** y a las **dos cafeterías**. Están en extremos opuestos del edificio.',
        'El enunciado permite usar la **ocupación del DB SI 3** para contar las personas, y el **CTE DB HE 4** da los litros por persona y día a 60 °C: **2 l** en los baños (como oficinas) y **8 l** en las cafeterías (como restaurante).',
      ],
    },
  ],
};
