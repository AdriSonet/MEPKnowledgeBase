// Català. The prose of chapters.js, by key: <chapter id>.title / .intro, <chapter id>.<step number>.title / .say / .body,
// and the longer texts that the steps compute (move.*, more.*, warn.*, person.fc). The English original is in chapters.js:
// when a text changes there, change it here too. Keep the ids inside the HTML (moveSay, fcComfort) and the {0} placeholders.
export default {
  // ---------------------------------------------------------------- 0 · moist air
  'air.title': `Aire humit`,
  'air.intro': `Abans de qualsevol equip: què porta l'aire i el diagrama que ho mostra.`,
  'air.0.title': `L'aire és aire sec amb una mica de vapor d'aigua`,
  'air.0.say': `Un quilogram d'aire sec porta uns quants grams d'aigua en forma de vapor. Aquest nombre, en grams per quilogram, és la humitat específica.`,
  'air.0.body': `<p>L'aire calent admet més vapor que l'aire fred. La humitat relativa diu com n'està de ple: el vapor que té, comparat amb el màxim que podria contenir a aquella temperatura.</p><p>Al diagrama, la temperatura va en horitzontal i la humitat específica en vertical. La corba gruixuda és l'aire ple, al 100 %. Arrossega el punt a qualsevol lloc per sota d'ella, o fes servir els controls lliscants; el diagrama creix quan l'aire necessita més lloc.</p>`,
  'air.1.title': `El punt de rosada: refredar l'aire fins que s'omple`,
  'air.1.say': `Refredar no treu aigua. Encongeix el lloc que té l'aigua. A una certa temperatura, els mateixos grams omplen l'aire del tot: aquesta temperatura és el punt de rosada.`,
  'air.1.body': `<p>Tot el que sigui més fred que el punt de rosada es mulla, perquè l'aire que ho toca no pot conservar tot el seu vapor. La part que ja no hi cap es torna líquida sobre la superfície. És el got d'aigua freda a l'estiu, una finestra a l'hivern i les aletes d'una bateria de fred.</p><p>Al diagrama: ves cap a l'esquerra des del punt fins a la corba i després segueix la corba cap avall fins a la temperatura de la superfície. L'alçada que es perd és l'aigua que condensa.</p>`,
  'air.2.title': `La temperatura humida: refredar l'aire amb la seva pròpia aigua`,
  'air.2.say': `L'altra temperatura amagada dins la humitat. Si s'evapora aigua dins l'aire, aquest es refreda, fins que s'omple. La temperatura que assoleix és la temperatura humida.`,
  'air.2.body': `<p>Al diagrama, segueix la línia inclinada des del punt cap amunt fins a la corba. Com més sec és l'aire, més per sota de la temperatura seca queda la humida, i més el pot refredar una superfície mullada o un panell humit. L'aire que ja és ple té les tres temperatures iguals.</p>`,
  'air.3.title': `L'entalpia suma les dues menes de calor`,
  'air.3.say': `La calor sensible és la part que es llegeix en un termòmetre. La calor latent és la part que es va gastar a evaporar l'aigua. L'entalpia n'és la suma, i és el nombre amb què es compten les càrregues i les bateries.`,
  'air.3.body': `<p>Es compta per quilogram d'aire sec, des de zero per a l'aire sec a 0 °C. Les línies inclinades de punts del diagrama uneixen els estats amb la mateixa entalpia.</p><p>Tot el que una bateria o un recuperador fa a l'aire és un canvi d'entalpia: el cabal d'aire per la diferència és la potència. Moure's de costat al diagrama és sensible; moure's cap amunt o cap avall és latent; el total són tots dos.</p>`,

  // ---------------------------------------------------------------- 1 · six moves
  'moves.title': `Sis moviments al diagrama`,
  'moves.intro': `Cada equip mou l'aire en una d'unes poques direccions.`,
  'moves.0.title': `Cada procés és una direcció`,
  'moves.0.say': `Tria un procés i mira cap on va el punt.`,
  'moves.0.body': `<p id="moveSay"></p><p>El balanç de sota el dibuix separa el canvi en sensible, latent i total, per a un quilogram d'aire per segon.</p>`,
  'move.heat': `Recte cap a la dreta. No s'afegeix ni es treu aigua, de manera que la humitat específica es manté; la humitat relativa baixa perquè l'aire calent en podria contenir més.`,
  'move.cool': `Recte cap a l'esquerra. Mentre res del que toca l'aire sigui més fred que el seu punt de rosada, només perd calor sensible.`,
  'move.wet': `Cap avall i a l'esquerra. L'aire es refreda i part del seu vapor condensa sobre la superfície freda: la calor sensible i la latent surten alhora.`,
  'move.evap': `Cap amunt i a l'esquerra, al llarg d'una línia de temperatura humida. El mateix aire aporta la calor que evapora l'aigua: es refreda, s'humiteja i la seva entalpia gairebé no canvia.`,
  'move.steam': `Gairebé recte cap amunt. El vapor arriba ja evaporat, de manera que l'aire guanya humitat i calor latent sense canviar gairebé de temperatura.`,
  'move.mix': `La mescla queda sobre la recta que uneix els dos aires, més a prop d'aquell del qual n'hi ha més.`,

  // ---------------------------------------------------------------- 2 · a coil, close up
  'close.title': `Una bateria, de prop`,
  'close.intro': `Aigua dins de tubs de coure, fines aletes d'alumini encaixades a pressió al damunt, i aire entre les aletes.`,
  'close.0.title': `La calor travessa quatre capes fins a arribar a l'aigua`,
  'close.0.say': `De l'aire a les aletes, per les aletes fins al tub, a través del coure i fins a l'aigua. Cada capa reté una part de la diferència de temperatura.`,
  'close.0.body': `<p>El coure gairebé no és cap obstacle. L'aire sí: transporta malament la calor, de manera que la pel·lícula d'aire s'endú la major part del salt. Per això la superfície d'una bateria d'aigua freda és molt més a prop de la temperatura de l'aigua que de la de l'aire.</p><p>La temperatura d'aquesta superfície decideix tot el que ve després. Compara-la amb el punt de rosada de l'aire.</p>`,
  'close.1.title': `La superfície és la palanca`,
  'close.1.say': `Com que el costat de l'aire és el coll d'ampolla, una bateria és sobretot una manera de posar molta superfície dins el corrent d'aire: més files de tubs, aletes més juntes.`,
  'close.1.body': `<p>Afegeix files i l'aire surt més fred i més sec. Fes passar més aire per la mateixa bateria i cada quilogram hi és menys temps: la bateria fa més en total, però l'aire surt més calent.</p>`,

  // ---------------------------------------------------------------- 3 · hot water coil
  'hot.title': `Bateria d'aigua calenta`,
  'hot.intro': `El cas més senzill: només canvia la temperatura.`,
  'hot.0.title': `Escalfar només mou l'aire cap a la dreta`,
  'hot.0.say': `Aigua calenta als tubs, aire d'hivern entre les aletes. L'aire surt més calent i amb exactament l'aigua amb què ha entrat.`,
  'hot.0.body': `<p>Al diagrama el procés és una línia horitzontal. La humitat relativa baixa molt, perquè l'aire més calent en podria contenir molta més: per això els locals amb calefacció es noten secs a l'hivern encara que no se n'hagi tret aigua.</p><p>Tota la potència és sensible. L'aigua cedeix el que l'aire guanya.</p>`,

  // ---------------------------------------------------------------- 4 · cold coil, dry
  'dry.title': `Bateria de fred, seca`,
  'dry.intro': `Aigua freda, però no tant com per mullar la superfície.`,
  'dry.0.title': `Per sobre del punt de rosada, una bateria de fred només refreda`,
  'dry.0.say': `Comença amb aigua a 16 °C: tota la superfície es manté més calenta que el punt de rosada de l'aire de la sala. L'aire es refreda i conserva tota la seva aigua.`,
  'dry.0.body': `<p>El procés torna a ser horitzontal, ara cap a l'esquerra. La humitat relativa puja: el mateix vapor en un aire més fred.</p><p>Mira el perfil de sota la bateria: la línia de la superfície no baixa mai de la línia discontínua del punt de rosada. Abaixa la temperatura de l'aigua i fixa't en el moment en què ho fa.</p>`,

  // ---------------------------------------------------------------- 5 · cold coil, wet
  'wet.title': `Bateria de fred, mullada`,
  'wet.intro': `Aigua més freda, i la bateria comença a fer dues feines alhora.`,
  'wet.0.title': `Per sota del punt de rosada la superfície es mulla`,
  'wet.0.say': `Amb aigua a 7 °C les aletes són més fredes que el punt de rosada. El vapor que les toca condensa, regalima per les aletes i goteja a la safata.`,
  'wet.0.body': `<p>Tres coses decideixen quant: com de freda és l'aigua, com de bé el coure i les aletes porten aquest fred fins a la superfície, i quanta superfície toca l'aire.</p><p>Les primeres files que troba l'aire són les més calentes, perquè l'aigua circula a contracorrent de l'aire i hi arriba l'última. La condensació comença on la línia de la superfície creua per sota de la del punt de rosada.</p>`,
  'wet.1.title': `Quants grams d'aigua`,
  'wet.1.say': `Cada quilogram d'aire deixa uns grams d'aigua a la bateria. Multiplicat pel cabal d'aire, són litres per hora que se'n van pel desguàs.`,
  'wet.1.body': `<p>Cada gram que condensa torna la seva calor d'evaporació, uns 2,5 kJ, i l'aigua freda se l'ha d'endur. Aquesta és la part latent de la càrrega: no refreda res, només asseca. La bateria paga les dues parts; el total és el que s'endú l'aigua freda.</p>`,
  'wet.2.title': `Sensible, latent i total`,
  'wet.2.say': `El total és l'entalpia que perd l'aire. La part sensible és la baixada de temperatura; la part latent és l'aigua.`,
  'wet.2.body': `<p>El seu quocient, sensible entre total, és el factor de calor sensible de la bateria. Un local té el seu propi, fixat per les seves càrregues. Si la bateria asseca més o menys del que el local necessita, la humitat del local es desplaça fins que coincideixen.</p><p>La recta que va de l'entrada a la sortida, prolongada, talla la corba de saturació al punt de rosada de l'aparell: la temperatura d'una superfície ideal que fes la mateixa feina. La fracció d'aire que es comporta com si no l'hagués tocada és el factor de bypass.</p>`,

  // ---------------------------------------------------------------- 6 · the fan coil in the room
  'fancoil.title': `El fancoil a la sala`,
  'fancoil.intro': `La mateixa bateria, ara en un circuit amb la sala i els seus ocupants.`,
  'fancoil.0.title': `La sala s'estabilitza on la bateria i les càrregues coincideixen`,
  'fancoil.0.say': `El fancoil pren aire de la sala, el refreda i l'asseca, i el torna. Una vàlvula escanya l'aigua per mantenir la temperatura. Res no controla la humitat: acaba allà on l'aigua retirada iguala la que desprenen les persones.`,
  'fancoil.0.body': `<p>Les càrregues són les de la sala simulada en la seva punta d'estiu. Afegeix persones i pugen tant la calor com el vapor; la vàlvula obre, la bateria es refreda més i condensa més.</p><p>Al diagrama, la bateria porta l'aire del punt de la sala al punt d'impulsió, i les càrregues el tornen per la línia discontínua.</p>`,
  'fancoil.1.title': `Aigua més tèbia demana una bateria més gran, i deixa una sala més humida`,
  'fancoil.1.say': `Les refredadores i les bombes de calor rendeixen millor com més tèbia és l'aigua que produeixen. Una bateria amb més files i més aire pot amb la mateixa càrrega sensible amb aigua a 14 °C, però la seva superfície gairebé no baixa del punt de rosada.`,
  'fancoil.1.body': `<p>Alterna entre les dues. La mateixa sala, les mateixes persones, la mateixa temperatura al termòstat; la diferència és l'aigua que queda a l'aire. Els sistemes que refreden amb aigua tèbia necessiten alguna cosa més per ocupar-se de la humitat, normalment la unitat de tractament d'aire que aporta l'aire exterior.</p>`,

  // ---------------------------------------------------------------- 7 · what the person feels
  'person.title': `El que sent la persona`,
  'person.intro': `La humitat que deixa la bateria importa per la manera com un cos es desfà de la seva calor.`,
  'person.0.title': `Mateixa temperatura, humitat diferent`,
  'person.0.say': `Un cos cedeix calor per convecció, per radiació i evaporant aigua de la pell i de la respiració. Les dues primeres depenen de la temperatura. L'evaporació depèn de quant vapor té ja l'aire.`,
  'person.0.body': `<p>Apuja la humitat a la mateixa temperatura. S'evapora menys, de manera que la pell ha d'estar més mullada per perdre la mateixa calor, i el vot es desplaça cap a la calor. En repòs i a temperatures suaus l'efecte és modest; quan fa calor, o la persona es mou, creix de pressa.</p><p id="fcComfort"></p>`,
  'person.fc': `Amb els dos fancoils del capítol anterior la sala s'estabilitza en {0} i {1} g/kg. A aquesta temperatura i activitat això suposa un vot de {2} davant de {3}, i un {4} % davant d'un {5} % de persones insatisfetes.`,
  'person.1.title': `El que cada persona torna a l'aire`,
  'person.1.say': `La calor que perd una persona no desapareix: es converteix en càrrega. La part perduda per evaporació arriba a la sala com a vapor d'aigua, i la bateria l'ha de tornar a condensar.`,
  'person.1.body': `<p>A la sala simulada cada passatger assegut desprèn les xifres de sota. El vapor és la raó que una sala plena necessiti una bateria més freda que una de buida a la mateixa temperatura.</p>`,

  // ---------------------------------------------------------------- 8 · the air handling unit
  'ahu.title': `La unitat de tractament d'aire`,
  'ahu.intro': `Les persones necessiten aire exterior. Una unitat l'introdueix, el tracta i expulsa la mateixa quantitat d'aire de la sala.`,
  'ahu.0.title': `L'aire exterior, secció a secció`,
  'ahu.0.say': `L'aire exterior entra per baix a l'esquerra: filtre, recuperador de calor, bateria de fred, bateria de calor, ventilador, i cap a la sala. L'aire d'extracció fa el camí contrari pel pis superior i surt a través del recuperador.`,
  'ahu.0.body': `<p>La sala rep així el seu aire exterior, i els seus fancoils s'ocupen de les càrregues de la mateixa sala. Per això aquesta unitat només ha d'acostar l'aire exterior a les condicions de la sala.</p><p>Cada punt numerat del dibuix és el mateix punt al diagrama. El recuperador porta l'aire exterior cap a l'aire de la sala abans que cap bateria hi gasti energia.</p>`,
  'ahu.1.title': `Estiu i hivern, sec i humit`,
  'ahu.1.say': `La mateixa unitat fa coses diferents segons el que hi hagi a fora. Canvia l'estació i el clima i segueix els punts.`,
  'ahu.1.body': `<p>El dia de disseny de Saragossa l'aire exterior és calent però sec: la bateria de fred només l'ha de refredar, i la seva superfície es manté seca. En una costa humida la mateixa bateria ha d'esprémer aigua de l'aire abans que arribi a la sala. A l'hivern la bateria de fred està aturada i la de calor acaba el que ha començat el recuperador.</p>`,
  'ahu.2.title': `La variant tot aire: mescla amb aire de retorn`,
  'ahu.2.say': `Sense fancoils, una sola unitat fa les dues feines. Mescla l'aire exterior amb aire de retorn de la sala, i una única bateria refreda i asseca la mescla per a tota la càrrega.`,
  'ahu.2.body': `<p>La mescla queda sobre la línia que uneix els dos aires. Com menys aire exterior porta, més a prop de les condicions de la sala comença, i més aire ha de moure la unitat.</p><p>Com que la bateria veu ara la humitat de la sala, treballa mullada fins i tot en un dia de disseny sec.</p>`,

  // ---------------------------------------------------------------- 9 · plate heat exchanger
  'plate.title': `Recuperador de plaques`,
  'plate.intro': `Dos corrents d'aire, un paquet de plaques fines entre ells i cap peça mòbil.`,
  'plate.0.title': `La calor travessa les plaques; els aires no es toquen mai`,
  'plate.0.say': `L'aire exterior i el d'extracció circulen per espais alterns entre plaques fines. La calor passa a través del metall del corrent més calent al més fred.`,
  'plate.0.body': `<p>A l'estiu l'aire d'extracció, a la temperatura de la sala, refreda l'aire que entra. A l'hivern l'escalfa. Les plaques metàl·liques no deixen passar aigua: la humitat específica de l'aire d'impulsió no canvia, de manera que al diagrama es mou en horitzontal.</p><p>Amb plaques de membrana també hi passa part del vapor, del corrent més humit al més sec.</p>`,
  'plate.1.title': `A l'hivern l'aire d'extracció pot condensar, i glaçar-se`,
  'plate.1.say': `L'aire d'extracció es refreda en sortir. Si baixa del seu propi punt de rosada, l'aigua condensa a les plaques; si les plaques són sota zero, es glaça i les obstrueix.`,
  'plate.1.body': `<p>Abaixa la temperatura exterior, o apuja la humitat de la sala, i mira com el punt d'expulsió arriba a la corba de saturació. El condensat s'ha d'evacuar, i per sota de zero la unitat s'ha de protegir, normalment deixant que part de l'aire exterior passi en bypass sense travessar les plaques.</p>`,

  // ---------------------------------------------------------------- 10 · rotary wheel
  'wheel.title': `Recuperador rotatiu`,
  'wheel.intro': `Una bresca que gira a poc a poc i passa la meitat del temps en cada corrent d'aire.`,
  'wheel.0.title': `El rotor transporta calor i, amb un recobriment, aigua`,
  'wheel.0.say': `La matriu s'escalfa en un corrent i torna la calor a l'altre, unes quantes vegades per minut. Un rotor d'alumini sense tractar mou gairebé només calor. Amb un recobriment de sorció també recull vapor del corrent humit i el deixa anar al sec.`,
  'wheel.0.body': `<p>Això el converteix en l'únic recuperador que torna tant calor sensible com latent. A l'hivern és un guany clar: l'aire d'impulsió arriba més calent i menys sec. Frena el rotor i transporta menys; aturat no recupera res, i així és com se'n regula la potència.</p>`,
  'wheel.1.title': `Quin recuperador, per a quin aire`,
  'wheel.1.say': `Tots quatre, l'un al costat de l'altre, per al mateix aire exterior. Canvia l'estació i el clima: la classificació canvia.`,
  'wheel.1.body': `<p>El dia de disseny de Saragossa l'aire exterior és més sec que la sala, plena de gent. Recuperar humitat torna llavors aigua a l'aire d'impulsió: la recuperació latent treballa contra la bateria. En una costa humida, i a l'hivern, treballa a favor seu.</p>`,

  // ---------------------------------------------------------------- 11 · adiabatic cooling
  'adiabatic.title': `Refredament adiabàtic`,
  'adiabatic.intro': `Refredar aire només amb aigua, i per què funciona en un clima sec.`,
  'adiabatic.0.title': `Evaporar aigua refreda l'aire a entalpia constant`,
  'adiabatic.0.say': `Fes passar aire per un panell humit. L'aigua s'evapora amb calor presa del mateix aire: la temperatura baixa, la humitat puja i l'energia total de l'aire es queda on era.`,
  'adiabatic.0.body': `<p>Mira el balanç: la calor sensible baixa, la latent puja en la mateixa quantitat i el total és gairebé zero. Al diagrama l'aire puja per una línia de temperatura humida cap a la saturació, i la temperatura humida és el més fred que pot arribar a estar.</p><p>Com més sec és l'aire, més gran és la baixada. El dia de disseny de Saragossa és gran. En una costa humida queda poc marge.</p>`,
  'adiabatic.1.title': `Indirecte: humectar l'aire que s'expulsa`,
  'adiabatic.1.say': `Posa el panell humit a l'aire d'extracció, just abans del recuperador de plaques. L'aire d'extracció es torna fred i humit, refreda l'aire exterior a través de les plaques i surt de l'edifici amb l'aigua que ha pres.`,
  'adiabatic.1.body': `<p>L'aire d'impulsió es refreda sense guanyar ni un gram d'humitat: al diagrama continua movent-se en horitzontal, només que més lluny. A la bateria de fred li queda aquest tant menys per fer, i moltes hores res de res.</p>`,

  // ---------------------------------------------------------------- 12 · outdoors, the system and the room
  'space.title': `L'exterior, el sistema i la sala`,
  'space.intro': `Tot junt: el que hi ha a fora, el que fan els equips i les condicions en què acaben les persones.`,
  'space.0.title': `Del temps a la sala, i el total que paga la producció`,
  'space.0.say': `Tria el temps que fa. La unitat introdueix aquest aire, recupera el que pot i el tracta. Els fancoils s'enduen la càrrega de la sala. La sala s'estabilitza en una temperatura i una humitat, i una sola producció d'aigua freda ho paga tot.`,
  'space.0.body': `<p>La franja de sota fa la suma. La sala té la seva pròpia càrrega, sensible i latent. L'aire exterior en porta una altra. El recuperador se n'endú una part de franc. El que queda es reparteix entre la bateria de la unitat i els fancoils, i la seva suma és la producció.</p><p>Fes humit l'aire exterior i mira com creixen les parts latents i com les segueix la humitat de la sala. Apuja la temperatura de l'aigua freda i la producció té menys feina, però la sala queda més humida.</p>`,

  // ---------------------------------------------------------------- 13 · the day
  'day.title': `El sistema sencer al llarg del dia`,
  'day.intro': `Un dia de disseny de la sala, hora a hora.`,
  'day.0.title': `El que gasta la unitat, i el que torna el recuperador`,
  'day.0.say': `Recorre el dia. L'aire exterior s'escalfa cap a la tarda; la línia grisa és el que necessitaria la bateria de fred sense recuperació, la línia negra el que necessita amb la que triïs.`,
  'day.0.body': `<p>Les condicions exteriors, la sala i el cabal d'aire exterior de cada hora són els de la simulació. La línia blava discontínua afegeix un panell humit a l'aire d'extracció. L'espai entre les corbes és energia que la refredadora no ha de produir.</p>`,

  // ---------------------------------------------------------------- method & checks
  'more.simple': `<p>Calculat en aquesta pàgina amb un model simplificat, a partir de la sala simulada. Mostra com es comporten els equips; no és una selecció de producte.</p>`,
  'more.coil': `<p>La bateria es calcula en sis trams per fila, amb l'aigua a contracorrent de l'aire. A cada tram la temperatura de la superfície és la que equilibra la calor que arriba de l'aire amb la que passa a l'aigua; on queda per sota del punt de rosada local, el vapor condensa.</p>`,
  'more.glass': `<p>Un got de 250 mL s'omple cada {0} minuts.</p>`,
  'more.pmv': `<p>El vot mitjà estimat i el percentatge d'insatisfets segueixen la ISO 7730 (Fanger), amb temperatura de l'aire i radiant iguals, velocitat de l'aire de 0,1 m/s i roba lleugera d'estiu, 0,5 clo. La banda ombrejada del diagrama és l'interval habitual d'humitat de confort. La fracció de pell mullada és una estimació, no forma part de la norma.</p>`,
  'more.people': `<p>La calor sensible i la latent per persona són les que va fer servir EnergyPlus per a la sala en la seva hora punta (model de persones de la simulació), no les del model de confort d'aquesta pàgina.</p>`,
  'more.allair': `<p>L'aire d'impulsió es refreda fins a 14 °C incloent-hi la calor del ventilador. La secció frontal de la bateria creix amb el cabal d'aire perquè la velocitat de l'aire sigui la mateixa.</p>`,
  'more.pad': `<p>El panell porta l'aire un {0} % del camí entre la seva temperatura seca i la seva temperatura humida, aquí {1} °C. La petita pujada d'entalpia és la calor que aporta la mateixa aigua.</p>`,
  'more.space': `<p>Les càrregues de la sala són les de la sala simulada en la seva punta d'estiu, escalades amb el nombre de persones. El cabal d'aire exterior és el simulat, {0} kg/s. La humitat de la sala és aquella en què l'aigua condensada als fancoils iguala el vapor de les persones més el que l'aire d'impulsió aporta o s'endú. El confort fa servir la temperatura radiant de la simulació, {1} K per sobre de la de l'aire.</p>`,
  'more.day': `<p>Valors horaris, presos cadascun a la mitja hora del dia simulat. Només es mostra la bateria de fred de la unitat de tractament d'aire; els fancoils de la sala no són en aquestes corbes.</p>`,
  'more.fc': `<p>Se suposa que l'aire exterior arriba des de la unitat de tractament d'aire en les condicions de la sala, de manera que els fancoils només veuen les càrregues de la sala.</p>`,
  'more.rec': `Eficiències fixes: l'aire d'impulsió recorre aquesta fracció del camí entre l'aire exterior i el d'extracció, en temperatura i en humitat específica.`,
  'more.wheel': `L'efecte de la velocitat és una corba il·lustrativa, 1 − e<sup>−rpm/3,5</sup>, escalada a l'eficiència completa a 12 rpm.`,
  'more.ahu': `<p>El ventilador afegeix 0,8 K a l'aire després de les bateries. La temperatura d'impulsió és la consigna després del ventilador.</p>`,

  // ---------------------------------------------------------------- warnings with figures
  'warn.notdry': `Amb aigua a {0} °C la bateria ja no és seca: condensen {1} kg/h.`,
  'warn.fcfull': `Els fancoils són a cabal màxim i no poden mantenir 25 °C: la sala se'n va a {0} °C.`,
  'warn.fcload': `Bateria a cabal màxim, càrrega no coberta: la sala se'n va a {0} °C.`,
};
