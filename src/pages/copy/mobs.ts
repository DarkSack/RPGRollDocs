import type { Locale } from "../../i18n";

/** Texto de la página de RPGRoll-Mobs. */

const es = {
  title: "Mobs y jefes (RPGRoll-Mobs)",
  intro:
    "Motor de criaturas personalizadas: mobs normales, mini-jefes y jefes con fases, IA propia, resistencias, loot con probabilidad y bossbar/diálogos — todo definido en YAML, con editor gráfico incluido.",

  scopeTitle: "Alcance de esta primera versión: núcleo PvE a fondo",
  scopeBody:
    "RPGRoll-Mobs prioriza profundidad real en definición de mob, motor de combate, comportamiento y fases de jefe. Para verse distinto tiene dos caminos: modelos 3D animados con FreeMinecraftModels (gratis, opcional — ver {models3d}) o skins estáticas sin ninguna dependencia con {skins}. No integra con ModelEngine/BetterModel ni WorldGuard/WorldEdit.",
  models3dLink: "Modelos 3D",

  reqTitle: "Requisitos",
  reqBody1:
    "Sin RPGRoll-Items ni RPGRoll-Quests instalados, todo sigue funcionando: el equipo de un mob cae a {material} vanilla directo, el loot de tipo {item} también, y el loot de tipo {quest} simplemente no hace nada. Sin",
  reqBody2:
    ", las {skins} de un mob simplemente no aparecen configuradas como opción (no rompe nada — el mob se ve vanilla normal).",
  skinsLink: "skins visuales",

  philTitle: "Un mob es una composición de sistemas independientes",
  philBody:
    "Cada {def} es un registro ({record}) que junta 21 componentes: identidad, modelo, stats, resistencias, debilidades, IA, skills, triggers, fases, loot, bossbar, diálogos, reglas de spawn y datos custom. Ningún componente es obligatorio salvo {id} y {baseType} — todo lo demás tiene un valor por defecto razonable.",
  recordWord: "record",

  aiTitle: "IA simulada, no vanilla",
  aiBody:
    "Bukkit/Paper no expone el sistema real de {pathfindingGoals} de Minecraft (es interno de NMS). En vez de usar reflection, cada mob RPGRoll arranca con {setAware} — apaga {all} la IA vanilla — y una tarea propia ({task}) corre cada 10 ticks evaluando sus {goals} en orden de prioridad, moviéndolo con {moveTo} y {setTarget}.",
  pathfindingGoals: "pathfinding-goals",
  allWord: "toda",
  thGoal: "Goal",
  thWhat: "Qué hace",
  gAttack:
    "Busca al jugador survival/adventure más cercano dentro del rango de aggro, lo persigue y ataca cuerpo a cuerpo.",
  gFlee: "Si la vida cae debajo de {pct}, huye en dirección opuesta a su objetivo actual.",
  gPatrol: "Recorre {points} (lista de coordenadas {xyz}) en orden, ciclando.",
  gGuard: "Si sale de la región indicada en {region}, vuelve caminando a su centro.",
  gDefend: "Si un mob de la misma definición cerca tiene target, ese mob también ataca a ese jugador.",
  gFollow: "Sigue al mob más cercano de la misma definición.",
  gStay:
    "No hace nada — útil como último goal de la lista, o para mobs puramente decorativos/comerciantes.",
  goalTip:
    "Los goals se evalúan {inOrder} en {goals} — el primero que aplica ese tick gana. Un mob con {example} prioriza huir sobre pelear en cuanto cruza el umbral de vida.",
  inOrderWord: "en el orden en que aparecen",

  combatTitle: "Motor de combate",
  combatIntro: "Los stats se aplican de verdad, no son solo cosmética:",
  liAttrs: "{names} — se mapean a atributos vanilla reales ({attrs}) al spawnear.",
  attrNames: "health / speed / armor / knockback_resistance",
  liDamage:
    "{names} — se resuelven en el propio ataque cuerpo a cuerpo del mob: {accuracy} es la chance de no fallar el golpe, {crit} aplican un multiplicador extra.",
  damageNames: "damage / accuracy / critical_chance / critical_damage",
  liDodge:
    "{name} — chance de anular por completo cualquier daño entrante (propio o de otro jugador/mob), evaluado antes de aplicar resistencias.",
  dodgeName: "dodge",
  liDefense: "{names} — reducción plana de daño, aplicada después del multiplicador elemental.",
  defenseNames: "defense / resistance",
  liRes:
    "{names} — % de reducción o de daño extra según el {cause} de Bukkit mapeado a un elemento (fire, water, ice, electric, poison, dark, magic, explosion, arrow).",
  resNames: "resistances / weaknesses",
  tickTitle: "El daño se resuelve un tick después",
  tickBody:
    "Cuando un mob recibe daño, el listener ajusta el daño del evento en el momento (esquive/resistencias), pero el chequeo de transición de fase y el trigger {damaged} se agendan para el próximo tick — recién ahí {getHealth} refleja la vida ya restada por Bukkit.",

  m3dTitle: "Modelos 3D animados (FreeMinecraftModels)",
  m3dBody:
    "{field} es el id de un modelo de {fmm} (FMM, de MagmaGuy, gratis y GPLv3): el nombre de su {bbmodel} en {dir}. Con FMM instalado, el mob se vuelve invisible y el modelo lo sigue y se anima; la entidad vanilla sigue siendo la que pelea (hitbox, IA, vida). Sin FMM el campo se ignora y el mob se ve vanilla: la integración es blanda.",
  fmmName: "FreeMinecraftModels",
  thAnimation: "Animación",
  thWho: "Quién la lanza",
  anSpawn: "FMM, solo (al aparecer, quieto, caminando).",
  anAttack:
    "RPGRoll-Mobs, cuando el mob golpea — salvo que una skill acabe de lanzar otra animación (1,5 s de margen, para no pisarla).",
  anDeath: "RPGRoll-Mobs, al morir; el modelo se retira al acabarla.",
  anOtherLabel: "cualquier otra",
  anOther: "La acción {animation} de una skill o trigger ({value}: el nombre; {loop} la repite).",
  m3dFile: "un jefe con modelo 3D (fragmento)",
  scaleTitle: "El modelo se diseña al tamaño del mob base",
  scaleBody:
    "FMM multiplica el modelo por el atributo {scale} de la entidad, igual que Minecraft hace con su caja de golpes. Si el modelo mide lo mismo que el mob vanilla a escala 1, con cualquier {modelScale} seguirán encajando. El nombre del mob se muestra en el hueso {tag} del modelo, no sobre la entidad invisible. Para los jugadores de Bedrock, FMM genera también un pack que reparte ResourcePackManager a Geyser.",

  reskinTitle: "Skins visuales (sin ModelEngine/BetterModel)",
  reskinBody:
    "Minecraft no tiene ningún equivalente a {cmd} para entidades vivas — no hay forma de re-texturizar un mob vanilla solo con un resource pack. RPGRoll-Mobs implementa el mismo truco que usan plugins como ModelEngine, pero desde cero y sin esa dependencia: la entidad vanilla real sigue siendo la que pelea/camina (hitbox, IA, pathfinding intactos), pero se le monta una entidad {display} como pasajero real, portando un ítem con {cmdLower}. Combinado con {invisible}, el jugador solo ve el modelo custom, nunca la entidad vanilla debajo.",
  reskinBody2:
    "{skins} es una {list}, no un valor único: al spawnear el mob se sortea una skin por peso ({weight}, mayor = más probable) y esa elección queda persistida en la entidad — un reinicio del server o una recarga de chunk nunca le cambia la apariencia a un mob ya vivo (no vuelve a sortear). Lista vacía (o sin la sección) = sin reskin, mob vanilla normal.",
  listWord: "lista",
  reskinFile: "mobs/bosses/reference_full.yml (fragmento)",
  reskinBody3:
    "Con este ejemplo, un mob nuevo tiene 2/3 de chance de nacer “molten” y 1/3 “obsidian”. El material y el número de {cmd} los define un resource pack real — el mismo pipeline que ya usa RPGRoll-Items: pon el modelo/textura en {path} y, si SackResourcePack está instalado, se sincroniza solo al arrancar el plugin.",
  editorBody:
    "Desde {cmd} → Modelo → Skins se administra la lista sin tocar el YAML a mano: agregar pide {fmt} por chat, shift-click sobre una entrada existente la quita.",
  untestedTitle: "Solo verificado por compilación, no probado en juego",
  untestedBody:
    "Esta primera versión de las skins no fue probada visualmente contra un cliente real de Minecraft (sin servidor Paper disponible en el entorno de desarrollo) — la lógica de sorteo/montaje/persistencia/limpieza está completa, pero conviene probarla en un server de pruebas antes de usarla en producción.",

  phasesTitle: "Fases de jefe",
  phasesBody:
    "Cada {phase} tiene un {threshold}: al cruzar ese % de vida hacia abajo, se activa la fase con umbral más bajo entre las ya cruzadas (la más profunda en el combate). Las fases son {additive}: las skills de una fase se suman a las que el mob ya tenía, no las reemplazan. Además puede sobreescribir color/título de la bossbar, disparar una línea de diálogo, y cambiar la partícula de aura.",
  additiveWord: "aditivas",

  lootTitle: "Loot",
  lootBody:
    "Cada entrada tiene {type} ({badges}), cantidad mín/máx, probabilidad, nivel mínimo requerido, y {scope}:",
  liShared: "{name} — se sortea una sola vez, entregado a quien dio el golpe final.",
  sharedName: "SHARED",
  liPerPlayer:
    "{name} — se sortea una vez {perEach} que contribuyó daño (trackeado en memoria mientras el mob está vivo — no persiste a través de un reinicio del server).",
  perPlayerName: "PER_PLAYER",
  perEachPlayer: "por cada jugador",

  yamlTitle: "Formato del archivo YAML",
  yamlIntro:
    "Se cargan recursivamente desde {path} (admite subcarpetas por categoría). Ejemplo de un mob normal:",
  bossIntro: "Un mini-jefe agrega {fields} (acciones directas por evento, sin pasar por el sistema de skills):",
  bossFile: "mobs/bosses/ash_colossus.yml (fragmento)",
  refTitle: "Referencia completa: todos los campos en un solo archivo",
  refBody:
    "{file} (incluido en el jar) usa absolutamente todos los campos de un mob: modelo, stats, resistencias, debilidades, IA, skills, los 12 triggers, fases, los 5 tipos de loot, bossbar, diálogos y reglas de spawn.",

  skillsTitle: "Skills, triggers y condiciones",
  skillsBody:
    "Una skill tiene {trigger} (o ninguno, si es pasiva), {cooldown}, {chance} de disparar, una lista de {conditions} (expresiones simples tipo {exprs}) y una lista de {actions}.",
  thTrigger: "Trigger",
  thWhen: "Cuándo dispara",
  tSpawn: "Al crear/morir el mob.",
  tDamaged: "Al recibir daño / al golpear cuerpo a cuerpo.",
  tPhase: "Al entrar a una nueva fase.",
  tLoseTarget: "Cuando pierde de vista a su objetivo actual.",
  tEnterRange: "La primera vez que un jugador entra a su rango de aggro.",
  tPeriodic: "Cada pocos segundos, mientras esté vivo.",
  actionsBody: "Acciones incorporadas: {list} — cada una con sus propios parámetros por {kv}.",

  bMob: "Constructor visual: Mob",
  bMobDesc:
    "Identidad, modelo, stats/resistencias e IA básica. Skins, skills, triggers, phases, loot, bossbar, diálogos y spawn-rules son demasiado anidados para este formulario — usa /mobadmin editor o copia uno de los ejemplos de arriba.",

  spawnTitle: "Reglas de spawn natural",
  spawnBody:
    "Con {flag}, el addon intercepta el {event} vanilla: si el tipo de entidad y el contexto (bioma, mundo, región, altura, rango horario, clima, distancia mínima a jugadores) calzan con alguna definición, cancela el spawn vanilla y crea el mob RPGRoll en su lugar — eligiendo por peso ({weight}) si varias definiciones compiten por el mismo tipo de entidad.",

  regionsTitle: "Regiones de mob (MobRegion)",
  regionsBody:
    "Un cuboide propio (sin WorldGuard), igual que en RPGRoll-Quests: sirve como {guardRegion} para el goal {goal} y como filtro de {filter}.",
  regionsNote: "{dir} incluye archivos de ejemplo ({files}) listos para usar o copiar como base.",
  bRegion: "Constructor visual: Mob Region",

  sizeTitle: "Tamaño aleatorio de los mobs",
  sizeBody:
    "Con {flag} en el {config}, cada mob que aparece sale con un tamaño distinto (atributo {scale}): vacas un poco más grandes o más pequeñas, algún zombi enorme. Vale para los mobs {vanilla} y para los de {rpgroll}. El tamaño se guarda con la entidad como modificador de atributo, así que sobrevive a reinicios y no se vuelve a tirar al recargar el chunk.",
  vanillaWord: "vanilla",
  rpgrollWord: "RPGRoll",
  liDist:
    "El tamaño sale de una distribución triangular dentro del rango de su categoría (pasivo, neutral u hostil): los tamaños del medio son los más comunes. Con {chance} % sale un mini o un gigante fuera del rango.",
  liStats:
    "La vida, el daño, la velocidad, la experiencia y el botín siguen al tamaño según su peso en {stats}: {formula}. Con {speed} los grandes son algo más lentos. El botín solo multiplica lo apilable, nunca el equipo puesto.",
  sizeFormula: "1 + (tamaño − 1) × peso",
  liHeight:
    "Un hostil alto (zombi, esqueleto…) nunca baja de {min} bloques, para que no se cuele por huecos de un bloque que antes le cerraban el paso. Las arañas y los slimes sí pueden encoger.",
  liExcluded:
    "No cambian: mobs vanilla con nombre, mascotas domadas, los tipos de {exclude}, los que aparecen por un motivo fuera de {reasons} (por ejemplo {summon}, que es {command}) y los mundos de {worlds}.",
  liRpgroll:
    "Mobs de RPGRoll: el tamaño se multiplica sobre su {modelScale} y su vida; su ataque propio (stat {damage}) también sigue al peso de daño. Los jefes nunca cambian, ni los que llevan modelo 3D salvo {modeled}. Un mob concreto se queda fuera con {customData} o tiene rango propio en {types} como {typeId}.",
  configNote:
    "{cmd} relee también el {config}: el cambio vale para los mobs que aparezcan desde ese momento; los que ya existían conservan su tamaño.",

  dmgTitle: "Desde la 1.2.0, el golpe usa el daño del mob",
  dmgBody:
    "Si el tipo base ya ataca (zombi, esqueleto, blaze, evocador…), {damage}, {accuracy}, los críticos y el multiplicador de fase van en su golpe, flecha, bola de fuego, poción o colmillos, con la escala de dificultad de siempre contra jugadores. Antes se ignoraban y el mob pegaba como el vanilla: al actualizar, revisa el {damage} de tus mobs.",
  ovTitle: "Vanilla Overhaul: variantes de las criaturas vanilla",
  ovIntro:
    "Desde la 1.2.0, algunas criaturas vanilla que aparecen solas salen como variante: la misma entidad con otra vida, rasgos, habilidades, botín y, con FreeMinecraftModels, su propio modelo 3D. No llevan nombre flotante: se reconocen en la barra de vida al golpearlas y cuentan aparte en el bestiario.",
  ovCreepers:
    "Trae 15 creepers. Cada uno sustituye al 15 % de los creepers que cumplen sus condiciones; el arcano, al 2 %, y el corrupto, al 25 %.",
  thVariant: "Variante",
  thWhere: "Dónde sale",
  ovRows: [
    { id: "desert_creeper", name: "Creeper de las dunas", where: "Desierto y badlands" },
    { id: "snow_creeper", name: "Creeper de ventisca", where: "Llanuras, taigas y laderas nevadas, arboleda y playa nevada" },
    { id: "ice_creeper", name: "Creeper glacial", where: "Picos helados y escarpados, picos de hielo y océanos helados" },
    { id: "jungle_creeper", name: "Creeper enredadera", where: "Jungla y jungla dispersa" },
    { id: "bamboo_creeper", name: "Creeper de caña", where: "Jungla de bambú" },
    { id: "swamp_creeper", name: "Creeper del lodazal", where: "Pantano y manglar" },
    { id: "mushroom_creeper", name: "Creeper de esporas", where: "Bosque oscuro" },
    { id: "ocean_creeper", name: "Creeper de marea", where: "Playas y océanos" },
    { id: "cave_creeper", name: "Creeper de grieta", where: "Bajo tierra: por debajo de y=0 y sin cielo" },
    { id: "lava_creeper", name: "Creeper ígneo", where: "Cerca de lava por debajo de y=-30, y en los deltas de basalto (Nether)" },
    { id: "crystal_creeper", name: "Creeper de amatista", where: "Junto a bloques de amatista, por debajo de y=30 y sin cielo" },
    { id: "soul_creeper", name: "Creeper de almas", where: "Valle de arena de almas (Nether)" },
    { id: "end_creeper", name: "Creeper errante", where: "Islas exteriores del End" },
    { id: "corrupted_creeper", name: "Creeper corrupto", where: "Dentro de las regiones de Mobs con tags: [corrupted]" },
    { id: "arcane_creeper", name: "Creeper arcano", where: "De noche, en cualquier sitio" },
  ],
  ovUpdateTitle: "Al actualizar desde una versión anterior vienen apagadas",
  ovUpdateBody:
    "Si ya existía {config}, el plugin escribe {key} para no cambiar de golpe un servidor en marcha, y no sale ninguna variante. Para activarlas, pon {value} y usa {reload}. En una instalación nueva ya vienen activas.",
  ovModelsBody:
    "Los modelos de las variantes vienen en {models}. Al arrancar y con {reload} se copian a FreeMinecraftModels; después hace falta {fmm} y, si el paquete de recursos lo sirve SackResourcePack, {srp}. Sin FreeMinecraftModels la variante se ve como la criatura vanilla, con una partícula que la distingue.",
  ovPerfBody:
    "Los topes (cuántas variantes y modelos puede haber cerca de cada jugador) están en {perf}. {cmd} enseña cuánto cuesta la tarea periódica.",
  caTitle: "Criaturas camufladas (emboscada)",
  caIntro:
    "Desde la 1.3.0 hay 30 criaturas más que esperan quietas, tapadas con bloques del juego, y salen cuando te acercas a 4 bloques (2,5 si vas agachado), las golpeas o las tocas. De vez en cuando sueltan unas partículas: es la pista. Si pasan 10 segundos sin objetivo, se vuelven a esconder.",
  caReal:
    "Las marcadas con * buscan cerca un árbol o una seta gigante de verdad y se meten dentro. Al salir, ese trozo desaparece y vuelve a los 10 segundos. Con {grief} en false no se llevan nada, y si no hay ninguno cerca usan su propio disfraz. Desde la 1.3.1 tampoco tocan bloques dentro de un terreno de GriefPrevention o una región de WorldGuard, ni ellas ni los bloques temporales de los creepers; se cambia con {land} en {perf}. Si tu archivo es de una versión anterior, la clave no está: se respetan los dos plugins. Para que no lo hagan en ningún sitio, borra la sección {replace} del archivo de la variante.",
  caNote:
    "Cada una sustituye al 15 % de las criaturas de su tipo que cumplen sus condiciones. El zombi mineral, el esqueleto pálido, la araña abisal y la bruja del tocón, al 8 %; el cofre mímico, al 3 %. Necesitan FreeMinecraftModels para esconderse: sin él salen, pero a la vista.",
  thDisguise: "Se esconde como",
  caUpdateTitle: "Al actualizar desde la 1.2.0",
  caUpdateBody:
    "Si ya tenías {key}, las camufladas empiezan a salir solas. Para apagar una, pon {chance} en su archivo de {dir} y usa {reload}. Para que salga pero no se esconda, quita {trait} de su {traits}.",
  faTitle: "Más familias (1.4.0)",
  faIntro:
    "Desde la 1.4.0 hay 22 variantes más, con modelo propio, de las familias que faltaban: blazes, ghasts, slimes, cubos de magma, phantoms, guardianes, shulkers, wardens, illagers, piglins, hoglins, arañas, ahogados, brujas y endermans.",
  thFa: "Qué hace y dónde sale",
  faRows: [
    { name: "Blaze de almas", id: "soul_blaze", where: "En las fortalezas del valle de almas; sus bolas de fuego marchitan." },
    { name: "Blaze de basalto", id: "basalt_blaze", where: "Su coraza de basalto te empuja si te acercas a golpearlo." },
    { name: "Ghast de almas", id: "soul_ghast", where: "Flota sobre el valle de almas; su fuego te deja a oscuras." },
    { name: "Ghast ígneo", id: "magma_ghast", where: "En los deltas de basalto; cuando acierta, ardes más rato." },
    { name: "Slime tóxico", id: "toxic_slime", where: "En los pantanos; al reventar a veces deja un charco de veneno." },
    { name: "Slime musgoso", id: "moss_slime", where: "En las cuevas frondosas; si lo dejas a medias, se cura." },
    { name: "Cubo de basalto", id: "basalt_magma_cube", where: "En los deltas de basalto; pega como una roca y te lanza." },
    { name: "Phantom de tormenta", id: "storm_phantom", where: "Solo con tormenta eléctrica; su picado aturde." },
    { name: "Phantom de escarcha", id: "frost_phantom", where: "En noches largas sobre la nieve; su picado te entumece." },
    { name: "Guardián abisal", id: "abyssal_guardian", where: "En los monumentos oceánicos; su rayo apaga la luz." },
    { name: "Shulker de coro", id: "chorus_shulker", where: "En las ciudades del End; sus balas tiran de ti hacia él." },
    { name: "Warden resonante", id: "resonant_warden", where: "A veces lo que responde al chillido suena a cristal." },
    { name: "Vindicador verdugo", id: "headsman_vindicator", where: "En las mansiones del bosque; lleva la cara tapada." },
    { name: "Invocador de tormentas", id: "storm_evoker", where: "En las mansiones del bosque; cada hechizo lo escuda." },
    { name: "Saqueador cazador", id: "hunter_pillager", where: "En puestos y patrullas; a veces dispara tres virotes." },
    { name: "Piglin dorado", id: "gilded_piglin", where: "Cubierto de oro; sigue comerciando si tú también llevas." },
    { name: "Bruto fundido", id: "molten_brute", where: "En los bastiones; su hacha sale de la fragua." },
    { name: "Hoglin fúngico", id: "fungal_hoglin", where: "En el bosque carmesí; su embestida suelta esporas que marean." },
    { name: "Araña de la selva", id: "jungle_spider", where: "En la jungla; salta de rama en rama y muerde con veneno." },
    { name: "Ahogado congelado", id: "frozen_drowned", where: "Bajo el hielo de los océanos helados; su tridente entumece." },
    { name: "Bruja del pantano", id: "swamp_witch", where: "En los pantanos; sus pociones dejan un charco a tus pies." },
    { name: "Enderman de almas", id: "soul_enderman", where: "En el valle de almas; no mires sus ojos azules." },
  ],
  faGenerated:
    "Los shulkers, los illagers de las mansiones y los piglins de los bastiones ya están en el terreno cuando se genera: les toca variante una sola vez y solo en terreno nuevo ({reason}).",
  faUpdateTitle: "Al actualizar a la 1.4.0",
  faUpdateBody:
    "Si ya tenías {key}, empiezan a salir solas. Para apagar una, pon {chance} en su archivo de {dir} y usa {reload}. Las criaturas de {mobs} ya no se convierten en otra al ahogarse o congelarse; para permitirlo, escribe {transform} en su archivo.",
  anTitle: "Animales (1.5.0)",
  anIntro:
    "Desde la 1.5.0 hay 21 variantes de animales, con modelo propio y cada una en su bioma. Se ordeñan, esquilan, tiñen, crían, atan, nombran, ensillan y montan como el animal vanilla, y la cría sale como uno de sus padres.",
  anRows: [
    { name: "Vaca de las cumbres", id: "highland_cow", where: "En la taiga y las colinas ventosas; pelo hasta las pezuñas y cuernos anchos." },
    { name: "Cebú de sabana", id: "zebu_cow", where: "En las sabanas; lleva la joroba como una corona." },
    { name: "Carnero montés", id: "mountain_ram", where: "En las colinas ventosas y los prados de altura; cuernos en espiral." },
    { name: "Oveja en flor", id: "blossom_sheep", where: "Entre cerezos y flores; los pétalos se le quedan en la lana." },
    { name: "Cerdo de lodazal", id: "mud_pig", where: "En los pantanos; tanto barro encima que le crecen juncos." },
    { name: "Cerdo trufero", id: "truffle_pig", where: "En el bosque oscuro; su hocico largo encuentra lo que nadie ve." },
    { name: "Urogallo de nieve", id: "snow_grouse", where: "En la taiga nevada; plumón blanco hasta en las patas." },
    { name: "Gallo de selva", id: "jungle_fowl", where: "En las junglas; su cola larga asoma entre las hojas." },
    { name: "Jerbo de las dunas", id: "dune_jerboa", where: "En el desierto; todo orejas y una cola con borla." },
    { name: "Liebre de pradera", id: "meadow_hare", where: "En prados y bosques de flores; las patas más largas del campo." },
    { name: "Cabra glacial", id: "ice_goat", where: "En los picos y laderas nevados; sus cuernos son de hielo." },
    { name: "Champivaca luminosa", id: "glow_mooshroom", where: "En los campos de champiñones; sus setas se ven de noche." },
    { name: "Zorro ceniciento", id: "ash_fox", where: "En arboledas y taigas nevadas; antifaz oscuro y pelaje de ceniza." },
    { name: "Oso de banquisa", id: "iceberg_bear", where: "En los océanos helados y los picos de hielo; lleva un témpano a cuestas." },
    { name: "Armadillo de terracota", id: "terracotta_armadillo", where: "En las badlands; su coraza tiene las mismas capas que la tierra." },
    { name: "Rana de brasa", id: "ember_frog", where: "En los manglares; la garganta le arde al croar." },
    { name: "Murciélago de geoda", id: "geode_bat", where: "Bajo tierra, junto a la amatista; sus alas son de cristal." },
    { name: "Tortuga de arrecife", id: "reef_turtle", where: "En las playas; en su caparazón crece un arrecife." },
    { name: "Delfín de arrecife", id: "reef_dolphin", where: "En los océanos templados; motas naranjas en el lomo." },
    { name: "Calamar abisal", id: "abyssal_squid", where: "En los océanos profundos; dos brazos mucho más largos que el resto." },
    { name: "Calamar farol", id: "lantern_squid", where: "En las cuevas con agua; trae su propio farol." },
  ],
  anCode: `overhaul:
  fauna:
    replace: true    # también los animales (necesita replace-vanilla: true)
    stats: false     # vida, velocidad y daño de sus archivos
    skills: false    # sus rasgos y habilidades
    food: false      # su comida de cría propia`,
  anConfig:
    "Se manejan aparte de los hostiles. Con {stats}, {skills} y {food} en {off}, una vaca con variante solo cambia de aspecto y de botín. Sus topes están en {perf}, apartado {fauna}.",
  anUntouched:
    "No cambian los animales que ya existen, los que tienen nombre, las mascotas domadas ni los de RPGRoll-Ranching. Casi todos los animales nacen con el terreno, así que verás más variantes en terreno nuevo.",
  anUpdateTitle: "Al actualizar a la 1.5.0",
  anUpdateBody:
    "Los animales vienen apagados: el plugin escribe {key} en tu {config}. Para que salgan, ponlo en {value}, con {replace} también en {value}, y usa {reload}. Hay modelos nuevos: después del primer arranque, vuelve a publicar el paquete de recursos ({srp}).",
  orTitle: "Criaturas originales (1.6.0)",
  orIntro:
    "Desde la 1.6.0 hay 20 criaturas que no son variantes de ninguna vanilla: tienen su propio modelo, sonidos y botín, y no sustituyen a nadie. Solo usan por dentro la IA de una criatura vanilla.",
  orThCreature: "Criatura",
  orRows: [
    { name: "Ciervo", id: "deer", where: "En bosques y taigas, en grupo; si te ve de pie, huye." },
    { name: "Jabalí", id: "boar", where: "En los bosques, solo o en piara; no lo toques si no quieres que te embista." },
    { name: "Oso pardo", id: "bear", where: "En taigas y bosques; no busca pelea, pero pega más que nadie." },
    { name: "Puma", id: "puma", where: "En sabanas y colinas ventosas; caza ovejas y conejos sin dueño, y a ti solo si la tocas." },
    { name: "Mapache", id: "raccoon", where: "De noche en los bosques; lo que dejes en el suelo se lo lleva, y lo suelta al morir." },
    { name: "Búho", id: "owl", where: "De noche en la taiga y el bosque oscuro; si ulula agudo, hay algo cerca." },
    { name: "Cuervo", id: "crow", where: "En las llanuras y el jardín pálido, en bandada; levanta el vuelo si te acercas." },
    { name: "Águila", id: "eagle", where: "De día sobre las montañas; sus plumas son las más grandes." },
    { name: "Mariposa", id: "butterfly", where: "De día entre las flores de prados, cerezos y bosques floridos." },
    { name: "Luciérnagas", id: "firefly", where: "De noche en pantanos y manglares; un enjambre de luces que no alumbra el suelo." },
    { name: "Escarabajo", id: "beetle", where: "En bosques y selvas, por el suelo; su caparazón tornasolado sirve de ingrediente." },
    { name: "Serpiente", id: "snake", where: "En selvas, pantanos y desiertos; poca vida, pero su mordedura envenena." },
    { name: "Escorpión", id: "scorpion", where: "De noche en desiertos y tierras baldías; su aguijón envenena y frena." },
    { name: "Cocodrilo", id: "crocodile", where: "En pantanos y manglares, bajo el agua; no sueltes la orilla." },
    { name: "Cangrejo", id: "crab", where: "En las playas; poca cosa, pero buena comida." },
    { name: "Medusa", id: "jellyfish", where: "En los océanos templados; pica a quien la golpea de cerca." },
    { name: "Tiburón", id: "shark", where: "En los océanos profundos; te ignora hasta que lo golpeas." },
    { name: "Ciervo de musgo", id: "moss_stag", where: "En las cuevas frondosas, muy de vez en cuando; en sus astas crecen bayas luminosas." },
    { name: "Lagarto de ascuas", id: "ember_lizard", where: "En los deltas de basalto; anda sobre la lava como tú sobre la hierba." },
    { name: "Polilla del vacío", id: "void_moth", where: "En las islas exteriores del End; deja tras de sí un polvo violeta." },
  ],
  orBase:
    "No se ordeñan, crían, doman ni montan. La correa y la etiqueta sí valen, y con nombre o correa se quedan en el mundo; las demás se van al descargarse su zona. Sus topes están en {perf}, apartado {originals}.",
  orFmm:
    "Necesitan FreeMinecraftModels: sin él no aparece ninguna. El brillo de las luciérnagas y de otras criaturas luminosas solo se ve con FreeMinecraftModels 2.14 o posterior.",
  orMakeTitle: "Crear la tuya",
  orMake:
    "Copia {tpl}, ponle {orig} y añade una regla en {rules} que diga dónde sale. Sin modelo o sin regla no aparece sola. {validate} dice qué está mal escrito.",
  orCode: `# variants/original/mi_ibice.yml
id: mi_ibice
original: true
entity: GOAT                  # la que le presta la IA
family: mi_ibice
display-name: "&6Íbice"
stats:
  max_health: 12
traits: [flee]                # huye si te acercas de pie
remove-goals: [tempt, breed]  # lo que su base haría y ella no
sounds:
  ambient: entity.goat.ambient
  hurt: entity.goat.hurt
  death: entity.goat.death
model:
  id: mi_ibice                  # models/mi_ibice.bbmodel

# spawn-rules/mi_ibice.yml
id: mi_ibice
variant: mi_ibice
environment: NORMAL
biomes: [stony_peaks, jagged_peaks]
chance: 0.02
place: SURFACE                # SURFACE, CAVE, WATER o AIR
group: [1, 3]
min-player-distance: 24`,
  elRows: [
    { name: "Veloz", id: "swift", does: "Un 25 % más rápida." },
    { name: "Acorazado", id: "armored", does: "6 de armadura, cuesta empujarla y anda algo más lenta." },
    { name: "Regenerador", id: "regenerating", does: "Si pasa 5 segundos sin recibir daño, se cura 1 por segundo." },
    { name: "Berserker", id: "berserker", does: "Con poca vida, más velocidad y más fuerza." },
    { name: "Vampírico", id: "vampiric", does: "Se cura 3 de vida con cada golpe que da." },
    { name: "Ígneo", id: "fiery", does: "Sus golpes queman, y casi no le afecta el fuego." },
    { name: "Glaciar", id: "glacial", does: "Sus golpes te frenan, y resiste el hielo." },
    { name: "Venenoso", id: "venomous", does: "Sus golpes envenenan." },
    { name: "Explosivo", id: "volatile", does: "Al morir dibuja un círculo: tienes segundo y medio para salir. No rompe bloques." },
    { name: "Espectral", id: "spectral", does: "Las flechas le hacen la mitad y, al golpearla, a veces se vuelve invisible dos segundos." },
    { name: "Invocador", id: "summoner", does: "Dos veces por pelea llama a dos de los suyos, que no dan botín y se van con ella." },
    { name: "Protector", id: "protector", does: "Da resistencia a los hostiles que tenga a 8 bloques; a ella no." },
    { name: "Teletransportador", id: "blinking", does: "Aparece a tu lado cada pocos segundos, con aviso medio segundo antes." },
    { name: "Gigante", id: "giant", does: "Más grande, con más vida y más empuje, pero más lenta." },
    { name: "Corrupto", id: "corrupted", does: "Sus golpes descomponen y al morir deja una nube igual." },
    { name: "Arcano", id: "arcane", does: "Un escudo de 4 de vida que vuelve a los 15 segundos, y la magia le hace la mitad." },
  ],
  jfTitle: "Jefes con altar",
  jfIntro: "Catorce jefes que se llaman en un altar. Pon el bloque del centro y cuatro iguales en sus esquinas en diagonal, a la misma altura, y usa el del centro con la ofrenda en la mano. {altars} enseña a los jugadores cómo se hace cada uno.",
  jfHead: ["Jefe", "Altar", "Ofrenda", "Dónde", "Vida", "Para volver a cobrar", "Premio de cada participante"],
  jfRows: [["Guardián del bosque", "Adoquín musgoso y 4 troncos de roble", "1 manzana dorada", "Bosques", "1000", "30 min", "Esmeraldas, manzanas doradas y libros"], ["Rey de las criptas", "Pizarra profunda cincelada y 4 bloques de hueso", "4 bloques de oro", "Por debajo de y = 0", "900", "45 min", "Diamantes, libros y, con suerte, un tótem"], ["Señor infernal", "Piedra negra dorada y 4 bloques de magma", "2 lágrimas de ghast", "Desiertos del Nether", "900", "60 min", "Diamantes, restos de netherita y, con suerte, una plantilla de mejora"], ["Reina arácnida (1.9.0)", "Tronco de roble oscuro y 4 lanas blancas", "4 ojos de araña fermentados", "Bosque oscuro y jardín pálido", "950", "30 min", "Esmeraldas, telarañas y, con suerte, un libro"], ["Titán glaciar (1.9.0)", "Hielo compacto y 4 bloques de nieve", "4 hielos azules", "Picos helados y dentados, laderas nevadas y púas de hielo", "950", "45 min", "Diamantes, hielo azul y, con suerte, un libro"], ["Caballero espectral (1.9.0)", "Ladrillos de piedra cincelados y 4 faroles de almas", "2 membranas de fantasma", "Llanuras y praderas, de noche", "850", "45 min", "Diamantes y, con suerte, un libro o un tótem"], ["Coloso de piedra (1.9.0)", "Ladrillos de piedra agrietados y 4 andesitas pulidas", "4 bloques de hierro", "Colinas ventosas y picos pedregosos", "1000", "60 min", "Diamantes, bloques de hierro y, con suerte, restos de netherita"], ["Devorador del vacío (1.9.0)", "Ladrillos de piedra del End y 4 pilares de púrpura", "2 caparazones de shulker", "Tierras altas y medias del End", "1050", "60 min", "Diamantes, restos de netherita y, con suerte, una plantilla de mejora"], ["Mímico ancestral (1.11.0)", "Cofre y 4 bloques de musgo", "2 manzanas doradas", "Junglas", "1250", "30 min", "Esmeraldas, oro y, con suerte, una plantilla de adorno"], ["Serpiente abisal (1.11.0)", "Prismarina oscura y 4 linternas del mar", "1 corazón del mar", "Costas pedregosas", "950", "45 min", "Diamantes, cristales de prismarina y, con suerte, un tridente"], ["Guardián celestial (1.11.0)", "Bloque de cuarzo cincelado y 4 troncos de cerezo", "8 polvos de piedra luminosa", "Arboleda de cerezos, de día", "600", "45 min", "Diamantes, frascos de experiencia y, con suerte, un tótem"], ["Gólem cristalino (1.11.0)", "Bloque de amatista y 4 bloques de espeleotema", "8 fragmentos de amatista", "Cuevas de espeleotemas", "900", "60 min", "Diamantes, amatista y, con suerte, un núcleo pesado"], ["Bestia corrupta (1.11.0)", "Bloque de verrugas del Nether y 4 hongoluces", "4 lágrimas de ghast", "Bosque carmesí", "1050", "60 min", "Diamantes, restos de netherita y, con suerte, una plantilla de adorno"], ["Dragón elemental (1.11.0)", "Bloque de magma y 4 terracotas rojas", "4 alientos de dragón", "Tierras baldías", "600", "60 min", "Diamantes, restos de netherita y, con suerte, unos élitros"]],
  jfFight: "Hace falta espacio libre alrededor y por encima. Cada ataque se dibuja en el suelo antes de golpear, así que se puede esquivar, y a media vida el jefe se enfurece. Tiene un 60 % más de vida por cada jugador de más. Cobra quien le quite al menos el 5 % de la vida. En terrenos y regiones protegidos no se puede, salvo que el altar lo permita.",
  jfMakeTitle: "Crear el tuyo",
  jfMake: "El jefe es una criatura de {mobs} con {attacks} y {phases}; su altar, un archivo de {enc}. {val} dice qué está mal escrito, y {cmd} lista, empieza o corta peleas.",
  jfCode: "# encounters/mi_altar.yml\nid: mi_altar\nmob: crypt_king            # id de mobs/\naltar: {center: OBSIDIAN, corners: CRYING_OBSIDIAN}\noffering: {item: DIAMOND, amount: 1}\nmax-y: 0                   # solo bajo tierra\narena: {radius: 18, min-open-height: 4}\nplayer-cooldown: 45m",
  jfMagicTitle: "Jefes que lanzan hechizos (1.9.0)",
  jfMagic: "El Titán, el Caballero y el Devorador lanzan hechizos de {magic} 1.1.14 o posterior. Sin él, esos ataques no salen y pelean con los demás. Cualquier criatura de {mobs} puede hacerlo con {cast}, en un ataque, una habilidad o un evento: solo alcanza a jugadores, no rompe bloques y se corta si la criatura muere. {from} dice si sale de la criatura ({self}) o de la marca del suelo ({at}), y {power} multiplica su daño.",
  jfMagicCode: "# dentro de attacks.list, en un archivo de mobs/\nlanza:\n  shape: LINE               # la marca avisa; el hechizo sale hacia ella\n  size: 22\n  width: 2.4\n  warn: 1.1s\n  end:\n    - {type: CAST_SPELL, spell: ice_spear, from: SELF, power: 1}",
  jfUpdate190: "Si actualizas desde la 1.8.0 con los jefes encendidos, los cinco nuevos aparecen solos. Traen modelo: vuelve a publicar el paquete de recursos ({srp}).",
  jfFlyTitle: "Jefes que vuelan (1.11.0)",
  jfFly: "El Guardián y el Dragón suben, atacan desde el aire y bajan solos. Si pierden bastante vida arriba, caen aturdidos. Con {flight}, cualquier criatura de {mobs} vuela. Cada ataque dice en {while} desde dónde se usa: {ground} (si no se escribe), {air} o {any}; hace falta al menos uno de los dos últimos. Sin 4 bloques libres encima no despega.",
  jfFlyCode: "flight:\n  height: 7        # bloques sobre el suelo\n  speed: 0.5       # bloques por tick\n  air: 10s         # cuánto aguanta arriba\n  ground: 14s      # cuánto está abajo: que sea más que air\n  knock-down: 6    # perder un 6 % de su vida volando lo tira; 0 = nunca\n  stunned: 4s",
  jfPartsTitle: "Jefes por partes (1.11.0)",
  jfParts: "A la Serpiente se le pega en cualquier tramo; al Gólem hay que romperle los cristales para quitarle la coraza. Con {parts} montas los tuyos: hasta doce partes, cada una con su modelo, en cadena ({chain}) o clavadas al cuerpo ({fixed}). Un golpe que alcance a varias cuenta una vez.",
  jfPartsCode: "parts:\n  body:\n    model: rpgroll_abyssal_serpent_body\n    follow: CHAIN    # va por donde pasó la cabeza\n    count: 4\n    spacing: 1.5     # bloques hasta la anterior\n    damage: 0.7      # qué parte del golpe le llega al jefe\n  crystals:\n    model: rpgroll_crystal_golem_crystal\n    follow: FIXED\n    at: [[0.9, 2.2, 0], [-0.9, 2.2, 0]]\n    damage: 0.3\n    health: 60       # se rompe; sin health, no\n    armor: true      # mientras quede una, el jefe recibe un 80 % menos\n    respawn: 40s",
  jfMovesTitle: "Ataques nuevos (1.11.0)",
  jfMoves: "{safe} golpea toda la arena menos los refugios que se marcan. {burrow} hunde a la criatura y la saca en la marca, {grab} atrapa a un jugador hasta que sus compañeros la golpeen o pase el tiempo, {fly} la hace despegar y {dive} caer en picado.",
  jfUpdate1110: "Si vienes de una versión anterior con los jefes encendidos, los seis de la 1.11.0 aparecen solos. Traen modelo: vuelve a publicar el paquete de recursos ({srp}). Los críticos de RPGRoll contra criaturas con modelo quitaban el doble o más; ya quitan la mitad más.",
  pfTitle: "IA de las criaturas (1.8.0, 1.10.0 y 1.12.0)",
  pfIntro: "Con la IA encendida, cada criatura pelea según un perfil de {dir}. La vida y el daño no cambian, pero son más difíciles.",
  pfHead: ["Perfil", "Cómo pelea", "Quién lo lleva"],
  pfRows: [["brute", "De frente", "Zombis, husks, ahogados, vindicadores, devastadores, arañas"], ["pack", "Dos atacan y los demás rodean, por turnos", "Esqueletos del Wither, lepismas, endermites"], ["assassin", "Busca la espalda, pega y se aparta", "Arañas de cueva"], ["archer", "Guarda distancia y dispara", "Esqueletos, saqueadores, brujas"], ["stalker", "Se acerca por donde no miras", "Creepers"], ["coward", "Huye con poca vida y vuelve", "Quien tú digas"], ["boss", "Elige el ataque según el momento", "Criaturas de mobs/ con barra de jefe"], ["beast", "Embiste y no se cubre", "Osos polares, oso, jabalí, cocodrilo"], ["berserk", "Ni espera turno ni se aparta de las explosiones", "Élite berserker, vindicador verdugo"], ["bodyguard", "Se planta delante de los suyos", "Élites blindada y protectora, zombi mineral"], ["flyer / slime", "Se mueve como en Minecraft; elige objetivo y esquiva flechas", "Blazes, ghasts, fantasmas, vex, slimes y cubos de magma"], ["duelist", "Gira cerca y entra a pegar", "Caballero espectral"], ["warlord", "Gira a media distancia", "Señor infernal"], ["commander", "Gira a media distancia y entra cada poco", "Rey de las criptas"], ["dragon", "Como warlord, pero más lejos y entra menos", "Dragón elemental"], ["skirmisher", "Pega y se aparta", "Reina arácnida"], ["juggernaut", "No para de avanzar", "Titán glaciar, Coloso de piedra"], ["predator", "Va a por el herido o el que se cura", "Devorador del vacío"]],
  pfAll: "Todas rodean a quien se cubre con el escudo, buscan a quien pierden de vista, se ponen a cubierto si les pegan desde donde no llegan, saltan hasta tres bloques y se apartan de las explosiones, salvo que su perfil diga otra cosa.",
  pfTeam: "Desde la 1.12.0, huir en línea recta ya no basta. Con {track}, si te pierden siguen por donde has doblado, y si son varias se abren en abanico: dobla otra esquina para despistarlas. Con {cut}, de 0 a 1, van a donde vas a estar cuando corres de lado: cambia de dirección. Con {around}, si ya te atacan dos por un lado, las demás entran por otro; con {hurry} corren más mientras rodean, para alcanzarte aunque los golpes te empujen hacia atrás (1.12.3). Si un perfil no lleva una de estas claves, no lo hace; los de jefe no las llevan.",
  pfWho: "{rules} dice qué perfil lleva cada tipo y a cuáles se aplica: de fábrica, a las de {mobs}, a las variantes y a las que sacan otros plugins, no a las que aparecen solas sin variante ni a las de generadores. Los wardens, breezes, shulkers y guardianes siguen con la IA del juego; los piglins y hoglins, también, salvo los de {mobs}. Una criatura elige la suya con {prof}, una variante o una élite con {vprof}, y {none} la deja como en Minecraft. {cmd} enseña qué hace cada una a tu alrededor.",
  pfBoss: "Los jefes aprenden durante la fase: repiten menos el ataque que esquivas. Si te curas a la vista y tienen listo un ataque para eso, no esperan. Con {lead}, de 0 a 1 en un ataque, apuntan hacia donde vas: cambia de dirección para esquivarlo. Con {kiting}, un ataque sale más si peleas de lejos.",
  pfUpdate: "Al actualizar, los archivos de {dirs} que no editaste se actualizan solos. Los que editaste no se tocan: la versión nueva queda en {updates} para que la compares.",
  jfUpdateTitle: "Al actualizar a la 1.8.0",
  jfUpdateBody: "Las dos cosas vienen apagadas. Para encenderlas, pon {bosses} y {ai} en {config} y usa {reload}. Hay tres modelos nuevos y un menú dibujado: después del primer arranque, vuelve a publicar el paquete de recursos ({srp}). Con FreeMinecraftModels, la espada hacía un quinto de su daño a las criaturas con modelo; ya hace el completo, así que mueren bastante antes.",
  xEncounter: "Lista las peleas en marcha, empieza una donde estás sin altar o las corta todas.",
  xAi: "Las criaturas con perfil a 32 bloques: qué hacen, a quién atacan y cuánto cuesta.",
  xAltars: "Los altares: qué bloques llevan, su ofrenda y cuánto te falta para volver a cobrar.",
  elTitle: "Élites y dificultad (1.7.0)",
  elIntro:
    "Desde la 1.7.0, una criatura con rareza puede traer además modificadores: uno en 1 de cada 4 raros, uno en todos los legendarios y dos o tres en los galácticos. Sus nombres salen en la barra de vida. Hacen falta las rarezas ({rarities}) encendidas.",
  elThName: "Modificador",
  elThDoes: "Qué hace",
  elLimits:
    "Hay combinaciones que nunca salen juntas, y si una criatura fuera a aguantar más de 45 segundos de golpes con una espada de diamante, se sortea otro modificador. Todo eso, y qué rareza trae cuántos, está en {rules}. Los topes de élites vivas están en {perf}, apartado {elites}: de fábrica, 4 por jugador.",
  elLoot:
    "Al matarla un jugador da un premio extra por cada modificador ({loot}). No lo dan las que salen de un generador ni las que pierden la mitad de su vida o más por algo que no sea un jugador: una granja de caída no lo cobra.",
  elMakeTitle: "Crear el tuyo",
  elMake:
    "Un archivo en {dir} es un modificador nuevo. Puede sumar o multiplicar atributos, resistir tipos de daño y usar habilidades de {behaviors} y rasgos de {traits}. {validate} dice qué está mal escrito.",
  elCode: `# elites/mi_blindado.yml
id: mi_blindado
name: "&3Blindado"
weight: 5                      # frente a los demás, que valen 10
exclude-entities: [CREEPER]    # a quién no le toca
add:
  armor: 4
multipliers:
  health: 1.2
  movement: 0.95
resistances:
  arrow: 30                    # %, como mucho 80
abilities: [elite_venomous]    # de behaviors/
particle: CRIT`,
  diTitle: "Dificultad",
  diBody:
    "Aparte, {difficulty} multiplica la vida, el daño y la experiencia de los hostiles según el mundo o la dimensión, la región y el nivel de personaje de los jugadores a 48 bloques. Cuenta el nivel del medio, así que un veterano no castiga a sus amigos novatos. El nivel necesita el núcleo RPGRoll; lo demás, no. Se fija al aparecer la criatura. {here} dice cuánto vale donde estás.",
  elUpdateTitle: "Al actualizar a la 1.7.0",
  elUpdateBody:
    "Las dos cosas vienen apagadas. Para encenderlas, pon {elites} o {difficulty} en {config} y usa {reload}. En una instalación nueva, las élites vienen encendidas y la dificultad apagada. No hay modelos nuevos: no hace falta volver a publicar el paquete de recursos.",
  orUpdateTitle: "Al actualizar a la 1.6.0",
  orUpdateBody:
    "Las originales vienen apagadas: el plugin escribe {key} en tu {config}. Para que salgan, ponlo en {value} y usa {reload}; no dependen de {replace}. Hay modelos nuevos: después del primer arranque, vuelve a publicar el paquete de recursos ({srp}).",
  hdTitle: "Esconderse y emboscar",
  hdIntro:
    "{hide} va en un rasgo y vale para todas las variantes que lo usan. La variante puede llevar su propio {hide}, que solo cambia las claves que escribe. {file} trae todas las claves explicadas, y {template} es un ejemplo completo.",
  hdDisguise:
    "Los bloques del disfraz son los del juego, dibujados solo mientras está escondida: no chocan ni se pueden romper. Tienen que tapar a la criatura entera; a la altura de los ojos de arañas y endermans pon un bloque lleno, porque brillan aunque sean invisibles.",
  hdSkills:
    "Lo que pasa al salir y al esconderse son habilidades con los disparadores {reveal} y {hideTrigger}.",
  thKey: "Clave",
  thEffect: "Qué hace",
  kOnBlocks: "Suelos donde se esconde; [ANY] es cualquiera sólido.",
  kDisguise: "Bloques con los que se tapa, de abajo arriba.",
  kReplace:
    "Se mete en bloques que ya estaban: cuáles, cuántos, hasta dónde busca y cuánto tardan en volver.",
  kNeedsModel: "Sin modelo no se esconde.",
  kReveal:
    "Cómo sale: distancia, distancia agachado, si tiene que verte, al golpearla, al tocarla y si ataca.",
  kReturn: "Segundos sin objetivo para volver a esconderse; 0 es nunca.",
  kParticle: "La pista: partícula, bloque, cantidad, cada cuánto y a qué distancia se ve.",
  fbTitle: "Lo que tiene prohibido",
  fbBody:
    "{forbid} va en el rasgo, en la variante o en los dos, y se suman. {allow} en la variante quita una heredada. Valores: {values}. Las criaturas que no se tocan nunca están en {catalog} ({protect}).",
  caRows: [
    { id: "forest_zombie", name: "Zombi de hojarasca", where: "Bosque y bosque de flores", disguise: "Hojas de roble" },
    { id: "dune_husk", name: "Momia de las dunas", where: "Desierto", disguise: "Arena con arbusto seco" },
    { id: "badlands_zombie", name: "Zombi de terracota", where: "Badlands y sus variantes", disguise: "Terracota" },
    { id: "snow_zombie", name: "Zombi de nieve", where: "Llanura y taiga nevadas, y arboleda", disguise: "Montículo de nieve" },
    { id: "swamp_zombie", name: "Zombi del cieno", where: "Pantano y manglar", disguise: "Barro con arbusto de luciérnagas" },
    { id: "mushroom_zombie", name: "Zombi seta", where: "Bosque oscuro", disguise: "Seta gigante *" },
    { id: "hay_zombie", name: "Zombi de heno", where: "Llanura y llanura de girasoles", disguise: "Bala de heno" },
    { id: "moss_zombie", name: "Zombi de musgo", where: "Cuevas frondosas", disguise: "Roca con musgo" },
    { id: "ore_zombie", name: "Zombi mineral", where: "Bajo tierra, de y=0 a y=60", disguise: "Piedra con mena de hierro" },
    { id: "jungle_zombie", name: "Zombi melón", where: "Jungla y jungla dispersa", disguise: "Melón" },
    { id: "birch_skeleton", name: "Esqueleto de abedul", where: "Bosques de abedul", disguise: "Tronco de abedul *" },
    { id: "spruce_skeleton", name: "Esqueleto de abeto", where: "Taigas", disguise: "Tronco de abeto *" },
    { id: "bamboo_skeleton", name: "Esqueleto de bambú", where: "Jungla de bambú", disguise: "Bambú" },
    { id: "cactus_skeleton", name: "Esqueleto cactus", where: "Desierto", disguise: "Cactus en flor" },
    { id: "dripstone_skeleton", name: "Esqueleto estalagmita", where: "Cuevas de espeleotemas", disguise: "Estalagmita" },
    { id: "ice_skeleton", name: "Esqueleto de hielo", where: "Picos de hielo y llanura nevada", disguise: "Hielo compacto" },
    { id: "mangrove_skeleton", name: "Esqueleto de manglar", where: "Manglar", disguise: "Raíces de mangle *" },
    { id: "pale_skeleton", name: "Esqueleto pálido", where: "Jardín pálido", disguise: "Tronco de roble pálido *" },
    { id: "cherry_skeleton", name: "Esqueleto de cerezo", where: "Arboleda de cerezos", disguise: "Tronco de cerezo *" },
    { id: "fossil_skeleton", name: "Esqueleto fósil", where: "Valle de arena de almas (Nether)", disguise: "Bloques de hueso" },
    { id: "rock_spider", name: "Araña de roca", where: "Picos de piedra y colinas ventosas", disguise: "Piedra" },
    { id: "flower_spider", name: "Araña flor", where: "Bosque de flores y prado", disguise: "Hierba con una flor" },
    { id: "savanna_spider", name: "Araña de la sabana", where: "Sabanas", disguise: "Barro compacto con hierba seca" },
    { id: "abyssal_spider", name: "Araña abisal", where: "Bajo tierra, por debajo de y=0", disguise: "Mena de redstone de pizarra profunda" },
    { id: "mimic_spider", name: "Cofre mímico", where: "Bajo tierra, de y=0 a y=50", disguise: "Cofre" },
    { id: "coral_drowned", name: "Ahogado de coral", where: "Océano cálido", disguise: "Coral" },
    { id: "kelp_drowned", name: "Ahogado de algas", where: "Ríos y océanos, menos los cálidos y los helados", disguise: "Algas" },
    { id: "stump_witch", name: "Bruja del tocón", where: "Taigas y bosque oscuro", disguise: "Tocón de abeto con seta" },
    { id: "warped_enderman", name: "Enderman distorsionado", where: "Bosque distorsionado (Nether)", disguise: "Hongo distorsionado gigante *" },
    { id: "chorus_enderman", name: "Enderman de coro", where: "Tierras altas del End", disguise: "Planta de coro" },
  ],
  ccTitle: "Crear criaturas con archivos",
  ccIntro:
    "Todo el contenido del overhaul son archivos de {dir}. Una variante nueva de cualquier familia (zombis, esqueletos, arañas, vacas…) es un archivo y {reload}, sin tocar código.",
  thFolder: "Carpeta",
  thDefines: "Qué define",
  fVariants: "Variantes: dónde salen, vida, rasgos, habilidades, modelo y botín",
  fTraits: "Rasgos pasivos: inmunidades, efectos, esconderse, saltar, curarse, reflejar proyectiles…",
  fBehaviors: "Habilidades: disparador, probabilidad, espera y acciones",
  fLoot: "Tablas de botín",
  fSpawnRules: "Apariciones extra en biomas donde la criatura vanilla no sale",
  fModels: "Modelos .bbmodel de Blockbench para FreeMinecraftModels",
  liSubfolders: "Se leen también las subcarpetas. El nombre del archivo da igual: cuenta su {id}.",
  liTemplates:
    "Los archivos que empiezan por {u} no se cargan: son plantillas. Vienen {zombie}, {skeleton} y {ambush}.",
  liUpdates: "Al actualizar el plugin no se pisa lo que editaste: la versión nueva queda en {dir}.",
  liValidate:
    "{cmd} dice qué está mal escrito: rasgos, habilidades, tablas, biomas, bloques, efectos, partículas y estadísticas que no existen.",
  ccStepsBody:
    "Para una variante nueva, copia una plantilla a, por ejemplo, {file}, cambia {id} y {entity} (los dos únicos campos obligatorios) y usa {reload}. {entity} es cualquier criatura con {support} en {catalog}. {spawn} la invoca para probarla.",
  ccStatsBody:
    "{stats} acepta cualquier atributo de Minecraft por su nombre ({examples}) con su valor final, o con {mult} detrás para multiplicar el vanilla. En las que explotan, {radius} multiplica el radio (máximo 1) y {block} evita que rompan bloques.",
  ccTraitBody:
    "Un rasgo es un archivo de {dir} y se usa con {use} en la variante. Todo menos {id} es opcional y se combina:",
  ccTraitFile: "traits/mi_rasgo.yml",
  ccModelBody:
    "Para un modelo, guarda el {bbmodel} en {dir} y pon su nombre, sin extensión, en {modelId}. Las animaciones {anims} se usan solas y, en los creepers, también {fuse}. Cambiar {modelId} no cambia el modelo de las criaturas que ya están vivas.",
  ccApiTitle: "Desde otro plugin",
  ccApiBody:
    "Con {depend} en tu plugin.yml, {install} copia las carpetas de contenido de tu jar, y {trait} y {action} añaden rasgos y acciones en código. Para traducir el nombre de una variante, usa {key} en los archivos de lang/.",

  guiTitle: "GUI: navegador y editor",
  guiBody:
    "{browser} abre un navegador paginado con búsqueda y filtro por categoría. Click sobre un mob abre el editor completo, con un botón por componente:",
  liGuiIdentity:
    "Identidad, Modelo, Stats, Resistencias/Debilidades — edición directa con clicks (+1/+10, alternar, ciclar) y prompts de chat para texto.",
  liGuiAi:
    "IA — activar/desactivar goals, ajustar rango/huida/velocidad, gestionar puntos de patrulla y región a proteger.",
  liGuiSkills: "Skills y Triggers — lista de acciones por evento, alta rápida con sintaxis {fmt} por chat.",
  liGuiPhases: "Fases — umbral de vida, multiplicadores de stat, y qué skills ya existentes se suman en esa fase.",
  liGuiLoot: "Loot, BossBar, Diálogos, Reglas de spawn, Datos custom.",
  noHistoryTitle: "Sin historial, versionado ni import/export",
  noHistoryBody:
    "A diferencia de lo que se planteó originalmente, este editor no guarda versiones anteriores ni permite importar/exportar definiciones — cada “Guardar” sobreescribe el YAML en disco directamente.",

  cmdTitle: "Comandos",
  thCommand: "Comando",
  xSpawn: "Invoca un mob en la ubicación del jugador indicado (o la tuya).",
  xList: "Lista definiciones cargadas, opcionalmente filtradas.",
  xInfo: "Muestra stats y componentes resumidos de una definición.",
  xReload: "Recarga el config.yml y todas las definiciones desde disco.",
  xKillall: "Elimina todos los mobs activos, opcionalmente de una sola definición.",
  xCreate: "Crea un mob base y abre el editor directo.",
  xBrowser: "Abre el navegador gráfico.",
  xEditor: "Abre el editor gráfico directo sobre una definición.",
  xVariants: "Lista las variantes cargadas, con su probabilidad y rareza.",
  xOverhaul: "Revisa el contenido y dice qué está mal escrito.",
  xRules: "Enseña las reglas de una variante.",
  xHere: "Dice qué variantes podrían salir donde estás y, de las demás, qué condición falla.",
  xElites: "Lista los modificadores de élite: id, nombre, peso y a quién no le tocan.",
  xElite: "Pone esos modificadores a la criatura que miras; con none se los quita. Necesita las élites encendidas.",
  xSet: "Cambia una estadística de una variante y la guarda; vale para las nuevas apariciones.",
  xEvent: "Activa o detiene un evento en un mundo. Las condiciones lo leen como la etiqueta event:<id>.",
  xPerf: "Variantes seguidas, rechazadas por tope y coste de la tarea periódica.",
  permNote: "Todos requieren {perm} (default: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro:
    "Expansión {exp} — a diferencia de los demás addons, la mayoría son globales al servidor (conteos), no por jugador. La excepción es {nearest}, que busca el mob RPGRoll vivo más cercano al jugador (hasta 64 bloques) en su mismo mundo.",
  thPlaceholder: "Placeholder",
  thValue: "Valor",
  pActive: "Mobs RPGRoll vivos ahora mismo, en todos los mundos.",
  pActiveCat: "Igual, filtrado por categoría (NORMAL, MINI_BOSS, etc.).",
  pDefs: "Cantidad de definiciones de mob cargadas.",
  pNearestName: "Nombre del mob RPGRoll más cercano al jugador.",
  pNearestHealth: "Su vida actual/máxima.",
  pNearestDistance: "Distancia en bloques.",

  mfId: "Id",
  mfCategory: "Categoría",
  mfDisplayName: "Nombre visible",
  mfBaseEntity: "Tipo de entidad base (Bukkit)",
  mfLevel: "Nivel",
  mfRarity: "Rareza (id)",
  mfTags: "Tags",
  mfDescription: "Descripción",
  mfModel: "Modelo",
  mfScale: "Escala",
  mfGlow: "Brillo",
  mfInvisible: "Invisible",
  mfStats: "Stats (speed va en centésimas: un zombi es 23, no 100)",
  mfResistances: "Resistencias",
  mfAi: "IA",
  mfGoals: "Goals (orden de prioridad)",
  mfAggro: "Rango de aggro",
  mfFlee: "% de vida para huir",
  mfMoveSpeed: "Velocidad de movimiento",

  rfId: "Id",
  rfWorld: "Mundo",
  rfMin: "Esquina mínima",
  rfMax: "Esquina máxima",
};

export type MobsCopy = typeof es;

const en: MobsCopy = {
  title: "Mobs and bosses (RPGRoll-Mobs)",
  intro:
    "A custom creature engine: normal mobs, mini-bosses and bosses with phases, its own AI, resistances, loot with chance rolls and bossbar/dialogue — all defined in YAML, with a graphical editor included.",

  scopeTitle: "Scope of this first version: the PvE core, in depth",
  scopeBody:
    "RPGRoll-Mobs prioritizes real depth in mob definition, the combat engine, behavior and boss phases. To look different it has two paths: animated 3D models with FreeMinecraftModels (free, optional — see {models3d}) or static skins with no dependency at all via {skins}. It does not integrate with ModelEngine/BetterModel or WorldGuard/WorldEdit.",
  models3dLink: "3D models",

  reqTitle: "Requirements",
  reqBody1:
    "Without RPGRoll-Items or RPGRoll-Quests installed, everything still works: a mob's equipment falls back to a plain vanilla {material}, {item} loot does too, and {quest} loot simply does nothing. Without",
  reqBody2:
    ", a mob's {skins} simply do not appear as a configurable option (nothing breaks — the mob looks normally vanilla).",
  skinsLink: "visual skins",

  philTitle: "A mob is a composition of independent systems",
  philBody:
    "Each {def} is a {record} that brings together 21 components: identity, model, stats, resistances, weaknesses, AI, skills, triggers, phases, loot, bossbar, dialogue, spawn rules and custom data. No component is required except {id} and {baseType} — everything else has a reasonable default.",
  recordWord: "record",

  aiTitle: "Simulated AI, not vanilla",
  aiBody:
    "Bukkit/Paper does not expose Minecraft's real {pathfindingGoals} system (it is internal to NMS). Instead of using reflection, every RPGRoll mob starts with {setAware} — turning off {all} vanilla AI — and a task of its own ({task}) runs every 10 ticks evaluating its {goals} in priority order, moving it with {moveTo} and {setTarget}.",
  pathfindingGoals: "pathfinding goals",
  allWord: "all",
  thGoal: "Goal",
  thWhat: "What it does",
  gAttack:
    "Finds the nearest survival/adventure player within aggro range, chases them and attacks in melee.",
  gFlee: "If health drops below {pct}, it flees in the opposite direction from its current target.",
  gPatrol: "Walks {points} (a list of {xyz} coordinates) in order, cycling.",
  gGuard: "If it leaves the region named in {region}, it walks back to its center.",
  gDefend: "If a nearby mob of the same definition has a target, this mob attacks that player too.",
  gFollow: "Follows the nearest mob of the same definition.",
  gStay:
    "Does nothing — useful as the last goal in the list, or for purely decorative/merchant mobs.",
  goalTip:
    "Goals are evaluated {inOrder} in {goals} — the first one that applies that tick wins. A mob with {example} prioritizes fleeing over fighting as soon as it crosses the health threshold.",
  inOrderWord: "in the order they appear",

  combatTitle: "Combat engine",
  combatIntro: "The stats really apply, they are not just cosmetic:",
  liAttrs: "{names} — mapped to real vanilla attributes ({attrs}) on spawn.",
  attrNames: "health / speed / armor / knockback_resistance",
  liDamage:
    "{names} — resolved in the mob's own melee attack: {accuracy} is the chance not to miss, {crit} apply an extra multiplier.",
  damageNames: "damage / accuracy / critical_chance / critical_damage",
  liDodge:
    "{name} — the chance to completely negate any incoming damage (its own or from another player/mob), evaluated before resistances are applied.",
  dodgeName: "dodge",
  liDefense: "{names} — flat damage reduction, applied after the elemental multiplier.",
  defenseNames: "defense / resistance",
  liRes:
    "{names} — % reduction or extra damage based on Bukkit's {cause} mapped to an element (fire, water, ice, electric, poison, dark, magic, explosion, arrow).",
  resNames: "resistances / weaknesses",
  tickTitle: "Damage resolves one tick later",
  tickBody:
    "When a mob takes damage, the listener adjusts the event's damage right then (dodge/resistances), but the phase-transition check and the {damaged} trigger are scheduled for the next tick — only then does {getHealth} reflect the health Bukkit already subtracted.",

  m3dTitle: "Animated 3D models (FreeMinecraftModels)",
  m3dBody:
    "{field} is the id of a {fmm} model (FMM, by MagmaGuy, free and GPLv3): the name of its {bbmodel} in {dir}. With FMM installed, the mob turns invisible and the model follows and animates it; the vanilla entity is still the one that fights (hitbox, AI, health). Without FMM the field is ignored and the mob looks vanilla: the integration is soft.",
  fmmName: "FreeMinecraftModels",
  thAnimation: "Animation",
  thWho: "Who plays it",
  anSpawn: "FMM, on its own (on appearing, standing still, walking).",
  anAttack:
    "RPGRoll-Mobs, when the mob hits — unless a skill just played another animation (a 1.5 s margin, so as not to clobber it).",
  anDeath: "RPGRoll-Mobs, on death; the model is removed when it finishes.",
  anOtherLabel: "any other",
  anOther: "A skill's or trigger's {animation} action ({value}: the name; {loop} repeats it).",
  m3dFile: "a boss with a 3D model (excerpt)",
  scaleTitle: "The model is designed at the base mob's size",
  scaleBody:
    "FMM multiplies the model by the entity's {scale} attribute, the same way Minecraft does with its hitbox. If the model is the same size as the vanilla mob at scale 1, they will keep matching at any {modelScale}. The mob's name is shown on the model's {tag} bone, not above the invisible entity. For Bedrock players, FMM also generates a pack that ResourcePackManager hands to Geyser.",

  reskinTitle: "Visual skins (no ModelEngine/BetterModel)",
  reskinBody:
    "Minecraft has no equivalent of {cmd} for living entities — there is no way to re-texture a vanilla mob with a resource pack alone. RPGRoll-Mobs implements the same trick plugins like ModelEngine use, but from scratch and without that dependency: the real vanilla entity is still the one that fights/walks (hitbox, AI, pathfinding untouched), but an {display} entity is mounted on it as a real passenger, carrying an item with {cmdLower}. Combined with {invisible}, the player only sees the custom model, never the vanilla entity underneath.",
  reskinBody2:
    "{skins} is a {list}, not a single value: when the mob spawns a skin is rolled by weight ({weight}, higher = more likely) and that choice is persisted on the entity — a server restart or a chunk reload never changes the appearance of an already-living mob (it does not re-roll). An empty list (or no section at all) = no reskin, a normal vanilla mob.",
  listWord: "list",
  reskinFile: "mobs/bosses/reference_full.yml (excerpt)",
  reskinBody3:
    "With this example, a new mob has a 2/3 chance of being born “molten” and 1/3 “obsidian”. The material and the {cmd} number are defined by a real resource pack — the same pipeline RPGRoll-Items already uses: put the model/texture in {path} and, if SackResourcePack is installed, it syncs itself when the plugin starts.",
  editorBody:
    "From {cmd} → Model → Skins the list is managed without touching the YAML by hand: adding asks for {fmt} via chat, shift-clicking an existing entry removes it.",
  untestedTitle: "Only verified by compiling, not tested in game",
  untestedBody:
    "This first version of the skins was not visually tested against a real Minecraft client (no Paper server available in the development environment) — the roll/mount/persist/cleanup logic is complete, but it is worth testing on a staging server before using it in production.",

  phasesTitle: "Boss phases",
  phasesBody:
    "Each {phase} has a {threshold}: on crossing that health % downward, the phase with the lowest threshold among those already crossed activates (the deepest one in the fight). Phases are {additive}: a phase's skills are added to the ones the mob already had, they do not replace them. It can also override the bossbar's color/title, fire a line of dialogue, and change the aura particle.",
  additiveWord: "additive",

  lootTitle: "Loot",
  lootBody:
    "Each entry has a {type} ({badges}), min/max amount, chance, minimum required level, and a {scope}:",
  liShared: "{name} — rolled once, given to whoever landed the final blow.",
  sharedName: "SHARED",
  liPerPlayer:
    "{name} — rolled once {perEach} who contributed damage (tracked in memory while the mob is alive — it does not persist across a server restart).",
  perPlayerName: "PER_PLAYER",
  perEachPlayer: "for each player",

  yamlTitle: "YAML file format",
  yamlIntro:
    "They are loaded recursively from {path} (subfolders per category are allowed). Example of a normal mob:",
  bossIntro: "A mini-boss adds {fields} (direct per-event actions, without going through the skill system):",
  bossFile: "mobs/bosses/ash_colossus.yml (excerpt)",
  refTitle: "Full reference: every field in a single file",
  refBody:
    "{file} (shipped in the jar) uses absolutely every field of a mob: model, stats, resistances, weaknesses, AI, skills, the 12 triggers, phases, the 5 loot types, bossbar, dialogue and spawn rules.",

  skillsTitle: "Skills, triggers and conditions",
  skillsBody:
    "A skill has a {trigger} (or none, if it is passive), a {cooldown}, a {chance} to fire, a list of {conditions} (simple expressions like {exprs}) and a list of {actions}.",
  thTrigger: "Trigger",
  thWhen: "When it fires",
  tSpawn: "On creating/killing the mob.",
  tDamaged: "On taking damage / on hitting in melee.",
  tPhase: "On entering a new phase.",
  tLoseTarget: "When it loses sight of its current target.",
  tEnterRange: "The first time a player enters its aggro range.",
  tPeriodic: "Every few seconds, while it is alive.",
  actionsBody: "Built-in actions: {list} — each with its own parameters via {kv}.",

  bMob: "Visual builder: Mob",
  bMobDesc:
    "Identity, model, stats/resistances and basic AI. Skins, skills, triggers, phases, loot, bossbar, dialogue and spawn-rules are too deeply nested for this form — use /mobadmin editor or copy one of the examples above.",

  spawnTitle: "Natural spawn rules",
  spawnBody:
    "With {flag}, the addon intercepts the vanilla {event}: if the entity type and the context (biome, world, region, height, time range, weather, minimum distance to players) match a definition, it cancels the vanilla spawn and creates the RPGRoll mob in its place — choosing by weight ({weight}) if several definitions compete for the same entity type.",

  regionsTitle: "Mob regions (MobRegion)",
  regionsBody:
    "A cuboid of its own (no WorldGuard), same as in RPGRoll-Quests: it serves as the {guardRegion} for the {goal} goal and as a {filter} filter.",
  regionsNote: "{dir} ships example files ({files}) ready to use or copy as a base.",
  bRegion: "Visual builder: Mob Region",

  sizeTitle: "Random mob size",
  sizeBody:
    "With {flag} in the {config}, every mob that appears comes out at a different size (the {scale} attribute): cows a bit bigger or smaller, the odd enormous zombie. It applies to {vanilla} mobs and to {rpgroll} ones. The size is stored with the entity as an attribute modifier, so it survives restarts and is not re-rolled when the chunk reloads.",
  vanillaWord: "vanilla",
  rpgrollWord: "RPGRoll",
  liDist:
    "The size comes from a triangular distribution within its category's range (passive, neutral or hostile): mid sizes are the most common. With {chance} % a mini or a giant comes out beyond the range.",
  liStats:
    "Health, damage, speed, experience and loot follow the size according to their weight in {stats}: {formula}. With {speed} the big ones are somewhat slower. Loot only multiplies stackables, never worn equipment.",
  sizeFormula: "1 + (size − 1) × weight",
  liHeight:
    "A tall hostile (zombie, skeleton…) never drops below {min} blocks, so it cannot slip through one-block gaps that used to block it. Spiders and slimes can shrink.",
  liExcluded:
    "Unchanged: named vanilla mobs, tamed pets, the types in {exclude}, those spawning for a reason outside {reasons} (for example {summon}, which is {command}) and the worlds in {worlds}.",
  liRpgroll:
    "RPGRoll mobs: the size multiplies over their {modelScale} and their health; their own attack (the {damage} stat) also follows the damage weight. Bosses never change, nor do those with a 3D model unless {modeled}. A specific mob opts out with {customData} or has its own range in {types} like {typeId}.",
  configNote:
    "{cmd} also re-reads the {config}: the change applies to mobs appearing from that moment on; those already alive keep their size.",

  dmgTitle: "Since 1.2.0, the hit uses the mob's damage",
  dmgBody:
    "If the base type already attacks (zombie, skeleton, blaze, evoker…), {damage}, {accuracy}, critical hits and the phase multiplier go into its hit, arrow, fireball, potion or fangs, with the usual difficulty scaling against players. Before, they were ignored and the mob hit like vanilla: when you update, check the {damage} of your mobs.",
  ovTitle: "Vanilla Overhaul: variants of vanilla creatures",
  ovIntro:
    "Since 1.2.0, some vanilla creatures that spawn on their own come out as a variant: the same entity with different health, traits, abilities, loot and, with FreeMinecraftModels, its own 3D model. They have no floating name: you recognize them on the health bar when you hit them, and the bestiary counts them separately.",
  ovCreepers:
    "It ships 15 creepers. Each one replaces 15% of the creepers that meet its conditions; the arcane one, 2%, and the corrupted one, 25%.",
  thVariant: "Variant",
  thWhere: "Where it spawns",
  ovRows: [
    { id: "desert_creeper", name: "Dune Creeper", where: "Desert and badlands" },
    { id: "snow_creeper", name: "Blizzard Creeper", where: "Snowy plains, taigas and slopes, grove and snowy beach" },
    { id: "ice_creeper", name: "Glacial Creeper", where: "Frozen and jagged peaks, ice spikes and frozen oceans" },
    { id: "jungle_creeper", name: "Vine Creeper", where: "Jungle and sparse jungle" },
    { id: "bamboo_creeper", name: "Cane Creeper", where: "Bamboo jungle" },
    { id: "swamp_creeper", name: "Bog Creeper", where: "Swamp and mangrove swamp" },
    { id: "mushroom_creeper", name: "Spore Creeper", where: "Dark forest" },
    { id: "ocean_creeper", name: "Tide Creeper", where: "Beaches and oceans" },
    { id: "cave_creeper", name: "Rift Creeper", where: "Underground: below y=0 and with no sky" },
    { id: "lava_creeper", name: "Igneous Creeper", where: "Near lava below y=-30, and in the basalt deltas (Nether)" },
    { id: "crystal_creeper", name: "Amethyst Creeper", where: "Next to amethyst blocks, below y=30 and with no sky" },
    { id: "soul_creeper", name: "Soul Creeper", where: "Soul sand valley (Nether)" },
    { id: "end_creeper", name: "Wandering Creeper", where: "Outer End islands" },
    { id: "corrupted_creeper", name: "Corrupted Creeper", where: "Inside Mobs regions with tags: [corrupted]" },
    { id: "arcane_creeper", name: "Arcane Creeper", where: "At night, anywhere" },
  ],
  ovUpdateTitle: "When you update from an earlier version, they come turned off",
  ovUpdateBody:
    "If {config} already existed, the plugin writes {key} so a running server does not change all at once, and no variant spawns. To turn them on, set {value} and use {reload}. On a new install they are already on.",
  ovModelsBody:
    "The variant models ship in {models}. On startup and with {reload} they are copied to FreeMinecraftModels; then run {fmm} and, if SackResourcePack serves the resource pack, {srp}. Without FreeMinecraftModels the variant looks like the vanilla creature, with a particle that sets it apart.",
  ovPerfBody:
    "The caps (how many variants and models can be near each player) are in {perf}. {cmd} shows what the periodic task costs.",
  caTitle: "Camouflaged creatures (ambush)",
  caIntro:
    "Since 1.3.0 there are 30 more creatures that wait still, covered with blocks from the game, and come out when you get within 4 blocks (2.5 if you sneak), hit them or touch them. Every so often they drop a few particles: that is the clue. After 10 seconds without a target, they hide again.",
  caReal:
    "The ones marked with * look for a real tree or huge mushroom nearby and get inside it. When they come out, that piece disappears and returns after 10 seconds. With {grief} set to false they take nothing, and if there is none nearby they use their own disguise. Since 1.3.1 they do not touch blocks inside a GriefPrevention claim or a WorldGuard region either, and neither do the creepers' temporary blocks; change it with {land} in {perf}. If your file comes from an earlier version, the key is missing: both plugins are respected. To avoid it everywhere, delete the {replace} section from the variant file.",
  caNote:
    "Each one replaces 15% of the creatures of its type that meet its conditions. The ore zombie, the pale skeleton, the abyssal spider and the stump witch, 8%; the mimic chest, 3%. They need FreeMinecraftModels to hide: without it they spawn, but in plain sight.",
  thDisguise: "Hides as",
  caUpdateTitle: "When you update from 1.2.0",
  caUpdateBody:
    "If you already had {key}, the camouflaged ones start to spawn on their own. To turn one off, set {chance} in its file in {dir} and use {reload}. To let it spawn without hiding, remove {trait} from its {traits}.",
  faTitle: "More families (1.4.0)",
  faIntro:
    "Since 1.4.0 there are 22 more variants, with their own model, from the families that were missing: blazes, ghasts, slimes, magma cubes, phantoms, guardians, shulkers, wardens, illagers, piglins, hoglins, spiders, drowned, witches and endermen.",
  thFa: "What it does and where it spawns",
  faRows: [
    { name: "Soul Blaze", id: "soul_blaze", where: "In soul sand valley fortresses; its fireballs wither you." },
    { name: "Basalt Blaze", id: "basalt_blaze", where: "Its basalt shell shoves you back when you hit it up close." },
    { name: "Soul Ghast", id: "soul_ghast", where: "Drifts over the soul sand valley; its fire leaves you in the dark." },
    { name: "Magma Ghast", id: "magma_ghast", where: "In the basalt deltas; when it hits, you burn for longer." },
    { name: "Toxic Slime", id: "toxic_slime", where: "In swamps; sometimes bursts into a poison puddle." },
    { name: "Moss Slime", id: "moss_slime", where: "In lush caves; leave it half dead and it heals." },
    { name: "Basalt Cube", id: "basalt_magma_cube", where: "In the basalt deltas; hits like a boulder and sends you flying." },
    { name: "Storm Phantom", id: "storm_phantom", where: "Only during thunderstorms; its dive stuns you." },
    { name: "Frost Phantom", id: "frost_phantom", where: "On long nights over the snow; its dive numbs you." },
    { name: "Abyssal Guardian", id: "abyssal_guardian", where: "In ocean monuments; its beam puts out the light." },
    { name: "Chorus Shulker", id: "chorus_shulker", where: "In End cities; its bullets pull you towards it." },
    { name: "Resonant Warden", id: "resonant_warden", where: "Sometimes what answers the shrieker rings like crystal." },
    { name: "Headsman Vindicator", id: "headsman_vindicator", where: "In woodland mansions; keeps its face covered." },
    { name: "Storm Evoker", id: "storm_evoker", where: "In woodland mansions; every spell shields it." },
    { name: "Hunter Pillager", id: "hunter_pillager", where: "In outposts and patrols; sometimes fires three bolts." },
    { name: "Gilded Piglin", id: "gilded_piglin", where: "Covered in gold; still barters if you wear some too." },
    { name: "Molten Brute", id: "molten_brute", where: "In bastions; its axe is fresh from the forge." },
    { name: "Fungal Hoglin", id: "fungal_hoglin", where: "In the crimson forest; its charge releases dizzying spores." },
    { name: "Jungle Spider", id: "jungle_spider", where: "In the jungle; leaps from branch to branch with a venomous bite." },
    { name: "Frozen Drowned", id: "frozen_drowned", where: "Under the ice of frozen oceans; its trident numbs you." },
    { name: "Swamp Witch", id: "swamp_witch", where: "In swamps; its potions leave a puddle at your feet." },
    { name: "Soul Enderman", id: "soul_enderman", where: "In the soul sand valley; do not look into its blue eyes." },
  ],
  faGenerated:
    "Shulkers, mansion illagers and bastion piglins are already in the terrain when it generates: they get a variant only once, and only in new terrain ({reason}).",
  faUpdateTitle: "When you update to 1.4.0",
  faUpdateBody:
    "If you already had {key}, they start to spawn on their own. To turn one off, set {chance} in its file in {dir} and use {reload}. Creatures from {mobs} no longer turn into another one when they drown or freeze; to allow it, write {transform} in their file.",
  anTitle: "Animals (1.5.0)",
  anIntro:
    "Since 1.5.0 there are 21 animal variants, each with its own model and biome. You milk, shear, dye, breed, leash, name, saddle and ride them like the vanilla animal, and the baby takes after one of its parents.",
  anRows: [
    { name: "Highland Cow", id: "highland_cow", where: "In taigas and windswept hills; hair down to its hooves and wide horns." },
    { name: "Savanna Zebu", id: "zebu_cow", where: "In savannas; it wears its hump like a crown." },
    { name: "Mountain Ram", id: "mountain_ram", where: "In windswept hills and high meadows; spiral horns." },
    { name: "Blossom Sheep", id: "blossom_sheep", where: "Among cherry trees and flowers; petals stick to its wool." },
    { name: "Mire Pig", id: "mud_pig", where: "In swamps; caked in so much mud that reeds grow on it." },
    { name: "Truffle Pig", id: "truffle_pig", where: "In dark forests; its long snout finds what nobody sees." },
    { name: "Snow Grouse", id: "snow_grouse", where: "In snowy taigas; white down even on its feet." },
    { name: "Jungle Fowl", id: "jungle_fowl", where: "In jungles; its long tail shows through the leaves." },
    { name: "Dune Jerboa", id: "dune_jerboa", where: "In the desert; all ears and a tufted tail." },
    { name: "Meadow Hare", id: "meadow_hare", where: "In meadows and flower forests; the longest legs around." },
    { name: "Glacial Goat", id: "ice_goat", where: "On snowy peaks and slopes; its horns are made of ice." },
    { name: "Glowing Mooshroom", id: "glow_mooshroom", where: "In mushroom fields; its caps show in the dark." },
    { name: "Ashen Fox", id: "ash_fox", where: "In groves and snowy taigas; dark mask and ashen coat." },
    { name: "Floe Bear", id: "iceberg_bear", where: "On frozen oceans and ice spikes; it carries an iceberg on its back." },
    { name: "Terracotta Armadillo", id: "terracotta_armadillo", where: "In badlands; its shell has the same layers as the land." },
    { name: "Ember Frog", id: "ember_frog", where: "In mangrove swamps; its throat glows as it croaks." },
    { name: "Geode Bat", id: "geode_bat", where: "Underground, near amethyst; its wings are crystal." },
    { name: "Reef Turtle", id: "reef_turtle", where: "On beaches; a reef grows on its shell." },
    { name: "Reef Dolphin", id: "reef_dolphin", where: "In warm oceans; orange flecks along its back." },
    { name: "Abyssal Squid", id: "abyssal_squid", where: "In deep oceans; two arms far longer than the rest." },
    { name: "Lantern Squid", id: "lantern_squid", where: "In flooded caves; it brings its own lantern." },
  ],
  anCode: `overhaul:
  fauna:
    replace: true    # animals too (needs replace-vanilla: true)
    stats: false     # health, speed and damage from their files
    skills: false    # their traits and abilities
    food: false      # their own breeding food`,
  anConfig:
    "They are handled separately from hostile mobs. With {stats}, {skills} and {food} set to {off}, a cow variant only changes its look and its loot. Their caps are in {perf}, section {fauna}.",
  anUntouched:
    "Unchanged: animals that already exist, named ones, tamed pets and those from RPGRoll-Ranching. Most animals spawn with the terrain, so you will see more variants in new terrain.",
  anUpdateTitle: "When you update to 1.5.0",
  anUpdateBody:
    "Animals come turned off: the plugin writes {key} in your {config}. To let them spawn, set it to {value}, with {replace} also set to {value}, and use {reload}. There are new models: after the first start, publish the resource pack again ({srp}).",
  orTitle: "Original creatures (1.6.0)",
  orIntro:
    "Since 1.6.0 there are 20 creatures that are not variants of any vanilla mob: they have their own model, sounds and loot, and they replace nobody. They only borrow the AI of a vanilla creature.",
  orThCreature: "Creature",
  orRows: [
    { name: "Deer", id: "deer", where: "In forests and taigas, in small herds; it runs if it sees you standing." },
    { name: "Boar", id: "boar", where: "In forests, alone or in a sounder; leave it alone or it will charge." },
    { name: "Brown Bear", id: "bear", where: "In taigas and forests; it does not look for a fight, but nothing hits harder." },
    { name: "Puma", id: "puma", where: "In savannas and windswept hills; it hunts wild sheep and rabbits, and you only if you touch it." },
    { name: "Raccoon", id: "raccoon", where: "At night in forests; it takes what you leave on the ground and drops it when it dies." },
    { name: "Owl", id: "owl", where: "At night in taigas and dark forests; a high hoot means something is near." },
    { name: "Crow", id: "crow", where: "On plains and in pale gardens, in flocks; it takes off if you come close." },
    { name: "Eagle", id: "eagle", where: "By day above the mountains; its feathers are the largest." },
    { name: "Butterfly", id: "butterfly", where: "By day among the flowers of meadows, cherry groves and flower forests." },
    { name: "Fireflies", id: "firefly", where: "At night in swamps and mangroves; a swarm of lights that does not light the ground." },
    { name: "Beetle", id: "beetle", where: "In forests and jungles, on the ground; its iridescent shell is an ingredient." },
    { name: "Snake", id: "snake", where: "In jungles, swamps and deserts; little health, but its bite is venomous." },
    { name: "Scorpion", id: "scorpion", where: "At night in deserts and badlands; its sting poisons and slows you." },
    { name: "Crocodile", id: "crocodile", where: "In swamps and mangroves, underwater; mind the shore." },
    { name: "Crab", id: "crab", where: "On beaches; not much of it, but good food." },
    { name: "Jellyfish", id: "jellyfish", where: "In warm and temperate oceans; it stings whoever hits it up close." },
    { name: "Shark", id: "shark", where: "In deep oceans; it ignores you until you hit it." },
    { name: "Moss Stag", id: "moss_stag", where: "In lush caves, once in a long while; glow berries grow on its antlers." },
    { name: "Ember Lizard", id: "ember_lizard", where: "In basalt deltas; it walks on lava as you walk on grass." },
    { name: "Void Moth", id: "void_moth", where: "On the outer End islands; it leaves a trail of violet dust." },
  ],
  orBase:
    "You cannot milk, breed, tame or ride them. Leads and name tags do work, and a named or leashed one stays in the world; the rest leave when their area unloads. Their caps are in {perf}, section {originals}.",
  orFmm:
    "They need FreeMinecraftModels: without it none of them spawn. The glow of fireflies and other luminous creatures only shows with FreeMinecraftModels 2.14 or later.",
  orMakeTitle: "Create your own",
  orMake:
    "Copy {tpl}, set {orig} and add a rule in {rules} that says where it spawns. Without a model or a rule it does not spawn on its own. {validate} tells you what is wrong.",
  orCode: `# variants/original/my_ibex.yml
id: my_ibex
original: true
entity: GOAT                  # the one that lends its AI
family: my_ibex
display-name: "&6Ibex"
stats:
  max_health: 12
traits: [flee]                # runs if you come close standing up
remove-goals: [tempt, breed]  # what its base would do and it does not
sounds:
  ambient: entity.goat.ambient
  hurt: entity.goat.hurt
  death: entity.goat.death
model:
  id: my_ibex                  # models/my_ibex.bbmodel

# spawn-rules/my_ibex.yml
id: my_ibex
variant: my_ibex
environment: NORMAL
biomes: [stony_peaks, jagged_peaks]
chance: 0.02
place: SURFACE                # SURFACE, CAVE, WATER or AIR
group: [1, 3]
min-player-distance: 24`,
  elRows: [
    { name: "Swift", id: "swift", does: "25% faster." },
    { name: "Armored", id: "armored", does: "6 armor, hard to knock back and slightly slower." },
    { name: "Regenerating", id: "regenerating", does: "After 5 seconds without taking damage, it heals 1 per second." },
    { name: "Berserker", id: "berserker", does: "At low health, more speed and more strength." },
    { name: "Vampiric", id: "vampiric", does: "Heals 3 health with every hit it lands." },
    { name: "Fiery", id: "fiery", does: "Its hits set you on fire, and fire barely hurts it." },
    { name: "Glacial", id: "glacial", does: "Its hits slow you down, and it resists ice." },
    { name: "Venomous", id: "venomous", does: "Its hits poison." },
    { name: "Volatile", id: "volatile", does: "When it dies it draws a circle: you have a second and a half to get out. It breaks no blocks." },
    { name: "Spectral", id: "spectral", does: "Arrows deal half damage and, when hit, it sometimes turns invisible for two seconds." },
    { name: "Summoner", id: "summoner", does: "Twice per fight it calls two of its kind, which drop nothing and leave with it." },
    { name: "Protector", id: "protector", does: "Gives resistance to hostiles within 8 blocks, not to itself." },
    { name: "Blinking", id: "blinking", does: "Appears next to you every few seconds, with half a second of warning." },
    { name: "Giant", id: "giant", does: "Bigger, with more health and knockback, but slower." },
    { name: "Corrupted", id: "corrupted", does: "Its hits wither, and it leaves a withering cloud when it dies." },
    { name: "Arcane", id: "arcane", does: "A 4-health shield that comes back after 15 seconds, and magic deals half damage." },
  ],
  jfTitle: "Altar bosses",
  jfIntro: "Fourteen bosses you summon at an altar. Place the center block and four matching blocks on its diagonal corners, at the same height, then use the center one with the offering in your hand. {altars} shows players how to build each one.",
  jfHead: ["Boss", "Altar", "Offering", "Where", "Health", "Until the next reward", "Reward for each participant"],
  jfRows: [["Forest Guardian", "Mossy cobblestone and 4 oak logs", "1 golden apple", "Forests", "1000", "30 min", "Emeralds, golden apples and books"], ["Crypt King", "Chiseled deepslate and 4 bone blocks", "4 gold blocks", "Below y = 0", "900", "45 min", "Diamonds, books and, with luck, a totem"], ["Infernal Lord", "Gilded blackstone and 4 magma blocks", "2 ghast tears", "Nether wastes", "900", "60 min", "Diamonds, netherite scrap and, with luck, an upgrade template"], ["Arachnid Queen (1.9.0)", "Dark oak log and 4 white wool", "4 fermented spider eyes", "Dark forest and pale garden", "950", "30 min", "Emeralds, cobwebs and, with luck, a book"], ["Glacial Titan (1.9.0)", "Packed ice and 4 snow blocks", "4 blue ice", "Frozen and jagged peaks, snowy slopes and ice spikes", "950", "45 min", "Diamonds, blue ice and, with luck, a book"], ["Spectral Knight (1.9.0)", "Chiseled stone bricks and 4 soul lanterns", "2 phantom membranes", "Plains and meadows, at night", "850", "45 min", "Diamonds and, with luck, a book or a totem"], ["Stone Colossus (1.9.0)", "Cracked stone bricks and 4 polished andesite", "4 iron blocks", "Windswept hills and stony peaks", "1000", "60 min", "Diamonds, iron blocks and, with luck, netherite scrap"], ["Void Devourer (1.9.0)", "End stone bricks and 4 purpur pillars", "2 shulker shells", "End highlands and midlands", "1050", "60 min", "Diamonds, netherite scrap and, with luck, an upgrade template"], ["Ancestral Mimic (1.11.0)", "Chest and 4 moss blocks", "2 golden apples", "Jungles", "1250", "30 min", "Emeralds, gold and, with luck, an armor trim template"], ["Abyssal Serpent (1.11.0)", "Dark prismarine and 4 sea lanterns", "1 heart of the sea", "Stony shores", "950", "45 min", "Diamonds, prismarine crystals and, with luck, a trident"], ["Celestial Guardian (1.11.0)", "Chiseled quartz block and 4 cherry logs", "8 glowstone dust", "Cherry groves, by day", "600", "45 min", "Diamonds, bottles o' enchanting and, with luck, a totem"], ["Crystal Golem (1.11.0)", "Block of amethyst and 4 dripstone blocks", "8 amethyst shards", "Dripstone caves", "900", "60 min", "Diamonds, amethyst and, with luck, a heavy core"], ["Corrupted Beast (1.11.0)", "Nether wart block and 4 shroomlights", "4 ghast tears", "Crimson forest", "1050", "60 min", "Diamonds, netherite scrap and, with luck, an armor trim template"], ["Elemental Dragon (1.11.0)", "Magma block and 4 red terracotta", "4 dragon's breath", "Badlands", "600", "60 min", "Diamonds, netherite scrap and, with luck, an elytra"]],
  jfFight: "It needs free space around and above. Every attack is drawn on the ground before it hits, so you can dodge it, and at half health the boss becomes enraged. It has 60% more health for each extra player. Anyone who deals at least 5% of its health gets the reward. It does not work in protected claims and regions unless the altar allows it.",
  jfMakeTitle: "Make your own",
  jfMake: "The boss is a creature in {mobs} with {attacks} and {phases}; its altar is a file in {enc}. {val} tells you what is wrong, and {cmd} lists, starts or stops fights.",
  jfCode: "# encounters/my_altar.yml\nid: my_altar\nmob: crypt_king            # id from mobs/\naltar: {center: OBSIDIAN, corners: CRYING_OBSIDIAN}\noffering: {item: DIAMOND, amount: 1}\nmax-y: 0                   # underground only\narena: {radius: 18, min-open-height: 4}\nplayer-cooldown: 45m",
  jfMagicTitle: "Bosses that cast spells (1.9.0)",
  jfMagic: "The Titan, the Knight and the Devourer cast spells from {magic} 1.1.14 or later. Without it, those attacks do not happen and they fight with the rest. Any creature in {mobs} can do it with {cast}, in an attack, a skill or a trigger: it only reaches players, breaks no blocks and stops if the creature dies. {from} sets whether it leaves from the creature ({self}) or from the mark on the ground ({at}), and {power} multiplies its damage.",
  jfMagicCode: "# inside attacks.list, in a file from mobs/\nspear:\n  shape: LINE               # the mark warns; the spell flies towards it\n  size: 22\n  width: 2.4\n  warn: 1.1s\n  end:\n    - {type: CAST_SPELL, spell: ice_spear, from: SELF, power: 1}",
  jfUpdate190: "If you update from 1.8.0 with bosses on, the five new ones show up by themselves. They bring models: publish the resource pack again ({srp}).",
  jfFlyTitle: "Bosses that fly (1.11.0)",
  jfFly: "The Guardian and the Dragon take off, attack from the air and land on their own. If they lose enough health up there, they fall stunned. With {flight}, any creature in {mobs} can fly. Each attack says in {while} where it is used from: {ground} (when omitted), {air} or {any}; it needs at least one of the last two. Without 4 free blocks above, it does not take off.",
  jfFlyCode: "flight:\n  height: 7        # blocks above the ground\n  speed: 0.5       # blocks per tick\n  air: 10s         # how long it stays up\n  ground: 14s      # how long it stays down: make it longer than air\n  knock-down: 6    # losing 6% of its health in the air drops it; 0 = never\n  stunned: 4s",
  jfPartsTitle: "Bosses made of parts (1.11.0)",
  jfParts: "You can hit any segment of the Serpent; the Golem's crystals must be broken to strip its armor. With {parts} you build your own: up to twelve parts, each with its model, in a chain ({chain}) or fixed to the body ({fixed}). A hit that reaches several counts once.",
  jfPartsCode: "parts:\n  body:\n    model: rpgroll_abyssal_serpent_body\n    follow: CHAIN    # follows the path of the head\n    count: 4\n    spacing: 1.5     # blocks to the previous one\n    damage: 0.7      # share of the hit that reaches the boss\n  crystals:\n    model: rpgroll_crystal_golem_crystal\n    follow: FIXED\n    at: [[0.9, 2.2, 0], [-0.9, 2.2, 0]]\n    damage: 0.3\n    health: 60       # breakable; without health it is not\n    armor: true      # while one is left, the boss takes 80% less\n    respawn: 40s",
  jfMovesTitle: "New attacks (1.11.0)",
  jfMoves: "{safe} hits the whole arena except the marked refuges. {burrow} sinks the creature and brings it out at the mark, {grab} traps a player until teammates hit it or time runs out, {fly} makes it take off and {dive} makes it swoop down.",
  jfUpdate1110: "If you come from an earlier version with bosses on, the six from 1.11.0 appear on their own. They have models: publish the resource pack again ({srp}). RPGRoll critical hits against creatures with a model dealt double or more; they now deal half as much again.",
  pfTitle: "Creature AI (1.8.0, 1.10.0 and 1.12.0)",
  pfIntro: "With the AI on, each creature fights by a profile from {dir}. Health and damage stay the same, but they are harder.",
  pfHead: ["Profile", "How it fights", "Who uses it"],
  pfRows: [["brute", "Head-on", "Zombies, husks, drowned, vindicators, ravagers, spiders"], ["pack", "Two attack while the rest circle, taking turns", "Wither skeletons, silverfish, endermites"], ["assassin", "Goes for your back, hits and steps away", "Cave spiders"], ["archer", "Keeps its distance and shoots", "Skeletons, pillagers, witches"], ["stalker", "Approaches from where you are not looking", "Creepers"], ["coward", "Runs at low health, then comes back", "Whoever you choose"], ["boss", "Picks its attack to fit the moment", "Creatures in mobs/ with a boss bar"], ["beast", "Charges and never takes cover", "Polar bears, bear, boar, crocodile"], ["berserk", "Never waits its turn or moves away from explosions", "Berserker elite, headsman vindicator"], ["bodyguard", "Stands in front of its allies", "Armored and protector elites, ore zombie"], ["flyer / slime", "Moves as in Minecraft; picks its target and dodges arrows", "Blazes, ghasts, phantoms, vexes, slimes and magma cubes"], ["duelist", "Circles up close and steps in to hit", "Spectral Knight"], ["warlord", "Circles at mid range", "Infernal Lord"], ["commander", "Circles at mid range and steps in often", "Crypt King"], ["dragon", "Like warlord, but farther out and steps in less", "Elemental Dragon"], ["skirmisher", "Hits and steps away", "Arachnid Queen"], ["juggernaut", "Never stops advancing", "Glacial Titan, Stone Colossus"], ["predator", "Goes for whoever is hurt or healing", "Void Devourer"]],
  pfAll: "They all go around a raised shield, search for a player they lose sight of, take cover when hit from somewhere they cannot reach, jump up to three blocks and move away from explosions, unless their profile says otherwise.",
  pfTeam: "Since 1.12.0, running in a straight line is no longer enough. With {track}, creatures that lose you keep going the way you turned, and several of them fan out: turn a second corner to shake them off. With {cut}, from 0 to 1, they head for where you are about to be when you run sideways: change direction. With {around}, once two are attacking you from one side, the others come in from another; with {hurry} they run faster while going around, so they reach you even as hits knock you back (1.12.3). A profile without one of these keys does not do it; boss profiles have none.",
  pfWho: "{rules} sets which profile each type gets and who it applies to: by default, creatures in {mobs}, variants and those spawned by other plugins, not the ones that spawn on their own without a variant or from spawners. Wardens, breezes, shulkers and guardians keep the game's AI, and so do piglins and hoglins unless they come from {mobs}. A creature picks its own with {prof}, a variant or an elite with {vprof}, and {none} leaves it as in Minecraft. {cmd} shows what each one around you is doing.",
  pfBoss: "Bosses learn during a phase: they repeat the attack you dodge less often. If you heal in front of one and it has an attack ready for that, it does not wait. With {lead}, from 0 to 1 in an attack, they aim where you are heading: change direction to dodge it. With {kiting}, an attack comes up more often if you fight from afar.",
  pfUpdate: "When updating, the files in {dirs} you have not edited update on their own. The ones you edited are left alone: the new version goes to {updates} so you can compare.",
  jfUpdateTitle: "When updating to 1.8.0",
  jfUpdateBody: "Both are off. To turn them on, set {bosses} and {ai} in {config} and use {reload}. There are three new models and a drawn menu: after the first start, publish the resource pack again ({srp}). With FreeMinecraftModels, swords dealt a fifth of their damage to creatures with a model; they now deal all of it, so those creatures die much sooner.",
  xEncounter: "Lists the running fights, starts one where you stand without an altar, or stops them all.",
  xAi: "Creatures with a profile within 32 blocks: what they do, who they attack and the cost.",
  xAltars: "The altars: their blocks, their offering and how long until you can be rewarded again.",
  elTitle: "Elites and difficulty (1.7.0)",
  elIntro:
    "Since 1.7.0, a creature with a rarity can also carry modifiers: one on 1 in 4 rares, one on every legendary, and two or three on galactics. Their names show in the health bar. Rarities ({rarities}) must be on.",
  elThName: "Modifier",
  elThDoes: "What it does",
  elLimits:
    "Some combinations never appear together, and if a creature would survive more than 45 seconds of diamond sword hits, another modifier is drawn. All of that, and how many each rarity carries, is in {rules}. The caps on living elites are in {perf}, section {elites}: 4 per player by default.",
  elLoot:
    "Killed by a player, it gives an extra reward per modifier ({loot}). Spawner creatures do not, nor do those that lose half their health or more to anything other than a player: a fall farm gets nothing.",
  elMakeTitle: "Make your own",
  elMake:
    "A file in {dir} is a new modifier. It can add to or multiply attributes, resist damage types, and use abilities from {behaviors} and traits from {traits}. {validate} tells you what is misspelled.",
  elCode: `# elites/my_plated.yml
id: my_plated
name: "&3Plated"
weight: 5                      # the others are worth 10
exclude-entities: [CREEPER]    # who never gets it
add:
  armor: 4
multipliers:
  health: 1.2
  movement: 0.95
resistances:
  arrow: 30                    # %, 80 at most
abilities: [elite_venomous]    # from behaviors/
particle: CRIT`,
  diTitle: "Difficulty",
  diBody:
    "Separately, {difficulty} multiplies the health, damage and experience of hostiles by world or dimension, region, and the character level of players within 48 blocks. The middle level counts, so a veteran does not punish their newer friends. The level needs the RPGRoll core; the rest does not. It is set when the creature spawns. {here} tells you its value where you stand.",
  elUpdateTitle: "When you update to 1.7.0",
  elUpdateBody:
    "Both come turned off. To turn them on, set {elites} or {difficulty} in {config} and run {reload}. On a fresh install, elites are on and difficulty is off. There are no new models: you do not need to publish the resource pack again.",
  orUpdateTitle: "When you update to 1.6.0",
  orUpdateBody:
    "Original creatures come turned off: the plugin writes {key} in your {config}. To let them spawn, set it to {value} and use {reload}; they do not depend on {replace}. There are new models: after the first start, publish the resource pack again ({srp}).",
  hdTitle: "Hide and ambush",
  hdIntro:
    "{hide} goes in a trait and applies to every variant that uses it. The variant can have its own {hide}, which only changes the keys it writes. {file} ships with every key explained, and {template} is a full example.",
  hdDisguise:
    "The disguise blocks are the ones from the game, drawn only while the creature is hidden: they do not collide and cannot be broken. They have to cover the whole creature; at the eye level of spiders and endermen use a full block, because their eyes glow even when they are invisible.",
  hdSkills:
    "What happens when it comes out and when it hides are abilities with the triggers {reveal} and {hideTrigger}.",
  thKey: "Key",
  thEffect: "What it does",
  kOnBlocks: "Floors where it hides; [ANY] is any solid one.",
  kDisguise: "Blocks it covers itself with, from bottom to top.",
  kReplace:
    "It gets inside blocks that were already there: which ones, how many, how far it searches and how long they take to return.",
  kNeedsModel: "Without a model it does not hide.",
  kReveal:
    "How it comes out: distance, sneaking distance, whether it has to see you, when hit, when touched and whether it attacks.",
  kReturn: "Seconds without a target before it hides again; 0 is never.",
  kParticle: "The clue: particle, block, amount, how often and from how far it is visible.",
  fbTitle: "What it is not allowed to do",
  fbBody:
    "{forbid} goes in the trait, in the variant or in both, and they add up. {allow} in the variant removes an inherited one. Values: {values}. The creatures that are never touched are in {catalog} ({protect}).",
  caRows: [
    { id: "forest_zombie", name: "Leafpile Zombie", where: "Forest and flower forest", disguise: "Oak leaves" },
    { id: "dune_husk", name: "Dune Mummy", where: "Desert", disguise: "Sand with a dead bush" },
    { id: "badlands_zombie", name: "Terracotta Zombie", where: "Badlands and their variants", disguise: "Terracotta" },
    { id: "snow_zombie", name: "Snow Zombie", where: "Snowy plains, snowy taiga and grove", disguise: "Snow mound" },
    { id: "swamp_zombie", name: "Mire Zombie", where: "Swamp and mangrove swamp", disguise: "Mud with a firefly bush" },
    { id: "mushroom_zombie", name: "Mushroom Zombie", where: "Dark forest", disguise: "Huge mushroom *" },
    { id: "hay_zombie", name: "Hay Zombie", where: "Plains and sunflower plains", disguise: "Hay bale" },
    { id: "moss_zombie", name: "Moss Zombie", where: "Lush caves", disguise: "Mossy cobblestone" },
    { id: "ore_zombie", name: "Ore Zombie", where: "Underground, from y=0 to y=60", disguise: "Stone with iron ore" },
    { id: "jungle_zombie", name: "Melon Zombie", where: "Jungle and sparse jungle", disguise: "Melon" },
    { id: "birch_skeleton", name: "Birch Skeleton", where: "Birch forests", disguise: "Birch trunk *" },
    { id: "spruce_skeleton", name: "Spruce Skeleton", where: "Taigas", disguise: "Spruce trunk *" },
    { id: "bamboo_skeleton", name: "Bamboo Skeleton", where: "Bamboo jungle", disguise: "Bamboo" },
    { id: "cactus_skeleton", name: "Cactus Skeleton", where: "Desert", disguise: "Flowering cactus" },
    { id: "dripstone_skeleton", name: "Stalagmite Skeleton", where: "Dripstone caves", disguise: "Stalagmite" },
    { id: "ice_skeleton", name: "Ice Skeleton", where: "Ice spikes and snowy plains", disguise: "Packed ice" },
    { id: "mangrove_skeleton", name: "Mangrove Skeleton", where: "Mangrove swamp", disguise: "Mangrove roots *" },
    { id: "pale_skeleton", name: "Pale Skeleton", where: "Pale garden", disguise: "Pale oak trunk *" },
    { id: "cherry_skeleton", name: "Cherry Skeleton", where: "Cherry grove", disguise: "Cherry trunk *" },
    { id: "fossil_skeleton", name: "Fossil Skeleton", where: "Soul sand valley (Nether)", disguise: "Bone blocks" },
    { id: "rock_spider", name: "Rock Spider", where: "Stony peaks and windswept hills", disguise: "Stone" },
    { id: "flower_spider", name: "Flower Spider", where: "Flower forest and meadow", disguise: "Grass with a flower" },
    { id: "savanna_spider", name: "Savanna Spider", where: "Savannas", disguise: "Packed mud with dry grass" },
    { id: "abyssal_spider", name: "Abyssal Spider", where: "Underground, below y=0", disguise: "Deepslate redstone ore" },
    { id: "mimic_spider", name: "Mimic Chest", where: "Underground, from y=0 to y=50", disguise: "Chest" },
    { id: "coral_drowned", name: "Coral Drowned", where: "Warm ocean", disguise: "Coral" },
    { id: "kelp_drowned", name: "Kelp Drowned", where: "Rivers and oceans, except warm and frozen ones", disguise: "Kelp" },
    { id: "stump_witch", name: "Stump Witch", where: "Taigas and dark forest", disguise: "Spruce stump with a mushroom" },
    { id: "warped_enderman", name: "Warped Enderman", where: "Warped forest (Nether)", disguise: "Huge warped fungus *" },
    { id: "chorus_enderman", name: "Chorus Enderman", where: "End highlands", disguise: "Chorus plant" },
  ],
  ccTitle: "Create creatures with files",
  ccIntro:
    "All the overhaul content is files in {dir}. A new variant of any family (zombies, skeletons, spiders, cows…) is one file and {reload}, with no code.",
  thFolder: "Folder",
  thDefines: "What it defines",
  fVariants: "Variants: where they spawn, health, traits, abilities, model and loot",
  fTraits: "Passive traits: immunities, effects, hiding, leaping, healing, reflecting projectiles…",
  fBehaviors: "Abilities: trigger, chance, cooldown and actions",
  fLoot: "Loot tables",
  fSpawnRules: "Extra spawns in biomes where the vanilla creature does not spawn",
  fModels: "Blockbench .bbmodel models for FreeMinecraftModels",
  liSubfolders: "Subfolders are read too. The file name does not matter: its {id} does.",
  liTemplates:
    "Files that start with {u} are not loaded: they are templates. {zombie}, {skeleton} and {ambush} are included.",
  liUpdates: "Updating the plugin does not overwrite what you edited: the new version goes to {dir}.",
  liValidate:
    "{cmd} reports what is misspelled: traits, abilities, tables, biomes, blocks, effects, particles and stats that do not exist.",
  ccStepsBody:
    "For a new variant, copy a template to, for example, {file}, change {id} and {entity} (the only two required fields) and use {reload}. {entity} is any creature with {support} in {catalog}. {spawn} summons it so you can try it.",
  ccStatsBody:
    "{stats} accepts any Minecraft attribute by name ({examples}) with its final value, or with {mult} appended to multiply the vanilla value. For the ones that explode, {radius} multiplies the radius (1 at most) and {block} stops them from breaking blocks.",
  ccTraitBody:
    "A trait is a file in {dir} and is used with {use} in the variant. Everything except {id} is optional and can be combined:",
  ccTraitFile: "traits/mi_rasgo.yml",
  ccModelBody:
    "For a model, save the {bbmodel} in {dir} and put its name, without the extension, in {modelId}. The animations {anims} play on their own and, on creepers, so does {fuse}. Changing {modelId} does not change the model of creatures that are already alive.",
  ccApiTitle: "From another plugin",
  ccApiBody:
    "With {depend} in your plugin.yml, {install} copies the content folders from your jar, and {trait} and {action} add traits and actions in code. To translate the name of a variant, use {key} in the lang/ files.",

  guiTitle: "GUI: browser and editor",
  guiBody:
    "{browser} opens a paginated browser with search and a category filter. Clicking a mob opens the full editor, with one button per component:",
  liGuiIdentity:
    "Identity, Model, Stats, Resistances/Weaknesses — direct editing with clicks (+1/+10, toggle, cycle) and chat prompts for text.",
  liGuiAi:
    "AI — enable/disable goals, tune range/flee/speed, manage patrol points and the region to guard.",
  liGuiSkills: "Skills and Triggers — a per-event action list, with quick entry using {fmt} syntax via chat.",
  liGuiPhases: "Phases — health threshold, stat multipliers, and which existing skills are added in that phase.",
  liGuiLoot: "Loot, BossBar, Dialogue, Spawn rules, Custom data.",
  noHistoryTitle: "No history, versioning or import/export",
  noHistoryBody:
    "Unlike what was originally proposed, this editor does not keep previous versions nor allow importing/exporting definitions — every “Save” overwrites the YAML on disk directly.",

  cmdTitle: "Commands",
  thCommand: "Command",
  xSpawn: "Summons a mob at the given player's location (or yours).",
  xList: "Lists loaded definitions, optionally filtered.",
  xInfo: "Shows a definition's stats and a summary of its components.",
  xReload: "Reloads config.yml and every definition from disk.",
  xKillall: "Removes every active mob, optionally from a single definition.",
  xCreate: "Creates a base mob and opens the editor directly.",
  xBrowser: "Opens the graphical browser.",
  xEditor: "Opens the graphical editor directly on a definition.",
  xVariants: "Lists the loaded variants with their chance and rarity.",
  xOverhaul: "Checks the content and reports what is misspelled.",
  xRules: "Shows the rules of a variant.",
  xHere: "Tells which variants could spawn where you stand and, for the rest, which condition fails.",
  xElites: "Lists the elite modifiers: id, name, weight and who never gets them.",
  xElite: "Puts those modifiers on the creature you look at; none removes them. Elites must be on.",
  xSet: "Changes a stat of a variant and saves it; it applies to new spawns.",
  xEvent: "Starts or stops an event in a world. Conditions read it as the tag event:<id>.",
  xPerf: "Tracked variants, rejected by cap, and the cost of the periodic task.",
  permNote: "All of them require {perm} (default: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro:
    "The {exp} expansion — unlike the other addons, most are server-global (counts), not per player. The exception is {nearest}, which finds the closest living RPGRoll mob to the player (up to 64 blocks) in their own world.",
  thPlaceholder: "Placeholder",
  thValue: "Value",
  pActive: "RPGRoll mobs alive right now, across all worlds.",
  pActiveCat: "Same, filtered by category (NORMAL, MINI_BOSS, etc.).",
  pDefs: "How many mob definitions are loaded.",
  pNearestName: "The name of the RPGRoll mob closest to the player.",
  pNearestHealth: "Its current/max health.",
  pNearestDistance: "Distance in blocks.",

  mfId: "Id",
  mfCategory: "Category",
  mfDisplayName: "Display name",
  mfBaseEntity: "Base entity type (Bukkit)",
  mfLevel: "Level",
  mfRarity: "Rarity (id)",
  mfTags: "Tags",
  mfDescription: "Description",
  mfModel: "Model",
  mfScale: "Scale",
  mfGlow: "Glow",
  mfInvisible: "Invisible",
  mfStats: "Stats (speed is in hundredths: a zombie is 23, not 100)",
  mfResistances: "Resistances",
  mfAi: "AI",
  mfGoals: "Goals (priority order)",
  mfAggro: "Aggro range",
  mfFlee: "Health % to flee",
  mfMoveSpeed: "Movement speed",

  rfId: "Id",
  rfWorld: "World",
  rfMin: "Minimum corner",
  rfMax: "Maximum corner",
};

const pt: MobsCopy = {
  title: "Mobs e chefes (RPGRoll-Mobs)",
  intro:
    "Motor de criaturas personalizadas: mobs normais, minichefes e chefes com fases, IA própria, resistências, loot com probabilidade e bossbar/diálogos — tudo definido em YAML, com editor gráfico incluído.",

  scopeTitle: "Escopo desta primeira versão: núcleo PvE a fundo",
  scopeBody:
    "O RPGRoll-Mobs prioriza profundidade real na definição de mob, motor de combate, comportamento e fases de chefe. Para parecer diferente tem dois caminhos: modelos 3D animados com FreeMinecraftModels (grátis, opcional — ver {models3d}) ou skins estáticas sem nenhuma dependência com {skins}. Não integra com ModelEngine/BetterModel nem WorldGuard/WorldEdit.",
  models3dLink: "Modelos 3D",

  reqTitle: "Requisitos",
  reqBody1:
    "Sem RPGRoll-Items nem RPGRoll-Quests instalados, tudo continua funcionando: o equipamento de um mob cai para {material} vanilla direto, o loot do tipo {item} também, e o loot do tipo {quest} simplesmente não faz nada. Sem",
  reqBody2:
    ", as {skins} de um mob simplesmente não aparecem configuradas como opção (não quebra nada — o mob fica com aparência vanilla normal).",
  skinsLink: "skins visuais",

  philTitle: "Um mob é uma composição de sistemas independentes",
  philBody:
    "Cada {def} é um registro ({record}) que junta 21 componentes: identidade, modelo, stats, resistências, fraquezas, IA, skills, triggers, fases, loot, bossbar, diálogos, regras de spawn e dados customizados. Nenhum componente é obrigatório salvo {id} e {baseType} — todo o resto tem um valor padrão razoável.",
  recordWord: "record",

  aiTitle: "IA simulada, não vanilla",
  aiBody:
    "O Bukkit/Paper não expõe o sistema real de {pathfindingGoals} do Minecraft (é interno do NMS). Em vez de usar reflection, cada mob RPGRoll começa com {setAware} — desliga {all} a IA vanilla — e uma tarefa própria ({task}) roda a cada 10 ticks avaliando os seus {goals} em ordem de prioridade, movendo-o com {moveTo} e {setTarget}.",
  pathfindingGoals: "pathfinding-goals",
  allWord: "toda",
  thGoal: "Goal",
  thWhat: "O que faz",
  gAttack:
    "Busca o jogador survival/adventure mais próximo dentro do alcance de aggro, o persegue e ataca corpo a corpo.",
  gFlee: "Se a vida cair abaixo de {pct}, foge na direção oposta ao seu alvo atual.",
  gPatrol: "Percorre {points} (lista de coordenadas {xyz}) em ordem, ciclando.",
  gGuard: "Se sair da região indicada em {region}, volta caminhando ao centro dela.",
  gDefend: "Se um mob da mesma definição por perto tiver alvo, esse mob também ataca aquele jogador.",
  gFollow: "Segue o mob mais próximo da mesma definição.",
  gStay:
    "Não faz nada — útil como último goal da lista, ou para mobs puramente decorativos/comerciantes.",
  goalTip:
    "Os goals são avaliados {inOrder} em {goals} — o primeiro que se aplica naquele tick ganha. Um mob com {example} prioriza fugir em vez de lutar assim que cruza o limite de vida.",
  inOrderWord: "na ordem em que aparecem",

  combatTitle: "Motor de combate",
  combatIntro: "Os stats se aplicam de verdade, não são só cosmética:",
  liAttrs: "{names} — são mapeados para atributos vanilla reais ({attrs}) ao spawnar.",
  attrNames: "health / speed / armor / knockback_resistance",
  liDamage:
    "{names} — são resolvidos no próprio ataque corpo a corpo do mob: {accuracy} é a chance de não errar o golpe, {crit} aplicam um multiplicador extra.",
  damageNames: "damage / accuracy / critical_chance / critical_damage",
  liDodge:
    "{name} — chance de anular por completo qualquer dano recebido (próprio ou de outro jogador/mob), avaliado antes de aplicar resistências.",
  dodgeName: "dodge",
  liDefense: "{names} — redução plana de dano, aplicada depois do multiplicador elemental.",
  defenseNames: "defense / resistance",
  liRes:
    "{names} — % de redução ou de dano extra conforme o {cause} do Bukkit mapeado para um elemento (fire, water, ice, electric, poison, dark, magic, explosion, arrow).",
  resNames: "resistances / weaknesses",
  tickTitle: "O dano é resolvido um tick depois",
  tickBody:
    "Quando um mob recebe dano, o listener ajusta o dano do evento na hora (esquiva/resistências), mas a checagem de transição de fase e o trigger {damaged} são agendados para o próximo tick — só aí {getHealth} reflete a vida já subtraída pelo Bukkit.",

  m3dTitle: "Modelos 3D animados (FreeMinecraftModels)",
  m3dBody:
    "{field} é o id de um modelo do {fmm} (FMM, do MagmaGuy, grátis e GPLv3): o nome do seu {bbmodel} em {dir}. Com o FMM instalado, o mob fica invisível e o modelo o segue e se anima; a entidade vanilla continua sendo a que luta (hitbox, IA, vida). Sem o FMM o campo é ignorado e o mob fica vanilla: a integração é branda.",
  fmmName: "FreeMinecraftModels",
  thAnimation: "Animação",
  thWho: "Quem a dispara",
  anSpawn: "FMM, sozinho (ao aparecer, parado, caminhando).",
  anAttack:
    "RPGRoll-Mobs, quando o mob golpeia — salvo se uma skill acabou de disparar outra animação (1,5 s de margem, para não atropelá-la).",
  anDeath: "RPGRoll-Mobs, ao morrer; o modelo é retirado ao terminá-la.",
  anOtherLabel: "qualquer outra",
  anOther: "A ação {animation} de uma skill ou trigger ({value}: o nome; {loop} a repete).",
  m3dFile: "um chefe com modelo 3D (fragmento)",
  scaleTitle: "O modelo é desenhado no tamanho do mob base",
  scaleBody:
    "O FMM multiplica o modelo pelo atributo {scale} da entidade, igual ao que o Minecraft faz com a caixa de golpes. Se o modelo tiver o mesmo tamanho do mob vanilla na escala 1, com qualquer {modelScale} continuarão encaixando. O nome do mob é mostrado no osso {tag} do modelo, não sobre a entidade invisível. Para os jogadores de Bedrock, o FMM gera também um pack que o ResourcePackManager entrega ao Geyser.",

  reskinTitle: "Skins visuais (sem ModelEngine/BetterModel)",
  reskinBody:
    "O Minecraft não tem nenhum equivalente a {cmd} para entidades vivas — não há como re-texturizar um mob vanilla só com um resource pack. O RPGRoll-Mobs implementa o mesmo truque que plugins como o ModelEngine usam, mas do zero e sem essa dependência: a entidade vanilla real continua sendo a que luta/caminha (hitbox, IA, pathfinding intactos), mas uma entidade {display} é montada nela como passageiro real, portando um item com {cmdLower}. Combinado com {invisible}, o jogador só vê o modelo customizado, nunca a entidade vanilla por baixo.",
  reskinBody2:
    "{skins} é uma {list}, não um valor único: ao spawnar o mob, uma skin é sorteada por peso ({weight}, maior = mais provável) e essa escolha fica persistida na entidade — um reinício do servidor ou um recarregamento de chunk nunca muda a aparência de um mob já vivo (não sorteia de novo). Lista vazia (ou sem a seção) = sem reskin, mob vanilla normal.",
  listWord: "lista",
  reskinFile: "mobs/bosses/reference_full.yml (fragmento)",
  reskinBody3:
    "Com este exemplo, um mob novo tem 2/3 de chance de nascer “molten” e 1/3 “obsidian”. O material e o número de {cmd} são definidos por um resource pack real — o mesmo pipeline que o RPGRoll-Items já usa: coloque o modelo/textura em {path} e, se o SackResourcePack estiver instalado, ele se sincroniza sozinho ao iniciar o plugin.",
  editorBody:
    "Por {cmd} → Modelo → Skins a lista é administrada sem mexer no YAML à mão: adicionar pede {fmt} pelo chat, shift-clique sobre uma entrada existente a remove.",
  untestedTitle: "Verificado só por compilação, não testado no jogo",
  untestedBody:
    "Esta primeira versão das skins não foi testada visualmente contra um cliente real de Minecraft (sem servidor Paper disponível no ambiente de desenvolvimento) — a lógica de sorteio/montagem/persistência/limpeza está completa, mas convém testá-la num servidor de testes antes de usá-la em produção.",

  phasesTitle: "Fases de chefe",
  phasesBody:
    "Cada {phase} tem um {threshold}: ao cruzar essa % de vida para baixo, ativa-se a fase com o limite mais baixo entre as já cruzadas (a mais profunda no combate). As fases são {additive}: as skills de uma fase se somam às que o mob já tinha, não as substituem. Além disso pode sobrescrever cor/título da bossbar, disparar uma linha de diálogo, e mudar a partícula de aura.",
  additiveWord: "aditivas",

  lootTitle: "Loot",
  lootBody:
    "Cada entrada tem {type} ({badges}), quantidade mín/máx, probabilidade, nível mínimo exigido, e {scope}:",
  liShared: "{name} — é sorteado uma única vez, entregue a quem deu o golpe final.",
  sharedName: "SHARED",
  liPerPlayer:
    "{name} — é sorteado uma vez {perEach} que contribuiu com dano (rastreado em memória enquanto o mob está vivo — não persiste através de um reinício do servidor).",
  perPlayerName: "PER_PLAYER",
  perEachPlayer: "por cada jogador",

  yamlTitle: "Formato do arquivo YAML",
  yamlIntro:
    "São carregados recursivamente de {path} (aceita subpastas por categoria). Exemplo de um mob normal:",
  bossIntro: "Um minichefe adiciona {fields} (ações diretas por evento, sem passar pelo sistema de skills):",
  bossFile: "mobs/bosses/ash_colossus.yml (fragmento)",
  refTitle: "Referência completa: todos os campos num único arquivo",
  refBody:
    "{file} (incluído no jar) usa absolutamente todos os campos de um mob: modelo, stats, resistências, fraquezas, IA, skills, os 12 triggers, fases, os 5 tipos de loot, bossbar, diálogos e regras de spawn.",

  skillsTitle: "Skills, triggers e condições",
  skillsBody:
    "Uma skill tem {trigger} (ou nenhum, se for passiva), {cooldown}, {chance} de disparar, uma lista de {conditions} (expressões simples do tipo {exprs}) e uma lista de {actions}.",
  thTrigger: "Trigger",
  thWhen: "Quando dispara",
  tSpawn: "Ao criar/matar o mob.",
  tDamaged: "Ao receber dano / ao golpear corpo a corpo.",
  tPhase: "Ao entrar numa nova fase.",
  tLoseTarget: "Quando perde de vista o seu alvo atual.",
  tEnterRange: "A primeira vez que um jogador entra no seu alcance de aggro.",
  tPeriodic: "A cada poucos segundos, enquanto estiver vivo.",
  actionsBody: "Ações incorporadas: {list} — cada uma com os seus próprios parâmetros por {kv}.",

  bMob: "Construtor visual: Mob",
  bMobDesc:
    "Identidade, modelo, stats/resistências e IA básica. Skins, skills, triggers, phases, loot, bossbar, diálogos e spawn-rules são aninhados demais para este formulário — use /mobadmin editor ou copie um dos exemplos acima.",

  spawnTitle: "Regras de spawn natural",
  spawnBody:
    "Com {flag}, o addon intercepta o {event} vanilla: se o tipo de entidade e o contexto (bioma, mundo, região, altura, faixa horária, clima, distância mínima a jogadores) baterem com alguma definição, cancela o spawn vanilla e cria o mob RPGRoll no lugar — escolhendo por peso ({weight}) se várias definições competirem pelo mesmo tipo de entidade.",

  regionsTitle: "Regiões de mob (MobRegion)",
  regionsBody:
    "Um cuboide próprio (sem WorldGuard), igual ao RPGRoll-Quests: serve como {guardRegion} para o goal {goal} e como filtro de {filter}.",
  regionsNote: "{dir} inclui arquivos de exemplo ({files}) prontos para usar ou copiar como base.",
  bRegion: "Construtor visual: Mob Region",

  sizeTitle: "Tamanho aleatório dos mobs",
  sizeBody:
    "Com {flag} no {config}, cada mob que aparece sai com um tamanho diferente (atributo {scale}): vacas um pouco maiores ou menores, algum zumbi enorme. Vale para os mobs {vanilla} e para os do {rpgroll}. O tamanho é salvo com a entidade como modificador de atributo, então sobrevive a reinícios e não é sorteado de novo ao recarregar o chunk.",
  vanillaWord: "vanilla",
  rpgrollWord: "RPGRoll",
  liDist:
    "O tamanho sai de uma distribuição triangular dentro da faixa da sua categoria (passivo, neutro ou hostil): os tamanhos do meio são os mais comuns. Com {chance} % sai um mini ou um gigante fora da faixa.",
  liStats:
    "A vida, o dano, a velocidade, a experiência e o espólio seguem o tamanho conforme o seu peso em {stats}: {formula}. Com {speed} os grandes são um pouco mais lentos. O espólio só multiplica o que é empilhável, nunca o equipamento vestido.",
  sizeFormula: "1 + (tamanho − 1) × peso",
  liHeight:
    "Um hostil alto (zumbi, esqueleto…) nunca baixa de {min} blocos, para que não passe por vãos de um bloco que antes o barravam. As aranhas e os slimes podem encolher.",
  liExcluded:
    "Não mudam: mobs vanilla com nome, mascotes domados, os tipos de {exclude}, os que aparecem por um motivo fora de {reasons} (por exemplo {summon}, que é {command}) e os mundos de {worlds}.",
  liRpgroll:
    "Mobs do RPGRoll: o tamanho é multiplicado sobre o seu {modelScale} e a sua vida; o ataque próprio (stat {damage}) também segue o peso de dano. Os chefes nunca mudam, nem os que levam modelo 3D salvo {modeled}. Um mob específico fica de fora com {customData} ou tem faixa própria em {types} como {typeId}.",
  configNote:
    "{cmd} relê também o {config}: a mudança vale para os mobs que aparecerem a partir daquele momento; os que já existiam conservam o seu tamanho.",

  dmgTitle: "Desde a 1.2.0, o golpe usa o dano do mob",
  dmgBody:
    "Se o tipo base já ataca (zumbi, esqueleto, blaze, invocador…), {damage}, {accuracy}, os críticos e o multiplicador de fase vão no golpe, flecha, bola de fogo, poção ou presas, com a escala de dificuldade de sempre contra jogadores. Antes eram ignorados e o mob batia como o vanilla: ao atualizar, revise o {damage} dos seus mobs.",
  ovTitle: "Vanilla Overhaul: variantes das criaturas vanilla",
  ovIntro:
    "Desde a 1.2.0, algumas criaturas vanilla que surgem sozinhas saem como variante: a mesma entidade com outra vida, traços, habilidades, loot e, com FreeMinecraftModels, seu próprio modelo 3D. Não têm nome flutuante: são reconhecidas na barra de vida ao golpeá-las e contam à parte no bestiário.",
  ovCreepers:
    "Traz 15 creepers. Cada um substitui 15% dos creepers que cumprem suas condições; o arcano, 2%, e o corrompido, 25%.",
  thVariant: "Variante",
  thWhere: "Onde surge",
  ovRows: [
    { id: "desert_creeper", name: "Creeper das Dunas", where: "Deserto e badlands" },
    { id: "snow_creeper", name: "Creeper da Nevasca", where: "Planícies, taigas e encostas nevadas, bosque e praia nevada" },
    { id: "ice_creeper", name: "Creeper Glacial", where: "Picos congelados e escarpados, picos de gelo e oceanos congelados" },
    { id: "jungle_creeper", name: "Creeper Trepadeira", where: "Selva e selva esparsa" },
    { id: "bamboo_creeper", name: "Creeper de Bambu", where: "Selva de bambu" },
    { id: "swamp_creeper", name: "Creeper do Lodaçal", where: "Pântano e manguezal" },
    { id: "mushroom_creeper", name: "Creeper de Esporos", where: "Floresta escura" },
    { id: "ocean_creeper", name: "Creeper da Maré", where: "Praias e oceanos" },
    { id: "cave_creeper", name: "Creeper da Fenda", where: "Subterrâneo: abaixo de y=0 e sem céu" },
    { id: "lava_creeper", name: "Creeper Ígneo", where: "Perto de lava abaixo de y=-30, e nos deltas de basalto (Nether)" },
    { id: "crystal_creeper", name: "Creeper de Ametista", where: "Junto a blocos de ametista, abaixo de y=30 e sem céu" },
    { id: "soul_creeper", name: "Creeper das Almas", where: "Vale de areia das almas (Nether)" },
    { id: "end_creeper", name: "Creeper Errante", where: "Ilhas externas do End" },
    { id: "corrupted_creeper", name: "Creeper Corrompido", where: "Dentro das regiões do Mobs com tags: [corrupted]" },
    { id: "arcane_creeper", name: "Creeper Arcano", where: "À noite, em qualquer lugar" },
  ],
  ovUpdateTitle: "Ao atualizar de uma versão anterior, vêm desligadas",
  ovUpdateBody:
    "Se {config} já existia, o plugin escreve {key} para não mudar de uma vez um servidor em funcionamento, e nenhuma variante surge. Para ativá-las, coloque {value} e use {reload}. Numa instalação nova já vêm ativas.",
  ovModelsBody:
    "Os modelos das variantes vêm em {models}. Ao iniciar e com {reload} são copiados para o FreeMinecraftModels; depois é preciso {fmm} e, se o pacote de recursos for servido pelo SackResourcePack, {srp}. Sem FreeMinecraftModels a variante parece a criatura vanilla, com uma partícula que a distingue.",
  ovPerfBody:
    "Os limites (quantas variantes e modelos pode haver perto de cada jogador) ficam em {perf}. {cmd} mostra quanto custa a tarefa periódica.",
  caTitle: "Criaturas camufladas (emboscada)",
  caIntro:
    "Desde a 1.3.0 há mais 30 criaturas que esperam paradas, cobertas com blocos do jogo, e saem quando você chega a 4 blocos (2,5 se estiver agachado), as golpeia ou as toca. De vez em quando soltam umas partículas: é a pista. Depois de 10 segundos sem alvo, elas se escondem de novo.",
  caReal:
    "As marcadas com * procuram por perto uma árvore ou um cogumelo gigante de verdade e entram nele. Ao sair, esse pedaço desaparece e volta depois de 10 segundos. Com {grief} em false não levam nada e, se não houver nenhum por perto, usam o próprio disfarce. Desde a 1.3.1 também não tocam em blocos dentro de um terreno do GriefPrevention ou de uma região do WorldGuard, nem elas nem os blocos temporários dos creepers; isso muda com {land} em {perf}. Se o seu arquivo é de uma versão anterior, a chave não está lá: os dois plugins são respeitados. Para evitar em todo lugar, apague a seção {replace} do arquivo da variante.",
  caNote:
    "Cada uma substitui 15% das criaturas do seu tipo que cumprem suas condições. O zumbi mineral, o esqueleto pálido, a aranha abissal e a bruxa do toco, 8%; o baú mímico, 3%. Precisam do FreeMinecraftModels para se esconder: sem ele surgem, mas à vista.",
  thDisguise: "Esconde-se como",
  caUpdateTitle: "Ao atualizar a partir da 1.2.0",
  caUpdateBody:
    "Se você já tinha {key}, as camufladas começam a surgir sozinhas. Para desligar uma, coloque {chance} no arquivo dela em {dir} e use {reload}. Para que surja sem se esconder, tire {trait} de {traits}.",
  faTitle: "Mais famílias (1.4.0)",
  faIntro:
    "Desde a 1.4.0 há mais 22 variantes, com modelo próprio, das famílias que faltavam: blazes, ghasts, slimes, cubos de magma, phantoms, guardiões, shulkers, wardens, illagers, piglins, hoglins, aranhas, afogados, bruxas e endermans.",
  thFa: "O que faz e onde surge",
  faRows: [
    { name: "Blaze das almas", id: "soul_blaze", where: "Nas fortalezas do vale das almas; suas bolas de fogo definham." },
    { name: "Blaze de basalto", id: "basalt_blaze", where: "Sua couraça de basalto empurra quem chega perto para bater." },
    { name: "Ghast das almas", id: "soul_ghast", where: "Flutua sobre o vale das almas; seu fogo deixa você no escuro." },
    { name: "Ghast ígneo", id: "magma_ghast", where: "Nos deltas de basalto; quando acerta, você queima por mais tempo." },
    { name: "Slime tóxico", id: "toxic_slime", where: "Nos pântanos; às vezes estoura em uma poça de veneno." },
    { name: "Slime musgoso", id: "moss_slime", where: "Nas cavernas exuberantes; se você o deixa pela metade, ele se cura." },
    { name: "Cubo de basalto", id: "basalt_magma_cube", where: "Nos deltas de basalto; bate como uma rocha e arremessa você." },
    { name: "Phantom da tempestade", id: "storm_phantom", where: "Só em tempestades com raios; seu mergulho atordoa." },
    { name: "Phantom da geada", id: "frost_phantom", where: "Em noites longas sobre a neve; seu mergulho entorpece." },
    { name: "Guardião abissal", id: "abyssal_guardian", where: "Nos monumentos oceânicos; seu raio apaga a luz." },
    { name: "Shulker de coro", id: "chorus_shulker", where: "Nas cidades do End; seus projéteis puxam você até ele." },
    { name: "Warden ressonante", id: "resonant_warden", where: "Às vezes o que responde ao grito soa como cristal." },
    { name: "Vingador carrasco", id: "headsman_vindicator", where: "Nas mansões da floresta; mantém o rosto coberto." },
    { name: "Invocador de tempestades", id: "storm_evoker", where: "Nas mansões da floresta; cada feitiço o protege." },
    { name: "Saqueador caçador", id: "hunter_pillager", where: "Em postos e patrulhas; às vezes dispara três virotes." },
    { name: "Piglin dourado", id: "gilded_piglin", where: "Coberto de ouro; ainda negocia se você também usar." },
    { name: "Bruto fundido", id: "molten_brute", where: "Nos bastiões; seu machado saiu da forja." },
    { name: "Hoglin fúngico", id: "fungal_hoglin", where: "Na floresta carmesim; sua investida solta esporos que enjoam." },
    { name: "Aranha da selva", id: "jungle_spider", where: "Na selva; salta de galho em galho e morde com veneno." },
    { name: "Afogado congelado", id: "frozen_drowned", where: "Sob o gelo dos oceanos congelados; seu tridente entorpece." },
    { name: "Bruxa do pântano", id: "swamp_witch", where: "Nos pântanos; suas poções deixam uma poça aos seus pés." },
    { name: "Enderman das almas", id: "soul_enderman", where: "No vale das almas; não olhe em seus olhos azuis." },
  ],
  faGenerated:
    "Os shulkers, os illagers das mansões e os piglins dos bastiões já estão no terreno quando ele é gerado: recebem variante uma só vez e só em terreno novo ({reason}).",
  faUpdateTitle: "Ao atualizar para a 1.4.0",
  faUpdateBody:
    "Se você já tinha {key}, elas começam a surgir sozinhas. Para desligar uma, coloque {chance} no arquivo dela em {dir} e use {reload}. As criaturas de {mobs} já não se transformam em outra ao se afogar ou congelar; para permitir, escreva {transform} no arquivo delas.",
  anTitle: "Animais (1.5.0)",
  anIntro:
    "Desde a 1.5.0 há 21 variantes de animais, com modelo próprio e cada uma em seu bioma. Você ordenha, tosquia, tinge, cria, prende, nomeia, sela e monta como no animal vanilla, e o filhote sai como um dos pais.",
  anRows: [
    { name: "Vaca das montanhas", id: "highland_cow", where: "Na taiga e nas colinas ventosas; pelo até os cascos e chifres largos." },
    { name: "Zebu da savana", id: "zebu_cow", where: "Nas savanas; leva a corcova como uma coroa." },
    { name: "Carneiro-montês", id: "mountain_ram", where: "Nas colinas ventosas e nos prados de altitude; chifres em espiral." },
    { name: "Ovelha em flor", id: "blossom_sheep", where: "Entre cerejeiras e flores; as pétalas ficam na lã." },
    { name: "Porco do lodaçal", id: "mud_pig", where: "Nos pântanos; tem tanta lama que nele crescem juncos." },
    { name: "Porco trufeiro", id: "truffle_pig", where: "Na floresta escura; seu focinho longo acha o que ninguém vê." },
    { name: "Tetraz-da-neve", id: "snow_grouse", where: "Na taiga nevada; penugem branca até nas patas." },
    { name: "Galo da selva", id: "jungle_fowl", where: "Nas selvas; sua cauda longa aparece entre as folhas." },
    { name: "Jerboa das dunas", id: "dune_jerboa", where: "No deserto; só orelhas e uma cauda com borla." },
    { name: "Lebre da pradaria", id: "meadow_hare", where: "Em prados e florestas de flores; as patas mais longas do campo." },
    { name: "Cabra glacial", id: "ice_goat", where: "Nos picos e encostas nevados; seus chifres são de gelo." },
    { name: "Coguvaca luminosa", id: "glow_mooshroom", where: "Nos campos de cogumelos; seus cogumelos brilham à noite." },
    { name: "Raposa-cinza", id: "ash_fox", where: "Em bosques e taigas nevadas; máscara escura e pelagem de cinza." },
    { name: "Urso da banquisa", id: "iceberg_bear", where: "Nos oceanos congelados e picos de gelo; leva um iceberg nas costas." },
    { name: "Tatu de terracota", id: "terracotta_armadillo", where: "Nas badlands; sua carapaça tem as mesmas camadas da terra." },
    { name: "Rã de brasa", id: "ember_frog", where: "Nos manguezais; a garganta arde ao coaxar." },
    { name: "Morcego de geodo", id: "geode_bat", where: "No subsolo, perto da ametista; suas asas são de cristal." },
    { name: "Tartaruga de recife", id: "reef_turtle", where: "Nas praias; um recife cresce em seu casco." },
    { name: "Golfinho de recife", id: "reef_dolphin", where: "Nos oceanos mornos; manchas laranja no dorso." },
    { name: "Lula abissal", id: "abyssal_squid", where: "Nos oceanos profundos; dois braços bem mais longos que o resto." },
    { name: "Lula-lanterna", id: "lantern_squid", where: "Nas cavernas com água; traz sua própria lanterna." },
  ],
  anCode: `overhaul:
  fauna:
    replace: true    # também os animais (precisa de replace-vanilla: true)
    stats: false     # vida, velocidade e dano dos arquivos deles
    skills: false    # seus traços e habilidades
    food: false      # sua comida de criação própria`,
  anConfig:
    "São configurados à parte dos hostis. Com {stats}, {skills} e {food} em {off}, uma vaca com variante só muda de aparência e de saque. Seus limites estão em {perf}, seção {fauna}.",
  anUntouched:
    "Não mudam os animais que já existem, os que têm nome, os mascotes domados nem os do RPGRoll-Ranching. Quase todos os animais nascem com o terreno, então você verá mais variantes em terreno novo.",
  anUpdateTitle: "Ao atualizar para a 1.5.0",
  anUpdateBody:
    "Os animais vêm desligados: o plugin escreve {key} no seu {config}. Para que surjam, coloque {value}, com {replace} também em {value}, e use {reload}. Há modelos novos: depois da primeira inicialização, publique de novo o pacote de recursos ({srp}).",
  orTitle: "Criaturas originais (1.6.0)",
  orIntro:
    "Desde a 1.6.0 há 20 criaturas que não são variantes de nenhuma vanilla: têm modelo, sons e saque próprios, e não substituem ninguém. Só usam por dentro a IA de uma criatura vanilla.",
  orThCreature: "Criatura",
  orRows: [
    { name: "Cervo", id: "deer", where: "Em florestas e taigas, em grupo; se te vê de pé, foge." },
    { name: "Javali", id: "boar", where: "Nas florestas, sozinho ou em vara; não encoste ou ele investe." },
    { name: "Urso-pardo", id: "bear", where: "Em taigas e florestas; não procura briga, mas ninguém bate mais forte." },
    { name: "Puma", id: "puma", where: "Em savanas e colinas ventosas; caça ovelhas e coelhos sem dono, e você só se encostar nela." },
    { name: "Guaxinim", id: "raccoon", where: "À noite nas florestas; leva o que você deixa no chão e solta ao morrer." },
    { name: "Coruja", id: "owl", where: "À noite na taiga e na floresta escura; se pia agudo, há algo por perto." },
    { name: "Corvo", id: "crow", where: "Nas planícies e no jardim pálido, em bando; levanta voo se você chega perto." },
    { name: "Águia", id: "eagle", where: "De dia sobre as montanhas; suas penas são as maiores." },
    { name: "Borboleta", id: "butterfly", where: "De dia entre as flores de prados, cerejeiras e florestas floridas." },
    { name: "Vaga-lumes", id: "firefly", where: "À noite em pântanos e manguezais; um enxame de luzes que não ilumina o chão." },
    { name: "Besouro", id: "beetle", where: "Em florestas e selvas, pelo chão; sua carapaça furta-cor serve de ingrediente." },
    { name: "Serpente", id: "snake", where: "Em selvas, pântanos e desertos; pouca vida, mas a picada envenena." },
    { name: "Escorpião", id: "scorpion", where: "À noite em desertos e terras áridas; o ferrão envenena e deixa lento." },
    { name: "Crocodilo", id: "crocodile", where: "Em pântanos e manguezais, debaixo d’água; cuidado na margem." },
    { name: "Caranguejo", id: "crab", where: "Nas praias; pouca coisa, mas boa comida." },
    { name: "Água-viva", id: "jellyfish", where: "Nos oceanos temperados; queima quem a golpeia de perto." },
    { name: "Tubarão", id: "shark", where: "Nos oceanos profundos; ignora você até levar um golpe." },
    { name: "Cervo de musgo", id: "moss_stag", where: "Nas cavernas exuberantes, bem de vez em quando; bagas luminosas crescem na galhada." },
    { name: "Lagarto de brasas", id: "ember_lizard", where: "Nos deltas de basalto; anda sobre a lava como você sobre a grama." },
    { name: "Mariposa do vazio", id: "void_moth", where: "Nas ilhas externas do End; deixa um rastro de pó violeta." },
  ],
  orBase:
    "Não dá para ordenhar, criar, domar nem montar. A guia e a etiqueta funcionam, e com nome ou guia elas ficam no mundo; as demais vão embora quando sua área descarrega. Seus limites estão em {perf}, seção {originals}.",
  orFmm:
    "Precisam do FreeMinecraftModels: sem ele não surge nenhuma. O brilho dos vaga-lumes e de outras criaturas luminosas só aparece com FreeMinecraftModels 2.14 ou posterior.",
  orMakeTitle: "Criar a sua",
  orMake:
    "Copie {tpl}, coloque {orig} e adicione uma regra em {rules} que diga onde ela surge. Sem modelo ou sem regra ela não surge sozinha. {validate} diz o que está escrito errado.",
  orCode: `# variants/original/meu_ibex.yml
id: meu_ibex
original: true
entity: GOAT                  # a que empresta a IA
family: meu_ibex
display-name: "&6Íbex"
stats:
  max_health: 12
traits: [flee]                # foge se você chega perto em pé
remove-goals: [tempt, breed]  # o que a base faria e ela não
sounds:
  ambient: entity.goat.ambient
  hurt: entity.goat.hurt
  death: entity.goat.death
model:
  id: meu_ibex                  # models/meu_ibex.bbmodel

# spawn-rules/meu_ibex.yml
id: meu_ibex
variant: meu_ibex
environment: NORMAL
biomes: [stony_peaks, jagged_peaks]
chance: 0.02
place: SURFACE                # SURFACE, CAVE, WATER ou AIR
group: [1, 3]
min-player-distance: 24`,
  elRows: [
    { name: "Veloz", id: "swift", does: "25% mais rápida." },
    { name: "Blindado", id: "armored", does: "6 de armadura, difícil de empurrar e um pouco mais lenta." },
    { name: "Regenerador", id: "regenerating", does: "Se passar 5 segundos sem receber dano, cura 1 por segundo." },
    { name: "Berserker", id: "berserker", does: "Com pouca vida, mais velocidade e mais força." },
    { name: "Vampírico", id: "vampiric", does: "Cura 3 de vida a cada golpe que acerta." },
    { name: "Ígneo", id: "fiery", does: "Seus golpes queimam, e o fogo quase não a afeta." },
    { name: "Glacial", id: "glacial", does: "Seus golpes deixam você lento, e ela resiste ao gelo." },
    { name: "Venenoso", id: "venomous", does: "Seus golpes envenenam." },
    { name: "Explosivo", id: "volatile", does: "Ao morrer desenha um círculo: você tem um segundo e meio para sair. Não quebra blocos." },
    { name: "Espectral", id: "spectral", does: "Flechas causam metade do dano e, ao ser golpeada, às vezes fica invisível por dois segundos." },
    { name: "Invocador", id: "summoner", does: "Duas vezes por luta chama dois dos seus, que não dão itens e vão embora com ela." },
    { name: "Protetor", id: "protector", does: "Dá resistência aos hostis a até 8 blocos; a si mesma, não." },
    { name: "Teleportador", id: "blinking", does: "Aparece ao seu lado a cada poucos segundos, com meio segundo de aviso." },
    { name: "Gigante", id: "giant", does: "Maior, com mais vida e mais empurrão, mas mais lenta." },
    { name: "Corrompido", id: "corrupted", does: "Seus golpes causam decomposição e, ao morrer, deixa uma nuvem igual." },
    { name: "Arcano", id: "arcane", does: "Um escudo de 4 de vida que volta em 15 segundos, e a magia causa metade do dano." },
  ],
  jfTitle: "Chefes com altar",
  jfIntro: "Quatorze chefes que são chamados em um altar. Coloque o bloco do centro e quatro iguais nos cantos em diagonal, na mesma altura, e use o do centro com a oferenda na mão. {altars} mostra aos jogadores como fazer cada um.",
  jfHead: ["Chefe", "Altar", "Oferenda", "Onde", "Vida", "Para receber de novo", "Prêmio de cada participante"],
  jfRows: [["Guardião da floresta", "Pedregulho musgoso e 4 troncos de carvalho", "1 maçã dourada", "Florestas", "1000", "30 min", "Esmeraldas, maçãs douradas e livros"], ["Rei das criptas", "Ardósia profunda cinzelada e 4 blocos de osso", "4 blocos de ouro", "Abaixo de y = 0", "900", "45 min", "Diamantes, livros e, com sorte, um totem"], ["Senhor infernal", "Rocha-negra dourada e 4 blocos de magma", "2 lágrimas de ghast", "Descampados do Nether", "900", "60 min", "Diamantes, fragmentos de netherita e, com sorte, um molde de melhoria"], ["Rainha aracnídea (1.9.0)", "Tronco de carvalho escuro e 4 lãs brancas", "4 olhos de aranha fermentados", "Floresta escura e jardim pálido", "950", "30 min", "Esmeraldas, teias e, com sorte, um livro"], ["Titã glacial (1.9.0)", "Gelo compactado e 4 blocos de neve", "4 gelos azuis", "Picos congelados e recortados, encostas nevadas e picos de gelo", "950", "45 min", "Diamantes, gelo azul e, com sorte, um livro"], ["Cavaleiro espectral (1.9.0)", "Tijolos de pedra talhados e 4 lanternas das almas", "2 membranas de phantom", "Planícies e prados, à noite", "850", "45 min", "Diamantes e, com sorte, um livro ou um totem"], ["Colosso de pedra (1.9.0)", "Tijolos de pedra rachados e 4 andesitos polidos", "4 blocos de ferro", "Colinas ventosas e picos rochosos", "1000", "60 min", "Diamantes, blocos de ferro e, com sorte, fragmentos de netherita"], ["Devorador do vazio (1.9.0)", "Tijolos de pedra do End e 4 pilares de purpur", "2 cascos de shulker", "Terras altas e médias do End", "1050", "60 min", "Diamantes, fragmentos de netherita e, com sorte, um molde de melhoria"], ["Mímico ancestral (1.11.0)", "Baú e 4 blocos de musgo", "2 maçãs douradas", "Selvas", "1250", "30 min", "Esmeraldas, ouro e, com sorte, um molde de adorno"], ["Serpente abissal (1.11.0)", "Prismarinho escuro e 4 lanternas do mar", "1 coração do mar", "Costas pedregosas", "950", "45 min", "Diamantes, cristais de prismarinho e, com sorte, um tridente"], ["Guardião celestial (1.11.0)", "Bloco de quartzo talhado e 4 troncos de cerejeira", "8 pós de pedra luminosa", "Bosque de cerejeiras, de dia", "600", "45 min", "Diamantes, frascos de experiência e, com sorte, um totem"], ["Golem cristalino (1.11.0)", "Bloco de ametista e 4 blocos de espeleotema", "8 fragmentos de ametista", "Cavernas de espeleotemas", "900", "60 min", "Diamantes, ametista e, com sorte, um núcleo pesado"], ["Besta corrompida (1.11.0)", "Bloco de fungo do Nether e 4 cogumeluzes", "4 lágrimas de ghast", "Floresta carmesim", "1050", "60 min", "Diamantes, fragmentos de netherita e, com sorte, um molde de adorno"], ["Dragão elemental (1.11.0)", "Bloco de magma e 4 terracotas vermelhas", "4 bafos do dragão", "Ermos", "600", "60 min", "Diamantes, fragmentos de netherita e, com sorte, um par de élitros"]],
  jfFight: "É preciso espaço livre em volta e acima. Cada ataque é desenhado no chão antes de acertar, então dá para desviar, e com metade da vida o chefe se enfurece. Ele tem 60% mais vida por jogador extra. Recebe quem tirar pelo menos 5% da vida. Não funciona em terrenos e regiões protegidos, a menos que o altar permita.",
  jfMakeTitle: "Criar o seu",
  jfMake: "O chefe é uma criatura de {mobs} com {attacks} e {phases}; o altar é um arquivo de {enc}. {val} diz o que está errado, e {cmd} lista, começa ou encerra as lutas.",
  jfCode: "# encounters/meu_altar.yml\nid: meu_altar\nmob: crypt_king            # id de mobs/\naltar: {center: OBSIDIAN, corners: CRYING_OBSIDIAN}\noffering: {item: DIAMOND, amount: 1}\nmax-y: 0                   # só no subsolo\narena: {radius: 18, min-open-height: 4}\nplayer-cooldown: 45m",
  jfMagicTitle: "Chefes que lançam feitiços (1.9.0)",
  jfMagic: "O Titã, o Cavaleiro e o Devorador lançam feitiços do {magic} 1.1.14 ou posterior. Sem ele, esses ataques não saem e eles lutam com os demais. Qualquer criatura de {mobs} pode fazer isso com {cast}, em um ataque, uma habilidade ou um evento: só alcança jogadores, não quebra blocos e é interrompido se a criatura morrer. {from} diz se sai da criatura ({self}) ou da marca no chão ({at}), e {power} multiplica o dano.",
  jfMagicCode: "# dentro de attacks.list, em um arquivo de mobs/\nlanca:\n  shape: LINE               # a marca avisa; o feitiço vai na direção dela\n  size: 22\n  width: 2.4\n  warn: 1.1s\n  end:\n    - {type: CAST_SPELL, spell: ice_spear, from: SELF, power: 1}",
  jfUpdate190: "Se você atualiza da 1.8.0 com os chefes ligados, os cinco novos aparecem sozinhos. Eles trazem modelo: publique o pacote de recursos de novo ({srp}).",
  jfFlyTitle: "Chefes que voam (1.11.0)",
  jfFly: "O Guardião e o Dragão sobem, atacam do ar e descem sozinhos. Se perdem vida suficiente lá em cima, caem atordoados. Com {flight}, qualquer criatura de {mobs} voa. Cada ataque diz em {while} de onde é usado: {ground} (se não for escrito), {air} ou {any}; precisa de pelo menos um dos dois últimos. Sem 4 blocos livres acima, não decola.",
  jfFlyCode: "flight:\n  height: 7        # blocos acima do chão\n  speed: 0.5       # blocos por tick\n  air: 10s         # quanto aguenta em cima\n  ground: 14s      # quanto fica embaixo: que seja mais que air\n  knock-down: 6    # perder 6% da vida voando o derruba; 0 = nunca\n  stunned: 4s",
  jfPartsTitle: "Chefes por partes (1.11.0)",
  jfParts: "A Serpente pode ser atingida em qualquer segmento; no Golem é preciso quebrar os cristais para tirar a couraça. Com {parts} você monta os seus: até doze partes, cada uma com seu modelo, em cadeia ({chain}) ou fixas no corpo ({fixed}). Um golpe que atinja várias conta uma vez.",
  jfPartsCode: "parts:\n  body:\n    model: rpgroll_abyssal_serpent_body\n    follow: CHAIN    # segue o caminho da cabeça\n    count: 4\n    spacing: 1.5     # blocos até a anterior\n    damage: 0.7      # quanto do golpe chega ao chefe\n  crystals:\n    model: rpgroll_crystal_golem_crystal\n    follow: FIXED\n    at: [[0.9, 2.2, 0], [-0.9, 2.2, 0]]\n    damage: 0.3\n    health: 60       # quebra; sem health, não\n    armor: true      # enquanto restar uma, o chefe recebe 80% menos\n    respawn: 40s",
  jfMovesTitle: "Ataques novos (1.11.0)",
  jfMoves: "{safe} atinge toda a arena menos os refúgios marcados. {burrow} afunda a criatura e a faz sair na marca, {grab} prende um jogador até os companheiros a golpearem ou o tempo acabar, {fly} a faz decolar e {dive} mergulhar.",
  jfUpdate1110: "Se você vem de uma versão anterior com os chefes ligados, os seis da 1.11.0 aparecem sozinhos. Eles têm modelo: publique de novo o pacote de recursos ({srp}). Os críticos do RPGRoll contra criaturas com modelo tiravam o dobro ou mais; agora tiram metade a mais.",
  pfTitle: "IA das criaturas (1.8.0, 1.10.0 e 1.12.0)",
  pfIntro: "Com a IA ligada, cada criatura luta segundo um perfil de {dir}. A vida e o dano não mudam, mas elas ficam mais difíceis.",
  pfHead: ["Perfil", "Como luta", "Quem usa"],
  pfRows: [["brute", "De frente", "Zumbis, husks, afogados, vingadores, devastadores, aranhas"], ["pack", "Dois atacam e os outros cercam, por turnos", "Esqueletos do Wither, traças, endermites"], ["assassin", "Busca as costas, bate e se afasta", "Aranhas das cavernas"], ["archer", "Mantém distância e atira", "Esqueletos, saqueadores, bruxas"], ["stalker", "Chega por onde você não olha", "Creepers"], ["coward", "Foge com pouca vida e volta", "Quem você escolher"], ["boss", "Escolhe o ataque conforme o momento", "Criaturas de mobs/ com barra de chefe"], ["beast", "Investe e não se protege", "Ursos polares, urso, javali, crocodilo"], ["berserk", "Não espera a vez nem se afasta das explosões", "Elite berserker, vingador carrasco"], ["bodyguard", "Fica na frente dos seus", "Elites blindada e protetora, zumbi de minério"], ["flyer / slime", "Move-se como no Minecraft; escolhe o alvo e desvia de flechas", "Blazes, ghasts, fantasmas, vex, slimes e cubos de magma"], ["duelist", "Gira de perto e entra para bater", "Cavaleiro espectral"], ["warlord", "Gira a média distância", "Senhor infernal"], ["commander", "Gira a média distância e entra com frequência", "Rei das criptas"], ["dragon", "Como o warlord, mas mais longe e entra menos", "Dragão elemental"], ["skirmisher", "Bate e se afasta", "Rainha aracnídea"], ["juggernaut", "Não para de avançar", "Titã glacial, Colosso de pedra"], ["predator", "Vai atrás do ferido ou de quem se cura", "Devorador do vazio"]],
  pfAll: "Todas contornam quem se cobre com o escudo, procuram quem perdem de vista, se protegem quando apanham de onde não alcançam, saltam até três blocos e se afastam das explosões, a menos que o perfil diga outra coisa.",
  pfTeam: "Desde a 1.12.0, fugir em linha reta já não basta. Com {track}, se perdem você de vista, seguem por onde você virou, e se são várias se abrem em leque: vire outra esquina para despistá-las. Com {cut}, de 0 a 1, vão para onde você vai estar quando corre de lado: mude de direção. Com {around}, se duas já atacam por um lado, as outras entram por outro; com {hurry} elas correm mais enquanto cercam, para alcançar você mesmo que os golpes o empurrem para trás (1.12.3). Um perfil sem uma dessas chaves não faz isso; os de chefe não têm nenhuma.",
  pfWho: "{rules} diz qual perfil cada tipo usa e a quais se aplica: de fábrica, às de {mobs}, às variantes e às que outros plugins invocam, não às que surgem sozinhas sem variante nem às de geradores. Wardens, breezes, shulkers e guardiões continuam com a IA do jogo; piglins e hoglins também, exceto os de {mobs}. Uma criatura escolhe a sua com {prof}, uma variante ou um elite com {vprof}, e {none} a deixa como no Minecraft. {cmd} mostra o que cada uma faz ao seu redor.",
  pfBoss: "Os chefes aprendem durante a fase: repetem menos o ataque de que você desvia. Se você se cura à vista e eles têm um ataque pronto para isso, não esperam. Com {lead}, de 0 a 1 em um ataque, miram para onde você vai: mude de direção para desviar. Com {kiting}, um ataque sai mais se você luta de longe.",
  pfUpdate: "Ao atualizar, os arquivos de {dirs} que você não editou se atualizam sozinhos. Os que você editou não são alterados: a versão nova fica em {updates} para você comparar.",
  jfUpdateTitle: "Ao atualizar para a 1.8.0",
  jfUpdateBody: "As duas coisas vêm desligadas. Para ligá-las, coloque {bosses} e {ai} em {config} e use {reload}. Há três modelos novos e um menu desenhado: depois da primeira inicialização, publique o pacote de recursos de novo ({srp}). Com o FreeMinecraftModels, a espada causava um quinto do dano às criaturas com modelo; agora causa o dano completo, então elas morrem bem antes.",
  xEncounter: "Lista as lutas em andamento, começa uma onde você está sem altar ou encerra todas.",
  xAi: "As criaturas com perfil a 32 blocos: o que fazem, quem atacam e quanto custa.",
  xAltars: "Os altares: seus blocos, a oferenda e quanto falta para receber de novo.",
  elTitle: "Elites e dificuldade (1.7.0)",
  elIntro:
    "Desde a 1.7.0, uma criatura com raridade também pode trazer modificadores: um em 1 de cada 4 raros, um em todos os lendários e dois ou três nos galácticos. Os nomes aparecem na barra de vida. As raridades ({rarities}) precisam estar ligadas.",
  elThName: "Modificador",
  elThDoes: "O que faz",
  elLimits:
    "Há combinações que nunca saem juntas, e se uma criatura fosse aguentar mais de 45 segundos de golpes com uma espada de diamante, outro modificador é sorteado. Tudo isso, e quantos cada raridade traz, está em {rules}. Os limites de elites vivas estão em {perf}, seção {elites}: de fábrica, 4 por jogador.",
  elLoot:
    "Morta por um jogador, dá um prêmio extra por modificador ({loot}). Não dão as que saem de um gerador nem as que perdem metade da vida ou mais por algo que não seja um jogador: uma farm de queda não recebe nada.",
  elMakeTitle: "Criar o seu",
  elMake:
    "Um arquivo em {dir} é um modificador novo. Pode somar ou multiplicar atributos, resistir a tipos de dano e usar habilidades de {behaviors} e traços de {traits}. {validate} diz o que está escrito errado.",
  elCode: `# elites/meu_blindado.yml
id: meu_blindado
name: "&3Couraçado"
weight: 5                      # os outros valem 10
exclude-entities: [CREEPER]    # quem nunca recebe
add:
  armor: 4
multipliers:
  health: 1.2
  movement: 0.95
resistances:
  arrow: 30                    # %, no máximo 80
abilities: [elite_venomous]    # de behaviors/
particle: CRIT`,
  diTitle: "Dificuldade",
  diBody:
    "À parte, {difficulty} multiplica a vida, o dano e a experiência dos hostis conforme o mundo ou a dimensão, a região e o nível de personagem dos jogadores a até 48 blocos. Conta o nível do meio, então um veterano não castiga os amigos novatos. O nível precisa do núcleo RPGRoll; o resto, não. É fixado quando a criatura aparece. {here} diz quanto vale onde você está.",
  elUpdateTitle: "Ao atualizar para a 1.7.0",
  elUpdateBody:
    "As duas coisas vêm desligadas. Para ligá-las, ponha {elites} ou {difficulty} em {config} e use {reload}. Em uma instalação nova, as elites vêm ligadas e a dificuldade desligada. Não há modelos novos: não é preciso publicar o pacote de recursos de novo.",
  orUpdateTitle: "Ao atualizar para a 1.6.0",
  orUpdateBody:
    "As originais vêm desligadas: o plugin escreve {key} no seu {config}. Para que surjam, coloque {value} e use {reload}; não dependem de {replace}. Há modelos novos: depois da primeira inicialização, publique de novo o pacote de recursos ({srp}).",
  hdTitle: "Esconder-se e emboscar",
  hdIntro:
    "{hide} vai em um traço e vale para todas as variantes que o usam. A variante pode ter seu próprio {hide}, que só muda as chaves que escreve. {file} traz todas as chaves explicadas, e {template} é um exemplo completo.",
  hdDisguise:
    "Os blocos do disfarce são os do jogo, desenhados só enquanto ela está escondida: não colidem nem podem ser quebrados. Precisam cobrir a criatura inteira; na altura dos olhos de aranhas e endermans use um bloco cheio, porque eles brilham mesmo invisíveis.",
  hdSkills:
    "O que acontece ao sair e ao se esconder são habilidades com os gatilhos {reveal} e {hideTrigger}.",
  thKey: "Chave",
  thEffect: "O que faz",
  kOnBlocks: "Pisos onde se esconde; [ANY] é qualquer um sólido.",
  kDisguise: "Blocos com que se cobre, de baixo para cima.",
  kReplace:
    "Entra em blocos que já estavam lá: quais, quantos, até onde procura e quanto demoram para voltar.",
  kNeedsModel: "Sem modelo não se esconde.",
  kReveal:
    "Como sai: distância, distância agachado, se precisa ver você, ao ser golpeada, ao ser tocada e se ataca.",
  kReturn: "Segundos sem alvo para se esconder de novo; 0 é nunca.",
  kParticle: "A pista: partícula, bloco, quantidade, de quanto em quanto tempo e a que distância se vê.",
  fbTitle: "O que ela tem proibido",
  fbBody:
    "{forbid} vai no traço, na variante ou nos dois, e se somam. {allow} na variante tira uma herdada. Valores: {values}. As criaturas que nunca são alteradas estão em {catalog} ({protect}).",
  caRows: [
    { id: "forest_zombie", name: "Zumbi de Folhagem", where: "Floresta e floresta de flores", disguise: "Folhas de carvalho" },
    { id: "dune_husk", name: "Múmia das Dunas", where: "Deserto", disguise: "Areia com arbusto morto" },
    { id: "badlands_zombie", name: "Zumbi de Terracota", where: "Badlands e suas variantes", disguise: "Terracota" },
    { id: "snow_zombie", name: "Zumbi de Neve", where: "Planície e taiga nevadas, e bosque nevado", disguise: "Monte de neve" },
    { id: "swamp_zombie", name: "Zumbi do Lodo", where: "Pântano e manguezal", disguise: "Lama com arbusto de vaga-lumes" },
    { id: "mushroom_zombie", name: "Zumbi Cogumelo", where: "Floresta escura", disguise: "Cogumelo gigante *" },
    { id: "hay_zombie", name: "Zumbi de Feno", where: "Planície e planície de girassóis", disguise: "Fardo de feno" },
    { id: "moss_zombie", name: "Zumbi de Musgo", where: "Cavernas exuberantes", disguise: "Pedregulho com musgo" },
    { id: "ore_zombie", name: "Zumbi Mineral", where: "Subterrâneo, de y=0 a y=60", disguise: "Pedra com minério de ferro" },
    { id: "jungle_zombie", name: "Zumbi Melancia", where: "Selva e selva esparsa", disguise: "Melancia" },
    { id: "birch_skeleton", name: "Esqueleto de Bétula", where: "Florestas de bétulas", disguise: "Tronco de bétula *" },
    { id: "spruce_skeleton", name: "Esqueleto de Abeto", where: "Taigas", disguise: "Tronco de abeto *" },
    { id: "bamboo_skeleton", name: "Esqueleto de Bambu", where: "Selva de bambu", disguise: "Bambu" },
    { id: "cactus_skeleton", name: "Esqueleto Cacto", where: "Deserto", disguise: "Cacto florido" },
    { id: "dripstone_skeleton", name: "Esqueleto Estalagmite", where: "Cavernas de espeleotemas", disguise: "Estalagmite" },
    { id: "ice_skeleton", name: "Esqueleto de Gelo", where: "Picos de gelo e planície nevada", disguise: "Gelo compactado" },
    { id: "mangrove_skeleton", name: "Esqueleto do Manguezal", where: "Manguezal", disguise: "Raízes de mangue *" },
    { id: "pale_skeleton", name: "Esqueleto Pálido", where: "Jardim pálido", disguise: "Tronco de carvalho-pálido *" },
    { id: "cherry_skeleton", name: "Esqueleto de Cerejeira", where: "Bosque de cerejeiras", disguise: "Tronco de cerejeira *" },
    { id: "fossil_skeleton", name: "Esqueleto Fóssil", where: "Vale de areia das almas (Nether)", disguise: "Blocos de osso" },
    { id: "rock_spider", name: "Aranha de Rocha", where: "Picos pedregosos e colinas ventosas", disguise: "Pedra" },
    { id: "flower_spider", name: "Aranha Flor", where: "Floresta de flores e prado", disguise: "Grama com uma flor" },
    { id: "savanna_spider", name: "Aranha da Savana", where: "Savanas", disguise: "Lama compactada com grama seca" },
    { id: "abyssal_spider", name: "Aranha Abissal", where: "Subterrâneo, abaixo de y=0", disguise: "Minério de redstone em ardósia" },
    { id: "mimic_spider", name: "Baú Mímico", where: "Subterrâneo, de y=0 a y=50", disguise: "Baú" },
    { id: "coral_drowned", name: "Afogado de Coral", where: "Oceano quente", disguise: "Coral" },
    { id: "kelp_drowned", name: "Afogado de Algas", where: "Rios e oceanos, menos os quentes e os congelados", disguise: "Algas" },
    { id: "stump_witch", name: "Bruxa do Toco", where: "Taigas e floresta escura", disguise: "Toco de abeto com cogumelo" },
    { id: "warped_enderman", name: "Enderman Distorcido", where: "Floresta distorcida (Nether)", disguise: "Fungo distorcido gigante *" },
    { id: "chorus_enderman", name: "Enderman de Coro", where: "Terras altas do End", disguise: "Planta de coro" },
  ],
  ccTitle: "Criar criaturas com arquivos",
  ccIntro:
    "Todo o conteúdo do overhaul são arquivos de {dir}. Uma variante nova de qualquer família (zumbis, esqueletos, aranhas, vacas…) é um arquivo e {reload}, sem mexer no código.",
  thFolder: "Pasta",
  thDefines: "O que define",
  fVariants: "Variantes: onde surgem, vida, traços, habilidades, modelo e loot",
  fTraits: "Traços passivos: imunidades, efeitos, esconder-se, saltar, curar-se, refletir projéteis…",
  fBehaviors: "Habilidades: gatilho, chance, espera e ações",
  fLoot: "Tabelas de loot",
  fSpawnRules: "Aparições extras em biomas onde a criatura vanilla não surge",
  fModels: "Modelos .bbmodel do Blockbench para o FreeMinecraftModels",
  liSubfolders: "As subpastas também são lidas. O nome do arquivo não importa: conta o {id}.",
  liTemplates:
    "Arquivos que começam com {u} não são carregados: são modelos de exemplo. Vêm {zombie}, {skeleton} e {ambush}.",
  liUpdates: "Atualizar o plugin não sobrescreve o que você editou: a versão nova fica em {dir}.",
  liValidate:
    "{cmd} diz o que está escrito errado: traços, habilidades, tabelas, biomas, blocos, efeitos, partículas e atributos que não existem.",
  ccStepsBody:
    "Para uma variante nova, copie um exemplo para {file}, por exemplo, mude {id} e {entity} (os dois únicos campos obrigatórios) e use {reload}. {entity} é qualquer criatura com {support} em {catalog}. {spawn} a invoca para testá-la.",
  ccStatsBody:
    "{stats} aceita qualquer atributo do Minecraft pelo nome ({examples}) com seu valor final, ou com {mult} no fim para multiplicar o vanilla. Nas que explodem, {radius} multiplica o raio (no máximo 1) e {block} impede que quebrem blocos.",
  ccTraitBody:
    "Um traço é um arquivo de {dir} e é usado com {use} na variante. Tudo menos {id} é opcional e pode ser combinado:",
  ccTraitFile: "traits/mi_rasgo.yml",
  ccModelBody:
    "Para um modelo, salve o {bbmodel} em {dir} e coloque o nome, sem extensão, em {modelId}. As animações {anims} tocam sozinhas e, nos creepers, também {fuse}. Mudar {modelId} não muda o modelo das criaturas que já estão vivas.",
  ccApiTitle: "De outro plugin",
  ccApiBody:
    "Com {depend} no seu plugin.yml, {install} copia as pastas de conteúdo do seu jar, e {trait} e {action} adicionam traços e ações em código. Para traduzir o nome de uma variante, use {key} nos arquivos de lang/.",

  guiTitle: "GUI: navegador e editor",
  guiBody:
    "{browser} abre um navegador paginado com busca e filtro por categoria. Clique sobre um mob abre o editor completo, com um botão por componente:",
  liGuiIdentity:
    "Identidade, Modelo, Stats, Resistências/Fraquezas — edição direta com cliques (+1/+10, alternar, ciclar) e prompts de chat para texto.",
  liGuiAi:
    "IA — ativar/desativar goals, ajustar alcance/fuga/velocidade, gerir pontos de patrulha e região a proteger.",
  liGuiSkills: "Skills e Triggers — lista de ações por evento, cadastro rápido com sintaxe {fmt} pelo chat.",
  liGuiPhases: "Fases — limite de vida, multiplicadores de stat, e quais skills já existentes se somam nessa fase.",
  liGuiLoot: "Loot, BossBar, Diálogos, Regras de spawn, Dados customizados.",
  noHistoryTitle: "Sem histórico, versionamento nem import/export",
  noHistoryBody:
    "Diferente do que foi proposto originalmente, este editor não guarda versões anteriores nem permite importar/exportar definições — cada “Salvar” sobrescreve o YAML em disco diretamente.",

  cmdTitle: "Comandos",
  thCommand: "Comando",
  xSpawn: "Invoca um mob na localização do jogador indicado (ou na sua).",
  xList: "Lista as definições carregadas, opcionalmente filtradas.",
  xInfo: "Mostra stats e componentes resumidos de uma definição.",
  xReload: "Recarrega o config.yml e todas as definições do disco.",
  xKillall: "Elimina todos os mobs ativos, opcionalmente de uma única definição.",
  xCreate: "Cria um mob base e abre o editor direto.",
  xBrowser: "Abre o navegador gráfico.",
  xEditor: "Abre o editor gráfico direto sobre uma definição.",
  xVariants: "Lista as variantes carregadas, com chance e raridade.",
  xOverhaul: "Revisa o conteúdo e diz o que está escrito errado.",
  xRules: "Mostra as regras de uma variante.",
  xHere: "Diz quais variantes poderiam surgir onde você está e, das demais, qual condição falha.",
  xElites: "Lista os modificadores de elite: id, nome, peso e quem nunca os recebe.",
  xElite: "Põe esses modificadores na criatura que você olha; com none, tira. As elites precisam estar ligadas.",
  xSet: "Muda um atributo de uma variante e o salva; vale para as novas aparições.",
  xEvent: "Inicia ou para um evento em um mundo. As condições o leem como a etiqueta event:<id>.",
  xPerf: "Variantes acompanhadas, rejeitadas por limite e custo da tarefa periódica.",
  permNote: "Todos exigem {perm} (padrão: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro:
    "Expansão {exp} — diferente dos outros addons, a maioria é global ao servidor (contagens), não por jogador. A exceção é {nearest}, que busca o mob RPGRoll vivo mais próximo do jogador (até 64 blocos) no mesmo mundo dele.",
  thPlaceholder: "Placeholder",
  thValue: "Valor",
  pActive: "Mobs RPGRoll vivos agora mesmo, em todos os mundos.",
  pActiveCat: "Igual, filtrado por categoria (NORMAL, MINI_BOSS, etc.).",
  pDefs: "Quantidade de definições de mob carregadas.",
  pNearestName: "Nome do mob RPGRoll mais próximo do jogador.",
  pNearestHealth: "A sua vida atual/máxima.",
  pNearestDistance: "Distância em blocos.",

  mfId: "Id",
  mfCategory: "Categoria",
  mfDisplayName: "Nome visível",
  mfBaseEntity: "Tipo de entidade base (Bukkit)",
  mfLevel: "Nível",
  mfRarity: "Raridade (id)",
  mfTags: "Tags",
  mfDescription: "Descrição",
  mfModel: "Modelo",
  mfScale: "Escala",
  mfGlow: "Brilho",
  mfInvisible: "Invisível",
  mfStats: "Stats (speed vai em centésimos: um zumbi é 23, não 100)",
  mfResistances: "Resistências",
  mfAi: "IA",
  mfGoals: "Goals (ordem de prioridade)",
  mfAggro: "Alcance de aggro",
  mfFlee: "% de vida para fugir",
  mfMoveSpeed: "Velocidade de movimento",

  rfId: "Id",
  rfWorld: "Mundo",
  rfMin: "Canto mínimo",
  rfMax: "Canto máximo",
};

export const MOBS_COPY: Record<Locale, MobsCopy> = { es, en, pt };
