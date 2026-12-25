import type { Locale } from "../../i18n";

/** Texto de la página de RPGRoll-Utilities y RPGRoll-Utilities-Machines. */

type Rows = [string, string][];
type Rows3 = [string, string, string][];

const es = {
  shots: {
    energia: ["Energía: generadores al fondo, cables y baterías delante", "Generadores, cables y baterías de los cinco niveles."],
    mesa: ["Menú de la mesa industrial con sus recetas", "La mesa industrial, con todo lo que fabrica."],
    sala: ["Veintinueve máquinas en tres filas, encendidas", "29 de las máquinas, en marcha."],
    menu: ["Menú de la enriquecedora, con mineral, agua destilada y mejoras", "La enriquecedora trabajando, con cuatro mejoras."],
    grandes: ["Las cuatro máquinas de varios bloques", "El horno industrial, la refinería, el procesador de minerales y la ensambladora industrial."],
    montaje: ["El controlador de la refinería y la guía de sus carcasas", "La guía que sale al colocar el controlador."],
  } as Record<string, [string, string]>,
  title: "Utilities (energía y máquinas)",
  intro:
    "Lo que hacen los mods técnicos, en un servidor Paper y sin mods en el cliente: generadores, cables, baterías, tanques, mesas y 41 máquinas con su modelo 3D y su menú dibujado. Son dos plugins: RPGRoll-Utilities pone la energía, los fluidos, las mesas y los materiales, y RPGRoll-Utilities-Machines pone las máquinas.",
  earlyTitle: "Acceso anticipado",
  earlyBody:
    "Los dos plugins están completos y se pueden usar en un servidor abierto, pero la familia sigue creciendo: tuberías, almacenamiento y más expansiones llegarán como plugins aparte.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 o posterior, Java 25 y {lib} o posterior (gratis). Folia no está soportado. Machines necesita además RPGRoll-Utilities. Lo demás es opcional:",
  thPlugin: "Plugin",
  thGives: "Qué añade",
  plugins: [
    ["SackResourcePack", "Los modelos 3D y los menús dibujados. Sin él, casi todos los bloques se ven como una rejilla de cobre y los menús son cofres normales."],
    ["RPGRoll-Recipes", "Enseña en su recetario las recetas de las mesas y de las máquinas, con su tiempo y su energía."],
    ["GriefPrevention, WorldGuard", "Nadie coloca ni usa nada donde no puede construir, y las máquinas tampoco tocan ahí."],
  ] as Rows,
  packTitle: "Los modelos necesitan el paquete de recursos",
  packBody:
    "Tras instalar o actualizar cualquiera de los dos, usa {publish}. Para que nadie entre sin el paquete, pon {key} en {file} y reinicia.",

  installTitle: "Instalación",
  i1: "Copia los dos jars en {dir}, junto a RPGRoll-Lib, y arranca el servidor.",
  i2: "Cada plugin lleva su propia clave: pégala en {a} y en {b}, en lugar de {placeholder}, y reinicia. Sin una clave válida el plugin se desactiva y la consola dice por qué.",
  i3: "Si usas SackResourcePack, ejecuta {publish}.",
  i4: "Comprueba que todo está bien con {validate}.",

  startTitle: "Los primeros pasos de un jugador",
  startBody: "La primera mesa se hace en la mesa de crafteo. Todo lo demás sale de ella y de las siguientes:",
  steps: [
    "Fabrica la mesa tecnológica básica: 4 lingotes de cobre, 1 de hierro, 1 mesa de crafteo y 3 de piedra. No gasta energía.",
    "Con ella haz piezas (placas, tornillos, engranajes, cable) y un generador de carbón.",
    "Une el generador a una mesa industrial con cables de energía. La mesa industrial ya gasta energía y abre el nivel 2.",
    "Con el nivel 2 llegan la trituradora, la fundidora, la prensa y las mejoras.",
  ],
  recipesBody: "{recipes} enseña cómo se hace cada cosa y para qué sirve. El menú de una mesa dice en verde lo que tienes y en rojo lo que falta; con Mayús + clic se hacen hasta 64.",
  startShape: "Mesa tecnológica básica (C = lingote de cobre, I = lingote de hierro, T = mesa de crafteo, S = piedra)",

  energyTitle: "Energía",
  energyBody:
    "La energía se mide en RE. Los generadores la producen, los cables la llevan y las baterías guardan lo que sobra. La red reparte dos veces por segundo, sin pérdidas. Hay cinco niveles:",
  thTier: "Nivel",
  thStore: "Guarda",
  thMove: "Mueve por tick",
  thGen: "Generador",
  thMakes: "Produce",
  thBurns: "Con qué",
  generators: [
    ["Panel solar (T1)", "4 RE por tick", "De día, con el cielo despejado encima."],
    ["Biomasa (T1)", "10 RE por tick", "Trigo, semillas, caña, algas, cactus y otros cultivos."],
    ["Carbón (T1)", "20 RE por tick", "Carbón, carbón vegetal y bloques de carbón."],
    ["Lava (T1)", "40 RE por tick", "20 000 RE por cubo; devuelve el cubo."],
    ["Combustión (T2)", "100 RE por tick", "Combustible, que sale del carbón con la licuadora y la refinadora."],
  ] as Rows3,
  batteryBody:
    "Para guardar hay celda (T1), banco de baterías (T2), acumulador industrial (T3), cuántico (T4) y estabilizado (T5). La estación de carga llena la batería portátil, y el medidor de energía dice qué pasa en una red. Al romper una batería o una máquina, su energía y su contenido viajan con el ítem.",

  fluidTitle: "Fluidos",
  fluidBody:
    "Los fluidos se guardan en mB (1 000 = un cubo) y pasan solos entre máquinas y tanques pegados, por las caras de salida. Hay agua, lava, agua destilada, crudo, combustible, metales fundidos y experiencia. Los tanques guardan 16 000, 64 000 y 256 000 mB. La bomba saca el agua o la lava de un lago, y nunca de un terreno ajeno.",

  machTitle: "Las 41 máquinas",
  machBody:
    "Vienen en RPGRoll-Utilities-Machines. Todas gastan energía, guardan lo que tienen dentro al romperlas y se encienden cuando trabajan.",
  thMachine: "Máquina",
  thDoes: "Qué hace",
  groups: [
    ["Minerales y metales", [
      ["Horno eléctrico", "T1", "Todo lo que hace un horno, con energía."],
      ["Trituradora", "T2", "Mineral → 2 polvos."],
      ["Fundidora de aleaciones", "T2", "Acero, bronce y otras aleaciones."],
      ["Prensa industrial", "T2", "Placas y piezas."],
      ["Lavadora de minerales", "T3", "Con agua: 2 polvos y, la mitad de las veces, un tercero."],
      ["Purificadora", "T3", "Con agua destilada: 3 polvos."],
      ["Enriquecedora", "T3", "Con agua destilada: 3 polvos enriquecidos y, la mitad de las veces, un cuarto."],
    ]],
    ["Piezas y materiales", [
      ["Compactadora", "T2", "Junta de 9 en 9, y hace el material de alta densidad."],
      ["Descompactadora", "T2", "Lo contrario: bloque → 9."],
      ["Pulverizadora", "T2", "Tintes, hilo, arena, azúcar."],
      ["Cortadora", "T2", "Todo lo del cortapiedras, y varillas, tornillos y obleas."],
      ["Separadora", "T3", "Silicio de la arena; pedernal de la grava."],
      ["Centrifugadora", "T3", "Grafito, polvo de obsidiana y combustible."],
      ["Cristalizadora", "T3", "Cuarzo y cristal energético."],
      ["Ensambladora", "T3", "Circuitos y procesadores, el doble que en la mesa."],
      ["Recicladora", "T3", "Devuelve la mitad de lo que cuesta una pieza."],
      ["Fabricadora molecular", "T5", "Lo más caro: cristal estabilizado y material trascendental."],
    ]],
    ["Fluidos", [
      ["Destilador", "T2", "Agua → agua destilada."],
      ["Extrusora", "T2", "Adoquín, piedra y basalto con agua y lava, sin gastarlas; obsidiana, gastando lava."],
      ["Licuadora", "T3", "Hielo, magma, metales y carbón → líquido."],
      ["Solidificadora", "T3", "Agua → hielo; metal fundido → lingotes y bloques."],
      ["Refinadora", "T3", "Crudo → combustible."],
    ]],
    ["Automatización", [
      ["Clasificador", "T2", "Reparte los ítems por sus caras."],
      ["Reparadora", "T2", "Arregla herramientas con su material."],
      ["Generador de bloques", "T2", "Tierra, grava, arena y arcilla, con agua."],
      ["Fabricador automático", "T3", "Repite una receta de la mesa de crafteo."],
      ["Encantador automático", "T3", "Pasa los encantamientos de un libro, con experiencia guardada."],
      ["Desencantador", "T3", "Saca un encantamiento a un libro. Se apaga si está RPGRoll-Enchantments, que trae el suyo."],
      ["Cervecería automática", "T3", "Pociones de tres en tres, sin polvo de blaze."],
    ]],
    ["En el mundo", [
      ["Recolector de objetos", "T1", "Recoge lo que cae a 4 bloques, con filtro."],
      ["Minero mecánico", "T2", "Rompe el bloque que tiene delante."],
      ["Colocador de bloques", "T2", "Pone un bloque delante."],
      ["Usuario mecánico", "T2", "Usa herramientas, polvo de hueso, tijeras o botellas en el bloque de delante."],
      ["Pescador automático", "T2", "Pesca si tiene agua suficiente cerca."],
      ["Recolector de experiencia", "T2", "Guarda los orbes que caen a 6 bloques."],
      ["Alimentador automático", "T2", "Da de comer y cría, hasta 24 animales."],
      ["Detector industrial", "T2", "Da redstone cuando hay jugadores, monstruos o animales cerca."],
    ]],
    ["De varios bloques", [
      ["Horno industrial", "T3", "3×3×3. Funde de 32 en 32."],
      ["Refinería", "T4", "3×5×3. Refina y destila, 16 a la vez."],
      ["Procesador de minerales", "T4", "5×3×3. Mineral → 3 o 4 lingotes, 16 a la vez."],
      ["Ensambladora industrial", "T4", "5×2×3. Lo de la ensambladora, de 8 en 8."],
    ]],
  ] as [string, Rows3][],

  useTitle: "Usar una máquina",
  uses: [
    ["Caras", "En el menú se elige qué lados son entrada, salida o están cerrados. La salida pasa sola a la máquina de al lado."],
    ["Mejoras", "Cuatro ranuras: velocidad (más rápida, gasta más), eficiencia (gasta menos) y paralelo (hasta 4 operaciones a la vez). Repetidas rinden cada vez menos."],
    ["Receta", "Si con lo mismo salen varias cosas, se elige con un clic en el reloj del menú."],
    ["Acceso", "Cada bloque es de quien lo pone: privado, de confianza o público. La gente de confianza se añade con /rpgu trust."],
    ["Las que tocan el mundo", "Se paran con su dueño desconectado y se pueden mandar con redstone."],
  ] as Rows,
  multiTitle: "Montar una de varios bloques",
  multiBody:
    "Coloca el controlador y durante un minuto verás dónde va cada carcasa; en rojo, donde estorba algo. El botón «Plano» del menú lo repite y dice cuántas faltan. Al poner la última se convierte en una sola máquina: el menú se abre desde cualquier parte y los cables valen en toda la superficie. Para romper el controlador hay que agacharse.",

  yamlTitle: "Cambiar o crear bloques",
  yamlBody:
    "Cada generador, cable, tanque y máquina es un archivo de {blocks} con su nivel, sus tiempos, su energía y sus recetas. Copiar uno con otro nombre crea otro bloque. {reload} aplica nombres, tiempos y recetas; crear o borrar archivos, el nivel y las ranuras piden reiniciar. {validate} dice qué está mal, y una receta que daría ítems gratis se rechaza.",
  updTitle: "Qué pasa al actualizar",
  updBody:
    "Los archivos de datos reciben solos lo nuevo de cada versión. Lo que cambiaste o borraste se queda como lo dejaste, y el archivo de antes se guarda en {backups}. No edites la carpeta {stock}: sirve para saber qué cambiaste tú.",

  cmdTitle: "Comandos",
  cmdBody: "{main} también se puede escribir {alias}.",
  thCommand: "Comando",
  thWhat: "Qué hace",
  thPermission: "Permiso",
  commands: [
    ["/rpgu menu", "Abre el menú: recetario y, para un admin, los dispositivos.", "rpgutilities.use"],
    ["/rpgu recipes [texto]", "Abre el recetario.", "rpgutilities.use"],
    ["/rpgu status", "Lista tus dispositivos y dónde están.", "rpgutilities.use"],
    ["/rpgu trust|untrust <jugador>", "Deja usar tus dispositivos «de confianza», o deja de hacerlo.", "rpgutilities.use"],
    ["/rpgu give <jugador> <id> [n]", "Da un dispositivo, una máquina o un material.", "rpgutilities.admin"],
    ["/rpgu reload · validate", "Recarga los archivos · busca errores en ellos.", "rpgutilities.admin"],
    ["/rpgu machine list <jugador>", "Los dispositivos de alguien, con su id.", "rpgutilities.admin"],
    ["/rpgu machine remove <id> confirm", "Quita un dispositivo.", "rpgutilities.admin"],
    ["/rpgu machine recover <id>", "Saca lo que guarda un dispositivo roto o apagado.", "rpgutilities.admin"],
    ["/rpgu backup · restore <copia> confirm", "Copia y restaura la base de datos (solo SQLite).", "rpgutilities.admin"],
    ["/rpgu performance · audit [n]", "Lo que gasta el plugin por tick · lo último que ha pasado.", "rpgutilities.admin"],
    ["/rpgu admin energy set|add <n>", "Cambia la energía del bloque que miras.", "rpgutilities.admin"],
  ] as Rows3,
  permTitle: "Permisos",
  perms: [
    ["rpgutilities.machine.place · break · use", "Colocar, romper y usar dispositivos. Todos los jugadores."],
    ["rpgutilities.tier.1 … tier.5", "Usar cada nivel. Todos los jugadores: niégalos para que haya que ganárselos."],
    ["rpgutilities.recipe.<id>", "Una receta concreta. Permitida salvo que se niegue."],
    ["rpgutilities.energy.use", "Usar el medidor de energía. Todos los jugadores."],
    ["rpgutilities.bypass", "Saltarse límites, dueños y protecciones. Operadores."],
  ] as Rows,

  filesTitle: "Archivos",
  thFile: "Archivo",
  files: [
    ["blocks/", "Un archivo por bloque, en los dos plugins."],
    ["recipes.yml · materials.yml · fluids.yml", "Las recetas de las mesas, los materiales y los fluidos."],
    ["energy.yml", "Cuánto guarda y mueve cada nivel, y la red de cables."],
    ["config.yml", "Idioma (es, en o pt_BR), límites, mundos sin máquinas y multiplicadores de energía y tiempo."],
    ["performance.yml", "Cuánto tiempo puede gastar por tick y cuándo frena si el servidor va justo."],
    ["security.yml", "Si las explosiones rompen los dispositivos. De fábrica, no."],
    ["storage.yml", "SQLite o MySQL. Una base por servidor."],
    ["lang/", "Los textos en los tres idiomas."],
  ] as Rows,
  limitCfg: "De fábrica cada jugador puede tener 50 dispositivos y 2 000 cables, y cada chunk 16 y 256. Se cambian en {limits} de {config}; -1 es sin límite.",

  limitsTitle: "Límites conocidos",
  limits: [
    "Cables, máquinas y tanques solo se conectan si se tocan: aún no hay tuberías de ítems ni de fluidos.",
    "Las máquinas no meten ni sacan ítems de cofres ni de tolvas. Se pasan ítems entre ellas.",
    "En creativo y con una carcasa o un cable en la mano, el juego pinta el símbolo rojo de barrera sobre esos bloques. En supervivencia no pasa.",
    "Bedrock (Geyser) no está adaptado ni probado.",
    "Folia no está soportado.",
  ],

  troubleTitle: "Problemas frecuentes",
  thSymptom: "Qué pasa",
  thLook: "Qué mirar",
  troubles: [
    ["Los bloques se ven como una rejilla de cobre", "Falta SackResourcePack, falta /srp publish o el jugador rechazó el paquete."],
    ["Machines se desactiva al arrancar", "RPGRoll-Utilities no está o no pudo arrancar: mira su error, más arriba en la consola."],
    ["Una máquina no trabaja", "Su menú dice por qué: sin energía, salida llena, sin fluido o su dueño desconectado."],
    ["La energía no llega", "Un cable de otra persona solo se une al tuyo si los dos os dais confianza. El medidor enseña la red."],
    ["Un archivo no se aplica", "/rpgu validate dice qué campo falla. Un archivo roto no se toca al actualizar."],
    ["Quité una máquina y quedó su bloque", "/rpgu machine recover <id> entrega lo que guardaba."],
  ] as Rows,
};

type Copy = typeof es;

const en: Copy = {
  shots: {
    energia: ["Energy: generators at the back, cables and batteries in front", "Generators, cables and batteries of all five tiers."],
    mesa: ["The industrial table's menu with its recipes", "The industrial table, with everything it makes."],
    sala: ["Twenty-nine machines in three rows, switched on", "29 of the machines, up and running."],
    menu: ["The enricher's menu, with ore, distilled water and upgrades", "The enricher at work, with four upgrades."],
    grandes: ["The four multiblocks", "The industrial furnace, the refinery tower, the ore processor and the industrial assembler."],
    montaje: ["The refinery tower's controller and the guide for its frames", "The guide you see when you place the controller."],
  } as Record<string, [string, string]>,
  title: "Utilities (energy and machines)",
  intro:
    "What tech mods do, on a Paper server and with no client mods: generators, cables, batteries, tanks, tables and 41 machines, each with its 3D model and drawn menu. It is two plugins: RPGRoll-Utilities brings energy, fluids, tables and materials, and RPGRoll-Utilities-Machines brings the machines.",
  earlyTitle: "Early access",
  earlyBody:
    "Both plugins are complete and ready for a live server, but the family keeps growing: pipes, storage and more expansions will come as separate plugins.",

  reqTitle: "Requirements",
  reqBody: "Paper 26.1.1 or later, Java 25 and {lib} or later (free). Folia is not supported. Machines also needs RPGRoll-Utilities. Everything else is optional:",
  thPlugin: "Plugin",
  thGives: "What it adds",
  plugins: [
    ["SackResourcePack", "The 3D models and the drawn menus. Without it, almost every block looks like a copper grate and the menus are plain chests."],
    ["RPGRoll-Recipes", "Shows the table and machine recipes in its recipe book, with their time and energy."],
    ["GriefPrevention, WorldGuard", "Nobody places or uses anything where they cannot build, and the machines do not reach there either."],
  ],
  packTitle: "The models need the resource pack",
  packBody:
    "After installing or updating either plugin, run {publish}. To let nobody in without the pack, set {key} in {file} and restart.",

  installTitle: "Installation",
  i1: "Copy both jars into {dir}, next to RPGRoll-Lib, and start the server.",
  i2: "Each plugin has its own key: paste it into {a} and {b}, in place of {placeholder}, and restart. Without a valid key the plugin turns itself off and the console says why.",
  i3: "If you use SackResourcePack, run {publish}.",
  i4: "Check that everything is fine with {validate}.",

  startTitle: "A player's first steps",
  startBody: "The first table is made at the crafting table. Everything else comes from it and from the next ones:",
  steps: [
    "Craft the basic tech table: 4 copper ingots, 1 iron ingot, 1 crafting table and 3 stone. It uses no energy.",
    "Use it to make parts (plates, screws, gears, wire) and a coal generator.",
    "Link the generator to an industrial table with energy cables. The industrial table does use energy, and opens tier 2.",
    "Tier 2 brings the crusher, the alloy smelter, the press and the upgrades.",
  ],
  recipesBody: "{recipes} shows how everything is made and what it is for. A table's menu shows what you have in green and what you lack in red; Shift + click makes up to 64.",
  startShape: "Basic tech table (C = copper ingot, I = iron ingot, T = crafting table, S = stone)",

  energyTitle: "Energy",
  energyBody:
    "Energy is measured in RE. Generators make it, cables carry it and batteries keep what is left over. The network shares it out twice a second, with no loss. There are five tiers:",
  thTier: "Tier",
  thStore: "Stores",
  thMove: "Moves per tick",
  thGen: "Generator",
  thMakes: "Output",
  thBurns: "Runs on",
  generators: [
    ["Solar panel (T1)", "4 RE per tick", "Daytime, with clear sky above."],
    ["Biomass (T1)", "10 RE per tick", "Wheat, seeds, sugar cane, kelp, cactus and other crops."],
    ["Coal (T1)", "20 RE per tick", "Coal, charcoal and coal blocks."],
    ["Lava (T1)", "40 RE per tick", "20,000 RE per bucket; you get the bucket back."],
    ["Combustion (T2)", "100 RE per tick", "Fuel, made from coal with the liquefier and the refinery."],
  ],
  batteryBody:
    "For storage there is the cell (T1), the battery bank (T2) and the industrial (T3), quantum (T4) and stabilized (T5) accumulators. The charging station fills the portable battery, and the energy meter tells you what a network is doing. When you break a battery or a machine, its energy and contents travel with the item.",

  fluidTitle: "Fluids",
  fluidBody:
    "Fluids are stored in mB (1,000 = one bucket) and pass on their own between touching machines and tanks, through the output faces. There is water, lava, distilled water, crude oil, fuel, molten metals and experience. Tanks hold 16,000, 64,000 and 256,000 mB. The pump draws water or lava from a lake, and never from someone else's land.",

  machTitle: "The 41 machines",
  machBody:
    "They come in RPGRoll-Utilities-Machines. They all use energy, keep their contents when broken and light up while working.",
  thMachine: "Machine",
  thDoes: "What it does",
  groups: [
    ["Ores and metals", [
      ["Electric Furnace", "T1", "Everything a furnace does, on energy."],
      ["Crusher", "T2", "Ore → 2 dusts."],
      ["Alloy Smelter", "T2", "Steel, bronze and other alloys."],
      ["Industrial Press", "T2", "Plates and parts."],
      ["Ore Washer", "T3", "With water: 2 dusts and, half the time, a third."],
      ["Purifier", "T3", "With distilled water: 3 dusts."],
      ["Enricher", "T3", "With distilled water: 3 enriched dusts and, half the time, a fourth."],
    ]],
    ["Parts and materials", [
      ["Compactor", "T2", "Packs things 9 at a time, and makes the high-density material."],
      ["Decompactor", "T2", "The opposite: block → 9."],
      ["Pulverizer", "T2", "Dyes, string, sand, sugar."],
      ["Cutter", "T2", "Everything the stonecutter does, plus rods, screws and wafers."],
      ["Separator", "T3", "Silicon from sand; flint from gravel."],
      ["Centrifuge", "T3", "Graphite, obsidian dust and fuel."],
      ["Crystallizer", "T3", "Quartz and energy crystal."],
      ["Assembler", "T3", "Circuits and processors, twice as many as at the table."],
      ["Recycler", "T3", "Gives back half of what a part costs."],
      ["Molecular Fabricator", "T5", "The most expensive things: stabilized crystal and transcendent material."],
    ]],
    ["Fluids", [
      ["Distiller", "T2", "Water → distilled water."],
      ["Extruder", "T2", "Cobblestone, stone and basalt from water and lava, without using them up; obsidian, using lava."],
      ["Liquefier", "T3", "Ice, magma, metals and coal → liquid."],
      ["Solidifier", "T3", "Water → ice; molten metal → ingots and blocks."],
      ["Refinery", "T3", "Crude oil → fuel."],
    ]],
    ["Automation", [
      ["Sorter", "T2", "Sends items out through its faces."],
      ["Repairer", "T2", "Fixes tools with their material."],
      ["Block Generator", "T2", "Dirt, gravel, sand and clay, from water."],
      ["Auto Crafter", "T3", "Repeats one crafting table recipe."],
      ["Auto Enchanter", "T3", "Applies the enchantments of a book, using stored experience."],
      ["Disenchanter", "T3", "Moves an enchantment onto a book. It turns off if RPGRoll-Enchantments is installed, which has its own."],
      ["Auto Brewery", "T3", "Potions three at a time, with no blaze powder."],
    ]],
    ["In the world", [
      ["Item Collector", "T1", "Picks up what drops within 4 blocks, with a filter."],
      ["Mechanical Miner", "T2", "Breaks the block in front of it."],
      ["Block Placer", "T2", "Places a block in front of it."],
      ["Mechanical User", "T2", "Uses tools, bone meal, shears or bottles on the block in front."],
      ["Automatic Fisher", "T2", "Fishes if there is enough water nearby."],
      ["Experience Collector", "T2", "Stores the orbs that drop within 6 blocks."],
      ["Automatic Feeder", "T2", "Feeds and breeds animals, up to 24."],
      ["Industrial Detector", "T2", "Gives redstone when players, monsters or animals are near."],
    ]],
    ["Multiblocks", [
      ["Industrial Furnace", "T3", "3×3×3. Smelts 32 at a time."],
      ["Refinery Tower", "T4", "3×5×3. Refines and distils, 16 at a time."],
      ["Ore Processor", "T4", "5×3×3. Ore → 3 or 4 ingots, 16 at a time."],
      ["Industrial Assembler", "T4", "5×2×3. What the assembler makes, 8 at a time."],
    ]],
  ],

  useTitle: "Using a machine",
  uses: [
    ["Faces", "In the menu you choose which sides are input, output or closed. Output goes straight into the machine next to it."],
    ["Upgrades", "Four slots: speed (faster, uses more), efficiency (uses less) and parallel (up to 4 operations at once). Repeating one gives less each time."],
    ["Recipe", "If the same items can make several things, pick one by clicking the clock in the menu."],
    ["Access", "Each block belongs to whoever placed it: private, trusted or public. Add trusted people with /rpgu trust."],
    ["Those that touch the world", "They stop while their owner is offline, and redstone can control them."],
  ],
  multiTitle: "Building a multiblock",
  multiBody:
    "Place the controller and for one minute you will see where each frame goes, in red where something is in the way. The “Blueprint” button in the menu shows it again and says how many are missing. Place the last one and it becomes a single machine: the menu opens from any part and cables work over the whole surface. To break the controller you have to sneak.",

  yamlTitle: "Changing or creating blocks",
  yamlBody:
    "Every generator, cable, tank and machine is a file in {blocks} with its tier, times, energy and recipes. Copying one under another name creates another block. {reload} applies names, times and recipes; creating or deleting files, the tier and the slots need a restart. {validate} tells you what is wrong, and a recipe that would give free items is rejected.",
  updTitle: "What happens when you update",
  updBody:
    "The data files receive what is new in each version on their own. Whatever you changed or deleted stays the way you left it, and the previous file is kept in {backups}. Do not edit the {stock} folder: it is how the plugin knows what you changed.",

  cmdTitle: "Commands",
  cmdBody: "{main} can also be typed as {alias}.",
  thCommand: "Command",
  thWhat: "What it does",
  thPermission: "Permission",
  commands: [
    ["/rpgu menu", "Opens the menu: the recipe book and, for admins, the devices.", "rpgutilities.use"],
    ["/rpgu recipes [text]", "Opens the recipe book.", "rpgutilities.use"],
    ["/rpgu status", "Lists your devices and where they are.", "rpgutilities.use"],
    ["/rpgu trust|untrust <player>", "Lets someone use your “trusted” devices, or stops it.", "rpgutilities.use"],
    ["/rpgu give <player> <id> [n]", "Gives a device, a machine or a material.", "rpgutilities.admin"],
    ["/rpgu reload · validate", "Reloads the files · looks for mistakes in them.", "rpgutilities.admin"],
    ["/rpgu machine list <player>", "Someone's devices, with their id.", "rpgutilities.admin"],
    ["/rpgu machine remove <id> confirm", "Removes a device.", "rpgutilities.admin"],
    ["/rpgu machine recover <id>", "Takes out what a broken or disabled device holds.", "rpgutilities.admin"],
    ["/rpgu backup · restore <copy> confirm", "Backs up and restores the database (SQLite only).", "rpgutilities.admin"],
    ["/rpgu performance · audit [n]", "What the plugin costs per tick · the latest events.", "rpgutilities.admin"],
    ["/rpgu admin energy set|add <n>", "Changes the energy of the block you look at.", "rpgutilities.admin"],
  ],
  permTitle: "Permissions",
  perms: [
    ["rpgutilities.machine.place · break · use", "Place, break and use devices. Every player."],
    ["rpgutilities.tier.1 … tier.5", "Use each tier. Every player: deny them to make players earn them."],
    ["rpgutilities.recipe.<id>", "One specific recipe. Allowed unless denied."],
    ["rpgutilities.energy.use", "Use the energy meter. Every player."],
    ["rpgutilities.bypass", "Ignore limits, owners and protections. Operators."],
  ],

  filesTitle: "Files",
  thFile: "File",
  files: [
    ["blocks/", "One file per block, in both plugins."],
    ["recipes.yml · materials.yml · fluids.yml", "The table recipes, the materials and the fluids."],
    ["energy.yml", "How much each tier stores and moves, and the cable network."],
    ["config.yml", "Language (es, en or pt_BR), limits, worlds without machines, and energy and time multipliers."],
    ["performance.yml", "How much time it may use per tick, and when it slows down if the server is struggling."],
    ["security.yml", "Whether explosions break devices. By default, they do not."],
    ["storage.yml", "SQLite or MySQL. One database per server."],
    ["lang/", "The texts in all three languages."],
  ],
  limitCfg: "By default each player can have 50 devices and 2,000 cables, and each chunk 16 and 256. Change it in {limits} in {config}; -1 means no limit.",

  limitsTitle: "Known limits",
  limits: [
    "Cables, machines and tanks only connect when they touch: there are no item or fluid pipes yet.",
    "Machines do not move items into or out of chests or hoppers. They pass items to each other.",
    "In creative mode, with a frame or a cable in hand, the game draws the red barrier symbol over those blocks. It does not happen in survival.",
    "Bedrock (Geyser) is neither supported nor tested.",
    "Folia is not supported.",
  ],

  troubleTitle: "Common problems",
  thSymptom: "What happens",
  thLook: "What to check",
  troubles: [
    ["Blocks look like a copper grate", "SackResourcePack is missing, /srp publish was not run, or the player declined the pack."],
    ["Machines turns itself off on startup", "RPGRoll-Utilities is missing or could not start: see its error, higher up in the console."],
    ["A machine does not work", "Its menu says why: no energy, output full, no fluid or its owner is offline."],
    ["Energy does not arrive", "Someone else's cable only joins yours if you both trust each other. The meter shows the network."],
    ["A file is not applied", "/rpgu validate tells you which field is wrong. A broken file is left alone when updating."],
    ["I removed a machine and its block stayed", "/rpgu machine recover <id> hands over what it held."],
  ],
};

const pt: Copy = {
  shots: {
    energia: ["Energia: geradores ao fundo, cabos e baterias na frente", "Geradores, cabos e baterias dos cinco níveis."],
    mesa: ["Menu da mesa industrial com as suas receitas", "A mesa industrial, com tudo o que fabrica."],
    sala: ["Vinte e nove máquinas em três filas, acesas", "29 das máquinas, em funcionamento."],
    menu: ["Menu do enriquecedor, com minério, água destilada e melhorias", "O enriquecedor trabalhando, com quatro melhorias."],
    grandes: ["As quatro máquinas de vários blocos", "O forno industrial, a torre de refino, o processador de minérios e a montadora industrial."],
    montaje: ["O controlador da torre de refino e a guia das suas estruturas", "A guia que aparece ao colocar o controlador."],
  } as Record<string, [string, string]>,
  title: "Utilities (energia e máquinas)",
  intro:
    "O que os mods técnicos fazem, em um servidor Paper e sem mods no cliente: geradores, cabos, baterias, tanques, mesas e 41 máquinas com modelo 3D e menu desenhado. São dois plugins: o RPGRoll-Utilities traz a energia, os fluidos, as mesas e os materiais, e o RPGRoll-Utilities-Machines traz as máquinas.",
  earlyTitle: "Acesso antecipado",
  earlyBody:
    "Os dois plugins estão completos e podem ser usados em um servidor aberto, mas a família continua crescendo: tubos, armazenamento e mais expansões chegarão como plugins separados.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 ou posterior, Java 25 e {lib} ou posterior (grátis). O Folia não é suportado. O Machines precisa também do RPGRoll-Utilities. O resto é opcional:",
  thPlugin: "Plugin",
  thGives: "O que acrescenta",
  plugins: [
    ["SackResourcePack", "Os modelos 3D e os menus desenhados. Sem ele, quase todos os blocos aparecem como uma grade de cobre e os menus são baús normais."],
    ["RPGRoll-Recipes", "Mostra no seu livro de receitas as receitas das mesas e das máquinas, com o tempo e a energia."],
    ["GriefPrevention, WorldGuard", "Ninguém coloca nem usa nada onde não pode construir, e as máquinas também não mexem ali."],
  ],
  packTitle: "Os modelos precisam do pacote de recursos",
  packBody:
    "Depois de instalar ou atualizar qualquer um dos dois, use {publish}. Para que ninguém entre sem o pacote, coloque {key} em {file} e reinicie.",

  installTitle: "Instalação",
  i1: "Copie os dois jars para {dir}, junto do RPGRoll-Lib, e inicie o servidor.",
  i2: "Cada plugin tem a sua própria chave: cole-a em {a} e em {b}, no lugar de {placeholder}, e reinicie. Sem uma chave válida o plugin se desativa e o console diz por quê.",
  i3: "Se você usa o SackResourcePack, execute {publish}.",
  i4: "Confira se está tudo certo com {validate}.",

  startTitle: "Os primeiros passos de um jogador",
  startBody: "A primeira mesa é feita na bancada de trabalho. Todo o resto sai dela e das seguintes:",
  steps: [
    "Fabrique a mesa tecnológica básica: 4 lingotes de cobre, 1 de ferro, 1 bancada de trabalho e 3 pedras. Ela não gasta energia.",
    "Com ela, faça peças (placas, parafusos, engrenagens, fio) e um gerador a carvão.",
    "Ligue o gerador a uma mesa industrial com cabos de energia. A mesa industrial já gasta energia e abre o nível 2.",
    "Com o nível 2 chegam o triturador, a fundidora, a prensa e as melhorias.",
  ],
  recipesBody: "{recipes} mostra como se faz cada coisa e para que serve. O menu de uma mesa mostra em verde o que você tem e em vermelho o que falta; Shift + clique faz até 64.",
  startShape: "Mesa tecnológica básica (C = lingote de cobre, I = lingote de ferro, T = bancada de trabalho, S = pedra)",

  energyTitle: "Energia",
  energyBody:
    "A energia é medida em RE. Os geradores a produzem, os cabos a levam e as baterias guardam o que sobra. A rede reparte duas vezes por segundo, sem perdas. Há cinco níveis:",
  thTier: "Nível",
  thStore: "Guarda",
  thMove: "Move por tick",
  thGen: "Gerador",
  thMakes: "Produz",
  thBurns: "Com quê",
  generators: [
    ["Painel solar (T1)", "4 RE por tick", "De dia, com o céu limpo em cima."],
    ["Biomassa (T1)", "10 RE por tick", "Trigo, sementes, cana, algas, cacto e outras plantações."],
    ["Carvão (T1)", "20 RE por tick", "Carvão, carvão vegetal e blocos de carvão."],
    ["Lava (T1)", "40 RE por tick", "20 000 RE por balde; devolve o balde."],
    ["Combustão (T2)", "100 RE por tick", "Combustível, que sai do carvão com o liquefator e a refinaria."],
  ],
  batteryBody:
    "Para guardar há a célula (T1), o banco de baterias (T2) e os acumuladores industrial (T3), quântico (T4) e estabilizado (T5). A estação de carga enche a bateria portátil, e o medidor de energia diz o que acontece em uma rede. Ao quebrar uma bateria ou uma máquina, a energia e o conteúdo viajam com o item.",

  fluidTitle: "Fluidos",
  fluidBody:
    "Os fluidos são guardados em mB (1 000 = um balde) e passam sozinhos entre máquinas e tanques encostados, pelas faces de saída. Há água, lava, água destilada, petróleo bruto, combustível, metais fundidos e experiência. Os tanques guardam 16 000, 64 000 e 256 000 mB. A bomba tira a água ou a lava de um lago, e nunca de um terreno alheio.",

  machTitle: "As 41 máquinas",
  machBody:
    "Vêm no RPGRoll-Utilities-Machines. Todas gastam energia, guardam o que têm dentro ao serem quebradas e acendem quando trabalham.",
  thMachine: "Máquina",
  thDoes: "O que faz",
  groups: [
    ["Minérios e metais", [
      ["Forno elétrico", "T1", "Tudo o que um forno faz, com energia."],
      ["Triturador", "T2", "Minério → 2 pós."],
      ["Fundidora de ligas", "T2", "Aço, bronze e outras ligas."],
      ["Prensa industrial", "T2", "Placas e peças."],
      ["Lavadora de minérios", "T3", "Com água: 2 pós e, metade das vezes, um terceiro."],
      ["Purificadora", "T3", "Com água destilada: 3 pós."],
      ["Enriquecedor", "T3", "Com água destilada: 3 pós enriquecidos e, metade das vezes, um quarto."],
    ]],
    ["Peças e materiais", [
      ["Compactadora", "T2", "Junta de 9 em 9, e faz o material de alta densidade."],
      ["Descompactadora", "T2", "O contrário: bloco → 9."],
      ["Pulverizador", "T2", "Corantes, linha, areia, açúcar."],
      ["Cortadora", "T2", "Tudo o que o cortador de pedra faz, e hastes, parafusos e wafers."],
      ["Separador", "T3", "Silício da areia; sílex do cascalho."],
      ["Centrífuga", "T3", "Grafite, pó de obsidiana e combustível."],
      ["Cristalizador", "T3", "Quartzo e cristal energético."],
      ["Montadora", "T3", "Circuitos e processadores, o dobro da mesa."],
      ["Recicladora", "T3", "Devolve metade do que uma peça custa."],
      ["Fabricador molecular", "T5", "O mais caro: cristal estabilizado e material transcendental."],
    ]],
    ["Fluidos", [
      ["Destilador", "T2", "Água → água destilada."],
      ["Extrusora", "T2", "Pedregulho, pedra e basalto com água e lava, sem gastá-las; obsidiana, gastando lava."],
      ["Liquefator", "T3", "Gelo, magma, metais e carvão → líquido."],
      ["Solidificadora", "T3", "Água → gelo; metal fundido → lingotes e blocos."],
      ["Refinaria", "T3", "Petróleo bruto → combustível."],
    ]],
    ["Automação", [
      ["Classificador", "T2", "Distribui os itens pelas suas faces."],
      ["Reparadora", "T2", "Conserta ferramentas com o material delas."],
      ["Gerador de blocos", "T2", "Terra, cascalho, areia e argila, com água."],
      ["Fabricador automático", "T3", "Repete uma receita da bancada de trabalho."],
      ["Encantador automático", "T3", "Passa os encantamentos de um livro, com experiência guardada."],
      ["Desencantador", "T3", "Tira um encantamento para um livro. Desliga-se se houver o RPGRoll-Enchantments, que traz o seu."],
      ["Cervejaria automática", "T3", "Poções de três em três, sem pó de blaze."],
    ]],
    ["No mundo", [
      ["Coletor de itens", "T1", "Recolhe o que cai a 4 blocos, com filtro."],
      ["Minerador mecânico", "T2", "Quebra o bloco à sua frente."],
      ["Colocador de blocos", "T2", "Coloca um bloco à sua frente."],
      ["Usuário mecânico", "T2", "Usa ferramentas, farinha de osso, tesoura ou garrafas no bloco da frente."],
      ["Pescador automático", "T2", "Pesca se houver água suficiente por perto."],
      ["Coletor de experiência", "T2", "Guarda os orbes que caem a 6 blocos."],
      ["Alimentador automático", "T2", "Alimenta e cria animais, até 24."],
      ["Detector industrial", "T2", "Dá redstone quando há jogadores, monstros ou animais por perto."],
    ]],
    ["De vários blocos", [
      ["Forno industrial", "T3", "3×3×3. Funde de 32 em 32."],
      ["Torre de refino", "T4", "3×5×3. Refina e destila, 16 de cada vez."],
      ["Processador de minérios", "T4", "5×3×3. Minério → 3 ou 4 lingotes, 16 de cada vez."],
      ["Montadora industrial", "T4", "5×2×3. O que a montadora faz, de 8 em 8."],
    ]],
  ],

  useTitle: "Usar uma máquina",
  uses: [
    ["Faces", "No menu você escolhe quais lados são entrada, saída ou estão fechados. A saída passa sozinha para a máquina ao lado."],
    ["Melhorias", "Quatro espaços: velocidade (mais rápida, gasta mais), eficiência (gasta menos) e paralelo (até 4 operações de cada vez). Repetidas, rendem cada vez menos."],
    ["Receita", "Se os mesmos itens podem dar várias coisas, escolha com um clique no relógio do menu."],
    ["Acesso", "Cada bloco é de quem o coloca: privado, de confiança ou público. As pessoas de confiança são adicionadas com /rpgu trust."],
    ["As que mexem no mundo", "Param com o dono desconectado e podem ser controladas com redstone."],
  ],
  multiTitle: "Montar uma de vários blocos",
  multiBody:
    "Coloque o controlador e durante um minuto você verá onde vai cada estrutura; em vermelho, onde algo atrapalha. O botão «Planta» do menu mostra de novo e diz quantas faltam. Ao colocar a última, ela vira uma única máquina: o menu abre de qualquer parte e os cabos valem em toda a superfície. Para quebrar o controlador é preciso agachar.",

  yamlTitle: "Mudar ou criar blocos",
  yamlBody:
    "Cada gerador, cabo, tanque e máquina é um arquivo de {blocks} com o seu nível, tempos, energia e receitas. Copiar um com outro nome cria outro bloco. {reload} aplica nomes, tempos e receitas; criar ou apagar arquivos, o nível e os espaços pedem reiniciar. {validate} diz o que está errado, e uma receita que daria itens de graça é recusada.",
  updTitle: "O que acontece ao atualizar",
  updBody:
    "Os arquivos de dados recebem sozinhos o que há de novo em cada versão. O que você mudou ou apagou fica como deixou, e o arquivo anterior é guardado em {backups}. Não edite a pasta {stock}: ela serve para saber o que você mudou.",

  cmdTitle: "Comandos",
  cmdBody: "{main} também pode ser escrito {alias}.",
  thCommand: "Comando",
  thWhat: "O que faz",
  thPermission: "Permissão",
  commands: [
    ["/rpgu menu", "Abre o menu: o livro de receitas e, para um admin, os dispositivos.", "rpgutilities.use"],
    ["/rpgu recipes [texto]", "Abre o livro de receitas.", "rpgutilities.use"],
    ["/rpgu status", "Lista os seus dispositivos e onde estão.", "rpgutilities.use"],
    ["/rpgu trust|untrust <jogador>", "Deixa alguém usar os seus dispositivos «de confiança», ou deixa de permitir.", "rpgutilities.use"],
    ["/rpgu give <jogador> <id> [n]", "Dá um dispositivo, uma máquina ou um material.", "rpgutilities.admin"],
    ["/rpgu reload · validate", "Recarrega os arquivos · procura erros neles.", "rpgutilities.admin"],
    ["/rpgu machine list <jogador>", "Os dispositivos de alguém, com o id.", "rpgutilities.admin"],
    ["/rpgu machine remove <id> confirm", "Remove um dispositivo.", "rpgutilities.admin"],
    ["/rpgu machine recover <id>", "Tira o que um dispositivo quebrado ou desligado guarda.", "rpgutilities.admin"],
    ["/rpgu backup · restore <cópia> confirm", "Copia e restaura o banco de dados (só SQLite).", "rpgutilities.admin"],
    ["/rpgu performance · audit [n]", "O que o plugin gasta por tick · o que aconteceu por último.", "rpgutilities.admin"],
    ["/rpgu admin energy set|add <n>", "Muda a energia do bloco para o qual você olha.", "rpgutilities.admin"],
  ],
  permTitle: "Permissões",
  perms: [
    ["rpgutilities.machine.place · break · use", "Colocar, quebrar e usar dispositivos. Todos os jogadores."],
    ["rpgutilities.tier.1 … tier.5", "Usar cada nível. Todos os jogadores: negue-os para que precisem ser conquistados."],
    ["rpgutilities.recipe.<id>", "Uma receita específica. Permitida, a não ser que seja negada."],
    ["rpgutilities.energy.use", "Usar o medidor de energia. Todos os jogadores."],
    ["rpgutilities.bypass", "Ignorar limites, donos e proteções. Operadores."],
  ],

  filesTitle: "Arquivos",
  thFile: "Arquivo",
  files: [
    ["blocks/", "Um arquivo por bloco, nos dois plugins."],
    ["recipes.yml · materials.yml · fluids.yml", "As receitas das mesas, os materiais e os fluidos."],
    ["energy.yml", "Quanto cada nível guarda e move, e a rede de cabos."],
    ["config.yml", "Idioma (es, en ou pt_BR), limites, mundos sem máquinas e multiplicadores de energia e tempo."],
    ["performance.yml", "Quanto tempo pode gastar por tick e quando desacelera se o servidor estiver no limite."],
    ["security.yml", "Se as explosões quebram os dispositivos. De fábrica, não."],
    ["storage.yml", "SQLite ou MySQL. Um banco por servidor."],
    ["lang/", "Os textos nos três idiomas."],
  ],
  limitCfg: "De fábrica cada jogador pode ter 50 dispositivos e 2 000 cabos, e cada chunk 16 e 256. Mude em {limits} de {config}; -1 é sem limite.",

  limitsTitle: "Limites conhecidos",
  limits: [
    "Cabos, máquinas e tanques só se conectam quando se encostam: ainda não há tubos de itens nem de fluidos.",
    "As máquinas não colocam nem tiram itens de baús nem de funis. Elas passam itens umas às outras.",
    "No criativo, com uma estrutura ou um cabo na mão, o jogo desenha o símbolo vermelho de barreira sobre esses blocos. Na sobrevivência não acontece.",
    "O Bedrock (Geyser) não está adaptado nem testado.",
    "O Folia não é suportado.",
  ],

  troubleTitle: "Problemas frequentes",
  thSymptom: "O que acontece",
  thLook: "O que verificar",
  troubles: [
    ["Os blocos aparecem como uma grade de cobre", "Falta o SackResourcePack, falta o /srp publish ou o jogador recusou o pacote."],
    ["O Machines se desativa ao iniciar", "O RPGRoll-Utilities não está ou não conseguiu iniciar: veja o erro dele, mais acima no console."],
    ["Uma máquina não trabalha", "O menu diz por quê: sem energia, saída cheia, sem fluido ou dono desconectado."],
    ["A energia não chega", "O cabo de outra pessoa só se une ao seu se os dois confiarem um no outro. O medidor mostra a rede."],
    ["Um arquivo não é aplicado", "/rpgu validate diz qual campo está errado. Um arquivo quebrado não é tocado ao atualizar."],
    ["Tirei uma máquina e o bloco ficou", "/rpgu machine recover <id> entrega o que ela guardava."],
  ],
};

export const UTILITIES_COPY: Record<Locale, Copy> = { es, en, pt };
