import type { Locale } from "../../i18n";

/** Texto de la página de RPGRoll-Dungeons. */

const es = {
  title: "Dungeons (RPGRoll-Dungeons)",
  intro:
    "Motor de mazmorras instanciadas: salas encadenadas, oleadas de mobs (vía RPGRoll-Mobs), jefes, objetivos, dificultades con multiplicadores, checkpoints/revive, loot y triggers por evento — con ranking de mejores tiempos, y una Biblioteca de Estructuras para pegar los edificios físicos en el mundo.",

  reqTitle: "Requisitos",
  hardTitle: "Dos dependencias duras, no soft",
  hardBody:
    "A diferencia de casi todos los demás addons de RPGRoll, Dungeons {not} puede correr sin RPGRoll-Mobs (las oleadas y jefes referencian ids de {mobDef} directamente) ni sin RPGRoll-Guilds (los grupos que entran a una mazmorra se resuelven vía Team). RPGRoll-Items y RPGRoll-Quests sí son opcionales — sin ellos, ciertos tipos de loot/objetivo simplemente no hacen nada.",
  notWord: "no",

  roomsTitle: "Una mazmorra es una lista de salas",
  roomsBody:
    "Cada {room} tiene un {type} ({types}), un punto de entrada, y según el tipo: {objectives} (salas normales/puzzle), {waves} de mobs (salas de combate), o un {boss} (id de {mobDef} de RPGRoll-Mobs, solo en salas {bossType}). Cada sala puede además disparar {events} propios ({eventTypes}). Una sala sin oleadas, jefe ni objetivos no se salta: dura 5 s la entrada, 10 s historia y cinemática, y 20 s descanso y tesoro.",
  thObjective: "Tipo de objetivo",
  thUse: "Uso típico",
  oDirect: "Progreso directo, mismo estilo que RPGRoll-Quests.",
  oSurvive: "Aguantar sin morir/ser derrotado los segundos que diga {seconds}.",
  oDefend: "Proteger un punto o un NPC/mob aliado.",
  oPuzzle:
    "Salas de puzzle — la lógica real del mecanismo la implementa otro addon/plugin, esto solo trackea el flag. Sin coordenadas, {mechanism} solo cuenta bloques que se accionan (palancas, botones, placas).",
  oEscape: "Llegar a un punto de salida antes de que se acabe el tiempo.",

  diffTitle: "Dificultades",
  diffBody:
    "Cada {diff} multiplica vida/daño/loot de todo lo que ocurre dentro (mobs, jefes, recompensas) y puede sumar {modifiers}: {mods}.",
  diffTip:
    "Si {difficulties} queda vacío en el YAML, el compacto constructor agrega automáticamente una dificultad {normal} con todos los multiplicadores en 1.0 — nunca hay una mazmorra sin ninguna dificultad jugable.",

  cpTitle: "Checkpoints y revivir",
  cpBody:
    "{cpMode} decide qué pasa al morir todo el grupo: volver al último checkpoint ({reviveCp}, default), reiniciar la sala ({restartRoom}), o la mazmorra entera ({restartDungeon}). {reviveMode} decide cómo revive un jugador caído mientras el resto sigue vivo: nunca ({none}, default), al momento ({auto}), por un compañero con /dungeon revive ({teammate}), igual pero gastando un ítem ({withItem}), o al acabar un timer ({timer}). Nadie puede revivirse a sí mismo.",
  cpRetryBody:
    "Al caer todo el grupo, la sala espera {retry} antes de volver a empezar (5 s si no lo escribes): el grupo aguarda en la entrada con una cuenta atrás, sin enemigos y sin que corran los tiempos de la sala. {zero} la reinicia al momento. El límite de tiempo de la mazmorra sigue corriendo. Desde la 1.3.3.",

  libTitle: "Estructuras físicas: la Biblioteca",
  libBody:
    "Una {room} solo guarda un punto de teletransporte y reglas de spawn — el edificio en sí (paredes, piso, techo) lo construye un admin en el mundo, como siempre. Lo que agrega la Biblioteca de Estructuras es una forma de {reuse} esa construcción: guardarla una vez y pegarla las veces que quieras, en vez de reconstruir cada sala a mano.",
  reuseWord: "reusar",
  libIntro: "Cada entrada de {dir} tiene una de estas tres fuentes:",
  thSource: "Fuente",
  thHowGen: "Cómo se genera",
  thHowPaste: "Cómo se pega",
  sCustomGen:
    "Un YAML propio: una paleta de caracteres → Material, más capas de texto (una fila por bloque en Z, un carácter por bloque en X). Es el único formato que se puede escribir a mano o generar sin correr Minecraft.",
  sCustomPaste: "{api} bloque a bloque, con soporte de rotación 90°/180°/270° y espejo.",
  sNativeGen:
    "Un Structure Block vanilla real: paras en el lugar, lo pones en modo Guardar, le pones un nombre, y listo — cero curva de aprendizaje para un admin que ya construye en survival.",
  sNativePaste:
    "API nativa de Paper ({api}, el mismo sistema que usan los Structure Blocks) — resuelve rotación, espejo y entidades por su cuenta.",
  sSchemGen:
    "Un archivo {ext} de WorldEdit/FAWE, importado desde su carpeta {dir}. Requiere WorldEdit instalado en el servidor (soft-dependency, no obligatorio para el resto del addon).",
  sSchemPaste:
    "API de WorldEdit ({api}) — resuelve rotación y espejo con su propio motor de transformaciones.",
  whyTwoTitle: "¿Por qué dos formatos en vez de uno solo?",
  whyTwoBody:
    "Un archivo NATIVE necesita un servidor de Minecraft corriendo para generarse (alguien tiene que construir y guardar con un Structure Block) — no es algo que se pueda escribir a mano ni generar por otro medio. El formato CUSTOM sí: es texto plano, así que las 4 estructuras de ejemplo que incluye este addon ({ids}) están escritas directamente en YAML, sin pasar por el juego.",

  importTitle: "Importar un Structure Block",
  importBody:
    "El flujo completo para un admin que ya construye a mano: construyes la sala en survival, pones un {sb} vanilla, modo {save}, le pones un nombre (ej. {example} — si no le pones namespace, Minecraft usa {ns} por defecto), y guardas. Después, en el juego:",
  structureBlock: "Structure Block",
  saveWord: "Save",
  importAfter:
    "Eso copia el {nbt} real a {path} y escribe el YAML de metadata ({source}) — ya queda en la Biblioteca, pegable como cualquier otra.",

  schemTitle: "Importar un schematic de WorldEdit",
  schemBody:
    "Un tercer origen, {schematic}, para quien ya construye con WorldEdit/FastAsyncWorldEdit en vez de Structure Blocks vanilla. Requiere {needWE} — es un soft-dependency, no obligatorio para el resto del addon; sin él, este flujo específico devuelve un error claro y el resto de Dungeons sigue funcionando igual. Flujo: selecciona la región con WorldEdit y guárdala con {cmd} (queda en {path}), y después:",
  needWE: "WorldEdit instalado en el servidor",
  schemAfter:
    "Copia ese {ext} a {path} (independiente de la carpeta de WorldEdit — si borras el original después, sigue funcionando) y escribe el YAML de metadata ({source}). Se pega igual que cualquier otra estructura de la Biblioteca ({cmd} o el browser), rotación y espejo incluidos — WorldEdit resuelve la geometría, RPGRoll solo orquesta cuándo y dónde.",

  customTitle: "Formato CUSTOM: paleta + capas",
  customFile: "structures/stone_entrance.yml (fragmento)",
  anchorBody:
    "{anchor} es el punto de la grilla que coincide con donde pegas — poner el centro ahí (como en el ejemplo) es justamente lo que permite “párate donde quieres el centro de la sala y pega”, en vez de tener que calcular esquinas. Las capas se pegan de abajo hacia arriba (y=0 primero), así que un bloque que necesite apoyo (como una antorcha en pie) ya tiene su soporte puesto cuando le toca su turno.",
  blockStateTitle: "Estados de bloque en la paleta",
  blockStateBody:
    "La paleta acepta un material ({material}) o un estado de bloque completo ({state}), así escaleras, puertas, antorchas de pared y cofres quedan orientados. Al pegar con rotación o espejo, el estado gira con la estructura.",

  pasteTitle: "Pegar una estructura",
  pasteBody:
    "{browser} abre la Biblioteca en una GUI: eliges una, opcionalmente rotas/espejas, y “Pegar en mi posición” la pega centrada donde estás parado. Para coordenadas exactas (o desde consola) existe el comando equivalente:",

  bStructure: "Constructor visual: Structure (metadata)",
  bStructureDesc:
    "Identidad y fuente de una estructura. anchor/palette/layers (CUSTOM) son demasiado anidados para este formulario — copia y adapta uno de los 4 ejemplos incluidos. Para NATIVE ni siquiera hace falta escribir YAML: usa /dungeonadmin structure import.",

  yamlTitle: "Ejemplos de archivo YAML",
  denFile: "dungeons/goblin_den.yml (fragmento — 3 salas, jefe y 2 dificultades)",
  refTitle: "Referencia completa: todos los campos en un solo archivo",
  refBody:
    "{file} (incluido en el jar) usa los 9 tipos de sala, los 10 tipos de objetivo, oleadas, 3 dificultades con todos los modificadores, checkpoints/revive, los 5 tipos de loot con sus 3 scopes, y los 12 triggers.",

  bDungeon: "Constructor visual: Dungeon",
  bDungeonDesc:
    "Identidad, límites de tiempo/jugadores, lobby y bounds. Rooms, waves, difficulties, checkpoints, revive, loot y triggers son demasiado anidados para un formulario lineal — el editor in-game los separa en pantallas propias (RoomsEditorGUI, WavesEditorGUI, DifficultiesEditorGUI...); aquí lo más práctico es copiar y adaptar uno de los ejemplos de arriba.",

  guiTitle: "GUI: navegador y editor con pantallas dedicadas",
  guiBody:
    "{browser} abre el navegador; {editor} (o crear una nueva) abre {hub}, que enlaza a una pantalla propia por sección: info básica, salas, oleadas, dificultades, checkpoints/revive, loot y triggers. Todos los cambios se acumulan en una sesión de edición hasta guardar, sin importar cuánto navegues entre pantallas. Aparte, {structBrowser} abre la Biblioteca de Estructuras — ver {above}.",
  aboveWord: "arriba",
  guiMenusBody:
    "Con SackResourcePack instalado, los menús llevan su propio fondo dibujado: el arte viene en el jar y se registra solo. Tras instalar o actualizar, ejecuta {publish} para que llegue a los jugadores; hasta entonces, y quien no tenga cargado el paquete, ve los menús de cofre de siempre. Sin SackResourcePack también son de cofre. {pack} en {config}: {auto} (de fábrica) hace esto; {empty} los deja siempre de cofre. Hay fondos desde la 1.4.0; en esa versión, quien no tenía el paquete veía los menús rotos: actualiza a la 1.4.1.",
  guiSaveBody:
    "Guardar escribe sobre el archivo del que se cargó la mazmorra, esté en la carpeta que esté, y se pierden los comentarios que tuviera. Una mazmorra nueva se guarda en la carpeta de su categoría.",

  playerCmdTitle: "Comandos de jugador — /dungeon",
  thCommand: "Comando",
  thWhat: "Qué hace",
  pList: "Lista mazmorras disponibles.",
  pInfo: "Detalle: nivel recomendado, jugadores, dificultades, cooldown.",
  pInvite: "Arma el grupo antes de entrar.",
  pLeaveParty: "Sale del grupo previo a entrar.",
  pEnter: "Entra a la mazmorra con tu grupo actual.",
  pLeave: "Te saca a ti de la mazmorra en curso; el resto del grupo sigue.",
  pRevive: "Revive a un compañero caído. Solo en mazmorras con revive BY_TEAMMATE o WITH_ITEM (este gasta el ítem).",
  pRanking: "Mejores tiempos registrados para esa mazmorra (por defecto: global).",

  adminCmdTitle: "Comandos de administrador — /dungeonadmin",
  aCreate: "Crea una mazmorra base y abre el editor directo.",
  aForceStop: "Termina a la fuerza las corridas de esa mazmorra (todas, si es instanciada).",
  aBrowser: "Abre el navegador gráfico.",
  aEditor: "Abre el editor gráfico directo.",
  aReload: "Recarga config.yml, los textos y todas las definiciones (mazmorras, estructuras y ruinas naturales) desde disco. Si cambia una ruina natural, además hay que reiniciar.",
  aValidate: "Revisa todas las mazmorras (o una) y lista lo que falla: jefes o criaturas que no existen, mundos sin cargar, salas fuera de los límites, recompensas que no existen. Las que no se pueden jugar no dejan entrar. También revisa las ruinas naturales: estructura, biomas, rareza, altura, criaturas, tabla de botín y si falta reiniciar. Y en las instanciadas, la plantilla y bounds.",
  aStructList: "Lista todas las estructuras de la Biblioteca.",
  aStructInfo: "Detalle: fuente, tamaño real, descripción.",
  aStructPaste: "Pega una estructura — sin coordenadas, en tu posición actual.",
  aStructImport: "Trae una estructura guardada con Structure Block a la Biblioteca.",
  aStructImportSchem: "Trae un schematic de WorldEdit a la Biblioteca (requiere WorldEdit instalado).",
  aStructBrowser: "Abre la Biblioteca en una GUI (elegir + rotar + pegar).",
  permNote: "Requiere {perm} (default: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro: "Expansión {exp}.",
  thPlaceholder: "Placeholder",
  thValue: "Valor",
  phActive: "Instancias activas / mazmorras definidas (globales al servidor).",
  phOccupied: "{yesno} — si esa mazmorra tiene una instancia corriendo ahora.",
  phInDungeon: "{yesno} para el jugador.",
  phCurrent: "Mazmorra y número de sala actual del jugador, o {dash}.",
  phCooldown: "Segundos restantes de cooldown para esa mazmorra.",

  sfId: "Id",
  sfDisplayName: "Nombre visible",
  sfDescription: "Descripción",
  sfIcon: "Ícono (Material)",
  sfSource: "Fuente",

  dfId: "Id",
  dfCategory: "Categoría",
  dfDisplayName: "Nombre visible",
  dfIcon: "Ícono (Material)",
  dfDescription: "Descripción",
  dfLevel: "Nivel recomendado",
  dfMinutes: "Minutos estimados",
  dfMinPlayers: "Jugadores mínimos",
  dfMaxPlayers: "Jugadores máximos",
  dfCooldown: "Cooldown",
  dfRepeatable: "Repetible",
  dfTags: "Tags",
  dfLobby: "Punto de lobby",
  dfWorld: "Mundo",
  dfBounds: "Límites (bounds)",
  natTitle:
    "Ruinas naturales",
  natBody:
    "Una ruina natural es una estructura de la Biblioteca que Minecraft coloca sola al generar el mundo, como un templo o una aldea. Cada {file} apunta a una estructura {native} o {custom}; una {schem} no vale (pégala con WorldEdit e impórtala a {nbt}). Con ellas Dungeons escribe un datapack en {dir}.",
  natRestartTitle:
    "Dos reinicios",
  natRestartBody:
    "Minecraft solo lee los datapacks al arrancar. En el primer arranque Dungeons escribe el datapack y lo avisa en la consola; las ruinas salen a partir del segundo. Pasa lo mismo cada vez que cambias algo en {dir} o en la estructura de una ruina: {reload} lo recarga y avisa a los admins de que falta reiniciar.",
  natFile:
    "naturals/forgotten_crypt.yml (la que trae el plugin)",
  natFieldsIntro:
    "Todos los campos, comentados, están en {ref}.",
  thField:
    "Campo",
  fStructure:
    "Id de una estructura de structures/.",
  fBiomes:
    "Biomas, o etiquetas con #. También deciden la dimensión: un bioma del Nether la saca en el Nether. Uno que no existe se ignora y validate lo avisa.",
  fRarity:
    "Rareza, en chunks: el mundo se divide en casillas de spacing × spacing y en cada una puede salir una. separation es la distancia mínima entre dos y tiene que ser menor que spacing. Por defecto, 32 y la mitad.",
  fSalt:
    "Con la misma semilla de mundo, el mismo salt pone las ruinas en los mismos sitios. 0 = uno derivado del id.",
  fPlacement:
    "surface: sobre el terreno, hundida sink bloques. fixed-height: empieza a una altura entre min-y y max-y.",
  fTerrain:
    "Cómo se asienta: none, beard_thin (rellena por debajo), beard_box, bury (la entierra entera) o encapsulate. Por defecto, beard_thin en superficie y bury a altura fija.",
  fAvoid:
    "Opcional: no salir a menos de chunks (1 a 16) de otro conjunto de estructuras, como minecraft:villages.",
  fGuardians:
    "Las criaturas que despiertan: entity (vanilla) o mob de RPGRoll-Mobs con fallback. Sin guardianes no hay cofres cerrados. No arden al sol; para que una entrada arda, burns-in-day: true (desde la 1.3.3).",
  fLoot:
    "Tabla de botín para los cofres y barriles vacíos de la ruina. Cada cofre recibe el suyo.",
  fRespawn:
    "never: despejada para siempre. Una duración (12h, 7d): pasado ese tiempo vuelve a armarse.",
  fEnabled:
    "false: deja de salir y las que ya existen no despiertan. naturals.enabled: false en config.yml las apaga todas.",
  natWakeTitle:
    "Guardianes y cofres",
  natWakeBody:
    "Cuando un jugador en supervivencia o aventura entra en una ruina, aparecen sus guardianes dentro y los cofres reciben el botín. Mientras vivan, los cofres no se abren ni se rompen, las tolvas no los vacían y las explosiones no los vuelan; el resto de la ruina se rompe como cualquier estructura. Al morir el último, la ruina queda despejada. Si todos se alejan durante un minuto, los guardianes se retiran y la ruina vuelve a dormir sin despejarse.",
  natCryptTitle:
    "La Cripta olvidada",
  natCryptBody:
    "Viene activada: una sala bajo tierra con tres nichos, un cofre en cada uno, y 3 esqueletos y 2 zombis de guardia. Sale en bosques, taiga, llanuras y prados, lejos de aldeas. Si no la quieres, pon {disabled} en {file} antes del segundo arranque.",
  natWarnTitle:
    "Solo en chunks nuevos",
  natWarnBody:
    "Las ruinas solo salen en terreno que aún no se ha generado: lo ya explorado no cambia nunca. No borres la carpeta del datapack: los chunks que ya tienen una ruina darían avisos de «estructura desconocida». Para dejar de generarlas, usa {disabled}.",
  aNatList:
    "Cada ruina natural con su estado (activa, pendiente de reinicio o desactivada) y cuántas hay despejadas.",
  aNatLocate:
    "La ruina más cercana, con un clic para ir. Como /locate, da x ~ z: Minecraft no sabe la altura de una ruina sin generar.",
  instTitle: "Mazmorras instanciadas",
  instBody:
    "Con {mode} en su YAML, una mazmorra se juega en una copia propia para cada grupo: una parcela del mundo vacío {world}, construida desde la plantilla {template}. Así varios grupos juegan la misma mazmorra a la vez. Sin esa línea, la mazmorra sigue siendo un sitio fijo del mundo: un grupo cada vez y cola para los demás.",
  instCoordsBody:
    "Las coordenadas de salas, mecanismos y jefes se siguen escribiendo en la construcción original: la esquina mínima de {bounds} es el origen de la plantilla. Por eso una mazmorra que ya funciona pasa a instanciada sin reescribir nada.",
  instStepsTitle: "Pasar una mazmorra a instanciada",
  instStep1: "Comprueba que {bounds} abarca toda la construcción.",
  instStep2: "{capture} y después {confirm}: guarda la región en {file}, con cofres y decoración. El servidor puede trabarse un momento.",
  instStep3: "Pon {mode} en su YAML y usa {reload}.",
  instStep4: "{validate} avisa si falta la plantilla, si no mide lo mismo que bounds, si no cabe en la parcela o si una sala queda fuera.",
  instRestartTitle: "La primera vez, reinicia",
  instRestartNote:
    "Si es la primera mazmorra instanciada del servidor, reinicia: el mundo de instancias solo se crea al arrancar, y solo si alguna mazmorra está instanciada.",
  instFieldsIntro: "Campos nuevos en el YAML de la mazmorra:",
  fMode: "{instanced} para jugarla en parcelas. Sin poner, sitio fijo.",
  fTemplate: "Plantilla en {dir}. Por defecto, {def}.",
  fTimeLimit: "La corrida acaba en derrota al vencer (ej. 15m), con el tiempo restante en una barra. No corre en pausa ni se reinicia con /dungeon restart.",
  fMaxInstances: "Corridas a la vez de esta mazmorra.",
  instConfigIntro: "Y en {file}, para todo el servidor:",
  cfgWorld: "Nombre del mundo de instancias.",
  cfgPlotSpacing: "Bloques entre parcelas. La plantilla más 32 de margen tiene que caber.",
  cfgMaxInstances: "Corridas instanciadas a la vez en todo el servidor; si no quedan parcelas, el grupo hace cola.",
  cfgBlocksPerTick: "Bloques que se escriben por tick al construir una parcela o pegar una estructura. Más alto construye antes y pesa más.",
  cfgReconnect: "Segundos para volver tras desconectarse sin perder el sitio. Vale para todas las mazmorras.",
  cfgResume: "Minutos para retomar una corrida en pausa.",
  cfgKeepInv: "Morir en el mundo de instancias no suelta el inventario ni la experiencia.",
  instRunTitle: "Entrar, desconectarse y retomar",
  instRunBody:
    "Al entrar, el grupo ve «Preparando la mazmorra» en una barra mientras se construye su parcela, y después aparece en la primera sala. Al terminar, cada uno vuelve a donde estaba y la parcela se limpia para el siguiente grupo.",
  instReconnectBody:
    "Quien se desconecta conserva su sitio durante {seconds} y vuelve a la sala en la que va el grupo; mientras falta, no cuenta para la derrota. Esto vale también para las mazmorras de sitio fijo.",
  instResumeBody:
    "Si se va todo el grupo, o el servidor se reinicia o se cae con un grupo dentro, la corrida queda en pausa. Cuando vuelve un miembro antes de {minutes}, se reconstruye la parcela y la corrida sigue en la sala del último checkpoint. Pasado el plazo, se da por abandonada, sin recompensa.",
  instAccessTitle: "Portales y NPC",
  instAccessBody:
    "{wand} da la vara: clic izquierdo marca una esquina y clic derecho la otra. {set} guarda esa región como portal: al pisarla, el líder ve el menú de entrada (dificultad y entrar) y los demás, a quién esperar. {npc} pone un maniquí que abre el mismo menú con clic derecho. Valen también para mazmorras de sitio fijo.",
  instWorldTitle: "El mundo de instancias no es para jugar",
  instWorldBody:
    "Quien entra sin corrida (por /tp, una cama o un portal) vuelve fuera, salvo con {perm}. Allí las criaturas no aparecen solas.",
  instInvTitle: "Con Multiverse-Inventories",
  instInvBody:
    "Añade el mundo de instancias al grupo de tu mundo de juego con {cmd} (cambia {group} por tu grupo). Si no, dentro de una mazmorra instanciada los jugadores no llevan su inventario y la experiencia del premio se queda en ese mundo. Lo mismo con cualquier plugin que separe el inventario por mundo.",
  instUpdateTitle: "Al actualizar desde la 1.2.0",
  instUpdateBody:
    "{trial} se actualiza sola a instanciada si nunca editaste su YAML, y entonces se crea el mundo {world} al arrancar. Si no lo quieres, cambia cualquier cosa en {file} antes de poner el jar nuevo (una línea de comentario basta): un archivo editado no se toca.",
  pRestart: "El líder reconstruye la parcela y vuelve a empezar desde la primera sala, sin gastar reintentos. Solo en instanciadas.",
  pAlias: "Otro nombre de /dungeon.",
  aInstCapture: "Guarda la región bounds de la mazmorra en instances/templates/<id>.nbt. Pide confirm.",
  aInstList: "Las parcelas con su estado, el grupo que la usa y su sala.",
  aInstReset: "Cierra corridas (una, las de una mazmorra o todas), también las que están en pausa, y devuelve a los jugadores.",
  aPortalWand: "Da la vara para marcar las dos esquinas de un portal.",
  aPortalSet: "Guarda la región marcada como portal hacia esa mazmorra.",
  aPortalRemove: "Quita un portal.",
  aPortalList: "Lista los portales.",
  aNpcCreate: "Pone en tu posición un maniquí que abre el menú de entrada.",
  aNpcRemove: "Quita el maniquí que estás mirando.",
  protectNote:
    "Durante una corrida nadie puede romper ni colocar bloques, salvo los que pida un objetivo ({destroy}, {collect}); en creativo no se aplica. Se apaga con {flag} en {config}. Los {bounds} se aplican si todas las salas caen dentro: quien sale vuelve a la entrada de su sala, y desde la 1.4.2 las criaturas también. Con RPGRoll-Mobs 1.10.0, las de una sala saben dónde está cada vivo del grupo y las de una ruina natural la defienden.",
};

export type DungeonsCopy = typeof es;

const en: DungeonsCopy = {
  title: "Dungeons (RPGRoll-Dungeons)",
  intro:
    "An instanced dungeon engine: chained rooms, mob waves (via RPGRoll-Mobs), bosses, objectives, difficulties with multipliers, checkpoints/revive, loot and per-event triggers — with a best-times ranking, and a Structure Library for pasting the physical buildings into the world.",

  reqTitle: "Requirements",
  hardTitle: "Two hard dependencies, not soft",
  hardBody:
    "Unlike almost every other RPGRoll addon, Dungeons can{not} run without RPGRoll-Mobs (waves and bosses reference {mobDef} ids directly) nor without RPGRoll-Guilds (the parties entering a dungeon are resolved via Team). RPGRoll-Items and RPGRoll-Quests are optional — without them, certain loot/objective types simply do nothing.",
  notWord: "not",

  roomsTitle: "A dungeon is a list of rooms",
  roomsBody:
    "Each {room} has a {type} ({types}), an entry point, and depending on the type: {objectives} (normal/puzzle rooms), mob {waves} (combat rooms), or a {boss} (an RPGRoll-Mobs {mobDef} id, only in {bossType} rooms). Each room can also fire its own {events} ({eventTypes}). A room with no waves, boss or objectives is not skipped: the entrance lasts 5 s, story and cinematic rooms 10 s, and rest and treasure rooms 20 s.",
  thObjective: "Objective type",
  thUse: "Typical use",
  oDirect: "Direct progress, same style as RPGRoll-Quests.",
  oSurvive: "Hold out without dying/being defeated for the number of seconds in {seconds}.",
  oDefend: "Protect a point or a friendly NPC/mob.",
  oPuzzle:
    "Puzzle rooms — the mechanism's real logic is implemented by another addon/plugin, this only tracks the flag. Without coordinates, {mechanism} only counts blocks that can be activated (levers, buttons, plates).",
  oEscape: "Reach an exit point before time runs out.",

  diffTitle: "Difficulties",
  diffBody:
    "Each {diff} multiplies the health/damage/loot of everything that happens inside (mobs, bosses, rewards) and can add {modifiers}: {mods}.",
  diffTip:
    "If {difficulties} is left empty in the YAML, the compact builder automatically adds a {normal} difficulty with every multiplier at 1.0 — there is never a dungeon without a playable difficulty.",

  cpTitle: "Checkpoints and reviving",
  cpBody:
    "{cpMode} decides what happens when the whole party dies: return to the last checkpoint ({reviveCp}, default), restart the room ({restartRoom}), or the whole dungeon ({restartDungeon}). {reviveMode} decides how a downed player revives while the rest are still alive: never ({none}, default), instantly ({auto}), by a teammate with /dungeon revive ({teammate}), the same but spending an item ({withItem}), or when a timer runs out ({timer}). Nobody can revive themselves.",
  cpRetryBody:
    "When the whole party dies, the room waits {retry} before starting again (5 s if you leave it out): the party waits at the entry point with a countdown, with no enemies and with the room timers stopped. {zero} restarts it right away. The dungeon time limit keeps running. Since 1.3.3.",

  libTitle: "Physical structures: the Library",
  libBody:
    "A {room} only stores a teleport point and spawn rules — the building itself (walls, floor, ceiling) is built by an admin in the world, as always. What the Structure Library adds is a way to {reuse} that build: save it once and paste it as many times as you want, instead of rebuilding each room by hand.",
  reuseWord: "reuse",
  libIntro: "Each {dir} entry has one of these three sources:",
  thSource: "Source",
  thHowGen: "How it is created",
  thHowPaste: "How it is pasted",
  sCustomGen:
    "Its own YAML: a character palette → Material, plus text layers (one row per block in Z, one character per block in X). It is the only format you can write by hand or generate without running Minecraft.",
  sCustomPaste: "{api} block by block, with support for 90°/180°/270° rotation and mirroring.",
  sNativeGen:
    "A real vanilla Structure Block: you stand in place, set it to Save mode, give it a name, and that is it — zero learning curve for an admin who already builds in survival.",
  sNativePaste:
    "Paper's native API ({api}, the same system Structure Blocks use) — it resolves rotation, mirroring and entities on its own.",
  sSchemGen:
    "A WorldEdit/FAWE {ext} file, imported from its {dir} folder. It needs WorldEdit installed on the server (a soft dependency, not required for the rest of the addon).",
  sSchemPaste: "WorldEdit's API ({api}) — it resolves rotation and mirroring with its own transform engine.",
  whyTwoTitle: "Why two formats instead of just one?",
  whyTwoBody:
    "A NATIVE file needs a running Minecraft server to be created (someone has to build and save with a Structure Block) — it is not something you can write by hand or generate any other way. The CUSTOM format is: it is plain text, so the 4 example structures this addon ships ({ids}) are written directly in YAML, without going through the game.",

  importTitle: "Importing a Structure Block",
  importBody:
    "The full flow for an admin who already builds by hand: you build the room in survival, place a vanilla {sb}, set it to {save} mode, give it a name (e.g. {example} — with no namespace, Minecraft uses {ns} by default), and save. Then, in game:",
  structureBlock: "Structure Block",
  saveWord: "Save",
  importAfter:
    "That copies the real {nbt} to {path} and writes the metadata YAML ({source}) — it is now in the Library, pasteable like any other.",

  schemTitle: "Importing a WorldEdit schematic",
  schemBody:
    "A third source, {schematic}, for anyone who already builds with WorldEdit/FastAsyncWorldEdit instead of vanilla Structure Blocks. It needs {needWE} — a soft dependency, not required for the rest of the addon; without it, this specific flow returns a clear error and the rest of Dungeons keeps working the same. Flow: select the region with WorldEdit and save it with {cmd} (it lands in {path}), and then:",
  needWE: "WorldEdit installed on the server",
  schemAfter:
    "It copies that {ext} to {path} (independent of WorldEdit's folder — if you delete the original afterwards, it still works) and writes the metadata YAML ({source}). It is pasted like any other Library structure ({cmd} or the browser), rotation and mirroring included — WorldEdit resolves the geometry, RPGRoll only orchestrates when and where.",

  customTitle: "CUSTOM format: palette + layers",
  customFile: "structures/stone_entrance.yml (excerpt)",
  anchorBody:
    "{anchor} is the grid point that lines up with where you paste — putting the center there (as in the example) is exactly what enables “stand where you want the room's center and paste”, instead of having to compute corners. Layers are pasted bottom-up (y=0 first), so a block that needs support (like a standing torch) already has its support in place by the time its turn comes.",
  blockStateTitle: "Block states in the palette",
  blockStateBody:
    "The palette takes a material ({material}) or a full block state ({state}), so stairs, doors, wall torches and chests keep their orientation. When pasting with a rotation or mirror, the state turns with the structure.",

  pasteTitle: "Pasting a structure",
  pasteBody:
    "{browser} opens the Library in a GUI: you pick one, optionally rotate/mirror it, and “Paste at my position” pastes it centered where you are standing. For exact coordinates (or from the console) there is the equivalent command:",

  bStructure: "Visual builder: Structure (metadata)",
  bStructureDesc:
    "A structure's identity and source. anchor/palette/layers (CUSTOM) are too deeply nested for this form — copy and adapt one of the 4 bundled examples. For NATIVE you do not even need to write YAML: use /dungeonadmin structure import.",

  yamlTitle: "YAML file examples",
  denFile: "dungeons/goblin_den.yml (excerpt — 3 rooms, a boss and 2 difficulties)",
  refTitle: "Full reference: every field in a single file",
  refBody:
    "{file} (shipped in the jar) uses all 9 room types, all 10 objective types, waves, 3 difficulties with every modifier, checkpoints/revive, the 5 loot types with their 3 scopes, and the 12 triggers.",

  bDungeon: "Visual builder: Dungeon",
  bDungeonDesc:
    "Identity, time/player limits, lobby and bounds. Rooms, waves, difficulties, checkpoints, revive, loot and triggers are too deeply nested for a linear form — the in-game editor splits them into screens of their own (RoomsEditorGUI, WavesEditorGUI, DifficultiesEditorGUI...); here the most practical path is to copy and adapt one of the examples above.",

  guiTitle: "GUI: browser and an editor with dedicated screens",
  guiBody:
    "{browser} opens the browser; {editor} (or creating a new one) opens {hub}, which links to a screen of its own per section: basic info, rooms, waves, difficulties, checkpoints/revive, loot and triggers. All changes accumulate in an editing session until you save, no matter how much you navigate between screens. Separately, {structBrowser} opens the Structure Library — see {above}.",
  aboveWord: "above",
  guiMenusBody:
    "With SackResourcePack installed, the menus have their own drawn background: the art ships in the jar and registers itself. After installing or updating, run {publish} so players receive it; until then, and for anyone without the pack loaded, the usual chest menus are shown. Without SackResourcePack they are chest menus too. {pack} in {config}: {auto} (the default) does this; {empty} always keeps the chest menus. Backgrounds exist since 1.4.0; in that version, players without the pack saw broken menus: update to 1.4.1.",
  guiSaveBody:
    "Saving writes over the file the dungeon was loaded from, whatever folder it is in, and any comments in it are lost. A new dungeon is saved in the folder of its category.",

  playerCmdTitle: "Player commands — /dungeon",
  thCommand: "Command",
  thWhat: "What it does",
  pList: "Lists available dungeons.",
  pInfo: "Detail: recommended level, players, difficulties, cooldown.",
  pInvite: "Builds the party before entering.",
  pLeaveParty: "Leaves the pre-entry party.",
  pEnter: "Enters the dungeon with your current party.",
  pLeave: "Takes you out of the dungeon in progress; the rest of the party carries on.",
  pRevive: "Revives a downed teammate. Only in dungeons whose revive mode is BY_TEAMMATE or WITH_ITEM (which spends the item).",
  pRanking: "Best recorded times for that dungeon (default: global).",

  adminCmdTitle: "Admin commands — /dungeonadmin",
  aCreate: "Creates a base dungeon and opens the editor directly.",
  aForceStop: "Force-ends that dungeon's runs (all of them, if it is instanced).",
  aBrowser: "Opens the graphical browser.",
  aEditor: "Opens the graphical editor directly.",
  aReload: "Reloads config.yml, the messages and every definition (dungeons, structures and natural ruins) from disk. A changed natural ruin also needs a restart.",
  aValidate: "Checks every dungeon (or one) and lists what is wrong: bosses or mobs that do not exist, unloaded worlds, rooms outside the bounds, rewards that do not exist. Dungeons that cannot be played do not let anyone in. It also checks natural ruins: structure, biomes, rarity, height, mobs, loot table and whether a restart is pending. And for instanced ones, the template and bounds.",
  aStructList: "Lists every structure in the Library.",
  aStructInfo: "Detail: source, real size, description.",
  aStructPaste: "Pastes a structure — with no coordinates, at your current position.",
  aStructImport: "Brings a structure saved with a Structure Block into the Library.",
  aStructImportSchem: "Brings a WorldEdit schematic into the Library (needs WorldEdit installed).",
  aStructBrowser: "Opens the Library in a GUI (pick + rotate + paste).",
  permNote: "Requires {perm} (default: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro: "The {exp} expansion.",
  thPlaceholder: "Placeholder",
  thValue: "Value",
  phActive: "Active instances / defined dungeons (server-global).",
  phOccupied: "{yesno} — whether that dungeon has an instance running right now.",
  phInDungeon: "{yesno} for the player.",
  phCurrent: "The player's current dungeon and room number, or {dash}.",
  phCooldown: "Seconds of cooldown left for that dungeon.",

  sfId: "Id",
  sfDisplayName: "Display name",
  sfDescription: "Description",
  sfIcon: "Icon (Material)",
  sfSource: "Source",

  dfId: "Id",
  dfCategory: "Category",
  dfDisplayName: "Display name",
  dfIcon: "Icon (Material)",
  dfDescription: "Description",
  dfLevel: "Recommended level",
  dfMinutes: "Estimated minutes",
  dfMinPlayers: "Minimum players",
  dfMaxPlayers: "Maximum players",
  dfCooldown: "Cooldown",
  dfRepeatable: "Repeatable",
  dfTags: "Tags",
  dfLobby: "Lobby point",
  dfWorld: "World",
  dfBounds: "Bounds",
  natTitle:
    "Natural ruins",
  natBody:
    "A natural ruin is a Library structure that Minecraft places on its own while generating the world, like a temple or a village. Each {file} points to a {native} or {custom} structure; a {schem} does not work (paste it with WorldEdit and import it to {nbt}). Dungeons writes a datapack with them in {dir}.",
  natRestartTitle:
    "Two restarts",
  natRestartBody:
    "Minecraft only reads datapacks at startup. On the first start Dungeons writes the datapack and says so in the console; ruins appear from the second start on. The same happens whenever you change something in {dir} or in a ruin's structure: {reload} reloads it and tells admins a restart is still needed.",
  natFile:
    "naturals/forgotten_crypt.yml (the one the plugin ships)",
  natFieldsIntro:
    "Every field, with comments, is in {ref}.",
  thField:
    "Field",
  fStructure:
    "Id of a structure in structures/.",
  fBiomes:
    "Biomes, or tags with #. They also decide the dimension: a Nether biome puts it in the Nether. One that does not exist is ignored and validate warns about it.",
  fRarity:
    "Rarity, in chunks: the world is split into spacing × spacing cells and one can appear in each. separation is the minimum distance between two and must be lower than spacing. Defaults: 32 and half of it.",
  fSalt:
    "With the same world seed, the same salt puts the ruins in the same places. 0 = one derived from the id.",
  fPlacement:
    "surface: on the terrain, sunk by sink blocks. fixed-height: starts at a height between min-y and max-y.",
  fTerrain:
    "How it sits in the terrain: none, beard_thin (fills below), beard_box, bury (covers it completely) or encapsulate. Defaults: beard_thin on the surface and bury at a fixed height.",
  fAvoid:
    "Optional: do not appear within chunks (1 to 16) of another structure set, like minecraft:villages.",
  fGuardians:
    "The mobs that wake up: entity (vanilla) or a RPGRoll-Mobs mob with a fallback. Without guardians there are no locked chests. They do not burn in sunlight; to make an entry burn, set burns-in-day: true (since 1.3.3).",
  fLoot:
    "Loot table for the ruin's empty chests and barrels. Each chest gets its own loot.",
  fRespawn:
    "never: cleared for good. A duration (12h, 7d): after that time it arms itself again.",
  fEnabled:
    "false: it stops appearing and the existing ones do not wake up. naturals.enabled: false in config.yml turns them all off.",
  natWakeTitle:
    "Guardians and chests",
  natWakeBody:
    "When a player in survival or adventure walks into a ruin, its guardians spawn inside and the chests get their loot. While they live, the chests cannot be opened or broken, hoppers do not empty them and explosions do not blow them up; the rest of the ruin breaks like any structure. When the last one dies, the ruin is cleared. If everyone stays away for a minute, the guardians leave and the ruin goes back to sleep without being cleared.",
  natCryptTitle:
    "The Forgotten Crypt",
  natCryptBody:
    "It comes enabled: an underground room with three niches, a chest in each, and 3 skeletons and 2 zombies on guard. It appears in forests, taiga, plains and meadows, away from villages. If you do not want it, set {disabled} in {file} before the second start.",
  natWarnTitle:
    "Only in new chunks",
  natWarnBody:
    "Ruins only appear in terrain that has not been generated yet: what is already explored never changes. Do not delete the datapack folder: chunks that already have a ruin would log “unknown structure” warnings. To stop generating them, use {disabled}.",
  aNatList:
    "Every natural ruin with its status (active, restart pending or disabled) and how many are cleared.",
  aNatLocate:
    "The nearest ruin, with a click to go there. Like /locate, it gives x ~ z: Minecraft does not know the height of a ruin that is not generated yet.",
  instTitle: "Instanced dungeons",
  instBody:
    "With {mode} in its YAML, a dungeon is played in its own copy for each party: a plot in the empty world {world}, built from the template {template}. That way several parties play the same dungeon at once. Without that line, the dungeon stays a fixed site in the world: one party at a time and a queue for the rest.",
  instCoordsBody:
    "Room, mechanism and boss coordinates are still written in the original build: the minimum corner of {bounds} is the origin of the template. So a dungeon that already works becomes instanced without rewriting anything.",
  instStepsTitle: "Turning a dungeon into an instanced one",
  instStep1: "Check that {bounds} covers the whole build.",
  instStep2: "{capture} and then {confirm}: it saves the region to {file}, with chests and decoration. The server may hang for a moment.",
  instStep3: "Add {mode} to its YAML and run {reload}.",
  instStep4: "{validate} warns if the template is missing, if it is not the same size as bounds, if it does not fit in a plot or if a room is outside.",
  instRestartTitle: "The first time, restart",
  instRestartNote:
    "If it is the first instanced dungeon on the server, restart: the instance world is only created at startup, and only if some dungeon is instanced.",
  instFieldsIntro: "New fields in the dungeon YAML:",
  fMode: "{instanced} to play it in plots. If unset, fixed site.",
  fTemplate: "Template in {dir}. Default: {def}.",
  fTimeLimit: "The run ends in defeat when it runs out (e.g. 15m), with the time left on a bar. It does not run while paused and /dungeon restart does not reset it.",
  fMaxInstances: "Runs of this dungeon at once.",
  instConfigIntro: "And in {file}, for the whole server:",
  cfgWorld: "Name of the instance world.",
  cfgPlotSpacing: "Blocks between plots. The template plus a 32-block margin must fit.",
  cfgMaxInstances: "Instanced runs at once on the whole server; if no plot is left, the party queues.",
  cfgBlocksPerTick: "Blocks written per tick when building a plot or pasting a structure. Higher builds sooner and weighs more.",
  cfgReconnect: "Seconds to come back after disconnecting without losing your place. Applies to every dungeon.",
  cfgResume: "Minutes to resume a paused run.",
  cfgKeepInv: "Dying in the instance world drops neither inventory nor experience.",
  instRunTitle: "Entering, disconnecting and resuming",
  instRunBody:
    "On entering, the party sees “Preparing the dungeon” on a bar while its plot is built, and then appears in the first room. When the run ends, everyone goes back to where they were and the plot is cleaned for the next party.",
  instReconnectBody:
    "Whoever disconnects keeps their place for {seconds} and comes back to the room the party is in; while away, they do not count for the party's defeat. This also applies to fixed-site dungeons.",
  instResumeBody:
    "If the whole party leaves, or the server restarts or crashes with a party inside, the run is paused. When a member comes back before {minutes}, the plot is rebuilt and the run goes on in the room of the last checkpoint. After that, it counts as abandoned, with no reward.",
  instAccessTitle: "Portals and NPCs",
  instAccessBody:
    "{wand} gives the wand: left click marks one corner and right click the other. {set} saves that region as a portal: stepping in, the leader sees the entry menu (difficulty and enter) and the others see who they are waiting for. {npc} places a mannequin that opens the same menu on right click. They also work for fixed-site dungeons.",
  instWorldTitle: "The instance world is not for playing",
  instWorldBody:
    "Whoever gets in without a run (by /tp, a bed or a portal) is sent back out, unless they have {perm}. Mobs do not spawn there on their own.",
  instInvTitle: "With Multiverse-Inventories",
  instInvBody:
    "Add the instance world to your play world's group with {cmd} (replace {group} with your group). Otherwise, inside an instanced dungeon players do not carry their inventory, and the reward experience stays in that world. The same goes for any plugin that keeps a separate inventory per world.",
  instUpdateTitle: "When updating from 1.2.0",
  instUpdateBody:
    "{trial} updates itself to instanced if you never edited its YAML, and then the world {world} is created at startup. If you do not want it, change anything in {file} before installing the new jar (a comment line is enough): an edited file is left alone.",
  pRestart: "The leader rebuilds the plot and starts again from the first room, without using up retries. Instanced only.",
  pAlias: "Another name for /dungeon.",
  aInstCapture: "Saves the dungeon's bounds region to instances/templates/<id>.nbt. Asks for confirm.",
  aInstList: "Plots with their state, the party using each one and its room.",
  aInstReset: "Closes runs (one, all of a dungeon or all), paused ones too, and sends the players back.",
  aPortalWand: "Gives the wand to mark the two corners of a portal.",
  aPortalSet: "Saves the marked region as a portal to that dungeon.",
  aPortalRemove: "Removes a portal.",
  aPortalList: "Lists the portals.",
  aNpcCreate: "Places a mannequin at your position that opens the entry menu.",
  aNpcRemove: "Removes the mannequin you are looking at.",
  protectNote:
    "During a run nobody can break or place blocks, except the ones an objective asks for ({destroy}, {collect}); it does not apply in creative. Turn it off with {flag} in {config}. {bounds} apply when every room is inside them: whoever walks out goes back to their room's entrance, and since 1.4.2 so do creatures. With RPGRoll-Mobs 1.10.0, those in a room know where every living party member is, and those in a natural ruin defend it.",
};

const pt: DungeonsCopy = {
  title: "Dungeons (RPGRoll-Dungeons)",
  intro:
    "Motor de dungeons instanciadas: salas encadeadas, ondas de mobs (via RPGRoll-Mobs), chefes, objetivos, dificuldades com multiplicadores, checkpoints/revive, loot e triggers por evento — com ranking de melhores tempos, e uma Biblioteca de Estruturas para colar os prédios físicos no mundo.",

  reqTitle: "Requisitos",
  hardTitle: "Duas dependências duras, não soft",
  hardBody:
    "Diferente de quase todos os outros addons do RPGRoll, o Dungeons {not} pode rodar sem o RPGRoll-Mobs (as ondas e chefes referenciam ids de {mobDef} diretamente) nem sem o RPGRoll-Guilds (os grupos que entram numa dungeon são resolvidos via Team). RPGRoll-Items e RPGRoll-Quests são opcionais — sem eles, certos tipos de loot/objetivo simplesmente não fazem nada.",
  notWord: "não",

  roomsTitle: "Uma dungeon é uma lista de salas",
  roomsBody:
    "Cada {room} tem um {type} ({types}), um ponto de entrada, e conforme o tipo: {objectives} (salas normais/puzzle), {waves} de mobs (salas de combate), ou um {boss} (id de {mobDef} do RPGRoll-Mobs, só em salas {bossType}). Cada sala pode também disparar {events} próprios ({eventTypes}). Uma sala sem ondas, chefe nem objetivos não é pulada: a entrada dura 5 s, história e cinemática 10 s, e descanso e tesouro 20 s.",
  thObjective: "Tipo de objetivo",
  thUse: "Uso típico",
  oDirect: "Progresso direto, mesmo estilo do RPGRoll-Quests.",
  oSurvive: "Aguentar sem morrer/ser derrotado os segundos indicados em {seconds}.",
  oDefend: "Proteger um ponto ou um NPC/mob aliado.",
  oPuzzle:
    "Salas de puzzle — a lógica real do mecanismo é implementada por outro addon/plugin, isto só rastreia a flag. Sem coordenadas, {mechanism} só conta blocos que se acionam (alavancas, botões, placas).",
  oEscape: "Chegar a um ponto de saída antes de o tempo acabar.",

  diffTitle: "Dificuldades",
  diffBody:
    "Cada {diff} multiplica vida/dano/loot de tudo o que ocorre dentro (mobs, chefes, recompensas) e pode somar {modifiers}: {mods}.",
  diffTip:
    "Se {difficulties} ficar vazio no YAML, o construtor compacto adiciona automaticamente uma dificuldade {normal} com todos os multiplicadores em 1.0 — nunca há uma dungeon sem nenhuma dificuldade jogável.",

  cpTitle: "Checkpoints e reviver",
  cpBody:
    "{cpMode} decide o que acontece quando todo o grupo morre: voltar ao último checkpoint ({reviveCp}, padrão), reiniciar a sala ({restartRoom}), ou a dungeon inteira ({restartDungeon}). {reviveMode} decide como um jogador caído revive enquanto o resto segue vivo: nunca ({none}, padrão), na hora ({auto}), por um companheiro com /dungeon revive ({teammate}), igual mas gastando um item ({withItem}), ou quando um timer acaba ({timer}). Ninguém pode reviver a si mesmo.",
  cpRetryBody:
    "Quando todo o grupo morre, a sala espera {retry} antes de recomeçar (5 s se você não escrever): o grupo aguarda na entrada com uma contagem regressiva, sem inimigos e com os tempos da sala parados. {zero} reinicia na hora. O limite de tempo da dungeon continua correndo. Desde a 1.3.3.",

  libTitle: "Estruturas físicas: a Biblioteca",
  libBody:
    "Uma {room} só guarda um ponto de teleporte e regras de spawn — o prédio em si (paredes, piso, teto) é construído por um admin no mundo, como sempre. O que a Biblioteca de Estruturas adiciona é uma forma de {reuse} essa construção: salvá-la uma vez e colá-la quantas vezes quiser, em vez de reconstruir cada sala à mão.",
  reuseWord: "reutilizar",
  libIntro: "Cada entrada de {dir} tem uma destas três fontes:",
  thSource: "Fonte",
  thHowGen: "Como é gerada",
  thHowPaste: "Como é colada",
  sCustomGen:
    "Um YAML próprio: uma paleta de caracteres → Material, mais camadas de texto (uma fila por bloco em Z, um caractere por bloco em X). É o único formato que se pode escrever à mão ou gerar sem rodar o Minecraft.",
  sCustomPaste: "{api} bloco a bloco, com suporte a rotação 90°/180°/270° e espelho.",
  sNativeGen:
    "Um Structure Block vanilla real: você para no lugar, coloca em modo Salvar, dá um nome, e pronto — zero curva de aprendizado para um admin que já constrói no survival.",
  sNativePaste:
    "API nativa do Paper ({api}, o mesmo sistema que os Structure Blocks usam) — resolve rotação, espelho e entidades por conta própria.",
  sSchemGen:
    "Um arquivo {ext} do WorldEdit/FAWE, importado da pasta {dir} dele. Exige WorldEdit instalado no servidor (soft-dependency, não obrigatório para o resto do addon).",
  sSchemPaste: "API do WorldEdit ({api}) — resolve rotação e espelho com o seu próprio motor de transformações.",
  whyTwoTitle: "Por que dois formatos em vez de só um?",
  whyTwoBody:
    "Um arquivo NATIVE precisa de um servidor de Minecraft rodando para ser gerado (alguém tem que construir e salvar com um Structure Block) — não é algo que se possa escrever à mão nem gerar por outro meio. O formato CUSTOM sim: é texto plano, então as 4 estruturas de exemplo que este addon inclui ({ids}) estão escritas diretamente em YAML, sem passar pelo jogo.",

  importTitle: "Importar um Structure Block",
  importBody:
    "O fluxo completo para um admin que já constrói à mão: você constrói a sala no survival, coloca um {sb} vanilla, modo {save}, dá um nome (ex. {example} — se não colocar namespace, o Minecraft usa {ns} por padrão), e salva. Depois, no jogo:",
  structureBlock: "Structure Block",
  saveWord: "Save",
  importAfter:
    "Isso copia o {nbt} real para {path} e escreve o YAML de metadata ({source}) — já fica na Biblioteca, colável como qualquer outra.",

  schemTitle: "Importar um schematic do WorldEdit",
  schemBody:
    "Uma terceira origem, {schematic}, para quem já constrói com WorldEdit/FastAsyncWorldEdit em vez de Structure Blocks vanilla. Exige {needWE} — é um soft-dependency, não obrigatório para o resto do addon; sem ele, este fluxo específico devolve um erro claro e o resto do Dungeons continua funcionando igual. Fluxo: selecione a região com o WorldEdit e salve com {cmd} (fica em {path}), e depois:",
  needWE: "WorldEdit instalado no servidor",
  schemAfter:
    "Copia esse {ext} para {path} (independente da pasta do WorldEdit — se você apagar o original depois, continua funcionando) e escreve o YAML de metadata ({source}). É colada igual a qualquer outra estrutura da Biblioteca ({cmd} ou o browser), rotação e espelho incluídos — o WorldEdit resolve a geometria, o RPGRoll só orquestra quando e onde.",

  customTitle: "Formato CUSTOM: paleta + camadas",
  customFile: "structures/stone_entrance.yml (fragmento)",
  anchorBody:
    "{anchor} é o ponto da grade que coincide com onde você cola — colocar o centro ali (como no exemplo) é justamente o que permite “fique onde você quer o centro da sala e cole”, em vez de ter que calcular cantos. As camadas são coladas de baixo para cima (y=0 primeiro), então um bloco que precise de apoio (como uma tocha em pé) já tem o seu suporte posto quando chega a sua vez.",
  blockStateTitle: "Estados de bloco na paleta",
  blockStateBody:
    "A paleta aceita um material ({material}) ou um estado de bloco completo ({state}), assim escadas, portas, tochas de parede e baús ficam orientados. Ao colar com rotação ou espelho, o estado gira com a estrutura.",

  pasteTitle: "Colar uma estrutura",
  pasteBody:
    "{browser} abre a Biblioteca numa GUI: você escolhe uma, opcionalmente rotaciona/espelha, e “Colar na minha posição” a cola centrada onde você está parado. Para coordenadas exatas (ou pelo console) existe o comando equivalente:",

  bStructure: "Construtor visual: Structure (metadata)",
  bStructureDesc:
    "Identidade e fonte de uma estrutura. anchor/palette/layers (CUSTOM) são aninhados demais para este formulário — copie e adapte um dos 4 exemplos incluídos. Para NATIVE nem é preciso escrever YAML: use /dungeonadmin structure import.",

  yamlTitle: "Exemplos de arquivo YAML",
  denFile: "dungeons/goblin_den.yml (fragmento — 3 salas, chefe e 2 dificuldades)",
  refTitle: "Referência completa: todos os campos num único arquivo",
  refBody:
    "{file} (incluído no jar) usa os 9 tipos de sala, os 10 tipos de objetivo, ondas, 3 dificuldades com todos os modificadores, checkpoints/revive, os 5 tipos de loot com os seus 3 scopes, e os 12 triggers.",

  bDungeon: "Construtor visual: Dungeon",
  bDungeonDesc:
    "Identidade, limites de tempo/jogadores, lobby e bounds. Rooms, waves, difficulties, checkpoints, revive, loot e triggers são aninhados demais para um formulário linear — o editor in-game os separa em telas próprias (RoomsEditorGUI, WavesEditorGUI, DifficultiesEditorGUI...); aqui o mais prático é copiar e adaptar um dos exemplos acima.",

  guiTitle: "GUI: navegador e editor com telas dedicadas",
  guiBody:
    "{browser} abre o navegador; {editor} (ou criar uma nova) abre o {hub}, que liga a uma tela própria por seção: info básica, salas, ondas, dificuldades, checkpoints/revive, loot e triggers. Todas as mudanças se acumulam numa sessão de edição até salvar, não importa quanto você navegue entre telas. À parte, {structBrowser} abre a Biblioteca de Estruturas — ver {above}.",
  aboveWord: "acima",
  guiMenusBody:
    "Com o SackResourcePack instalado, os menus têm seu próprio fundo desenhado: a arte vem no jar e se registra sozinha. Depois de instalar ou atualizar, execute {publish} para que chegue aos jogadores; até lá, e para quem não tiver o pacote carregado, aparecem os menus de baú de sempre. Sem o SackResourcePack também são de baú. {pack} no {config}: {auto} (o padrão) faz isso; {empty} mantém sempre os de baú. Há fundos desde a 1.4.0; nessa versão, quem não tinha o pacote via os menus quebrados: atualize para a 1.4.1.",
  guiSaveBody:
    "Salvar escreve no arquivo de onde a dungeon foi carregada, esteja na pasta que estiver, e os comentários dele se perdem. Uma dungeon nova é salva na pasta da sua categoria.",

  playerCmdTitle: "Comandos de jogador — /dungeon",
  thCommand: "Comando",
  thWhat: "O que faz",
  pList: "Lista as dungeons disponíveis.",
  pInfo: "Detalhe: nível recomendado, jogadores, dificuldades, cooldown.",
  pInvite: "Monta o grupo antes de entrar.",
  pLeaveParty: "Sai do grupo antes de entrar.",
  pEnter: "Entra na dungeon com o seu grupo atual.",
  pLeave: "Tira você da dungeon em curso; o resto do grupo continua.",
  pRevive: "Revive um companheiro caído. Só em dungeons com revive BY_TEAMMATE ou WITH_ITEM (este gasta o item).",
  pRanking: "Melhores tempos registrados para essa dungeon (por padrão: global).",

  adminCmdTitle: "Comandos de administrador — /dungeonadmin",
  aCreate: "Cria uma dungeon base e abre o editor direto.",
  aForceStop: "Encerra à força as corridas dessa dungeon (todas, se for instanciada).",
  aBrowser: "Abre o navegador gráfico.",
  aEditor: "Abre o editor gráfico direto.",
  aReload: "Recarrega o config.yml, os textos e todas as definições (dungeons, estruturas e ruínas naturais) do disco. Se uma ruína natural mudar, também é preciso reiniciar.",
  aValidate: "Revisa todas as dungeons (ou uma) e lista o que falha: chefes ou mobs que não existem, mundos não carregados, salas fora dos limites, recompensas que não existem. As que não podem ser jogadas não deixam entrar. Também revisa as ruínas naturais: estrutura, biomas, raridade, altura, mobs, tabela de loot e se falta reiniciar. E nas instanciadas, o modelo e bounds.",
  aStructList: "Lista todas as estruturas da Biblioteca.",
  aStructInfo: "Detalhe: fonte, tamanho real, descrição.",
  aStructPaste: "Cola uma estrutura — sem coordenadas, na sua posição atual.",
  aStructImport: "Traz uma estrutura salva com Structure Block para a Biblioteca.",
  aStructImportSchem: "Traz um schematic do WorldEdit para a Biblioteca (exige WorldEdit instalado).",
  aStructBrowser: "Abre a Biblioteca numa GUI (escolher + rotacionar + colar).",
  permNote: "Exige {perm} (padrão: op).",

  phTitle: "Placeholders (PlaceholderAPI)",
  phIntro: "Expansão {exp}.",
  thPlaceholder: "Placeholder",
  thValue: "Valor",
  phActive: "Instâncias ativas / dungeons definidas (globais ao servidor).",
  phOccupied: "{yesno} — se essa dungeon tem uma instância rodando agora.",
  phInDungeon: "{yesno} para o jogador.",
  phCurrent: "Dungeon e número de sala atual do jogador, ou {dash}.",
  phCooldown: "Segundos restantes de cooldown para essa dungeon.",

  sfId: "Id",
  sfDisplayName: "Nome visível",
  sfDescription: "Descrição",
  sfIcon: "Ícone (Material)",
  sfSource: "Fonte",

  dfId: "Id",
  dfCategory: "Categoria",
  dfDisplayName: "Nome visível",
  dfIcon: "Ícone (Material)",
  dfDescription: "Descrição",
  dfLevel: "Nível recomendado",
  dfMinutes: "Minutos estimados",
  dfMinPlayers: "Jogadores mínimos",
  dfMaxPlayers: "Jogadores máximos",
  dfCooldown: "Cooldown",
  dfRepeatable: "Repetível",
  dfTags: "Tags",
  dfLobby: "Ponto de lobby",
  dfWorld: "Mundo",
  dfBounds: "Limites (bounds)",
  natTitle:
    "Ruínas naturais",
  natBody:
    "Uma ruína natural é uma estrutura da Biblioteca que o Minecraft coloca sozinho ao gerar o mundo, como um templo ou uma vila. Cada {file} aponta para uma estrutura {native} ou {custom}; um {schem} não serve (cole com o WorldEdit e importe para {nbt}). Com elas o Dungeons escreve um datapack em {dir}.",
  natRestartTitle:
    "Dois reinícios",
  natRestartBody:
    "O Minecraft só lê os datapacks ao iniciar. Na primeira inicialização o Dungeons escreve o datapack e avisa no console; as ruínas aparecem a partir da segunda. O mesmo acontece sempre que você muda algo em {dir} ou na estrutura de uma ruína: {reload} recarrega e avisa os admins de que falta reiniciar.",
  natFile:
    "naturals/forgotten_crypt.yml (a que vem com o plugin)",
  natFieldsIntro:
    "Todos os campos, comentados, estão em {ref}.",
  thField:
    "Campo",
  fStructure:
    "Id de uma estrutura de structures/.",
  fBiomes:
    "Biomas, ou tags com #. Também decidem a dimensão: um bioma do Nether a coloca no Nether. Um que não existe é ignorado e o validate avisa.",
  fRarity:
    "Raridade, em chunks: o mundo se divide em casas de spacing × spacing e em cada uma pode aparecer uma. separation é a distância mínima entre duas e tem que ser menor que spacing. Padrão: 32 e a metade.",
  fSalt:
    "Com a mesma semente de mundo, o mesmo salt coloca as ruínas nos mesmos lugares. 0 = um derivado do id.",
  fPlacement:
    "surface: sobre o terreno, afundada sink blocos. fixed-height: começa numa altura entre min-y e max-y.",
  fTerrain:
    "Como se assenta: none, beard_thin (preenche por baixo), beard_box, bury (enterra inteira) ou encapsulate. Padrão: beard_thin na superfície e bury em altura fixa.",
  fAvoid:
    "Opcional: não aparecer a menos de chunks (1 a 16) de outro conjunto de estruturas, como minecraft:villages.",
  fGuardians:
    "Os mobs que despertam: entity (vanilla) ou mob do RPGRoll-Mobs com fallback. Sem guardiões não há baús trancados. Eles não queimam ao sol; para uma entrada queimar, use burns-in-day: true (desde a 1.3.3).",
  fLoot:
    "Tabela de loot para os baús e barris vazios da ruína. Cada baú recebe o seu.",
  fRespawn:
    "never: limpa para sempre. Uma duração (12h, 7d): depois desse tempo volta a se armar.",
  fEnabled:
    "false: deixa de aparecer e as que já existem não despertam. naturals.enabled: false no config.yml desliga todas.",
  natWakeTitle:
    "Guardiões e baús",
  natWakeBody:
    "Quando um jogador em sobrevivência ou aventura entra numa ruína, os guardiões aparecem dentro e os baús recebem o loot. Enquanto eles viverem, os baús não abrem nem quebram, funis não os esvaziam e explosões não os destroem; o resto da ruína quebra como qualquer estrutura. Quando o último morre, a ruína fica limpa. Se todos se afastarem por um minuto, os guardiões se retiram e a ruína volta a dormir sem ficar limpa.",
  natCryptTitle:
    "A Cripta Esquecida",
  natCryptBody:
    "Vem ativada: uma sala subterrânea com três nichos, um baú em cada, e 3 esqueletos e 2 zumbis de guarda. Aparece em florestas, taiga, planícies e prados, longe de vilas. Se não a quiser, coloque {disabled} em {file} antes da segunda inicialização.",
  natWarnTitle:
    "Só em chunks novos",
  natWarnBody:
    "As ruínas só aparecem em terreno que ainda não foi gerado: o que já foi explorado nunca muda. Não apague a pasta do datapack: os chunks que já têm uma ruína dariam avisos de “estrutura desconhecida”. Para parar de gerá-las, use {disabled}.",
  aNatList:
    "Cada ruína natural com seu estado (ativa, reinício pendente ou desativada) e quantas estão limpas.",
  aNatLocate:
    "A ruína mais próxima, com um clique para ir. Como o /locate, dá x ~ z: o Minecraft não sabe a altura de uma ruína ainda não gerada.",
  instTitle: "Dungeons instanciadas",
  instBody:
    "Com {mode} no YAML, uma dungeon é jogada numa cópia própria para cada grupo: um lote do mundo vazio {world}, construído a partir do modelo {template}. Assim vários grupos jogam a mesma dungeon ao mesmo tempo. Sem essa linha, a dungeon continua sendo um local fixo do mundo: um grupo por vez e fila para os demais.",
  instCoordsBody:
    "As coordenadas de salas, mecanismos e chefes continuam escritas na construção original: o canto mínimo de {bounds} é a origem do modelo. Por isso uma dungeon que já funciona passa a instanciada sem reescrever nada.",
  instStepsTitle: "Passar uma dungeon para instanciada",
  instStep1: "Confira se {bounds} cobre toda a construção.",
  instStep2: "{capture} e depois {confirm}: salva a região em {file}, com baús e decoração. O servidor pode travar por um momento.",
  instStep3: "Coloque {mode} no YAML e use {reload}.",
  instStep4: "{validate} avisa se falta o modelo, se ele não mede o mesmo que bounds, se não cabe no lote ou se uma sala fica fora.",
  instRestartTitle: "Na primeira vez, reinicie",
  instRestartNote:
    "Se for a primeira dungeon instanciada do servidor, reinicie: o mundo de instâncias só é criado na inicialização, e só se alguma dungeon for instanciada.",
  instFieldsIntro: "Campos novos no YAML da dungeon:",
  fMode: "{instanced} para jogá-la em lotes. Sem definir, local fixo.",
  fTemplate: "Modelo em {dir}. Por padrão, {def}.",
  fTimeLimit: "A corrida acaba em derrota ao vencer (ex. 15m), com o tempo restante numa barra. Não corre em pausa nem reinicia com /dungeon restart.",
  fMaxInstances: "Corridas desta dungeon ao mesmo tempo.",
  instConfigIntro: "E em {file}, para todo o servidor:",
  cfgWorld: "Nome do mundo de instâncias.",
  cfgPlotSpacing: "Blocos entre lotes. O modelo mais 32 de margem precisa caber.",
  cfgMaxInstances: "Corridas instanciadas ao mesmo tempo em todo o servidor; se não sobra lote, o grupo entra na fila.",
  cfgBlocksPerTick: "Blocos escritos por tick ao construir um lote ou colar uma estrutura. Mais alto constrói antes e pesa mais.",
  cfgReconnect: "Segundos para voltar depois de desconectar sem perder o lugar. Vale para todas as dungeons.",
  cfgResume: "Minutos para retomar uma corrida em pausa.",
  cfgKeepInv: "Morrer no mundo de instâncias não deixa cair inventário nem experiência.",
  instRunTitle: "Entrar, desconectar e retomar",
  instRunBody:
    "Ao entrar, o grupo vê “Preparando a dungeon” numa barra enquanto o lote é construído, e depois aparece na primeira sala. Ao terminar, cada um volta para onde estava e o lote é limpo para o próximo grupo.",
  instReconnectBody:
    "Quem desconecta mantém o lugar por {seconds} e volta à sala em que o grupo está; enquanto falta, não conta para a derrota. Isso vale também para as dungeons de local fixo.",
  instResumeBody:
    "Se o grupo todo sai, ou o servidor reinicia ou cai com um grupo dentro, a corrida fica em pausa. Quando um membro volta antes de {minutes}, o lote é reconstruído e a corrida segue na sala do último checkpoint. Depois do prazo, conta como abandonada, sem recompensa.",
  instAccessTitle: "Portais e NPC",
  instAccessBody:
    "{wand} dá a varinha: clique esquerdo marca um canto e clique direito o outro. {set} salva essa região como portal: ao pisar nela, o líder vê o menu de entrada (dificuldade e entrar) e os demais, quem esperar. {npc} coloca um manequim que abre o mesmo menu com clique direito. Valem também para dungeons de local fixo.",
  instWorldTitle: "O mundo de instâncias não é para jogar",
  instWorldBody:
    "Quem entra sem corrida (por /tp, uma cama ou um portal) volta para fora, a menos que tenha {perm}. Lá os mobs não aparecem sozinhos.",
  instInvTitle: "Com Multiverse-Inventories",
  instInvBody:
    "Adicione o mundo de instâncias ao grupo do seu mundo de jogo com {cmd} (troque {group} pelo seu grupo). Senão, dentro de uma dungeon instanciada os jogadores não levam o inventário, e a experiência do prêmio fica nesse mundo. O mesmo vale para qualquer plugin que separe o inventário por mundo.",
  instUpdateTitle: "Ao atualizar da 1.2.0",
  instUpdateBody:
    "{trial} se atualiza sozinha para instanciada se você nunca editou o YAML dela, e então o mundo {world} é criado na inicialização. Se não quiser, mude qualquer coisa em {file} antes de colocar o jar novo (uma linha de comentário basta): um arquivo editado não é tocado.",
  pRestart: "O líder reconstrói o lote e recomeça da primeira sala, sem gastar tentativas. Só em instanciadas.",
  pAlias: "Outro nome do /dungeon.",
  aInstCapture: "Salva a região bounds da dungeon em instances/templates/<id>.nbt. Pede confirm.",
  aInstList: "Os lotes com seu estado, o grupo que usa cada um e a sala.",
  aInstReset: "Fecha corridas (uma, as de uma dungeon ou todas), também as em pausa, e devolve os jogadores.",
  aPortalWand: "Dá a varinha para marcar os dois cantos de um portal.",
  aPortalSet: "Salva a região marcada como portal para essa dungeon.",
  aPortalRemove: "Remove um portal.",
  aPortalList: "Lista os portais.",
  aNpcCreate: "Coloca na sua posição um manequim que abre o menu de entrada.",
  aNpcRemove: "Remove o manequim que você está olhando.",
  protectNote:
    "Durante uma corrida ninguém pode quebrar nem colocar blocos, exceto os que um objetivo pede ({destroy}, {collect}); no criativo não se aplica. Desliga com {flag} no {config}. Os {bounds} se aplicam se todas as salas estão dentro: quem sai volta à entrada da sua sala, e desde a 1.4.2 as criaturas também. Com o RPGRoll-Mobs 1.10.0, as de uma sala sabem onde está cada membro vivo do grupo e as de uma ruína natural a defendem.",
};

export const DUNGEONS_COPY: Record<Locale, DungeonsCopy> = { es, en, pt };
