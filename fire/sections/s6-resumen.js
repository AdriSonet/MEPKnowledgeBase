// 6 · Resumen: lista de comprobación y bibliografía
export default {
  n: 6, name: 'Resumen',
  sub: 'Lo que hay que comprobar, y dónde ampliar.',
  slides: [
    {
      layout: 'text', title: 'Antes de dar por buenas las dos redes',
      html: `
        <div class="checks">
          <div class="chk" data-step="0"><b>1</b><span>¿Están todas las instalaciones de la <b>tabla 1.1 del DB SI 4</b> para este uso y tamaño?</span></div>
          <div class="chk" data-step="1"><b>2</b><span>¿Llegan <b>2 BIE a la vez</b>, a su presión mínima, durante <b>1 hora</b>? ¿Y hay reserva para ello?</span></div>
          <div class="chk" data-step="2"><b>3</b><span>¿Cada aparato tiene <b>sifón</b> y cada bajante, <b>ventilación</b> por encima de la cubierta?</span></div>
          <div class="chk" data-step="3"><b>4</b><span>¿Los diámetros salen de <b>sumar UD</b> (o superficie × f) y <b>nunca disminuyen</b> aguas abajo?</span></div>
          <div class="chk" data-step="4"><b>5</b><span>¿Se puede <b>registrar y limpiar</b> todo: arquetas cada 15 m y en cada cambio de dirección?</span></div>
        </div>`,
      steps: [
        'Primero, la **norma**: qué instalaciones le tocan al edificio.',
        'Para la PCI, **caudal, presión y autonomía**.',
        'Para el saneamiento, los dos guardianes: **sifón y ventilación**.',
        'Los diámetros: **sumar** y no bajar nunca.',
        'Y el **mantenimiento**: una red que no se puede limpiar acaba atascada.',
      ],
    },
    {
      layout: 'text', title: 'Bibliografía',
      html: `
        <div class="cols" style="--n:2; font-size:21px; line-height:1.38">
          <div class="card"><h4>Normativa</h4><p>
            CTE <b>DB SI</b> Seguridad en caso de incendio, versión consolidada de 4 de marzo de 2025 · codigotecnico.org<br>
            CTE <b>DB HS</b> Salubridad, sección HS 5 Evacuación de aguas (2022) y su versión comentada · codigotecnico.org<br>
            <b>RIPCI</b>, Real Decreto 513/2017 · boe.es<br>
            UNE-EN 12845 · rociadores automáticos<br>
            UNE 23500 · abastecimiento de agua contra incendios<br>
            UNE 23007-14 · detección y alarma<br>
            UNE-EN 12056-2 y -3 · evacuación por gravedad en edificios</p></div>
          <div class="card"><h4>Para entender los porqués</h4><p>
            Wyly, R. S.; Eaton, H. N. (1961). <i>Capacities of Stacks in Sanitary Drainage Systems for Buildings</i>. NBS Monograph 31 · nvlpubs.nist.gov<br>
            Grondzik, W. T.; Kwok, A. G. <i>Mechanical and Electrical Equipment for Buildings</i>, 13.ª ed. Wiley, 2019 · capítulos de agua, saneamiento y PCI<br>
            CIBSE. <i>Guide G: Public Health and Plumbing Engineering</i><br>
            ASPE. <i>Plumbing Engineering Design Handbook</i>, vol. 2<br>
            NFPA 13. <i>Standard for the Installation of Sprinkler Systems</i>, para comparar con la práctica americana</p></div>
        </div>`,
      steps: ['Las normas dicen **qué y cuánto**; los libros explican **por qué**.'],
    },
  ],
};
