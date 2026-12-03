// Castellano. The prose of chapters.js, by key: <chapter id>.title / .intro, <chapter id>.<step number>.title / .say / .body,
// and the longer texts that the steps compute (move.*, more.*, warn.*, person.fc). The English original is in chapters.js:
// when a text changes there, change it here too. Keep the ids inside the HTML (moveSay, fcComfort) and the {0} placeholders.
export default {
  // ---------------------------------------------------------------- 0 · moist air
  'air.title': `Aire húmedo`,
  'air.intro': `Antes de cualquier equipo: qué lleva el aire y el diagrama que lo muestra.`,
  'air.0.title': `El aire es aire seco con un poco de vapor de agua`,
  'air.0.say': `Un kilogramo de aire seco lleva unos pocos gramos de agua en forma de vapor. Ese número, en gramos por kilogramo, es la humedad específica.`,
  'air.0.body': `<p>El aire caliente admite más vapor que el aire frío. La humedad relativa dice lo lleno que está: el vapor que tiene, comparado con el máximo que podría contener a esa temperatura.</p><p>En el diagrama, la temperatura va en horizontal y la humedad específica en vertical. La curva gruesa es el aire lleno, al 100 %. Arrastra el punto a cualquier lugar por debajo de ella, o usa los deslizadores; el diagrama crece cuando el aire necesita más sitio.</p>`,
  'air.1.title': `El punto de rocío: enfriar el aire hasta que se llena`,
  'air.1.say': `Enfriar no quita agua. Encoge el sitio que tiene el agua. A cierta temperatura, los mismos gramos llenan el aire por completo: esa temperatura es el punto de rocío.`,
  'air.1.body': `<p>Todo lo que esté más frío que el punto de rocío se moja, porque el aire que lo toca no puede conservar todo su vapor. La parte que ya no cabe se vuelve líquida sobre la superficie. Es el vaso de agua fría en verano, una ventana en invierno y las aletas de una batería de frío.</p><p>En el diagrama: ve hacia la izquierda desde el punto hasta la curva y luego sigue la curva hacia abajo hasta la temperatura de la superficie. La altura que se pierde es el agua que condensa.</p>`,
  'air.2.title': `La temperatura húmeda: enfriar el aire con su propia agua`,
  'air.2.say': `La otra temperatura escondida en la humedad. Si se evapora agua en el aire, este se enfría, hasta que se llena. La temperatura que alcanza es la temperatura húmeda.`,
  'air.2.body': `<p>En el diagrama, sigue la línea inclinada desde el punto hacia arriba hasta la curva. Cuanto más seco está el aire, más por debajo de la temperatura seca queda la húmeda, y más puede enfriarlo una superficie mojada o un panel húmedo. El aire que ya está lleno tiene las tres temperaturas iguales.</p>`,
  'air.3.title': `La entalpía suma las dos clases de calor`,
  'air.3.say': `El calor sensible es la parte que se lee en un termómetro. El calor latente es la parte que se gastó en evaporar el agua. La entalpía es su suma, y es el número con el que se cuentan las cargas y las baterías.`,
  'air.3.body': `<p>Se cuenta por kilogramo de aire seco, desde cero para el aire seco a 0 °C. Las líneas inclinadas de puntos del diagrama unen los estados con la misma entalpía.</p><p>Todo lo que una batería o un recuperador le hace al aire es un cambio de entalpía: el caudal de aire por la diferencia es la potencia. Moverse de lado en el diagrama es sensible; moverse hacia arriba o hacia abajo es latente; el total son los dos.</p>`,

  // ---------------------------------------------------------------- 1 · six moves
  'moves.title': `Seis movimientos en el diagrama`,
  'moves.intro': `Cada equipo mueve el aire en una de unas pocas direcciones.`,
  'moves.0.title': `Cada proceso es una dirección`,
  'moves.0.say': `Elige un proceso y mira hacia dónde va el punto.`,
  'moves.0.body': `<p id="moveSay"></p><p>El balance bajo el dibujo separa el cambio en sensible, latente y total, para un kilogramo de aire por segundo.</p>`,
  'move.heat': `Recto hacia la derecha. No se añade ni se quita agua, así que la humedad específica se mantiene; la humedad relativa baja porque el aire caliente podría contener más.`,
  'move.cool': `Recto hacia la izquierda. Mientras nada de lo que toca el aire esté más frío que su punto de rocío, solo pierde calor sensible.`,
  'move.wet': `Hacia abajo y a la izquierda. El aire se enfría y parte de su vapor condensa sobre la superficie fría: el calor sensible y el latente salen juntos.`,
  'move.evap': `Hacia arriba y a la izquierda, a lo largo de una línea de temperatura húmeda. El propio aire aporta el calor que evapora el agua: se enfría, se humedece y su entalpía apenas cambia.`,
  'move.steam': `Casi recto hacia arriba. El vapor llega ya evaporado, así que el aire gana humedad y calor latente sin apenas cambiar de temperatura.`,
  'move.mix': `La mezcla queda sobre la recta que une los dos aires, más cerca de aquel del que hay más.`,

  // ---------------------------------------------------------------- 2 · a coil, close up
  'close.title': `Una batería, de cerca`,
  'close.intro': `Agua dentro de tubos de cobre, finas aletas de aluminio encajadas a presión sobre ellos, y aire entre las aletas.`,
  'close.0.title': `El calor atraviesa cuatro capas hasta llegar al agua`,
  'close.0.say': `Del aire a las aletas, por las aletas hasta el tubo, a través del cobre y hasta el agua. Cada capa retiene una parte de la diferencia de temperatura.`,
  'close.0.body': `<p>El cobre apenas es un obstáculo. El aire sí: transporta mal el calor, así que la película de aire se lleva la mayor parte del salto. Por eso la superficie de una batería de agua fría está mucho más cerca de la temperatura del agua que de la del aire.</p><p>La temperatura de esa superficie decide todo lo que viene después. Compárala con el punto de rocío del aire.</p>`,
  'close.1.title': `La superficie es la palanca`,
  'close.1.say': `Como el lado del aire es el cuello de botella, una batería es sobre todo una forma de meter mucha superficie en la corriente de aire: más filas de tubos, aletas más juntas.`,
  'close.1.body': `<p>Añade filas y el aire sale más frío y más seco. Haz pasar más aire por la misma batería y cada kilogramo está menos tiempo dentro: la batería hace más en total, pero el aire sale más caliente.</p>`,

  // ---------------------------------------------------------------- 3 · hot water coil
  'hot.title': `Batería de agua caliente`,
  'hot.intro': `El caso más sencillo: solo cambia la temperatura.`,
  'hot.0.title': `Calentar solo mueve el aire hacia la derecha`,
  'hot.0.say': `Agua caliente en los tubos, aire de invierno entre las aletas. El aire sale más caliente y con exactamente el agua con la que entró.`,
  'hot.0.body': `<p>En el diagrama el proceso es una línea horizontal. La humedad relativa baja mucho, porque el aire más caliente podría contener mucha más: por eso los locales calefactados se notan secos en invierno aunque no se haya quitado agua.</p><p>Toda la potencia es sensible. El agua cede lo que el aire gana.</p>`,

  // ---------------------------------------------------------------- 4 · cold coil, dry
  'dry.title': `Batería de frío, seca`,
  'dry.intro': `Agua fría, pero no tanto como para mojar la superficie.`,
  'dry.0.title': `Por encima del punto de rocío, una batería de frío solo enfría`,
  'dry.0.say': `Empieza con agua a 16 °C: toda la superficie se mantiene más caliente que el punto de rocío del aire de la sala. El aire se enfría y conserva toda su agua.`,
  'dry.0.body': `<p>El proceso vuelve a ser horizontal, ahora hacia la izquierda. La humedad relativa sube: el mismo vapor en un aire más frío.</p><p>Mira el perfil bajo la batería: la línea de la superficie nunca baja de la línea discontinua del punto de rocío. Baja la temperatura del agua y fíjate en el momento en que lo hace.</p>`,

  // ---------------------------------------------------------------- 5 · cold coil, wet
  'wet.title': `Batería de frío, mojada`,
  'wet.intro': `Agua más fría, y la batería empieza a hacer dos trabajos a la vez.`,
  'wet.0.title': `Por debajo del punto de rocío la superficie se moja`,
  'wet.0.say': `Con agua a 7 °C las aletas están más frías que el punto de rocío. El vapor que las toca condensa, escurre por las aletas y gotea a la bandeja.`,
  'wet.0.body': `<p>Tres cosas deciden cuánto: lo fría que está el agua, lo bien que el cobre y las aletas llevan ese frío hasta la superficie, y cuánta superficie toca el aire.</p><p>Las primeras filas que encuentra el aire son las más calientes, porque el agua circula a contracorriente del aire y llega allí la última. La condensación empieza donde la línea de la superficie cruza por debajo de la del punto de rocío.</p>`,
  'wet.1.title': `Cuántos gramos de agua`,
  'wet.1.say': `Cada kilogramo de aire deja unos gramos de agua en la batería. Multiplicado por el caudal de aire, son litros por hora que se van por el desagüe.`,
  'wet.1.body': `<p>Cada gramo que condensa devuelve su calor de evaporación, unos 2,5 kJ, y el agua fría tiene que llevárselo. Esa es la parte latente de la carga: no enfría nada, solo seca. La batería paga las dos partes; el total es lo que se lleva el agua fría.</p>`,
  'wet.2.title': `Sensible, latente y total`,
  'wet.2.say': `El total es la entalpía que pierde el aire. La parte sensible es la bajada de temperatura; la parte latente es el agua.`,
  'wet.2.body': `<p>Su cociente, sensible entre total, es el factor de calor sensible de la batería. Un local tiene el suyo propio, fijado por sus cargas. Si la batería seca más o menos de lo que el local necesita, la humedad del local se desplaza hasta que coinciden.</p><p>La recta que va de la entrada a la salida, prolongada, corta la curva de saturación en el punto de rocío del aparato: la temperatura de una superficie ideal que hiciera el mismo trabajo. La fracción de aire que se comporta como si no la hubiera tocado es el factor de bypass.</p>`,

  // ---------------------------------------------------------------- 6 · the fan coil in the room
  'fancoil.title': `El fancoil en la sala`,
  'fancoil.intro': `La misma batería, ahora en un circuito con la sala y sus ocupantes.`,
  'fancoil.0.title': `La sala se estabiliza donde la batería y las cargas coinciden`,
  'fancoil.0.say': `El fancoil toma aire de la sala, lo enfría y lo seca, y lo devuelve. Una válvula estrangula el agua para mantener la temperatura. Nada controla la humedad: acaba allí donde el agua retirada iguala a la que desprenden las personas.`,
  'fancoil.0.body': `<p>Las cargas son las de la sala simulada en su punta de verano. Añade personas y suben tanto el calor como el vapor; la válvula abre, la batería se enfría más y condensa más.</p><p>En el diagrama, la batería lleva el aire del punto de la sala al punto de impulsión, y las cargas lo devuelven por la línea discontinua.</p>`,
  'fancoil.1.title': `Agua más templada pide una batería mayor, y deja una sala más húmeda`,
  'fancoil.1.say': `Las enfriadoras y las bombas de calor rinden mejor cuanto más templada es el agua que producen. Una batería con más filas y más aire puede con la misma carga sensible con agua a 14 °C, pero su superficie apenas baja del punto de rocío.`,
  'fancoil.1.body': `<p>Alterna entre las dos. La misma sala, las mismas personas, la misma temperatura en el termostato; la diferencia es el agua que queda en el aire. Los sistemas que enfrían con agua templada necesitan algo más para ocuparse de la humedad, normalmente la unidad de tratamiento de aire que aporta el aire exterior.</p>`,

  // ---------------------------------------------------------------- 7 · what the person feels
  'person.title': `Lo que siente la persona`,
  'person.intro': `La humedad que deja la batería importa por la forma en que un cuerpo se deshace de su calor.`,
  'person.0.title': `Misma temperatura, distinta humedad`,
  'person.0.say': `Un cuerpo cede calor por convección, por radiación y evaporando agua de la piel y de la respiración. Las dos primeras dependen de la temperatura. La evaporación depende de cuánto vapor tiene ya el aire.`,
  'person.0.body': `<p>Sube la humedad a la misma temperatura. Se evapora menos, así que la piel tiene que estar más mojada para perder el mismo calor, y el voto se desplaza hacia el calor. En reposo y a temperaturas suaves el efecto es modesto; cuando hace calor, o la persona se mueve, crece deprisa.</p><p id="fcComfort"></p>`,
  'person.fc': `Con los dos fancoils del capítulo anterior la sala se estabiliza en {0} y {1} g/kg. A esta temperatura y actividad eso supone un voto de {2} frente a {3}, y un {4} % frente a un {5} % de personas insatisfechas.`,
  'person.1.title': `Lo que cada persona devuelve al aire`,
  'person.1.say': `El calor que pierde una persona no desaparece: se convierte en carga. La parte perdida por evaporación llega a la sala como vapor de agua, y la batería tiene que volver a condensarlo.`,
  'person.1.body': `<p>En la sala simulada cada pasajero sentado desprende las cifras de abajo. El vapor es la razón de que una sala llena necesite una batería más fría que una vacía a la misma temperatura.</p>`,

  // ---------------------------------------------------------------- 8 · the air handling unit
  'ahu.title': `La unidad de tratamiento de aire`,
  'ahu.intro': `Las personas necesitan aire exterior. Una unidad lo introduce, lo trata y expulsa la misma cantidad de aire de la sala.`,
  'ahu.0.title': `El aire exterior, sección a sección`,
  'ahu.0.say': `El aire exterior entra por abajo a la izquierda: filtro, recuperador de calor, batería de frío, batería de calor, ventilador, y a la sala. El aire de extracción recorre el camino contrario por el piso superior y sale a través del recuperador.`,
  'ahu.0.body': `<p>La sala recibe así su aire exterior, y sus fancoils se ocupan de las cargas de la propia sala. Por eso esta unidad solo tiene que acercar el aire exterior a las condiciones de la sala.</p><p>Cada punto numerado del dibujo es el mismo punto en el diagrama. El recuperador lleva el aire exterior hacia el aire de la sala antes de que ninguna batería gaste energía en él.</p>`,
  'ahu.1.title': `Verano e invierno, seco y húmedo`,
  'ahu.1.say': `La misma unidad hace cosas distintas según lo que haya fuera. Cambia la estación y el clima y sigue los puntos.`,
  'ahu.1.body': `<p>En el día de diseño de Zaragoza el aire exterior es caliente pero seco: la batería de frío solo tiene que enfriarlo, y su superficie se mantiene seca. En una costa húmeda la misma batería tiene que exprimirle agua al aire antes de que llegue a la sala. En invierno la batería de frío está parada y la de calor termina lo que empezó el recuperador.</p>`,
  'ahu.2.title': `La variante todo aire: mezcla con aire de retorno`,
  'ahu.2.say': `Sin fancoils, una sola unidad hace los dos trabajos. Mezcla el aire exterior con aire de retorno de la sala, y una única batería enfría y seca la mezcla para toda la carga.`,
  'ahu.2.body': `<p>La mezcla queda sobre la línea que une los dos aires. Cuanto menos aire exterior lleva, más cerca de las condiciones de la sala empieza, y más aire tiene que mover la unidad.</p><p>Como la batería ve ahora la humedad de la sala, trabaja mojada incluso en un día de diseño seco.</p>`,

  // ---------------------------------------------------------------- 9 · plate heat exchanger
  'plate.title': `Recuperador de placas`,
  'plate.intro': `Dos corrientes de aire, un paquete de placas finas entre ellas y ninguna pieza móvil.`,
  'plate.0.title': `El calor atraviesa las placas; los aires nunca se tocan`,
  'plate.0.say': `El aire exterior y el de extracción circulan por huecos alternos entre placas finas. El calor pasa a través del metal de la corriente más caliente a la más fría.`,
  'plate.0.body': `<p>En verano el aire de extracción, a la temperatura de la sala, enfría el aire que entra. En invierno lo calienta. Las placas metálicas no dejan pasar agua: la humedad específica del aire de impulsión no cambia, así que en el diagrama se mueve en horizontal.</p><p>Con placas de membrana también pasa parte del vapor, de la corriente más húmeda a la más seca.</p>`,
  'plate.1.title': `En invierno el aire de extracción puede condensar, y helarse`,
  'plate.1.say': `El aire de extracción se enfría al salir. Si baja de su propio punto de rocío, el agua condensa en las placas; si las placas están bajo cero, se hiela y las obstruye.`,
  'plate.1.body': `<p>Baja la temperatura exterior, o sube la humedad de la sala, y mira cómo el punto de expulsión alcanza la curva de saturación. El condensado hay que evacuarlo, y por debajo de cero la unidad tiene que protegerse, normalmente dejando que parte del aire exterior pase en bypass sin atravesar las placas.</p>`,

  // ---------------------------------------------------------------- 10 · rotary wheel
  'wheel.title': `Recuperador rotativo`,
  'wheel.intro': `Un panal que gira despacio y pasa la mitad del tiempo en cada corriente de aire.`,
  'wheel.0.title': `El rotor transporta calor y, con un recubrimiento, agua`,
  'wheel.0.say': `La matriz se calienta en una corriente y devuelve el calor en la otra, unas cuantas veces por minuto. Un rotor de aluminio sin tratar mueve casi solo calor. Con un recubrimiento de sorción también recoge vapor de la corriente húmeda y lo suelta en la seca.`,
  'wheel.0.body': `<p>Eso lo convierte en el único recuperador que devuelve tanto calor sensible como latente. En invierno es una ganancia clara: el aire de impulsión llega más caliente y menos seco. Frena el rotor y transporta menos; parado no recupera nada, y así es como se regula su potencia.</p>`,
  'wheel.1.title': `Qué recuperador, para qué aire`,
  'wheel.1.say': `Los cuatro, uno al lado del otro, para el mismo aire exterior. Cambia la estación y el clima: la clasificación cambia.`,
  'wheel.1.body': `<p>En el día de diseño de Zaragoza el aire exterior es más seco que la sala, llena de gente. Recuperar humedad devuelve entonces agua al aire de impulsión: la recuperación latente trabaja contra la batería. En una costa húmeda, y en invierno, trabaja a su favor.</p>`,

  // ---------------------------------------------------------------- 11 · adiabatic cooling
  'adiabatic.title': `Enfriamiento adiabático`,
  'adiabatic.intro': `Enfriar aire solo con agua, y por qué funciona en un clima seco.`,
  'adiabatic.0.title': `Evaporar agua enfría el aire a entalpía constante`,
  'adiabatic.0.say': `Haz pasar aire por un panel húmedo. El agua se evapora con calor tomado del propio aire: la temperatura baja, la humedad sube y la energía total del aire se queda donde estaba.`,
  'adiabatic.0.body': `<p>Mira el balance: el calor sensible baja, el latente sube en la misma cantidad y el total es casi cero. En el diagrama el aire sube por una línea de temperatura húmeda hacia la saturación, y la temperatura húmeda es lo más frío que puede llegar a estar.</p><p>Cuanto más seco está el aire, mayor es la bajada. En el día de diseño de Zaragoza es grande. En una costa húmeda queda poco margen.</p>`,
  'adiabatic.1.title': `Indirecto: humectar el aire que se expulsa`,
  'adiabatic.1.say': `Pon el panel húmedo en el aire de extracción, justo antes del recuperador de placas. El aire de extracción se vuelve frío y húmedo, enfría el aire exterior a través de las placas y sale del edificio con el agua que tomó.`,
  'adiabatic.1.body': `<p>El aire de impulsión se enfría sin ganar ni un gramo de humedad: en el diagrama sigue moviéndose en horizontal, solo que más lejos. A la batería de frío le queda ese tanto menos por hacer, y muchas horas nada en absoluto.</p>`,

  // ---------------------------------------------------------------- 12 · outdoors, the system and the room
  'space.title': `El exterior, el sistema y la sala`,
  'space.intro': `Todo junto: lo que hay fuera, lo que hacen los equipos y las condiciones en las que acaban las personas.`,
  'space.0.title': `Del tiempo a la sala, y el total que paga la producción`,
  'space.0.say': `Elige el tiempo que hace. La unidad introduce ese aire, recupera lo que puede y lo trata. Los fancoils se llevan la carga de la sala. La sala se estabiliza en una temperatura y una humedad, y una sola producción de agua fría lo paga todo.`,
  'space.0.body': `<p>La franja de abajo hace la suma. La sala tiene su propia carga, sensible y latente. El aire exterior trae otra. El recuperador se lleva gratis una parte. Lo que queda se reparte entre la batería de la unidad y los fancoils, y su suma es la producción.</p><p>Haz húmedo el aire exterior y mira cómo crecen las partes latentes y cómo las sigue la humedad de la sala. Sube la temperatura del agua fría y la producción tiene menos que hacer, pero la sala queda más húmeda.</p>`,

  // ---------------------------------------------------------------- 13 · the day
  'day.title': `El sistema completo a lo largo del día`,
  'day.intro': `Un día de diseño de la sala, hora a hora.`,
  'day.0.title': `Lo que gasta la unidad, y lo que devuelve el recuperador`,
  'day.0.say': `Recorre el día. El aire exterior se calienta hacia la tarde; la línea gris es lo que necesitaría la batería de frío sin recuperación, la línea negra lo que necesita con la que elijas.`,
  'day.0.body': `<p>Las condiciones exteriores, la sala y el caudal de aire exterior de cada hora son los de la simulación. La línea azul discontinua añade un panel húmedo en el aire de extracción. El hueco entre las curvas es energía que la enfriadora no tiene que producir.</p>`,

  // ---------------------------------------------------------------- method & checks
  'more.simple': `<p>Calculado en esta página con un modelo simplificado, a partir de la sala simulada. Muestra cómo se comportan los equipos; no es una selección de producto.</p>`,
  'more.coil': `<p>La batería se calcula en seis tramos por fila, con el agua a contracorriente del aire. En cada tramo la temperatura de la superficie es la que equilibra el calor que llega del aire con el que pasa al agua; donde queda por debajo del punto de rocío local, el vapor condensa.</p>`,
  'more.glass': `<p>Un vaso de 250 mL se llena cada {0} minutos.</p>`,
  'more.pmv': `<p>El voto medio estimado y el porcentaje de insatisfechos siguen la ISO 7730 (Fanger), con temperatura del aire y radiante iguales, velocidad del aire de 0,1 m/s y ropa ligera de verano, 0,5 clo. La banda sombreada del diagrama es el intervalo habitual de humedad de confort. La fracción de piel mojada es una estimación, no forma parte de la norma.</p>`,
  'more.people': `<p>El calor sensible y el latente por persona son los que usó EnergyPlus para la sala en su hora punta (modelo de personas de la simulación), no los del modelo de confort de esta página.</p>`,
  'more.allair': `<p>El aire de impulsión se enfría hasta 14 °C incluyendo el calor del ventilador. La sección frontal de la batería crece con el caudal de aire para que la velocidad del aire sea la misma.</p>`,
  'more.pad': `<p>El panel lleva el aire un {0} % del camino entre su temperatura seca y su temperatura húmeda, aquí {1} °C. La pequeña subida de entalpía es el calor que aporta la propia agua.</p>`,
  'more.space': `<p>Las cargas de la sala son las de la sala simulada en su punta de verano, escaladas con el número de personas. El caudal de aire exterior es el simulado, {0} kg/s. La humedad de la sala es aquella en la que el agua condensada en los fancoils iguala al vapor de las personas más lo que el aire de impulsión aporta o se lleva. El confort usa la temperatura radiante de la simulación, {1} K por encima de la del aire.</p>`,
  'more.day': `<p>Valores horarios, tomados cada uno en la media hora del día simulado. Solo se muestra la batería de frío de la unidad de tratamiento de aire; los fancoils de la sala no están en estas curvas.</p>`,
  'more.fc': `<p>Se supone que el aire exterior llega desde la unidad de tratamiento de aire en las condiciones de la sala, así que los fancoils solo ven las cargas de la sala.</p>`,
  'more.rec': `Eficiencias fijas: el aire de impulsión recorre esa fracción del camino entre el aire exterior y el de extracción, en temperatura y en humedad específica.`,
  'more.wheel': `El efecto de la velocidad es una curva ilustrativa, 1 − e<sup>−rpm/3,5</sup>, escalada a la eficiencia completa a 12 rpm.`,
  'more.ahu': `<p>El ventilador añade 0,8 K al aire después de las baterías. La temperatura de impulsión es la consigna después del ventilador.</p>`,

  // ---------------------------------------------------------------- warnings with figures
  'warn.notdry': `Con agua a {0} °C la batería ya no está seca: condensan {1} kg/h.`,
  'warn.fcfull': `Los fancoils están a caudal máximo y no pueden mantener 25 °C: la sala se va a {0} °C.`,
  'warn.fcload': `Batería a caudal máximo, carga no cubierta: la sala se va a {0} °C.`,
};
