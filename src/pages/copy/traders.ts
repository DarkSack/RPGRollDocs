import type { Locale } from "../../i18n";

/** Texto de la página de RPGRoll-Traders. */

type Rows = [string, string][];
type Rows3 = [string, string, string][];

const es = {
  title: "Comerciantes (RPGRoll-Traders)",
  intro:
    "Veinte comerciantes con cara, tienda y horario propios: goblins en las cuevas, el granjero de día en la llanura, el contrabandista de noche. Compran, venden y cambian con stock, precios que se mueven y ofertas; recuerdan cómo los trata cada jugador; reparten encargos; y dejan que los jugadores abran su propio puesto. Todo se cambia en YAML o desde un editor en el juego.",
  altTrades: "Cinco comerciantes en fila: arqueólogo, pescadora, cazador, cocinera y granjero",
  shotTrades: "Cinco de los catorce comerciantes con skin propia.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 o posterior, Java 25 y {lib} o posterior (gratis). Nada más es obligatorio: lo que sigue añade cosas.",
  thPlugin: "Plugin",
  thGives: "Qué añade",
  plugins: [
    ["RPGRoll-Economy o Vault", "El dinero. Con Vault hace falta además un plugin de economía. Sin ninguno solo funcionan los trueques."],
    ["SackResourcePack", "Las skins de los comerciantes, los menús dibujados y los iconos de los objetos."],
    ["RPGRoll-Mobs y FreeMinecraftModels", "Los modelos 3D de los goblins, el coleccionista y los mercaderes del vacío y de las profundidades. Sin ellos se ve un aldeano."],
    ["RPGRoll-Quests", "Los encargos que no son entregas: cazar, cosechar, cocinar, explorar…"],
  ] as Rows,
  packTitle: "Las skins necesitan que todos acepten el paquete",
  packBody:
    "Las skins viajan en el paquete de recursos. Quien lo rechaza ve a los comerciantes en morado y negro. Para que nadie entre sin él, pon {key} en {file} y reinicia. Si SackResourcePack no está instalado no pasa: sale un aldeano normal. Tras instalar o actualizar Traders, usa {publish}.",

  installTitle: "Instalación",
  i1: "Copia el jar en {dir}, junto a RPGRoll-Lib, y arranca el servidor.",
  i2: "Abre {file}, pega tu clave en lugar de {placeholder} y reinicia. Sin una clave válida el plugin se desactiva y la consola dice por qué.",
  i3: "Si usas SackResourcePack, ejecuta {publish}.",
  updateBody:
    "Al actualizar, los archivos que no tocaste se ponen al día solos. Los que editaste no se pisan: la versión nueva queda en {dir} para comparar. Los comerciantes nuevos que traiga una versión empiezan a salir sin que hagas nada.",

  firstTitle: "Primeros pasos",
  firstCode:
    "/rpgtraders spawn blacksmith      pone a la herrera donde estás, mirando como tú\n" +
    "clic derecho en ella              abre su tienda\n" +
    "/rpgtraders despawn               quita al comerciante más cercano (a 5 bloques)\n" +
    "/rpgtraders menu                  lo del jugador: buzón, reputación, encargos, historial, catálogo",
  firstBody:
    "En la tienda, un clic elige qué comprar o vender. Después se elige cuánto (1, 8, 64 o todo lo que se pueda) y se confirma. El precio que se ve es el que se cobra. Si algo no cabe en el inventario, espera en el buzón.",
  altShop: "Tienda del hechicero con siete ofertas",
  shotShop: "La tienda del hechicero, con el paquete de recursos.",

  catTitle: "Los veinte comerciantes",
  catBody: "Vienen encendidos. La herrera, el armero y la ingeniera no salen solos: los pones tú donde quieras.",
  thId: "Id",
  thTrader: "Comerciante",
  thWhere: "Dónde y cuándo",
  traders: [
    ["cave_goblin", "Goblin de veta", "Cuevas del mundo normal, entre las alturas −40 y 30. Tiene cuerpo de arena o de escarcha según el bioma."],
    ["ember_goblin", "Goblin de brasas", "En el Nether."],
    ["rift_goblin", "Goblin de la grieta", "En el End."],
    ["farmer", "Granjero de surco", "Llanuras y praderas, de 6:00 a 18:00."],
    ["hunter", "Cazador de la linde", "Bosques y taigas."],
    ["fisher", "Pescadora de la red rota", "Ríos, playas y océanos."],
    ["cook", "Cocinera de la olla honda", "En las aldeas."],
    ["archaeologist", "Arqueólogo de la brocha", "Desiertos y badlands."],
    ["cartographer", "Cartógrafa del compás", "De paso, en cualquier sitio."],
    ["alchemist", "Alquimista de la retorta", "De paso, en cualquier sitio."],
    ["sorcerer", "Hechicero del candil", "De paso, de 18:00 a 6:00."],
    ["blacksmith", "Herrera del yunque", "La pones tú."],
    ["armorer", "Armero del remache", "Lo pones tú."],
    ["engineer", "Ingeniera de pistones", "La pones tú. Con RPGRoll-Utilities vende también sus piezas."],
    ["wandering_peddler", "Buhonero del camino", "De paso, en cualquier sitio. Sus ofertas cambian."],
    ["smuggler", "Contrabandista de la niebla", "De paso, de 20:00 a 5:00. Es caro, y comprarle molesta a la herrera y al gremio."],
    ["season_vendor", "Vendedor de temporada", "De paso, con ofertas distintas en cada estación. Necesita RPGRoll-Seasons."],
    ["collector", "Coleccionista de rarezas", "Viene al usar el silbato, que se gana con el encargo especial de la caza."],
    ["dungeon_merchant", "Mercader de las profundidades", "Dentro de una mazmorra de RPGRoll-Dungeons, si una sala lo trae."],
    ["void_trader", "Mercader del vacío", "Durante el evento vacio. Solo cobra en monedas del vacío."],
  ] as Rows3,
  altGoblins: "Goblin de la grieta, goblin de brasas y goblin de veta",
  shotGoblins: "Los goblins de la grieta, de brasas y de veta, con RPGRoll-Mobs y FreeMinecraftModels.",
  catOff: "Para apagar uno usa {cmd}, o pon {enabled} en su archivo. No se borra nada y se puede volver a encender.",

  createTitle: "Crear un comerciante",
  createGame:
    "En el juego: {cmd} lo crea y abre su editor. Lleva en la mano lo que va a vender y pulsa «Intercambio nuevo»: lo vende por 100, y desde ahí cambias el precio, los usos y lo que pide. {admin} enseña todos los comerciantes y el monitor económico, que dice qué intercambios movieron más dinero en los últimos 7 días.",
  altEditor: "Editor con los comerciantes instalados",
  shotEditor: "El editor.",
  createYaml:
    "En archivos: un intercambio va en trades/ y un comerciante lo nombra en su lista. Cada carpeta trae un {ref} con todas las claves explicadas. Después, {reload}. Un archivo mal escrito no se carga y la consola dice qué campo falla.",
  itemsTitle: "Cómo se escriben los ítems",
  thWrite: "Se escribe",
  thWhat: "Qué es",
  itemRefs: [
    ["iron_ingot", "Un ítem de Minecraft."],
    ["potion:strong_healing", "Una poción. También splash_potion: y lingering_potion:."],
    ["book:sharpness/5", "Un libro con ese encantamiento a ese nivel."],
    ["traders:moneda_oro", "Un objeto de items.yml."],
    ["item:<id>", "Un ítem de RPGRoll-Items."],
    ["itemsadder:<espacio>:<id>", "Un ítem de ItemsAdder. Con Oraxen, oraxen:<id>; con Nexo, nexo:<id>."],
  ] as Rows,
  cleanBody: "Al vender un ítem de Minecraft solo cuentan los que están limpios: sin nombre, descripción ni datos de otro plugin.",
  stockTitle: "Stock, límites y rotación",
  scopes: [
    ["PLAYER", "Cada jugador tiene sus propios usos."],
    ["TRADER", "Los jugadores comparten los usos de cada comerciante puesto en el mundo."],
    ["GLOBAL", "Los usos son uno solo para todo el servidor."],
  ] as Rows,
  stockBody:
    "El stock se repone cada cierto tiempo ({every}), a una hora ({at}) o tras un rato al azar ({min} y {max}). {perDay} limita los intercambios al día. {rotation} ofrece unos pocos de una lista que va cambiando. Con {unique} se hace una sola vez por jugador, y con {unlockable} no se ve hasta cumplir lo que pide.",

  spawnTitle: "Aparición",
  spawnBody:
    "Los de paso aparecen cerca de los jugadores, se quedan un rato (20 minutos si no dicen otra cosa) y se van. Nunca cargan ni generan terreno. {file} tiene lo común: cada cuánto se intenta, la probabilidad, la distancia, los límites y el peso de cada rareza. Lo de cada uno va en el bloque {block} de su archivo.",
  spawnTypes: [
    ["PERMANENT", "Solo donde lo pone un administrador."],
    ["WANDERING", "En la superficie, cerca de un jugador."],
    ["BIOME", "En los biomas de su lista."],
    ["DIMENSION", "En el Nether, el End o el mundo normal."],
    ["UNDERGROUND", "En cuevas."],
    ["STRUCTURE", "En una estructura de Minecraft o de RPGRoll-Structures."],
    ["TEMPORARY", "Con /rpgtraders spawn <id> temp."],
    ["SUMMONED", "Al usar un ítem, que se gasta."],
    ["EVENT", "Mientras dura un evento del mundo."],
    ["DUNGEON", "En una partida de RPGRoll-Dungeons."],
    ["PLAYER_RUN", "En los puestos de jugador."],
  ] as Rows,
  spawnConditions:
    "Con cualquier tipo se puede pedir además mundo, altura, luz, hora del juego, día de la semana, clima, estación, permiso, jugadores conectados o reputación con su facción.",
  eventBody:
    "Un evento empieza con {cmd}. Para que lo lance un evento de RPGRoll-Seasons, añade esto a su archivo de {dir}:",

  bodyTitle: "Cuerpos",
  bodies: [
    ["villager:<profesión>", "Un aldeano."],
    ["wandering", "El comerciante errante."],
    ["skin:<archivo>", "Un maniquí con la skin de models/skins/<archivo>.yml: una textura del paquete de recursos, o una firmada de mineskin.org."],
    ["mobs:<id>", "Una criatura de RPGRoll-Mobs, o de la carpeta bodies/ de Traders."],
    ["npc:<id>", "Ninguno: lo abre un NPC de RPGRoll-NPCs con COMMAND: rpgtraders open <id> {player}."],
  ] as Rows,
  bodyBody: "{biome} pone otro cuerpo en ciertos biomas. {fallback} es el que se usa si el principal no se puede poner.",

  priceTitle: "Precios",
  priceBody: "El precio parte de {base} y se mueve entre su mínimo y su máximo. Los ajustes generales están en {file}. Cuentan:",
  priceParts: [
    "La demanda: comprar mucho lo encarece y vender mucho lo abarata. Se pasa sola con el tiempo.",
    "El stock: las últimas unidades cuestan más.",
    "La estación y los eventos, si el intercambio los nombra.",
    "Los descuentos: reputación, facción, carisma del jugador, cupones y ofertas. Entre todos, 40 % como mucho.",
    "El mercado de RPGRoll-Economy, si el intercambio lleva market.",
  ],
  currencyBody:
    "Si está RPGRoll-Economy se usa su moneda, y cada intercambio puede elegir otra. Si no, se usa Vault. Los precios de fábrica están pensados para la tienda de fábrica de Economy: los comerciantes venden un poco más barato que ella y compran a menos de la mitad.",
  arbTitle: "Ganancia sin fin",
  arbBody:
    "Traders busca vueltas de intercambios, recetas y tiendas que dejen dinero infinito: al arrancar, en cada recarga y con {cmd}. De fábrica solo avisa en la consola; con {key} desactiva además el intercambio que paga. Aparte, un comerciante nunca paga por algo más de lo que cobra él mismo por venderlo ({spread}).",

  repTitle: "Reputación",
  repBody:
    "Cada jugador tiene su cuenta con cada tipo de comerciante. Sube al comerciar, con la primera visita del día, con los encargos y, si quieres, con misiones de Quests. Los niveles se cambian en {file}:",
  thLevel: "Nivel",
  thFrom: "Desde (puntos)",
  thDiscount: "Descuento",
  levels: [
    ["Hostil", "menos de −100", "no comercia contigo"],
    ["Desconocido", "−100 (se empieza con 0)", "0 %"],
    ["Neutral", "50", "2 %"],
    ["Conocido", "200", "4 %"],
    ["Respetado", "600", "7 %"],
    ["Aliado", "1500", "10 %"],
    ["Legendario", "4000", "15 %"],
  ] as Rows3,
  factionBody:
    "Una facción de {dir} agrupa comerciantes: la mitad de lo que se gana o se pierde con uno cuenta también para ella. De fábrica viene el Gremio Subterráneo, el de los goblins. Con {key} comparte puntos con una facción de RPGRoll-Ascension. Quien es hostil para un comerciante recupera 10 puntos al día hasta que vuelve a atenderle.",

  conTitle: "Encargos",
  conBody:
    "Los tableros ofrecen encargos diarios, semanales y, algunos días, uno especial. Son los mismos para todos. Se aceptan hasta 3 a la vez, con plazo, y pagan dinero, ítems y reputación. Vienen cuatro tableros: campo, mina, cocina y caza. Se cambian en {file}.",
  contractTypes: [
    ["DELIVERY", "Entregar ítems en el tablero. Es el único que funciona sin RPGRoll-Quests."],
    ["HUNT", "Matar criaturas de Minecraft o de RPGRoll-Mobs."],
    ["FARM", "Cosechar cultivos maduros."],
    ["GATHER", "Recoger ítems del suelo."],
    ["CRAFT", "Fabricar."],
    ["COOK", "Sacar comida del horno, el ahumador…"],
    ["EXPLORE", "Llegar a un sitio."],
    ["DUNGEON", "Completar una mazmorra de RPGRoll-Dungeons."],
  ] as Rows,
  conAccess:
    "Un tablero se abre desde la tienda de su comerciante, desde su bloque (se fabrica) o desde un NPC con {npc}.",

  stallTitle: "Puestos de jugador",
  stallIntro: "Un jugador pone un puesto y un tendero vende ahí lo de su tienda. Necesita RPGRoll-Economy, que lleva el dinero, los impuestos y las existencias.",
  s1: "Crea una tienda con {cmd}.",
  s2: "Compra la licencia de comercio a la herrera. Cuesta 500 y pide el nivel Respetado. No se gasta, pero hay que llevarla encima para poner un puesto.",
  s3: "Fabrica un puesto comercial, ponlo y haz clic derecho para elegir qué tienda enseña.",
  s4: "Si quieres, pega a él un cofre comercial: lo que metas y tu tienda ya venda pasa a ella. Admite tolvas.",
  stallConfig: "Solo su dueño puede recogerlo. El máximo por jugador (2), la licencia y el tendero se cambian en {block}, dentro de {file}.",

  objTitle: "Objetos",
  objBody: "Los objetos propios están en {file}, donde puedes cambiarlos o añadir los tuyos. Se dan con {give}.",
  objects: [
    ["moneda_cobre, moneda_plata, moneda_oro", "Las pagan los goblins. La herrera las cambia por 1, 10 y 100."],
    ["moneda_vacio", "La del mercader del vacío. No se cambia por dinero."],
    ["sello_gremio", "Llevándolo encima se abren tratos de los goblins."],
    ["silbato", "Llama al coleccionista de rarezas. Se gasta."],
    ["cupon", "Rebaja una compra un 20 %."],
    ["mapa", "Señala al comerciante de paso más cercano que sea poco común o más raro."],
    ["bolsa", "Da dos premios al azar."],
    ["catalogo", "Abre el catálogo de los comerciantes que conoces. Se fabrica."],
    ["tablero_campo, tablero_mina, tablero_cocina, tablero_caza", "Bloques que abren un tablero de encargos. Se fabrican."],
    ["campamento", "Encendido, duplica la probabilidad de que llegue un comerciante de paso. Se fabrica."],
    ["puesto_comercial, cofre_comercial, licencia", "Los de los puestos de jugador."],
  ] as Rows,

  cmdTitle: "Comandos",
  cmdBody: "Los jugadores apenas los necesitan: todo sale del menú. El comando también responde a {es} y {en}.",
  thCommand: "Comando",
  thPermission: "Permiso",
  commands: [
    ["/rpgtraders menu", "Buzón, reputación, encargos, historial, catálogo y desbloqueados.", "rpgtraders.use"],
    ["/rpgtraders reputation | contracts | history | catalog", "Van directo a esa parte del menú.", "rpgtraders.use"],
    ["/rpgtraders open <comerciante> [jugador]", "Abre una tienda.", "rpgtraders.admin.open"],
    ["/rpgtraders board <tablero> [jugador]", "Abre un tablero de encargos.", "rpgtraders.admin.board"],
    ["/rpgtraders spawn <comerciante> [temp]", "Pone uno donde estás; con temp, por un rato.", "rpgtraders.admin.spawn"],
    ["/rpgtraders despawn", "Quita el más cercano, a 5 bloques como mucho.", "rpgtraders.admin.spawn"],
    ["/rpgtraders restock <comerciante|all>", "Repone el stock para todos.", "rpgtraders.admin.restock"],
    ["/rpgtraders admin | create <id> | edit <id> | remove <id>", "El editor. remove apaga al comerciante sin borrar nada.", "rpgtraders.admin.edit"],
    ["/rpgtraders event <mundo> <evento> [duración|stop]", "Empieza o termina un evento.", "rpgtraders.admin.event"],
    ["/rpgtraders setreputation <jugador> <comerciante|facción> <puntos>", "Cambia la reputación de alguien conectado.", "rpgtraders.admin.setreputation"],
    ["/rpgtraders audit arbitrage | player <jugador> | tx <id>", "Busca ganancia sin fin, enseña los intercambios de alguien o una transacción.", "rpgtraders.admin.audit"],
    ["/rpgtraders reload", "Vuelve a leer los archivos.", "rpgtraders.admin.reload"],
  ] as Rows3,

  permTitle: "Permisos",
  permBody: "Además de los de la tabla anterior:",
  permissions: [
    ["rpgtraders.use", "Usar los comerciantes y su menú. Lo tiene todo el mundo."],
    ["rpgtraders.admin.*", "Todos los de administración. Lo tienen los operadores."],
    ["rpgtraders.admin.stalls", "Quitar puestos y abrir cofres comerciales de otros jugadores."],
    ["rpgtraders.internal.contract", "No se lo des a nadie: lo usa el plugin para que los encargos no se empiecen con /quest start."],
  ] as Rows,

  phBody: "Con PlaceholderAPI. En lugar de <id> va un comerciante o una facción.",
  placeholders: [
    ["%rpgtraders_rep_<id>%", "Puntos de reputación."],
    ["%rpgtraders_level_<id>%", "Nivel de reputación."],
    ["%rpgtraders_contracts_active%", "Encargos en marcha."],
  ] as Rows,

  intTitle: "Integraciones",
  intBody: "Todas son opcionales y se detectan solas. En {file} puedes apagar cualquiera; ese archivo se lee al arrancar.",
  integrations: [
    ["RPGRoll-Seasons", "Precios, ofertas y comerciantes según la estación."],
    ["RPGRoll-Ascension", "Facciones con los mismos puntos."],
    ["RPGRoll-Dungeons", "Encargos de mazmorra, y comerciantes dentro de una sala con la acción TRADER."],
    ["RPGRoll-Structures", "Construcciones que atraen comerciantes, con module: { type: traders }."],
    ["RPGRoll-Crafting", "Lo hecho en sus estaciones cuenta para los encargos."],
    ["RPGRoll-Items", "Sus ítems en los intercambios, los encargos y los premios."],
    ["ItemsAdder, Oraxen, Nexo", "Sus ítems. Está hecho con su API publicada, pero sin probar en el juego."],
  ] as Rows,

  filesTitle: "Archivos",
  thFile: "Archivo",
  files: [
    ["config.yml", "Idioma (es, en o pt_BR), menús, base de datos y puestos."],
    ["economy.yml", "Demanda, descuentos, rarezas y arbitraje."],
    ["spawn.yml", "Lo común de la aparición."],
    ["reputation.yml", "Niveles y cómo se ganan puntos."],
    ["contracts.yml", "Tableros y encargos."],
    ["items.yml", "Objetos propios."],
    ["integrations.yml", "Con qué plugins se conecta."],
    ["traders/, trades/, factions/", "Comerciantes, intercambios y facciones, uno por archivo."],
    ["bodies/, models/", "Cuerpos, modelos y skins."],
    ["lang/", "Mensajes en los tres idiomas."],
  ] as Rows,
  reloadBody:
    "{reload} vuelve a leerlos. Piden reiniciar la base de datos, integrations.yml, check-every de spawn.yml y los tres últimos valores de config.yml.",
  dbBody:
    "Con MySQL o MariaDB, cada servidor necesita su propia base: no la compartas entre varios. Cambiar de SQLite a MySQL no copia los datos.",

  limitsTitle: "Límites conocidos",
  limits: [
    "Los nombres y las frases de los comerciantes, objetos, niveles y encargos de fábrica están en español; se cambian en sus archivos. Los menús y los mensajes están en los tres idiomas.",
    "Los avisos de la consola y los errores de los archivos salen en español.",
    "Los menús funcionan con clic izquierdo.",
    "Un evento del mundo termina al reiniciar el servidor.",
    "La herrera no repara y no se identifican artefactos.",
    "Los comerciantes no venden mapas de estructuras: buscarlas para el servidor varios segundos.",
    "Si WorldGuard niega mob-spawning en una zona, ahí no salen los de paso. Los que pone un administrador y los puestos, sí.",
  ],

  troubleTitle: "Problemas frecuentes",
  thSymptom: "Síntoma",
  thLook: "Qué mirar",
  troubles: [
    ["Un comerciante se ve morado y negro", "Ese jugador no tiene el paquete de recursos: usa /srp publish y pide que lo acepte."],
    ["Los menús son cofres normales", "Falta SackResourcePack o /srp publish, o el jugador no aceptó el paquete."],
    ["Un goblin es un aldeano", "Faltan RPGRoll-Mobs o FreeMinecraftModels, o este todavía está cargando."],
    ["Una oferta dice «No disponible (avisa a un admin)»", "Pide un ítem que no existe. La consola dice cuál."],
    ["«No hay economía en el servidor para cobrar esto»", "Instala RPGRoll-Economy, o Vault con un plugin de economía."],
    ["No aparece nadie", "Mira enabled, chance y limits en spawn.yml. Tras aparecerle uno, a un jugador no le sale otro en 20 minutos."],
    ["El tablero solo ofrece entregas", "Falta RPGRoll-Quests."],
    ["El vendedor de temporada no vende nada", "Necesita RPGRoll-Seasons."],
  ] as Rows,
};

type TradersCopy = typeof es;

const en: TradersCopy = {
  title: "Traders (RPGRoll-Traders)",
  intro:
    "Twenty traders, each with a face, a shop and hours of their own: goblins in the caves, the farmer on the plains by day, the smuggler by night. They buy, sell and barter with stock, moving prices and deals; they remember how each player treats them; they hand out contracts; and they let players open a stall of their own. Everything can be changed in YAML or with an in-game editor.",
  altTrades: "Five traders in a row: archaeologist, fisher, hunter, cook and farmer",
  shotTrades: "Five of the fourteen traders with their own skin.",

  reqTitle: "Requirements",
  reqBody: "Paper 26.1.1 or later, Java 25 and {lib} or later (free). Nothing else is mandatory: the following plugins add things.",
  thPlugin: "Plugin",
  thGives: "What it adds",
  plugins: [
    ["RPGRoll-Economy or Vault", "Money. Vault also needs an economy plugin. With neither, only barter works."],
    ["SackResourcePack", "The traders' skins, the drawn menus and the item icons."],
    ["RPGRoll-Mobs and FreeMinecraftModels", "The 3D models of the goblins, the collector, the void trader and the dungeon merchant. Without them you see a villager."],
    ["RPGRoll-Quests", "Contracts other than deliveries: hunting, harvesting, cooking, exploring…"],
  ],
  packTitle: "Skins need every player to accept the pack",
  packBody:
    "Skins travel in the resource pack. Anyone who declines it sees the traders in purple and black. To keep players from joining without it, set {key} in {file} and restart. If SackResourcePack is not installed this does not happen: a normal villager appears. After installing or updating Traders, run {publish}.",

  installTitle: "Installation",
  i1: "Copy the jar into {dir}, next to RPGRoll-Lib, and start the server.",
  i2: "Open {file}, paste your key in place of {placeholder} and restart. Without a valid key the plugin disables itself and the console says why.",
  i3: "If you use SackResourcePack, run {publish}.",
  updateBody:
    "When you update, files you did not touch are brought up to date on their own. Files you edited are never overwritten: the new version is left in {dir} so you can compare. New traders that come with a version start appearing without any action from you.",

  firstTitle: "First steps",
  firstCode:
    "/rpgtraders spawn blacksmith      places the blacksmith where you stand, facing like you\n" +
    "right-click her                   opens her shop\n" +
    "/rpgtraders despawn               removes the nearest trader (within 5 blocks)\n" +
    "/rpgtraders menu                  the player's side: mailbox, reputation, contracts, history, catalogue",
  firstBody:
    "In a shop, one click picks what to buy or sell. Then you choose how much (1, 8, 64 or as many as you can) and confirm. The price you see is the price you pay. Anything that does not fit in your inventory waits in the mailbox.",
  altShop: "The sorcerer's shop with seven offers",
  shotShop: "The sorcerer's shop, with the resource pack.",

  catTitle: "The twenty traders",
  catBody: "They come switched on. The blacksmith, the armorer and the engineer never appear on their own: you place them where you want.",
  thId: "Id",
  thTrader: "Trader",
  thWhere: "Where and when",
  traders: [
    ["cave_goblin", "Vein goblin", "Overworld caves, between heights −40 and 30. It has a sand or a frost body depending on the biome."],
    ["ember_goblin", "Ember goblin", "In the Nether."],
    ["rift_goblin", "Rift goblin", "In the End."],
    ["farmer", "Farmer", "Plains and meadows, from 6:00 to 18:00."],
    ["hunter", "Hunter", "Forests and taigas."],
    ["fisher", "Fisher", "Rivers, beaches and oceans."],
    ["cook", "Cook", "In villages."],
    ["archaeologist", "Archaeologist", "Deserts and badlands."],
    ["cartographer", "Cartographer", "Passing through, anywhere."],
    ["alchemist", "Alchemist", "Passing through, anywhere."],
    ["sorcerer", "Sorcerer", "Passing through, from 18:00 to 6:00."],
    ["blacksmith", "Blacksmith", "You place her."],
    ["armorer", "Armorer", "You place him."],
    ["engineer", "Engineer", "You place her. With RPGRoll-Utilities she also sells its parts."],
    ["wandering_peddler", "Wandering peddler", "Passing through, anywhere. The offers change."],
    ["smuggler", "Smuggler", "Passing through, from 20:00 to 5:00. Expensive, and buying from them annoys the blacksmith and the guild."],
    ["season_vendor", "Season vendor", "Passing through, with different offers each season. Needs RPGRoll-Seasons."],
    ["collector", "Collector of rarities", "Comes when you use the whistle, earned with the special hunting contract."],
    ["dungeon_merchant", "Dungeon merchant", "Inside an RPGRoll-Dungeons dungeon, if a room brings them."],
    ["void_trader", "Void trader", "During the vacio event. Only takes void coins."],
  ],
  altGoblins: "Rift goblin, ember goblin and vein goblin",
  shotGoblins: "The rift, ember and vein goblins, with RPGRoll-Mobs and FreeMinecraftModels.",
  catOff: "To switch one off use {cmd}, or set {enabled} in its file. Nothing is deleted and you can switch it back on.",

  createTitle: "Create a trader",
  createGame:
    "In game: {cmd} creates it and opens its editor. Hold what it is going to sell and click “New trade”: it sells it for 100, and from there you change the price, the uses and what it asks for. {admin} shows every trader and the economy monitor, which tells you which trades moved the most money in the last 7 days.",
  altEditor: "The editor with the installed traders",
  shotEditor: "The editor.",
  createYaml:
    "In files: a trade goes in trades/ and a trader names it in its list. Every folder has a {ref} with each key explained (in Spanish). Then run {reload}. A badly written file is not loaded and the console says which field is wrong.",
  itemsTitle: "How to write items",
  thWrite: "You write",
  thWhat: "What it is",
  itemRefs: [
    ["iron_ingot", "A Minecraft item."],
    ["potion:strong_healing", "A potion. Also splash_potion: and lingering_potion:."],
    ["book:sharpness/5", "A book with that enchantment at that level."],
    ["traders:moneda_oro", "An item from items.yml."],
    ["item:<id>", "An RPGRoll-Items item."],
    ["itemsadder:<espacio>:<id>", "An ItemsAdder item. For Oraxen, oraxen:<id>; for Nexo, nexo:<id>."],
  ],
  cleanBody: "When selling a Minecraft item only clean ones count: no custom name, lore or data from another plugin.",
  stockTitle: "Stock, limits and rotation",
  scopes: [
    ["PLAYER", "Each player has their own uses."],
    ["TRADER", "Players share the uses of each trader placed in the world."],
    ["GLOBAL", "One set of uses for the whole server."],
  ],
  stockBody:
    "Stock refills every so often ({every}), at a set time ({at}) or after a random while ({min} and {max}). {perDay} limits trades per day. {rotation} offers a few from a changing list. {unique} can be done once per player, and {unlockable} stays hidden until its requirements are met.",

  spawnTitle: "Spawning",
  spawnBody:
    "Passing traders appear near players, stay for a while (20 minutes unless they say otherwise) and leave. They never load or generate terrain. {file} holds what they share: how often to try, the chance, the distance, the limits and the weight of each rarity. Each trader's own settings go in the {block} block of its file.",
  spawnTypes: [
    ["PERMANENT", "Only where an admin places it."],
    ["WANDERING", "On the surface, near a player."],
    ["BIOME", "In the biomes on its list."],
    ["DIMENSION", "In the Nether, the End or the overworld."],
    ["UNDERGROUND", "In caves."],
    ["STRUCTURE", "At a Minecraft structure or an RPGRoll-Structures one."],
    ["TEMPORARY", "With /rpgtraders spawn <id> temp."],
    ["SUMMONED", "When a player uses an item, which is spent."],
    ["EVENT", "While a world event lasts."],
    ["DUNGEON", "In an RPGRoll-Dungeons run."],
    ["PLAYER_RUN", "At player stalls."],
  ],
  spawnConditions:
    "Any type can also ask for a world, height, light, in-game time, weekday, weather, season, permission, players online or reputation with its faction.",
  eventBody: "An event starts with {cmd}. To have an RPGRoll-Seasons event start it, add this to its file in {dir}:",

  bodyTitle: "Bodies",
  bodies: [
    ["villager:<profesión>", "A villager, with that profession."],
    ["wandering", "The wandering trader."],
    ["skin:<archivo>", "A mannequin with the skin in models/skins/<archivo>.yml: a resource pack texture, or a signed one from mineskin.org."],
    ["mobs:<id>", "An RPGRoll-Mobs creature, or one from the bodies/ folder of Traders."],
    ["npc:<id>", "None: an RPGRoll-NPCs NPC opens it with COMMAND: rpgtraders open <id> {player}."],
  ],
  bodyBody: "{biome} sets another body in some biomes. {fallback} is used when the main one cannot be placed.",

  priceTitle: "Prices",
  priceBody: "A price starts at {base} and moves between its minimum and maximum. The general settings are in {file}. What counts:",
  priceParts: [
    "Demand: buying a lot raises it and selling a lot lowers it. It fades with time.",
    "Stock: the last units cost more.",
    "The season and events, if the trade names them.",
    "Discounts: reputation, faction, the player's charisma, coupons and deals. 40% at most, all together.",
    "The RPGRoll-Economy market, if the trade has market.",
  ],
  currencyBody:
    "If RPGRoll-Economy is present its currency is used, and each trade can pick another one. Otherwise Vault is used. The default prices are built around Economy's default shop: traders sell a little cheaper than it and buy for less than half.",
  arbTitle: "Endless profit",
  arbBody:
    "Traders looks for loops of trades, recipes and shops that give infinite money: at startup, on every reload and with {cmd}. By default it only warns in the console; with {key} it also disables the trade that pays. Besides, a trader never pays more for something than what it charges for selling it ({spread}).",

  repTitle: "Reputation",
  repBody:
    "Each player has a standing with each kind of trader. It goes up by trading, with the first visit of the day, with contracts and, if you want, with Quests missions. The levels can be changed in {file}:",
  thLevel: "Level",
  thFrom: "From (points)",
  thDiscount: "Discount",
  levels: [
    ["Hostile (Hostil)", "below −100", "will not trade with you"],
    ["Unknown (Desconocido)", "−100 (you start at 0)", "0%"],
    ["Neutral", "50", "2%"],
    ["Known (Conocido)", "200", "4%"],
    ["Respected (Respetado)", "600", "7%"],
    ["Allied (Aliado)", "1500", "10%"],
    ["Legendary (Legendario)", "4000", "15%"],
  ],
  factionBody:
    "A faction in {dir} groups traders: half of what you gain or lose with one also counts for it. The Underground Guild, the goblins' one, comes by default. With {key} it shares points with an RPGRoll-Ascension faction. A player who is hostile to a trader recovers 10 points a day until they are served again.",

  conTitle: "Contracts",
  conBody:
    "Boards offer daily and weekly contracts and, on some days, a special one. They are the same for everyone. You can hold up to 3 at once, with a time limit, and they pay money, items and reputation. Four boards are included: field (campo), mine (mina), kitchen (cocina) and hunt (caza). Change them in {file}.",
  contractTypes: [
    ["DELIVERY", "Hand in items at the board. The only one that works without RPGRoll-Quests."],
    ["HUNT", "Kill Minecraft or RPGRoll-Mobs creatures."],
    ["FARM", "Harvest ripe crops."],
    ["GATHER", "Pick items up from the ground."],
    ["CRAFT", "Craft."],
    ["COOK", "Take food out of the furnace, the smoker…"],
    ["EXPLORE", "Reach a place."],
    ["DUNGEON", "Clear an RPGRoll-Dungeons dungeon."],
  ],
  conAccess: "A board opens from its trader's shop, from its block (craftable) or from an NPC with {npc}.",

  stallTitle: "Player stalls",
  stallIntro: "A player places a stall and a shopkeeper sells what is in their shop. It needs RPGRoll-Economy, which handles the money, the taxes and the stock.",
  s1: "Create a shop with {cmd}.",
  s2: "Buy the trade license from the blacksmith. It costs 500 and asks for the Respected level. It is not spent, but you must carry it to place a stall.",
  s3: "Craft a trade stall, place it and right-click it to choose which shop it shows.",
  s4: "If you want, put a trade chest right next to it: whatever you put in that your shop already sells goes to the shop. Hoppers work.",
  stallConfig: "Only the owner can pick it up. The limit per player (2), the license and the shopkeeper are set in {block}, inside {file}.",

  objTitle: "Items",
  objBody: "Traders' own items are in {file}, where you can change them or add yours. Give them with {give}.",
  objects: [
    ["moneda_cobre, moneda_plata, moneda_oro", "Coins paid by the goblins. The blacksmith exchanges them for 1, 10 and 100."],
    ["moneda_vacio", "The void trader's coin. It cannot be exchanged for money."],
    ["sello_gremio", "Guild seal: carrying it opens goblin trades."],
    ["silbato", "Whistle: calls the collector of rarities. It is spent."],
    ["cupon", "Coupon: 20% off one purchase."],
    ["mapa", "Points to the nearest passing trader that is uncommon or rarer."],
    ["bolsa", "Bag: gives two random prizes."],
    ["catalogo", "Opens the catalogue of the traders you know. Craftable."],
    ["tablero_campo, tablero_mina, tablero_cocina, tablero_caza", "Blocks that open a contract board. Craftable."],
    ["campamento", "Camp: while lit, it doubles the chance of a passing trader. Craftable."],
    ["puesto_comercial, cofre_comercial, licencia", "The stall, the trade chest and the license for player stalls."],
  ],

  cmdTitle: "Commands",
  cmdBody: "Players hardly need them: everything is in the menu. The command also answers to {es} and {en}.",
  thCommand: "Command",
  thPermission: "Permission",
  commands: [
    ["/rpgtraders menu", "Mailbox, reputation, contracts, history, catalogue and unlocked trades.", "rpgtraders.use"],
    ["/rpgtraders reputation | contracts | history | catalog", "Go straight to that part of the menu.", "rpgtraders.use"],
    ["/rpgtraders open <trader> [player]", "Opens a shop.", "rpgtraders.admin.open"],
    ["/rpgtraders board <board> [player]", "Opens a contract board.", "rpgtraders.admin.board"],
    ["/rpgtraders spawn <trader> [temp]", "Places one where you stand; with temp, for a while.", "rpgtraders.admin.spawn"],
    ["/rpgtraders despawn", "Removes the nearest one, within 5 blocks.", "rpgtraders.admin.spawn"],
    ["/rpgtraders restock <trader|all>", "Refills the stock for everyone.", "rpgtraders.admin.restock"],
    ["/rpgtraders admin | create <id> | edit <id> | remove <id>", "The editor. remove switches the trader off without deleting anything.", "rpgtraders.admin.edit"],
    ["/rpgtraders event <world> <event> [duration|stop]", "Starts or ends an event.", "rpgtraders.admin.event"],
    ["/rpgtraders setreputation <player> <trader|faction> <points>", "Changes the reputation of someone online.", "rpgtraders.admin.setreputation"],
    ["/rpgtraders audit arbitrage | player <player> | tx <id>", "Looks for endless profit, or shows someone's trades or one transaction.", "rpgtraders.admin.audit"],
    ["/rpgtraders reload", "Reads the files again.", "rpgtraders.admin.reload"],
  ],

  permTitle: "Permissions",
  permBody: "Besides the ones in the table above:",
  permissions: [
    ["rpgtraders.use", "Use the traders and their menu. Everyone has it."],
    ["rpgtraders.admin.*", "All the admin ones. Operators have it."],
    ["rpgtraders.admin.stalls", "Remove other players' stalls and open their trade chests."],
    ["rpgtraders.internal.contract", "Do not give it to anyone: the plugin uses it so contracts cannot be started with /quest start."],
  ],

  phBody: "With PlaceholderAPI. Replace <id> with a trader or a faction.",
  placeholders: [
    ["%rpgtraders_rep_<id>%", "Reputation points."],
    ["%rpgtraders_level_<id>%", "Reputation level."],
    ["%rpgtraders_contracts_active%", "Contracts in progress."],
  ],

  intTitle: "Integrations",
  intBody: "All of them are optional and detected on their own. You can switch any of them off in {file}, which is read at startup.",
  integrations: [
    ["RPGRoll-Seasons", "Prices, offers and traders that depend on the season."],
    ["RPGRoll-Ascension", "Factions that share the same points."],
    ["RPGRoll-Dungeons", "Dungeon contracts, and traders inside a room with the TRADER action."],
    ["RPGRoll-Structures", "Buildings that attract traders, with module: { type: traders }."],
    ["RPGRoll-Crafting", "What is made at its stations counts for contracts."],
    ["RPGRoll-Items", "Its items in trades, contracts and prizes."],
    ["ItemsAdder, Oraxen, Nexo", "Their items. Built against their published API, but not tested in game."],
  ],

  filesTitle: "Files",
  thFile: "File",
  files: [
    ["config.yml", "Language (es, en or pt_BR), menus, database and stalls."],
    ["economy.yml", "Demand, discounts, rarities and arbitrage."],
    ["spawn.yml", "Shared spawning settings."],
    ["reputation.yml", "Levels and how points are earned."],
    ["contracts.yml", "Boards and contracts."],
    ["items.yml", "Traders' own items."],
    ["integrations.yml", "Which plugins it connects to."],
    ["traders/, trades/, factions/", "Traders, trades and factions, one per file."],
    ["bodies/, models/", "Bodies, models and skins."],
    ["lang/", "Messages in the three languages."],
  ],
  reloadBody:
    "{reload} reads them again. The database, integrations.yml, check-every in spawn.yml and the last three values of config.yml need a restart.",
  dbBody:
    "With MySQL or MariaDB each server needs its own database: do not share one between several. Switching from SQLite to MySQL does not copy the data.",

  limitsTitle: "Known limits",
  limits: [
    "The names and lines of the default traders, items, levels and contracts are in Spanish; you change them in their files. Menus and messages are in the three languages.",
    "Console warnings and file errors are in Spanish.",
    "Menus work with left click.",
    "A world event ends when the server restarts.",
    "The blacksmith does not repair and artifacts are not identified.",
    "Traders do not sell structure maps: searching for structures freezes the server for several seconds.",
    "If WorldGuard denies mob-spawning in an area, passing traders do not appear there. The ones an admin places and the stalls do.",
  ],

  troubleTitle: "Common problems",
  thSymptom: "Symptom",
  thLook: "What to check",
  troubles: [
    ["A trader looks purple and black", "That player does not have the resource pack: run /srp publish and ask them to accept it."],
    ["Menus are plain chests", "SackResourcePack or /srp publish is missing, or the player did not accept the pack."],
    ["A goblin is a villager", "RPGRoll-Mobs or FreeMinecraftModels is missing, or the latter is still loading."],
    ["An offer says “Unavailable (tell an admin)”", "It asks for an item that does not exist. The console says which one."],
    ["“The server has no economy to charge this”", "Install RPGRoll-Economy, or Vault with an economy plugin."],
    ["Nobody appears", "Check enabled, chance and limits in spawn.yml. After one appears to a player, no other will for 20 minutes."],
    ["The board only offers deliveries", "RPGRoll-Quests is missing."],
    ["The season vendor sells nothing", "It needs RPGRoll-Seasons."],
  ],
};

const pt: TradersCopy = {
  title: "Comerciantes (RPGRoll-Traders)",
  intro:
    "Vinte comerciantes com rosto, loja e horário próprios: goblins nas cavernas, o fazendeiro de dia na planície, o contrabandista à noite. Compram, vendem e trocam com estoque, preços que se movem e ofertas; lembram como cada jogador os trata; distribuem encomendas; e deixam os jogadores abrirem a sua própria banca. Tudo se muda em YAML ou com um editor dentro do jogo.",
  altTrades: "Cinco comerciantes em fila: arqueólogo, pescadora, caçador, cozinheira e fazendeiro",
  shotTrades: "Cinco dos catorze comerciantes com skin própria.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 ou posterior, Java 25 e {lib} ou posterior (grátis). Nada mais é obrigatório: os plugins a seguir acrescentam coisas.",
  thPlugin: "Plugin",
  thGives: "O que acrescenta",
  plugins: [
    ["RPGRoll-Economy ou Vault", "O dinheiro. Com o Vault é preciso também um plugin de economia. Sem nenhum só funcionam as trocas de itens."],
    ["SackResourcePack", "As skins dos comerciantes, os menus desenhados e os ícones dos itens."],
    ["RPGRoll-Mobs e FreeMinecraftModels", "Os modelos 3D dos goblins, do colecionador e dos mercadores do vazio e das profundezas. Sem eles aparece um aldeão."],
    ["RPGRoll-Quests", "As encomendas que não são entregas: caçar, colher, cozinhar, explorar…"],
  ],
  packTitle: "As skins precisam que todos aceitem o pacote",
  packBody:
    "As skins viajam no pacote de recursos. Quem o recusa vê os comerciantes em roxo e preto. Para que ninguém entre sem ele, coloque {key} em {file} e reinicie. Se o SackResourcePack não estiver instalado isso não acontece: aparece um aldeão normal. Depois de instalar ou atualizar o Traders, use {publish}.",

  installTitle: "Instalação",
  i1: "Copie o jar para {dir}, junto do RPGRoll-Lib, e inicie o servidor.",
  i2: "Abra {file}, cole a sua chave no lugar de {placeholder} e reinicie. Sem uma chave válida o plugin se desativa e o console diz por quê.",
  i3: "Se você usa o SackResourcePack, execute {publish}.",
  updateBody:
    "Ao atualizar, os arquivos que você não tocou ficam em dia sozinhos. Os que você editou não são sobrescritos: a versão nova fica em {dir} para comparar. Os comerciantes novos de uma versão começam a aparecer sem você fazer nada.",

  firstTitle: "Primeiros passos",
  firstCode:
    "/rpgtraders spawn blacksmith      coloca a ferreira onde você está, olhando como você\n" +
    "clique direito nela               abre a loja dela\n" +
    "/rpgtraders despawn               remove o comerciante mais próximo (a 5 blocos)\n" +
    "/rpgtraders menu                  o do jogador: correio, reputação, encomendas, histórico, catálogo",
  firstBody:
    "Na loja, um clique escolhe o que comprar ou vender. Depois se escolhe quanto (1, 8, 64 ou o máximo possível) e se confirma. O preço que se vê é o que se paga. O que não couber no inventário espera na caixa de correio.",
  altShop: "Loja do feiticeiro com sete ofertas",
  shotShop: "A loja do feiticeiro, com o pacote de recursos.",

  catTitle: "Os vinte comerciantes",
  catBody: "Vêm ligados. A ferreira, o armeiro e a engenheira não aparecem sozinhos: você os coloca onde quiser.",
  thId: "Id",
  thTrader: "Comerciante",
  thWhere: "Onde e quando",
  traders: [
    ["cave_goblin", "Goblin do veio", "Cavernas do mundo normal, entre as alturas −40 e 30. Tem corpo de areia ou de gelo conforme o bioma."],
    ["ember_goblin", "Goblin das brasas", "No Nether."],
    ["rift_goblin", "Goblin da fenda", "No End."],
    ["farmer", "Fazendeiro", "Planícies e prados, das 6:00 às 18:00."],
    ["hunter", "Caçador", "Florestas e taigas."],
    ["fisher", "Pescadora", "Rios, praias e oceanos."],
    ["cook", "Cozinheira", "Nas vilas."],
    ["archaeologist", "Arqueólogo", "Desertos e badlands."],
    ["cartographer", "Cartógrafa", "De passagem, em qualquer lugar."],
    ["alchemist", "Alquimista", "De passagem, em qualquer lugar."],
    ["sorcerer", "Feiticeiro", "De passagem, das 18:00 às 6:00."],
    ["blacksmith", "Ferreira", "Você a coloca."],
    ["armorer", "Armeiro", "Você o coloca."],
    ["engineer", "Engenheira", "Você a coloca. Com o RPGRoll-Utilities vende também as peças dele."],
    ["wandering_peddler", "Mascate", "De passagem, em qualquer lugar. As ofertas mudam."],
    ["smuggler", "Contrabandista", "De passagem, das 20:00 às 5:00. É caro, e comprar dele incomoda a ferreira e a guilda."],
    ["season_vendor", "Vendedor da estação", "De passagem, com ofertas diferentes em cada estação. Precisa do RPGRoll-Seasons."],
    ["collector", "Colecionador de raridades", "Vem ao usar o apito, que se ganha com a encomenda especial da caça."],
    ["dungeon_merchant", "Mercador das profundezas", "Dentro de uma masmorra do RPGRoll-Dungeons, se uma sala o trouxer."],
    ["void_trader", "Mercador do vazio", "Durante o evento vacio. Só aceita moedas do vazio."],
  ],
  altGoblins: "Goblin da fenda, goblin das brasas e goblin do veio",
  shotGoblins: "Os goblins da fenda, das brasas e do veio, com RPGRoll-Mobs e FreeMinecraftModels.",
  catOff: "Para desligar um use {cmd}, ou coloque {enabled} no arquivo dele. Nada é apagado e dá para ligar de novo.",

  createTitle: "Criar um comerciante",
  createGame:
    "No jogo: {cmd} o cria e abre o editor dele. Segure na mão o que ele vai vender e clique em «Nova troca»: ele vende por 100, e dali você muda o preço, os usos e o que ele pede. {admin} mostra todos os comerciantes e o monitor econômico, que diz quais trocas moveram mais dinheiro nos últimos 7 dias.",
  altEditor: "Editor com os comerciantes instalados",
  shotEditor: "O editor.",
  createYaml:
    "Em arquivos: uma troca vai em trades/ e um comerciante a cita na sua lista. Cada pasta traz um {ref} com todas as chaves explicadas (em espanhol). Depois, {reload}. Um arquivo mal escrito não é carregado e o console diz qual campo falha.",
  itemsTitle: "Como se escrevem os itens",
  thWrite: "Se escreve",
  thWhat: "O que é",
  itemRefs: [
    ["iron_ingot", "Um item do Minecraft."],
    ["potion:strong_healing", "Uma poção. Também splash_potion: e lingering_potion:."],
    ["book:sharpness/5", "Um livro com esse encantamento nesse nível."],
    ["traders:moneda_oro", "Um item do items.yml."],
    ["item:<id>", "Um item do RPGRoll-Items."],
    ["itemsadder:<espacio>:<id>", "Um item do ItemsAdder. Com o Oraxen, oraxen:<id>; com o Nexo, nexo:<id>."],
  ],
  cleanBody: "Ao vender um item do Minecraft só contam os que estão limpos: sem nome, descrição nem dados de outro plugin.",
  stockTitle: "Estoque, limites e rotação",
  scopes: [
    ["PLAYER", "Cada jogador tem os seus próprios usos."],
    ["TRADER", "Os jogadores compartilham os usos de cada comerciante colocado no mundo."],
    ["GLOBAL", "Os usos são um só para o servidor inteiro."],
  ],
  stockBody:
    "O estoque se repõe de tempos em tempos ({every}), a uma hora ({at}) ou depois de um tempo ao acaso ({min} e {max}). {perDay} limita as trocas por dia. {rotation} oferece algumas de uma lista que vai mudando. Com {unique} se faz uma só vez por jogador, e com {unlockable} não aparece até cumprir o que pede.",

  spawnTitle: "Aparição",
  spawnBody:
    "Os de passagem aparecem perto dos jogadores, ficam um tempo (20 minutos se não disserem outra coisa) e vão embora. Nunca carregam nem geram terreno. {file} tem o que é comum: de quanto em quanto se tenta, a probabilidade, a distância, os limites e o peso de cada raridade. O de cada um vai no bloco {block} do arquivo dele.",
  spawnTypes: [
    ["PERMANENT", "Só onde um administrador o coloca."],
    ["WANDERING", "Na superfície, perto de um jogador."],
    ["BIOME", "Nos biomas da sua lista."],
    ["DIMENSION", "No Nether, no End ou no mundo normal."],
    ["UNDERGROUND", "Em cavernas."],
    ["STRUCTURE", "Em uma estrutura do Minecraft ou do RPGRoll-Structures."],
    ["TEMPORARY", "Com /rpgtraders spawn <id> temp."],
    ["SUMMONED", "Ao usar um item, que é gasto."],
    ["EVENT", "Enquanto dura um evento do mundo."],
    ["DUNGEON", "Em uma partida do RPGRoll-Dungeons."],
    ["PLAYER_RUN", "Nas bancas de jogador."],
  ],
  spawnConditions:
    "Com qualquer tipo se pode pedir também mundo, altura, luz, hora do jogo, dia da semana, clima, estação, permissão, jogadores online ou reputação com a facção dele.",
  eventBody:
    "Um evento começa com {cmd}. Para que um evento do RPGRoll-Seasons o inicie, acrescente isto ao arquivo dele em {dir}:",

  bodyTitle: "Corpos",
  bodies: [
    ["villager:<profesión>", "Um aldeão, com essa profissão."],
    ["wandering", "O vendedor ambulante."],
    ["skin:<archivo>", "Um manequim com a skin de models/skins/<archivo>.yml: uma textura do pacote de recursos, ou uma assinada do mineskin.org."],
    ["mobs:<id>", "Uma criatura do RPGRoll-Mobs, ou da pasta bodies/ do Traders."],
    ["npc:<id>", "Nenhum: um NPC do RPGRoll-NPCs o abre com COMMAND: rpgtraders open <id> {player}."],
  ],
  bodyBody: "{biome} coloca outro corpo em certos biomas. {fallback} é o usado quando o principal não pode ser colocado.",

  priceTitle: "Preços",
  priceBody: "O preço parte de {base} e se move entre o seu mínimo e o seu máximo. Os ajustes gerais estão em {file}. Contam:",
  priceParts: [
    "A demanda: comprar muito encarece e vender muito barateia. Passa sozinha com o tempo.",
    "O estoque: as últimas unidades custam mais.",
    "A estação e os eventos, se a troca os citar.",
    "Os descontos: reputação, facção, carisma do jogador, cupons e ofertas. Todos juntos, 40 % no máximo.",
    "O mercado do RPGRoll-Economy, se a troca tiver market.",
  ],
  currencyBody:
    "Se o RPGRoll-Economy estiver presente usa-se a moeda dele, e cada troca pode escolher outra. Se não, usa-se o Vault. Os preços de fábrica foram pensados para a loja de fábrica do Economy: os comerciantes vendem um pouco mais barato que ela e compram por menos da metade.",
  arbTitle: "Lucro sem fim",
  arbBody:
    "O Traders procura voltas de trocas, receitas e lojas que deem dinheiro infinito: ao iniciar, em cada recarga e com {cmd}. De fábrica só avisa no console; com {key} também desativa a troca que paga. Além disso, um comerciante nunca paga por algo mais do que ele mesmo cobra para vendê-lo ({spread}).",

  repTitle: "Reputação",
  repBody:
    "Cada jogador tem a sua conta com cada tipo de comerciante. Sobe ao negociar, com a primeira visita do dia, com as encomendas e, se você quiser, com missões do Quests. Os níveis se mudam em {file}:",
  thLevel: "Nível",
  thFrom: "Desde (pontos)",
  thDiscount: "Desconto",
  levels: [
    ["Hostil", "menos de −100", "não negocia com você"],
    ["Desconhecido (Desconocido)", "−100 (começa-se com 0)", "0 %"],
    ["Neutro (Neutral)", "50", "2 %"],
    ["Conhecido (Conocido)", "200", "4 %"],
    ["Respeitado (Respetado)", "600", "7 %"],
    ["Aliado", "1500", "10 %"],
    ["Lendário (Legendario)", "4000", "15 %"],
  ],
  factionBody:
    "Uma facção de {dir} agrupa comerciantes: metade do que se ganha ou se perde com um conta também para ela. De fábrica vem a Guilda Subterrânea, a dos goblins. Com {key} compartilha pontos com uma facção do RPGRoll-Ascension. Quem é hostil para um comerciante recupera 10 pontos por dia até ele voltar a atendê-lo.",

  conTitle: "Encomendas",
  conBody:
    "Os quadros oferecem encomendas diárias, semanais e, em alguns dias, uma especial. São as mesmas para todos. Aceitam-se até 3 ao mesmo tempo, com prazo, e pagam dinheiro, itens e reputação. Vêm quatro quadros: campo, mina, cozinha (cocina) e caça (caza). Mudam-se em {file}.",
  contractTypes: [
    ["DELIVERY", "Entregar itens no quadro. É o único que funciona sem o RPGRoll-Quests."],
    ["HUNT", "Matar criaturas do Minecraft ou do RPGRoll-Mobs."],
    ["FARM", "Colher cultivos maduros."],
    ["GATHER", "Pegar itens do chão."],
    ["CRAFT", "Fabricar."],
    ["COOK", "Tirar comida da fornalha, do defumador…"],
    ["EXPLORE", "Chegar a um lugar."],
    ["DUNGEON", "Completar uma masmorra do RPGRoll-Dungeons."],
  ],
  conAccess: "Um quadro se abre na loja do seu comerciante, no seu bloco (dá para fabricar) ou com um NPC com {npc}.",

  stallTitle: "Bancas de jogador",
  stallIntro: "Um jogador coloca uma banca e um atendente vende ali o que há na loja dele. Precisa do RPGRoll-Economy, que cuida do dinheiro, dos impostos e do estoque.",
  s1: "Crie uma loja com {cmd}.",
  s2: "Compre a licença de comércio da ferreira. Custa 500 e pede o nível Respeitado. Não é gasta, mas é preciso levá-la para colocar uma banca.",
  s3: "Fabrique uma banca comercial, coloque-a e clique nela com o botão direito para escolher qual loja mostra.",
  s4: "Se quiser, encoste nela um baú comercial: o que você colocar e a sua loja já vender passa para ela. Aceita funis.",
  stallConfig: "Só o dono pode recolhê-la. O máximo por jogador (2), a licença e o atendente se mudam em {block}, dentro de {file}.",

  objTitle: "Itens",
  objBody: "Os itens próprios estão em {file}, onde você pode mudá-los ou acrescentar os seus. São dados com {give}.",
  objects: [
    ["moneda_cobre, moneda_plata, moneda_oro", "Moedas que os goblins pagam. A ferreira as troca por 1, 10 e 100."],
    ["moneda_vacio", "A do mercador do vazio. Não se troca por dinheiro."],
    ["sello_gremio", "Selo da guilda: levá-lo consigo abre negócios dos goblins."],
    ["silbato", "Apito: chama o colecionador de raridades. É gasto."],
    ["cupon", "Cupom: desconta 20 % de uma compra."],
    ["mapa", "Aponta para o comerciante de passagem incomum ou mais raro mais próximo."],
    ["bolsa", "Bolsa: dá dois prêmios ao acaso."],
    ["catalogo", "Abre o catálogo dos comerciantes que você conhece. Dá para fabricar."],
    ["tablero_campo, tablero_mina, tablero_cocina, tablero_caza", "Blocos que abrem um quadro de encomendas. Dá para fabricar."],
    ["campamento", "Acampamento: aceso, dobra a chance de chegar um comerciante de passagem. Dá para fabricar."],
    ["puesto_comercial, cofre_comercial, licencia", "A banca, o baú comercial e a licença das bancas de jogador."],
  ],

  cmdTitle: "Comandos",
  cmdBody: "Os jogadores quase não precisam deles: tudo sai do menu. O comando também responde a {es} e {en}.",
  thCommand: "Comando",
  thPermission: "Permissão",
  commands: [
    ["/rpgtraders menu", "Correio, reputação, encomendas, histórico, catálogo e desbloqueados.", "rpgtraders.use"],
    ["/rpgtraders reputation | contracts | history | catalog", "Vão direto a essa parte do menu.", "rpgtraders.use"],
    ["/rpgtraders open <comerciante> [jogador]", "Abre uma loja.", "rpgtraders.admin.open"],
    ["/rpgtraders board <quadro> [jogador]", "Abre um quadro de encomendas.", "rpgtraders.admin.board"],
    ["/rpgtraders spawn <comerciante> [temp]", "Coloca um onde você está; com temp, por um tempo.", "rpgtraders.admin.spawn"],
    ["/rpgtraders despawn", "Remove o mais próximo, a 5 blocos no máximo.", "rpgtraders.admin.spawn"],
    ["/rpgtraders restock <comerciante|all>", "Repõe o estoque para todos.", "rpgtraders.admin.restock"],
    ["/rpgtraders admin | create <id> | edit <id> | remove <id>", "O editor. remove desliga o comerciante sem apagar nada.", "rpgtraders.admin.edit"],
    ["/rpgtraders event <mundo> <evento> [duração|stop]", "Começa ou termina um evento.", "rpgtraders.admin.event"],
    ["/rpgtraders setreputation <jogador> <comerciante|facção> <pontos>", "Muda a reputação de alguém online.", "rpgtraders.admin.setreputation"],
    ["/rpgtraders audit arbitrage | player <jogador> | tx <id>", "Procura lucro sem fim, mostra as trocas de alguém ou uma transação.", "rpgtraders.admin.audit"],
    ["/rpgtraders reload", "Lê os arquivos de novo.", "rpgtraders.admin.reload"],
  ],

  permTitle: "Permissões",
  permBody: "Além das da tabela anterior:",
  permissions: [
    ["rpgtraders.use", "Usar os comerciantes e o menu deles. Todos têm."],
    ["rpgtraders.admin.*", "Todas as de administração. Os operadores têm."],
    ["rpgtraders.admin.stalls", "Remover bancas e abrir baús comerciais de outros jogadores."],
    ["rpgtraders.internal.contract", "Não dê a ninguém: o plugin a usa para que as encomendas não comecem com /quest start."],
  ],

  phBody: "Com o PlaceholderAPI. No lugar de <id> vai um comerciante ou uma facção.",
  placeholders: [
    ["%rpgtraders_rep_<id>%", "Pontos de reputação."],
    ["%rpgtraders_level_<id>%", "Nível de reputação."],
    ["%rpgtraders_contracts_active%", "Encomendas em andamento."],
  ],

  intTitle: "Integrações",
  intBody: "Todas são opcionais e detectadas sozinhas. Em {file} você pode desligar qualquer uma; esse arquivo é lido ao iniciar.",
  integrations: [
    ["RPGRoll-Seasons", "Preços, ofertas e comerciantes conforme a estação."],
    ["RPGRoll-Ascension", "Facções com os mesmos pontos."],
    ["RPGRoll-Dungeons", "Encomendas de masmorra, e comerciantes dentro de uma sala com a ação TRADER."],
    ["RPGRoll-Structures", "Construções que atraem comerciantes, com module: { type: traders }."],
    ["RPGRoll-Crafting", "O que se faz nas suas estações conta para as encomendas."],
    ["RPGRoll-Items", "Os itens dele nas trocas, nas encomendas e nos prêmios."],
    ["ItemsAdder, Oraxen, Nexo", "Os itens deles. Feito com a API publicada, mas sem testar no jogo."],
  ],

  filesTitle: "Arquivos",
  thFile: "Arquivo",
  files: [
    ["config.yml", "Idioma (es, en ou pt_BR), menus, banco de dados e bancas."],
    ["economy.yml", "Demanda, descontos, raridades e arbitragem."],
    ["spawn.yml", "O que é comum na aparição."],
    ["reputation.yml", "Níveis e como se ganham pontos."],
    ["contracts.yml", "Quadros e encomendas."],
    ["items.yml", "Itens próprios."],
    ["integrations.yml", "Com quais plugins se conecta."],
    ["traders/, trades/, factions/", "Comerciantes, trocas e facções, um por arquivo."],
    ["bodies/, models/", "Corpos, modelos e skins."],
    ["lang/", "Mensagens nos três idiomas."],
  ],
  reloadBody:
    "{reload} os lê de novo. Pedem reinício o banco de dados, integrations.yml, check-every de spawn.yml e os três últimos valores de config.yml.",
  dbBody:
    "Com MySQL ou MariaDB, cada servidor precisa do seu próprio banco: não o compartilhe entre vários. Mudar de SQLite para MySQL não copia os dados.",

  limitsTitle: "Limites conhecidos",
  limits: [
    "Os nomes e as falas dos comerciantes, itens, níveis e encomendas de fábrica estão em espanhol; mudam-se nos arquivos deles. Os menus e as mensagens estão nos três idiomas.",
    "Os avisos do console e os erros dos arquivos saem em espanhol.",
    "Os menus funcionam com o clique esquerdo.",
    "Um evento do mundo termina ao reiniciar o servidor.",
    "A ferreira não conserta e não se identificam artefatos.",
    "Os comerciantes não vendem mapas de estruturas: procurá-las trava o servidor por vários segundos.",
    "Se o WorldGuard negar mob-spawning em uma área, ali não aparecem os de passagem. Os que um administrador coloca e as bancas, sim.",
  ],

  troubleTitle: "Problemas frequentes",
  thSymptom: "Sintoma",
  thLook: "O que olhar",
  troubles: [
    ["Um comerciante aparece roxo e preto", "Esse jogador não tem o pacote de recursos: use /srp publish e peça que o aceite."],
    ["Os menus são baús normais", "Falta o SackResourcePack ou /srp publish, ou o jogador não aceitou o pacote."],
    ["Um goblin é um aldeão", "Faltam RPGRoll-Mobs ou FreeMinecraftModels, ou este ainda está carregando."],
    ["Uma oferta diz «Indisponível (avise um admin)»", "Pede um item que não existe. O console diz qual."],
    ["«O servidor não tem economia para cobrar isto»", "Instale o RPGRoll-Economy, ou o Vault com um plugin de economia."],
    ["Não aparece ninguém", "Veja enabled, chance e limits em spawn.yml. Depois que um aparece para um jogador, não aparece outro por 20 minutos."],
    ["O quadro só oferece entregas", "Falta o RPGRoll-Quests."],
    ["O vendedor da estação não vende nada", "Precisa do RPGRoll-Seasons."],
  ],
};

export const TRADERS_COPY: Record<Locale, TradersCopy> = { es, en, pt };
