// 2 · ACS: cómo funciona. Componentes, legionela, mezcla, instantánea o acumulación, retorno
import { C, el, text, box, line, path, circle } from '../lib/svg.js';
import { UPC, RET, tank, pump, valve, tap, hx, pipe, chip } from '../lib/water.js';

const guia = 'Guía técnica IDAE · Agua caliente sanitaria central';

export default {
  n: 2, name: 'ACS: cómo funciona',
  sub: 'Calentar, guardar, repartir y mantener caliente.',
  slides: [
    {
      layout: 'split', title: 'Las cuatro piezas de una instalación de ACS',
      cite: guia + ' · cap. 2 y 4',
      fig(F) {
        const g0 = F.at(0);
        // generador
        box(g0, 10, 300, 190, 150, { stroke: C.hot, sw: 2.6, label: 'Generador', sub: 'caldera · bomba de calor', size: 21, color: C.hot });
        // primario
        const g1 = F.at(1);
        pipe(g1, [[200, 340], [300, 340]], C.hot, { arrow: true });
        pipe(g1, [[300, 420], [200, 420]], C.sens, { arrow: true });
        pump(g1, 250, 420, 14, C.sens, 180);
        hx(g1, 300, 320, 50, 120);
        text(g1, 325, 300, 'intercambiador', { size: 16, anchor: 'middle', color: C.ink2 });
        text(g1, 250, 470, '**primario**', { size: 17, anchor: 'middle', color: C.sens });
        text(g1, 250, 492, '_circuito cerrado_', { size: 15, anchor: 'middle' });
        // depósito
        const g2 = F.at(2);
        tank(g2, 440, 230, 130, 260, { label: 'Depósito', sub: '60 °C' });
        pipe(g2, [[350, 340], [440, 340]], C.hot, { arrow: true });
        pipe(g2, [[440, 430], [350, 430]], C.cold, { arrow: true });
        pump(g2, 396, 430, 13, C.cold, 180);
        pipe(g2, [[505, 600], [505, 490]], C.cold, { arrow: true });
        text(g2, 520, 590, 'agua fría de red', { size: 16, color: C.cold });
        // distribución
        const g3 = F.at(3);
        pipe(g3, [[505, 230], [505, 130], [840, 130]], C.hot);
        [640, 740, 840].forEach(x => { pipe(g3, [[x, 130], [x, 170]], C.hot, { w: 3 }); tap(g3, x, 170, C.ink2); });
        chip(g3, 590, 108, '≥ 50 °C', C.hot, 16);
        text(g3, 690, 96, '**distribución**', { size: 18, color: C.hot });
        // retorno
        const g4 = F.at(4);
        pipe(g4, [[840, 130], [870, 130], [870, 250], [640, 250], [640, 380], [570, 380]], RET, { dash: '10 7', arrow: true });
        pump(g4, 760, 250, 14, RET, 180);
        text(g4, 690, 284, '**retorno**', { size: 18, color: RET });
        text(g4, 690, 306, '_bomba de recirculación_', { size: 15 });
      },
      steps: [
        'Primera pieza, la **producción de calor**: una caldera o, cada vez más, una bomba de calor.',
        'El agua del generador **no es potable**. Por eso calienta el agua de consumo a través de un **intercambiador**: el circuito primario es cerrado y nunca se mezcla.',
        'Segunda, el **depósito**: guarda agua caliente para la punta y permite un generador más pequeño.',
        'Tercera, la **red de distribución**, exclusiva para el ACS, hasta cada punto de consumo.',
        'Y cuarta, el **retorno**: devuelve al depósito el agua de los puntos más lejanos para que la red no se enfríe.',
      ],
    },
    {
      layout: 'split', title: 'La legionela decide las temperaturas',
      cite: 'RD 487/2022 · CTE DB HS 4 · UNE 100030',
      fig(F) {
        const g0 = F.at(0);
        const x = 150, top = 50, bot = 590, T = t => bot - (t - 0) / 80 * (bot - top);
        el(g0, 'rect', { x, y: top, width: 70, height: bot - top, rx: 35, fill: '#fff', stroke: C.ink, 'stroke-width': 2.4 });
        for (let t = 0; t <= 80; t += 10) { line(g0, x - 10, T(t), x, T(t), { color: C.ink2, w: 2 }); text(g0, x - 18, T(t) + 6, t + ' °C', { size: 17, anchor: 'end', color: C.ink2 }); }
        const band = (g, t1, t2, fill) => el(g, 'rect', { x: x + 4, y: T(t2), width: 62, height: T(t1) - T(t2), fill });
        const lab = (g, t, a, b, col) => { line(g, x + 70, T(t), x + 110, T(t), { color: col, w: 2.4 }); text(g, x + 120, T(t) + 2, a, { size: 21, weight: 700, color: col }); if (b) text(g, x + 120, T(t) + 26, b, { size: 16.5, color: C.ink2 }); };
        const g1 = F.at(1);
        band(g1, 25, 45, '#f3c9c0');
        lab(g1, 35, '25 – 45 °C · se multiplica', 'agua templada y estancada: su terreno ideal', C.hot);
        const g2 = F.at(2);
        band(g2, 0, 20, C.coldBg);
        lab(g2, 14, '< 20 °C · latente', 'por eso el agua fría debe seguir fría', C.cold);
        const g3 = F.at(3);
        band(g3, 50, 60, '#f6e2c4');
        lab(g3, 50, '≥ 50 °C · en el grifo más alejado', 'y en el retorno, a la entrada del depósito', C.sens);
        const g4 = F.at(4);
        band(g4, 60, 70, C.greenBg);
        lab(g4, 61, '≥ 60 °C · en el depósito', 'a 60 °C muere en minutos', C.green);
        const g5 = F.at(5);
        lab(g5, 70, '70 °C · la instalación debe poder alcanzarlos', 'para el choque térmico de desinfección', C.ink);
      },
      steps: [
        'La _Legionella_ es una bacteria del agua. Se contagia al **respirar aerosoles**: duchas, grifos, torres de refrigeración.',
        'Entre 25 y 45 °C **se multiplica**. Justo la temperatura a la que nos gusta el agua.',
        'Por debajo de 20 °C no crece. El agua fría debe ir **separada o aislada** de la caliente.',
        'La norma exige al menos **50 °C en el punto más alejado** de la red y en el retorno.',
        'Y **60 °C en la acumulación**. Esta cifra condiciona todo el dimensionado.',
        'Además, la instalación debe poder subir a **70 °C** para desinfectarse.',
      ],
      notes: 'Las instalaciones de ACS con acumulación y circuito de retorno son las de mayor riesgo. Filtro en la entrada, depósitos con boca de limpieza y vaciado, válvulas antirretorno, accesibilidad para toma de muestras.',
    },
    {
      layout: 'split', title: 'Se guarda a 60 °C, se usa a unos 38 °C',
      cite: 'CTE DB HE 4 · Anejo F',
      fig(F) {
        const g0 = F.at(0);
        pipe(g0, [[60, 180], [360, 180], [430, 300]], C.hot, { w: 12 });
        pipe(g0, [[60, 420], [360, 420], [430, 300]], C.cold, { w: 12 });
        chip(g0, 150, 150, '60 °C', C.hot, 20);
        chip(g0, 150, 456, '8 °C', C.cold, 20);
        text(g0, 215, 157, 'del depósito', { size: 18, color: C.hot });
        text(g0, 215, 463, 'de la red', { size: 18, color: C.cold });
        const g1 = F.at(1);
        pipe(g1, [[430, 300], [760, 300]], '#b06aa0', { w: 16 });
        circle(g1, 430, 300, 34, { fill: '#fff', stroke: C.ink, 'stroke-width': 2.6 });
        text(g1, 430, 307, 'M', { size: 24, weight: 700, anchor: 'middle' });
        text(g1, 478, 268, 'válvula termostática', { size: 17, color: C.ink2 });
        chip(g1, 700, 268, '38 °C', '#9a5088', 20);
        text(g1, 756, 275, 'al grifo', { size: 18, color: '#9a5088' });
        text(g1, 560, 340, '_38 °C es un valor típico de uso_\n_(ducha, lavabo): un ejemplo_', { size: 15.5 });
        F.formula(2, 440, 380, 440, 'f_{60} = \\dfrac{38 - 8}{60 - 8} = 0{,}58', [], 110);
        const g2 = F.at(2);
        text(g2, 470, 520, 'de cada litro en el grifo,\n**0,58 l** vienen del depósito\ny **0,42 l** son agua fría', { size: 20, color: C.ink2, lh: 1.35 });
        const g3 = F.at(3);
        box(g3, 40, 520, 380, 96, { stroke: UPC, sw: 2.4 });
        text(g3, 58, 554, '**La demanda se expresa a 60 °C**', { size: 19, color: UPC });
        text(g3, 58, 584, 'los litros cambian con la temperatura;\nla energía, no', { size: 17, color: C.ink2 });
      },
      steps: [
        'Nadie se lava a 60 °C. En el punto de consumo se **mezcla** agua del depósito con agua fría.',
        'Lo hace una **válvula o un grifo termostático**, que además evita quemaduras.',
        'La proporción sale de un balance de energía. Tomando **38 °C** como temperatura de uso (un valor típico de ducha o lavabo, a modo de ejemplo) y agua de red a 8 °C, de cada litro **0,58 l** salen del depósito.',
        'Por eso el HE 4 da la demanda en **litros a 60 °C**: es una forma de hablar de energía, no de volumen de agua en el grifo.',
      ],
    },
    {
      layout: 'split', title: 'Instantánea o con acumulación',
      cite: guia + ' · cap. 2',
      fig(F) {
        const g0 = F.at(0);
        const prof = [0.5, 0.2, 0.2, 0.2, 0.5, 1.5, 3, 5, 6.5, 5, 4, 5, 8.5, 10, 7, 4, 3, 3.5, 5, 7.5, 7, 4, 2, 1];
        const X = h => 70 + h * 32, Y = v => 540 - v * 40, bw = 26;
        line(g0, 60, 540, 860, 540, { color: C.ink, w: 2.2 });
        line(g0, 60, 540, 60, 110, { color: C.ink, w: 2.2, arrow: true });
        text(g0, 68, 104, 'consumo de ACS', { size: 17, color: C.muted });
        [0, 6, 12, 18, 23].forEach(h => text(g0, X(h) + bw / 2, 566, h + ' h', { size: 16, anchor: 'middle', color: C.ink2 }));
        prof.forEach((v, h) => el(g0, 'rect', { x: X(h), y: Y(v), width: bw, height: v * 40, fill: C.vapBg, stroke: C.vap, 'stroke-width': 1.2 }));
        const g1 = F.at(1);
        line(g1, 60, Y(10), 850, Y(10), { color: C.hot, w: 3.4 });
        text(g1, 70, Y(10) - 12, '**instantánea**: potencia = la punta', { size: 20, color: C.hot });
        const g2 = F.at(2);
        const pm = 4.2;
        line(g2, 60, Y(pm), 850, Y(pm), { color: UPC, w: 3.4 });
        const g3 = F.at(3);
        prof.forEach((v, h) => { if (v > pm) el(g3, 'rect', { x: X(h), y: Y(v), width: bw, height: (v - pm) * 40, fill: '#f0b9a8', stroke: C.hot, 'stroke-width': 1.2 }); });
        text(g3, X(15) + 34, Y(7.6), '← lo pone\n    el **depósito**', { size: 19, color: C.hot });
        const g4 = F.at(4);
        prof.forEach((v, h) => { if (v < pm) el(g4, 'rect', { x: X(h), y: Y(pm), width: bw, height: (pm - v) * 40, fill: C.greenBg, stroke: C.green, 'stroke-width': 1.2, opacity: 0.8 }); });
        const lab = (g, x, y, w, str, col) => { el(g, 'rect', { x: x - 8, y: y - 24, width: w, height: 34, rx: 6, fill: '#fff', opacity: 0.92 }); text(g, x, y, str, { size: 20, color: col }); };
        lab(F.at(2, 'top'), 78, Y(pm) - 14, 400, '**con acumulación**: potencia mucho menor', UPC);
        lab(F.at(4, 'top'), 78, Y(1.9), 196, 'aquí se **recarga**', C.green);
      },
      steps: [
        'El consumo de ACS no es constante: tiene **puntas** cortas y muchas horas de valle.',
        '**Producción instantánea**: se calienta el agua en el momento en que se pide. La potencia tiene que cubrir la punta más alta del año.',
        '**Con acumulación**: la potencia puede ser mucho menor…',
        '…porque lo que falta en la punta **lo aporta el depósito**, que ya estaba caliente.',
        'Y en las horas de valle el generador **recarga** el depósito. Más volumen, menos potencia: ese es el equilibrio que hay que elegir.',
      ],
    },
    {
      layout: 'text', title: 'Cómo se calienta el depósito',
      cite: guia + ' · cap. 4.1 y 4.2',
      html: `
        <div class="cols" style="grid-template-columns:1fr 1fr 1fr; gap:26px">
          <div class="card"><h4>Interacumulador</h4><p>El intercambiador es un <b>serpentín</b> dentro del depósito.</p><p class="muted">Sencillo y compacto. Intercambia poco: recuperación lenta. Hasta unos 1 000 l.</p></div>
          <div class="card" data-step="1"><h4>Depósito + placas</h4><p>Un <b>intercambiador de placas</b> exterior y una bomba que carga el depósito.</p><p class="muted">El más usado en instalaciones medianas y grandes: mucha potencia en poco espacio y fácil de limpiar.</p></div>
          <div class="card" data-step="2"><h4>Doble pared</h4><p>Un depósito dentro de otro (<i>tank in tank</i>): el primario rodea al ACS.</p><p class="muted">Poca capacidad, hasta unos 750 l.</p></div>
        </div>
        <p class="fnote" data-step="3"><b>Todo depósito lleva:</b> entrada de agua fría por abajo con deflector, salida de ACS por arriba, vaciado en el punto más bajo, boca de limpieza, válvula de seguridad y sondas de temperatura.</p>`,
      steps: [
        'El más simple es el **interacumulador**: depósito y serpentín en una pieza.',
        'En cuanto la instalación crece, se separan: **depósito por un lado, placas por otro**.',
        'El de **doble pared** queda para volúmenes pequeños.',
        'Sea cual sea, el depósito tiene que poder **vaciarse y limpiarse**: es donde la legionela encuentra sitio.',
      ],
    },
    {
      layout: 'wide', title: 'El retorno: agua caliente al instante en el último grifo',
      cite: 'CTE DB HS 4 · apartados 2.3 y 4.4',
      fig(F) {
        const draw = (g, x0, withRet) => {
          tank(g, x0, 130, 96, 170, { label: 'ACS', sub: '60 °C', size: 18 });
          pipe(g, [[x0 + 48, 130], [x0 + 48, 90], [x0 + 620, 90]], C.hot);
          [200, 340, 480, 620].forEach(dx => { pipe(g, [[x0 + dx, 90], [x0 + dx, 124]], C.hot, { w: 3 }); tap(g, x0 + dx, 124, C.ink2, 0.9); });
          if (withRet) {
            pipe(g, [[x0 + 620, 90], [x0 + 650, 90], [x0 + 650, 250], [x0 + 96, 250]], RET, { dash: '10 7', arrow: true });
            pump(g, x0 + 380, 250, 15, RET, 180);
          }
        };
        const g0 = F.at(0);
        draw(g0, 30, false);
        text(g0, 30, 50, '**Sin retorno**', { size: 23, color: C.ink });
        const g1 = F.at(1);
        pipe(g1, [[330, 90], [650, 90]], C.vap, { w: 6 });
        text(g1, 400, 180, 'el agua parada se enfría:\n**espera, agua tirada**\ny tramos tibios', { size: 20, color: C.ink2, lh: 1.3 });
        const g2 = F.at(2);
        draw(g2, 790, true);
        text(g2, 790, 50, '**Con retorno**', { size: 23, color: UPC });
        chip(g2, 1350, 64, '≥ 50 °C', C.hot, 16);
        const g3 = F.at(3);
        F.table(3, 40, 320, ['Regla del HS 4', 'Valor'], [
          ['Retorno obligatorio si la tubería de ida mide', '**≥ 15 m**'],
          ['Caída de temperatura hasta el último grifo', '**≤ 3 °C**'],
          ['Caudal mínimo por columna', '**250 l/h**'],
          ['Caudal total de recirculación', '**≥ 10 %** del de ida'],
          ['Diámetro interior mínimo', '**16 mm**'],
        ], 760, 35);
        const g4 = F.at(4);
        box(g4, 880, 370, 580, 120, { stroke: RET, sw: 2.4 });
        text(g4, 900, 408, '**Circula las 24 horas**', { size: 21, color: RET });
        text(g4, 900, 440, 'las tuberías pierden calor todo el día:\naislar bien el anillo no es opcional', { size: 18, color: C.ink2 });
      },
      steps: [
        'Sin retorno, el agua que queda en la tubería **se enfría** entre un uso y el siguiente.',
        'El usuario abre el grifo y espera. Se tira agua, y los tramos tibios son **terreno de legionela**.',
        'Con retorno, una bomba hace **circular el agua continuamente** y toda la red está por encima de 50 °C.',
        'El HS 4 lo exige cuando la ida supera **15 m**, y da las reglas para dimensionarlo.',
        'A cambio, el anillo pierde calor **todo el día**. Veremos que no es poca energía.',
      ],
    },
  ],
};
