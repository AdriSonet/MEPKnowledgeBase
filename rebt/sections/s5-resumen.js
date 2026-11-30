// 5 · Resumen: los tres casos lado a lado
export default {
  n: 5, name: 'Resumen',
  sub: 'Los seis pasos, aplicados a los tres casos.',
  slides: [
    {
      layout: 'text', title: 'Los tres casos, lado a lado',
      html: `
        <table class="grid itc">
          <tr><th></th><th>Vivienda</th><th>Local comercial</th><th>Aparcamiento</th></tr>
          <tr><td><b>Clasificación</b></td><td>vivienda, electrificación básica</td><td>pública concurrencia (145 personas)</td><td>pública concurrencia (&gt; 5 plazas), no clasificado por ventilación</td></tr>
          <tr><td><b>Previsión</b></td><td>5 750 W (mín. por vivienda)</td><td>15 160 W (real &gt; 12 000 W mínimo)</td><td>21 600 W (20 W/m²) + recarga 10 % plazas</td></tr>
          <tr><td><b>Suministro · IGA</b></td><td>230 V · 2P 25 A</td><td>400 V · 4P 25 A</td><td>400 V · 4P 32 A</td></tr>
          <tr><td><b>Diferenciales</b></td><td>1 × 40 A 30 mA (≤ 5 circuitos)</td><td>3 × 2P + 1 × 4P, 30 mA</td><td>2 × 30 mA + 1 × 300 mA</td></tr>
          <tr><td><b>Circuitos</b></td><td>C1 a C5</td><td>3 líneas sala + escaparate, rótulo, aux., emergencia, tomas, clima</td><td>3 líneas + emergencia, fuerza, 2 extractores, recarga aparte</td></tr>
          <tr><td><b>Caída de tensión</b></td><td>3 % con In del PIA</td><td>3 % alumbrado · 5 % resto</td><td>3 % · 5 % · recarga 5 %</td></tr>
          <tr><td><b>Lo especial</b></td><td>volúmenes del baño</td><td>regla del tercio, emergencia, cables AS</td><td>motores 125 %, humos (AS+), puntos de recarga</td></tr>
        </table>`,
      steps: [
        'El método no cambia: **clasificar, prever, cuadro, circuitos, secciones, unifilar**. Lo que cambia es qué ITC manda en cada paso.',
      ],
    },
    {
      layout: 'text', title: 'Antes de dar por bueno un circuito',
      html: `
        <div class="checks">
          <div class="chk" data-step="0"><b>1</b><span>¿Está en el <b>circuito correcto</b> y no supera su número máximo de puntos?</span></div>
          <div class="chk" data-step="1"><b>2</b><span>¿Su PIA cumple <b>I<sub>b</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub></b> con el método de instalación real?</span></div>
          <div class="chk" data-step="2"><b>3</b><span>¿La <b>caída de tensión</b> hasta el punto más alejado está dentro del límite?</span></div>
          <div class="chk" data-step="3"><b>4</b><span>¿Está bajo un <b>diferencial</b> adecuado, con conductor de protección hasta cada punto?</span></div>
          <div class="chk" data-step="4"><b>5</b><span>¿Cumple lo especial del local: <b>volúmenes, tercio, emergencia, cables AS, recarga</b>?</span></div>
        </div>`,
      steps: [
        'Cinco preguntas para cada circuito. Si las cinco tienen respuesta, el unifilar está listo.',
        'La regla de oro: **el automático protege al cable**.',
        'Y la caída de tensión se mide **hasta el punto más alejado**, no hasta el medio del circuito.',
        'En viviendas, un diferencial de 30 mA **cada cinco circuitos**.',
        'Y lo particular de cada uso, que es lo que la ITC específica añade.',
      ],
    },
  ],
};
