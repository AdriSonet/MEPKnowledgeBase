// 5 · Resumen: el método con sus resultados y la lista de comprobación
export default {
  n: 5, name: 'Resumen',
  sub: 'Los seis pasos, con los números de la terminal.',
  slides: [
    {
      layout: 'text', title: 'Los seis pasos, con sus números',
      html: `
        <table class="grid itc">
          <tr><th>Paso</th><th>De dónde sale</th><th>En la terminal</th></tr>
          <tr><td><b>1 · Aparatos</b></td><td>HS 4, tabla 2.1</td><td>20 lavabos, 4 fregaderos, 2 lavavajillas: 2,5 l/s de ACS</td></tr>
          <tr><td><b>2 · Simultaneidad</b></td><td>UNE 149201</td><td>0,89 l/s</td></tr>
          <tr><td><b>3 · Tuberías</b></td><td>HS 4: velocidad y presión</td><td>35 × 1 en cobre · 1 bar en el último grifo</td></tr>
          <tr><td><b>4 · Demanda</b></td><td>DB SI 3 y HE 4, Anejo F</td><td>1 630 l/día a 60 °C · 98 kWh/día en enero</td></tr>
          <tr><td><b>5 · Producción</b></td><td>balance de la hora punta</td><td>500 l y 29 kW (frente a 156 kW sin depósito)</td></tr>
          <tr><td><b>6 · Retorno y renovable</b></td><td>HS 4, 4.4 · HE 4</td><td>500 l/h · bomba de calor, 67 % renovable</td></tr>
        </table>`,
      steps: [
        'El método sirve para cualquier edificio: **aparatos, simultaneidad, tuberías, demanda, producción, retorno**. Solo cambian las tablas de entrada.',
      ],
    },
    {
      layout: 'text', title: 'Antes de dar por buena la instalación',
      html: `
        <div class="checks">
          <div class="chk" data-step="0"><b>1</b><span>¿Llega <b>1 bar</b> al grifo más desfavorable y no se pasa de <b>5 bar</b> en ninguno?</span></div>
          <div class="chk" data-step="1"><b>2</b><span>¿El depósito está a <b>60 °C</b> y el retorno vuelve a <b>50 °C</b> o más?</span></div>
          <div class="chk" data-step="2"><b>3</b><span>¿El generador <b>recupera el depósito en unas 2 horas</b>?</span></div>
          <div class="chk" data-step="3"><b>4</b><span>¿Hay <b>retorno</b> en todo tramo de más de 15 m, con su caudal mínimo y bien aislado?</span></div>
          <div class="chk" data-step="4"><b>5</b><span>¿Se cumple el <b>60 o 70 % renovable</b> del HE 4?</span></div>
        </div>`,
      steps: [
        'Cinco preguntas. La primera, del agua fría: **presión** en los dos extremos.',
        'La segunda es la de la **legionela**: las temperaturas no se negocian.',
        'La tercera evita el error típico: un depósito enorme con un generador que **no llega a recalentarlo**.',
        'La cuarta, el **retorno**: obligatorio, dimensionado y aislado.',
        'Y la quinta, la **energía renovable**. Con las cinco contestadas, el Ejercicio 4 está resuelto.',
      ],
    },
  ],
};
