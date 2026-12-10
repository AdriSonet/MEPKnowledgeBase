// 0 · Portada y mapa de la clase: tres redes de agua en el mismo edificio
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, FIRE, WASTE, RAIN, pipe, sprinkler, bie, flame } from '../lib/drain.js';
import { tank, pump } from '../lib/water.js';

// sección esquemática de un edificio de tres plantas con sótano; devuelve las cotas
export function section(g, x0 = 330, w = 760) {
  const roof = 110, fl = [110, 230, 350, 470], base = 545;
  el(g, 'rect', { x: x0, y: roof, width: w, height: 470 - roof, fill: '#fff', stroke: C.ink, 'stroke-width': 2.6 });
  el(g, 'rect', { x: x0, y: 470, width: w, height: base - 470, fill: '#f3f1ec', stroke: C.ink, 'stroke-width': 2 });
  fl.slice(1, 3).forEach(y => line(g, x0, y, x0 + w, y, { color: C.ink, w: 2 }));
  line(g, 40, 470, x0, 470, { color: C.ink2, w: 2 });
  line(g, x0 + w, 470, 1460, 470, { color: C.ink2, w: 2 });
  return { roof, fl, base, x0, w };
}

export default {
  n: 0, name: 'Introducción',
  slides: [
    {
      layout: 'title',
      title: 'Protección contra incendios<br>y saneamiento',
      sub: 'El agua que protege el edificio y el agua que sale de él: qué exigen las normas, cómo funciona cada red y cómo se dimensiona.',
      html: '→ avanza una idea cada vez · S notas del ponente · O vista general · F pantalla completa · L idioma',
    },
    {
      layout: 'wide', title: 'Tres redes de agua en el mismo edificio',
      cite: 'CTE DB HS 4 · DB SI 4 · DB HS 5',
      fig(F) {
        const g0 = F.at(0);
        const S = section(g0);
        text(g0, 60, 500, 'calle', { size: 18, color: C.muted });
        // agua de consumo (la clase anterior)
        pipe(g0, [[60, 512], [S.x0 + 60, 512], [S.x0 + 60, 140]], C.cold, { w: 4 });
        [140, 260, 380].forEach(y => pipe(g0, [[S.x0 + 60, y + 20], [S.x0 + 150, y + 20]], C.cold, { w: 3 }));
        text(g0, S.x0 + 74, 135, '**consumo** · AFS y ACS', { size: 18, color: C.cold });
        text(g0, 60, 535, 'red de abastecimiento', { size: 15, color: C.muted });
        // PCI
        const g1 = F.at(1);
        tank(g1, S.x0 + 250, 478, 80, 58, { label: 'reserva', size: 15 });
        pump(g1, S.x0 + 370, 516, 14, FIRE);
        pipe(g1, [[S.x0 + 330, 516], [S.x0 + 356, 516]], FIRE, { w: 4 });
        pipe(g1, [[S.x0 + 384, 516], [S.x0 + 420, 516], [S.x0 + 420, 140], [S.x0 + 640, 140]], FIRE, { w: 4 });
        [140, 260, 380].forEach(y => { bie(g1, S.x0 + 432, y + 28, 0.55); });
        [S.x0 + 520, S.x0 + 600].forEach(x => { pipe(g1, [[x, 140], [x, 150]], FIRE, { w: 3 }); sprinkler(g1, x, 158, 0.8); });
        text(g1, S.x0 + 405, 180, '**PCI**\nsiempre llena,\ncasi nunca se usa', { size: 17, color: FIRE, anchor: 'end' });
        // residuales
        const g2 = F.at(2);
        const sx = S.x0 + 640;
        pipe(g2, [[sx, 96], [sx, 520], [sx + 20, 532], [1460, 532]], WASTE, { w: 6 });
        [215, 335, 455].forEach(y => pipe(g2, [[sx - 70, y - 22], [sx - 30, y - 22], [sx, y - 8]], WASTE, { w: 4 }));
        text(g2, sx + 12, 300, '**residuales**', { size: 16, color: WASTE });
        text(g2, 1300, 556, 'alcantarillado', { size: 15, color: C.muted });
        line(g2, sx, 96, sx, 80, { color: C.green, w: 3, arrow: true });
        text(g2, sx + 12, 84, 'ventilación', { size: 15, color: C.green });
        // pluviales
        const g3 = F.at(3);
        for (let i = 0; i < 9; i++) line(g3, S.x0 + 40 + i * 70, 40 + (i % 3) * 12, S.x0 + 30 + i * 70, 64 + (i % 3) * 12, { color: RAIN, w: 2.4, opacity: 0.7 });
        pipe(g3, [[S.x0 + S.w - 20, 110], [S.x0 + S.w - 20, 500], [1460, 500]], RAIN, { w: 5 });
        text(g3, S.x0 + S.w + 10, 210, '**pluviales**', { size: 18, color: RAIN });
        // la diferencia: presión frente a gravedad
        const g4 = F.at(4);
        box(g4, 40, 70, 250, 150, { stroke: UPC, sw: 2.4 });
        text(g4, 60, 108, '**Con presión**', { size: 20, color: UPC });
        text(g4, 60, 138, 'consumo y PCI:\ntubos llenos, se\ndimensionan por v y p', { size: 16, color: C.ink2 });
        box(g4, 40, 240, 250, 150, { stroke: WASTE, sw: 2.4 });
        text(g4, 60, 278, '**Por gravedad**', { size: 20, color: WASTE });
        text(g4, 60, 308, 'saneamiento:\ntubos medio vacíos,\nagua **y aire**', { size: 16, color: C.ink2 });
      },
      steps: [
        'La semana pasada: la red de **consumo**, agua fría y caliente, que entra con la presión de la calle.',
        'La red de **protección contra incendios** es otra red: siempre llena y a punto, con su reserva y sus bombas, y casi nunca se usa.',
        'Por la tercera el agua **sale**: los aparatos vierten a las bajantes, que bajan **por gravedad** hasta la alcantarilla.',
        'Y la lluvia de la cubierta tiene su propio camino: las **pluviales**.',
        'La gran diferencia: las dos primeras van **a presión**; el saneamiento, **por gravedad**, con los tubos medio llenos de agua y medio de aire.',
      ],
    },
    {
      layout: 'text', title: 'Hoy, para cada red, tres preguntas',
      html: `
        <div class="cols" style="--n:3; margin-top:6px">
          <div class="card" data-step="0"><h4>1 · ¿Qué exige la norma?</h4><p>Qué instalaciones hacen falta según el uso y el tamaño del edificio.</p></div>
          <div class="card" data-step="1"><h4>2 · ¿Cómo funciona?</h4><p>Las piezas, el recorrido del agua y lo que puede salir mal.</p></div>
          <div class="card" data-step="2"><h4>3 · ¿Cómo se dimensiona?</h4><p>Caudal, reserva de agua y diámetros, con los números de la terminal.</p></div>
        </div>
        <div class="cols" style="--n:2; margin-top:34px" data-step="3">
          <div class="card hot"><h4>Protección contra incendios</h4><p>CTE <b>DB SI 4</b> · <b>RIPCI</b> (RD 513/2017) · UNE-EN 12845 (rociadores) · UNE 23007-14 (detección)</p></div>
          <div class="card" style="border-color:#7a5a3a"><h4>Saneamiento</h4><p>CTE <b>DB HS 5</b> · UNE-EN 12056 (evacuación por gravedad) · UNE-EN 752 (exterior)</p></div>
        </div>`,
      steps: [
        'Primero, **qué pide la norma**: no todos los edificios necesitan lo mismo.',
        'Después, **cómo funciona**: si se entiende la física, las reglas dejan de parecer arbitrarias.',
        'Y por último, **cómo se dimensiona**, aplicado a la terminal del Practicum.',
        'Estas son las normas de referencia. Las tablas de hoy salen de ellas.',
      ],
    },
  ],
};
