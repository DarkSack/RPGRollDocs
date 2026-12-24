import type { Locale } from "../../i18n";

/** Texto de la página de RPGRoll-Combat. */

type Rows = [string, string][];
type Rows3 = [string, string, string][];

const es = {
  title: "Combate (RPGRoll-Combat)",
  intro:
    "Cada tipo de arma pelea a su manera: combos, ataques cargados, técnicas, guardia, parry y esquiva, con 25 familias y 34 armas propias. Todo lo calcula el servidor, así que el jugador entra con su cliente de siempre, sin mods. Los tiempos, el daño y las recetas se cambian en YAML.",
  altWeapons: "Las armas de Combat colgadas en la pared de una armería",
  shotWeapons: "Las 34 armas que trae Combat, con el paquete de recursos.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 o posterior, Java 25 y {lib} o posterior (gratis). Nada más es obligatorio, tampoco el core: lo que sigue añade cosas.",
  thPlugin: "Plugin",
  thGives: "Qué añade",
  plugins: [
    ["SackResourcePack", "Los modelos de las armas y los menús dibujados. Sin él, cada arma se ve como su material y los menús son cofres normales."],
    ["RPGRoll-Items", "Sus armas pelean con su familia, su daño cuenta en cada golpe, y los stats attack_speed y armor_penetration funcionan (desde Items 1.1.15)."],
    ["RPGRoll-Extras", "Los ataques, la guardia y la esquiva gastan su stamina. Sin Extras, Combat usa una propia en la barra de acción."],
    ["RPGRoll-Effects", "Los estados que dejan los golpes, como el sangrado."],
    ["RPGRoll-Guilds", "No golpeas a los de tu team ni a los de tu guild."],
    ["RPGRoll-Magic", "El Báculo de Brasas pelea como báculo sin perder sus hechizos, y la técnica del báculo lanza uno."],
    ["PlaceholderAPI", "Los marcadores de maestría y stamina."],
  ] as Rows,
  packTitle: "Los modelos necesitan que el jugador acepte el paquete",
  packBody:
    "Quien rechaza el paquete de recursos ve las armas de Combat como un cubo morado y negro. Para que nadie entre sin él, pon {key} en {file} y reinicia. Tras instalar o actualizar Combat, usa {publish}.",

  installTitle: "Instalación",
  i1: "Copia el jar en {dir}, junto a RPGRoll-Lib, y arranca el servidor.",
  i2: "Abre {file}, pega tu clave en lugar de {placeholder} y reinicia. Sin una clave válida el plugin se desactiva y la consola dice por qué.",
  i3: "Si usas SackResourcePack, ejecuta {publish}.",
  firstBody:
    "Con eso, las espadas, hachas, mazas, tridentes y escudos de Minecraft ya pelean con su familia. Para probar un arma propia: {give}. Los jugadores ven todo lo que pueden hacer en {menu}.",

  atkTitle: "Ataques",
  thHow: "Cómo se hace",
  thWhat: "Qué pasa",
  attacks: [
    ["Clic izquierdo, varias veces", "El combo de la familia, golpe a golpe."],
    ["Agachado + clic", "Ataque pesado. Cuanto más tiempo agachado, más daño, hasta su tope."],
    ["Corriendo + clic", "Ataque en carrera."],
    ["Saltando + clic", "Ataque de salto."],
    ["Cayendo más de 1,5 bloques + clic", "Ataque descendente."],
    ["Un arma de la misma familia en cada mano", "Combo doble, con dagas y con hachas de batalla."],
    ["Tecla F", "La técnica de la familia, a partir de maestría 5 y con su recarga. Agachado + F sigue cambiando de mano."],
    ["Clic derecho con un chakram", "Lo lanza: golpea al ir y al volver."],
  ] as Rows,
  atkBody:
    "Un ataque tiene preparación, impacto y recuperación. Si haces clic justo al final, el siguiente se encadena. Recibir un golpe durante la preparación lo corta, menos en los ataques imparables de las armas pesadas. En área, cada objetivo recibe un 15 % menos que el anterior, con un mínimo del 40 %.",
  targetBody:
    "Los ataques en área no alcanzan a quien no es hostile si no está bajo la mira, ni a tus mascotas, ni a los de tu team, guild o equipo de scoreboard.",

  defTitle: "Defensa",
  defence: [
    ["Mantener clic derecho con un escudo", "Guardia: para todo lo que llega de frente."],
    ["Mantener clic derecho con un arma de Combat a dos manos", "Guardia: para una parte del daño, en el ángulo de su familia."],
    ["Levantar la guardia justo antes del golpe", "Parry: no recibes daño, no gastas stamina y el atacante queda aturdido un segundo."],
    ["Doble toque de A, D o S", "Esquiva hacia ese lado, con unos instantes sin daño."],
    ["Atacar tras un parry o una esquiva perfecta", "Contraataque: imparable y con un 50 % más de daño."],
  ] as Rows,
  defBody:
    "Cada golpe parado gasta stamina, y los pesados gastan el doble o el triple. Sin stamina la guardia se rompe: no se puede bloquear durante 3 segundos. Si no alcanza para un ataque, sale a la mitad de daño. Todo esto está en {defense} y {stamina}.",

  famTitle: "Las 25 familias",
  thFamily: "Familia",
  thHands: "Manos",
  thPlays: "Cómo pelea",
  families: [
    ["Espada corta", "1", "Tres cortes rápidos y un remate ancho."],
    ["Espada larga", "1", "Más alcance; remata de arriba abajo."],
    ["Espadón", "2", "Barre a varios. Su pesado es imparable."],
    ["Daga", "1", "La más corta y rápida. Pega más por la espalda."],
    ["Katana", "2", "El pesado cruza al enemigo y se carga hasta ×2,2."],
    ["Estoque", "1", "Estocadas largas a un solo objetivo."],
    ["Sable", "1", "Combo de cuatro cortes y pesado doble."],
    ["Lanza", "2", "Estocadas con mucho alcance."],
    ["Alabarda", "2", "Corte amplio, estocada y hachazo."],
    ["Guadaña", "2", "Giros de 360° que atraen."],
    ["Hoz", "1", "Engancha y acerca. Su pesado hace sangrar."],
    ["Maza", "1", "Puede ralentizar. Conserva el golpe en caída del juego."],
    ["Martillo de guerra", "2", "Golpes al suelo que levantan. El más lento."],
    ["Hacha de batalla", "1", "Hachazos de frente."],
    ["Guanteletes", "1", "Directos, gancho y golpe ascendente."],
    ["Garras", "1", "Sangrado y ráfaga de tres."],
    ["Bastón", "2", "Aparta a los enemigos y cierra con un molinete."],
    ["Látigo", "1", "6 bloques de alcance y poco daño. Arrastra."],
    ["Escudo ligero", "1", "Empujones y el parry más fácil. Es también el escudo de Minecraft."],
    ["Escudo pesado", "1", "Tarda en subir y gasta poca stamina."],
    ["Chakram", "1", "Cortes rápidos. Se lanza y vuelve."],
    ["Báculo", "2", "Para los catalizadores de RPGRoll-Magic."],
    ["Arco largo", "2", "Se tensa en 1,5 s. Flechas más rápidas y dañinas."],
    ["Arco corto", "2", "Se tensa en 0,6 s. Flechas flojas y seguidas."],
    ["Ballesta pesada", "2", "Más daño, y atraviesa a un enemigo más."],
  ] as Rows3,
  altFamily: "Ficha de la katana en el juego, con sus ataques",
  shotFamily: "La ficha de una familia: pasa el ratón por un icono para ver qué hace.",

  gunTitle: "Las armas",
  gunBody:
    "Hay una de hierro por familia, menos el báculo. Se hacen en la mesa de crafteo y el Arsenal ({menu}) enseña cada receta. La maza pide un núcleo pesado, como la del juego. Estas diez son especiales: se forjan en la mesa de herrería con la de hierro de su familia, que conserva encantamientos, desgaste y nombre.",
  altArsenal: "El arsenal, con las 34 armas",
  shotArsenal: "El arsenal. Un clic en un arma enseña cómo se hace.",
  thWeapon: "Arma",
  thForge: "En la herrería",
  thDoes: "Qué la distingue",
  specials: [
    ["Espada ígnea", "Espada larga + vara de blaze + trozo de netherita", "Quema."],
    ["Katana del viento", "Katana + vara de breeze + trozo de netherita", "Su técnica cruza el campo."],
    ["Guadaña espectral", "Guadaña + lágrima de ghast + trozo de netherita", "Su técnica cura un 30 % del daño que hace."],
    ["Martillo sísmico", "Martillo de guerra + fragmento de eco + trozo de netherita", "Sacude el suelo a su alrededor."],
    ["Lanza glaciar", "Lanza + hielo azul + trozo de netherita", "Congela."],
    ["Dagas sombrías", "Daga + membrana de phantom + trozo de netherita", "Ciegan, hacen sangrar y triplican el daño por la espalda."],
    ["Espadón del vacío", "Espadón + caparazón de shulker + lingote de netherita", "Atrae a todos los que tiene alrededor."],
    ["Maza del guardián", "Maza + corazón del mar + trozo de netherita", "Rompe guardias y no se interrumpe."],
    ["Arco tormentoso", "Arco largo + pararrayos + trozo de netherita", "Carga tres flechas que pueden quemar y congelar."],
    ["Escudo ancestral", "Escudo pesado + tótem de la inmortalidad + trozo de netherita", "Su contraataque es una onda que cura."],
  ] as Rows3,
  otherTitle: "Las armas que ya tienes",
  others: [
    ["Minecraft", "Espadas: espada corta. Hachas: hacha de batalla. Maza: maza. Tridente: lanza. Escudo: escudo ligero. El arco, la ballesta y las lanzas del juego siguen igual."],
    ["RPGRoll-Items", "21 armas de sus packs ya tienen familia. Las demás pelean según su material."],
    ["Otros plugins", "ItemsAdder, Oraxen y Nexo: sus armas pelean según su material."],
  ] as Rows,

  mastTitle: "Maestrías",
  mastBody:
    "Pelear con un arma sube la maestría de su familia, hasta el nivel 30. Cada nivel da un 0,2 % de daño, un 0,5 % menos de stamina en los ataques y un punto para el árbol. El árbol tiene tres ramas (ofensiva, defensa y movilidad), y solo se puede tener el remate de una. Reiniciarlo devuelve los puntos, una vez cada 24 horas. Con todo al máximo no se pasa de un 25 % más de daño.",
  altTree: "Árbol de la katana en el juego",
  shotTree: "El árbol de una familia. Un clic sube un nodo.",
  farmBody:
    "Las granjas no sirven: una misma criatura da como mucho 1,5 veces su vida, las de spawner dan un cuarto, y jugadores, mascotas y maniquíes no dan nada. Los números están en {file}.",

  paceTitle: "Velocidad de ataque y penetración",
  paceBody:
    "La velocidad de ataque del jugador acorta o alarga sus ataques cuerpo a cuerpo, entre la mitad y el doble: cuentan los rasgos del core, Ascension, Prisa, Fatiga minera y {speed} de RPGRoll-Items. {pen} (de Items o Ascension) ignora hasta un 75 % de la armadura. {inspect} enseña los dos valores.",

  createTitle: "Crear un arma",
  createBody:
    "Un arma es un archivo en {weapons}. {readme}, en {combos}, explica todos los campos de los ataques. Después, {reload}. Un archivo mal escrito no se carga y la consola dice qué campo falla.",
  mapBody: "Para que un ítem de RPGRoll-Items pelee con otra familia, basta con nombrarlo:",
  modelBody:
    "{model} es la clave {itemModel} de un paquete de recursos. Los modelos propios van en SackResourcePack como los de cualquier otro ítem.",

  pvpTitle: "PvP y protecciones",
  pvpBody:
    "Cada golpe es un ataque normal de Minecraft, así que un plugin que cancela el daño protege igual. Con WorldGuard está comprobado: los flags {pvp} y {animals} paran combos, técnicas, chakram y flechas. Contra jugadores el daño se multiplica por 0,8 ({file}). En {worlds} de {config} se ponen los mundos donde el combate sigue siendo el de siempre.",
  grimBody: "GrimAC 2.3.74, con su configuración de fábrica, no da avisos por jugar con Combat. Otros anticheat no están probados.",

  cmdTitle: "Comandos",
  cmdBody: "También responde a {es} y {en}, con los subcomandos en español y portugués. Los jugadores solo necesitan el primero.",
  thCommand: "Comando",
  thPermission: "Permiso",
  commands: [
    ["/rpgcombat", "Abre los menús: familias, arsenal, controles y árbol.", "rpgcombat.use"],
    ["/rpgcombat weapons [familia]", "Las familias, o la ficha de una.", "rpgcombat.use"],
    ["/rpgcombat controls", "Todo lo que se puede hacer y con qué teclas.", "rpgcombat.use"],
    ["/rpgcombat mastery [familia]", "El árbol de una familia.", "rpgcombat.use"],
    ["/rpgcombat mastery <familia> set <nivel> [jugador]", "Pone un nivel. Con xp <cantidad>, da experiencia.", "rpgcombat.admin.mastery"],
    ["/rpgcombat give <jugador> <arma> [cantidad]", "Da un arma de Combat.", "rpgcombat.admin.give"],
    ["/rpgcombat inspect", "Qué familia es lo que llevas en la mano y tus bonos.", "rpgcombat.admin.inspect"],
    ["/rpgcombat debug", "Los números de cada golpe tuyo.", "rpgcombat.admin.debug"],
    ["/rpgcombat reload", "Recarga los archivos.", "rpgcombat.admin.reload"],
  ] as Rows3,
  permBody: "{use} lo tienen todos. {admin} reúne los demás y lo tienen los operadores.",

  phBody: "Con PlaceholderAPI. Los que no llevan familia usan la del arma que se tiene en la mano.",
  placeholders: [
    ["%rpgrollcombat_family%", "La familia del arma de la mano."],
    ["%rpgrollcombat_level%", "Su nivel de maestría."],
    ["%rpgrollcombat_xp%", "Su experiencia."],
    ["%rpgrollcombat_points%", "Sus puntos sin gastar."],
    ["%rpgrollcombat_stamina%", "La stamina del jugador."],
    ["%rpgrollcombat_level_<familia>%", "El nivel de una familia concreta. También xp_ y points_."],
  ] as Rows,

  filesTitle: "Archivos",
  thFile: "Archivo",
  files: [
    ["config.yml", "Idioma, mundos sin Combat y menús."],
    ["combat.yml", "Tiempos, interrupciones, velocidad de ataque y daño."],
    ["defense.yml", "Guardia, parry, contraataque y esquiva."],
    ["stamina.yml", "De dónde sale la stamina y cuánto cuesta."],
    ["pvp.yml", "Combate entre jugadores."],
    ["mastery.yml", "Experiencia, niveles y árbol."],
    ["combos/", "Los movimientos de cada familia."],
    ["weapons/", "Qué ítem usa qué familia, y las armas propias."],
    ["mastery/<uuid>.yml", "La maestría de cada jugador. No lo edites con él conectado."],
  ] as Rows,

  apiTitle: "Eventos para otros plugins",
  apiBody: "Están en {pkg} y todos se pueden cancelar.",
  events: [
    ["CombatAttackEvent", "Un jugador empieza un ataque."],
    ["CombatHitEvent", "Un ataque va a golpear a alguien."],
    ["CombatGuardEvent", "Una guardia o un parry para un golpe."],
    ["CombatDodgeEvent", "Un jugador esquiva."],
    ["CombatMasteryEvent", "Un jugador gana experiencia. Se puede cambiar la cantidad."],
  ] as Rows,

  limitsTitle: "Límites conocidos",
  limits: [
    "Sin mods, el cliente solo sabe mover el brazo. No hay animaciones de cuerpo entero.",
    "Solo bloquean los escudos y las armas a dos manos de Combat. Las de RPGRoll-Items y las de Minecraft bloquean con un escudo en la otra mano.",
    "El indicador de ataque del cliente sigue enseñando la recarga de Minecraft, que Combat no usa.",
    "Filo arrasador no hace nada con un arma de Combat: su barrido se sustituye.",
    "El dragón del End se golpea como en Minecraft.",
    "En Bedrock (Geyser) no está adaptado ni probado.",
  ],

  troubleTitle: "Problemas frecuentes",
  thSymptom: "Qué pasa",
  thLook: "Qué mirar",
  troubles: [
    ["Las armas se ven como un cubo morado y negro", "El jugador rechazó el paquete de recursos, o falta /srp publish tras instalar Combat."],
    ["Las armas se ven como una espada normal", "SackResourcePack no está instalado."],
    ["La tecla F ya no cambia de mano", "Hace la técnica del arma. Agachado + F cambia de mano."],
    ["El combo se corta siempre en el mismo golpe", "Ese paso pide más maestría: en la ficha sale con un candado. O no queda stamina."],
    ["Un arma de otro plugin pelea como espada corta", "Pelea según su material. Dale otra familia con un archivo en weapons/."],
    ["En un mundo no hay combos", "Mira disabled-worlds en config.yml."],
  ] as Rows,
};

type Copy = typeof es;

const en: Copy = {
  title: "Combat (RPGRoll-Combat)",
  intro:
    "Every kind of weapon fights its own way: combos, charged attacks, techniques, guard, parry and dodge, with 25 families and 34 weapons of its own. The server works everything out, so players join with their usual client, no mods. Timings, damage and recipes are set in YAML.",
  altWeapons: "Combat's weapons hanging on an armoury wall",
  shotWeapons: "The 34 weapons Combat brings, with the resource pack.",

  reqTitle: "Requirements",
  reqBody: "Paper 26.1.1 or later, Java 25 and {lib} or later (free). Nothing else is required, not even the core: the plugins below add things.",
  thPlugin: "Plugin",
  thGives: "What it adds",
  plugins: [
    ["SackResourcePack", "The weapon models and the drawn menus. Without it, each weapon looks like its material and the menus are plain chests."],
    ["RPGRoll-Items", "Its weapons fight with their family, their damage counts on every hit, and the attack_speed and armor_penetration stats work (since Items 1.1.15)."],
    ["RPGRoll-Extras", "Attacks, guard and dodge spend its stamina. Without Extras, Combat uses its own on the action bar."],
    ["RPGRoll-Effects", "The effects hits leave behind, such as bleeding."],
    ["RPGRoll-Guilds", "You do not hit people in your team or guild."],
    ["RPGRoll-Magic", "The Ember Staff fights as an arcane staff and keeps its spells, and the arcane staff technique casts one."],
    ["PlaceholderAPI", "The mastery and stamina placeholders."],
  ],
  packTitle: "The models need players to accept the pack",
  packBody:
    "Players who decline the resource pack see Combat's weapons as a purple and black cube. To let nobody in without it, set {key} in {file} and restart. After installing or updating Combat, run {publish}.",

  installTitle: "Installation",
  i1: "Copy the jar into {dir}, next to RPGRoll-Lib, and start the server.",
  i2: "Open {file}, paste your key in place of {placeholder} and restart. Without a valid key the plugin turns itself off and the console says why.",
  i3: "If you use SackResourcePack, run {publish}.",
  firstBody:
    "From then on, Minecraft's swords, axes, maces, tridents and shields already fight with their family. To try one of Combat's weapons: {give}. Players see everything they can do in {menu}.",

  atkTitle: "Attacks",
  thHow: "How",
  thWhat: "What happens",
  attacks: [
    ["Left click, several times", "The family's combo, hit by hit."],
    ["Sneak + click", "Heavy attack. The longer you sneak, the more damage, up to its cap."],
    ["Sprint + click", "Running attack."],
    ["Jump + click", "Jump attack."],
    ["Falling more than 1.5 blocks + click", "Plunging attack."],
    ["A weapon of the same family in each hand", "Dual combo, with daggers and battle axes."],
    ["F key", "The family's technique, from mastery 5 and with a cooldown. Sneak + F still swaps hands."],
    ["Right click with a chakram", "Throws it: it hits on the way out and on the way back."],
  ],
  atkBody:
    "An attack has a wind-up, an impact and a recovery. Click right at the end and the next one chains. Taking a hit during the wind-up cancels it, except in the unstoppable attacks of heavy weapons. In area attacks each target takes 15% less than the previous one, never below 40%.",
  targetBody:
    "Area attacks do not reach anything that is not hostile unless you are aiming at it, nor your pets, nor people in your team, guild or scoreboard team.",

  defTitle: "Defence",
  defence: [
    ["Hold right click with a shield", "Guard: stops everything coming from the front."],
    ["Hold right click with a two-handed Combat weapon", "Guard: stops part of the damage, within its family's angle."],
    ["Raise your guard right before the hit", "Parry: no damage, no stamina spent, and the attacker is staggered for one second."],
    ["Double tap A, D or S", "Dodge to that side, with a brief moment without damage."],
    ["Attack after a parry or a perfect dodge", "Counterattack: unstoppable, with 50% more damage."],
  ],
  defBody:
    "Each hit you stop costs stamina, and heavy ones cost two or three times as much. Out of stamina, the guard breaks: no blocking for 3 seconds. If you cannot pay for an attack, it deals half damage. All of this is in {defense} and {stamina}.",

  famTitle: "The 25 families",
  thFamily: "Family",
  thHands: "Hands",
  thPlays: "How it fights",
  families: [
    ["Short sword", "1", "Three quick cuts and a wide finisher."],
    ["Longsword", "1", "More reach; finishes with an overhead cut."],
    ["Greatsword", "2", "Sweeps through several enemies. Its heavy attack is unstoppable."],
    ["Dagger", "1", "The shortest and fastest. Hits harder from behind."],
    ["Katana", "2", "The heavy attack dashes through the enemy and charges up to ×2.2."],
    ["Rapier", "1", "Long thrusts at a single target."],
    ["Saber", "1", "Four-cut combo and a double heavy attack."],
    ["Spear", "2", "Thrusts with a lot of reach."],
    ["Halberd", "2", "Wide cut, thrust and chop."],
    ["Scythe", "2", "360° spins that pull enemies in."],
    ["Sickle", "1", "Hooks and pulls. Its heavy attack causes bleeding."],
    ["Mace", "1", "Can slow enemies. Keeps the game's falling smash."],
    ["Warhammer", "2", "Ground slams that launch enemies. The slowest."],
    ["Battle axe", "1", "Straight chops."],
    ["Gauntlets", "1", "Jabs, a hook and an uppercut."],
    ["Claws", "1", "Bleeding and a flurry of three."],
    ["Quarterstaff", "2", "Pushes enemies away and ends with a full spin."],
    ["Whip", "1", "6 blocks of reach and little damage. Drags enemies."],
    ["Light shield", "1", "Shoves and the easiest parry. Minecraft's shield is one too."],
    ["Heavy shield", "1", "Slow to raise and cheap on stamina."],
    ["Chakram", "1", "Quick cuts. You throw it and it comes back."],
    ["Arcane staff", "2", "For RPGRoll-Magic catalysts."],
    ["Longbow", "2", "Draws in 1.5 s. Faster, harder arrows."],
    ["Shortbow", "2", "Draws in 0.6 s. Weaker arrows, one after another."],
    ["Heavy crossbow", "2", "More damage, and pierces one more enemy."],
  ],
  altFamily: "The katana's page in game, with its attacks",
  shotFamily: "A family's page: hover an icon to see what it does.",

  gunTitle: "The weapons",
  gunBody:
    "There is an iron one per family, except the arcane staff. They are made at the crafting table, and the Arsenal ({menu}) shows each recipe. The mace needs a heavy core, like the game's. These ten are special: forge them at the smithing table from their family's iron one, which keeps enchantments, wear and name.",
  altArsenal: "The arsenal, with all 34 weapons",
  shotArsenal: "The arsenal. Click a weapon to see how it is made.",
  thWeapon: "Weapon",
  thForge: "At the smithing table",
  thDoes: "What sets it apart",
  specials: [
    ["Igneous sword", "Longsword + blaze rod + netherite scrap", "Burns."],
    ["Wind katana", "Katana + breeze rod + netherite scrap", "Its technique crosses the field."],
    ["Spectral scythe", "Scythe + ghast tear + netherite scrap", "Its technique heals 30% of the damage it deals."],
    ["Seismic hammer", "Warhammer + echo shard + netherite scrap", "Shakes the ground around it."],
    ["Glacial spear", "Spear + blue ice + netherite scrap", "Freezes."],
    ["Shadow daggers", "Dagger + phantom membrane + netherite scrap", "Blind, cause bleeding and deal triple damage from behind."],
    ["Void greatsword", "Greatsword + shulker shell + netherite ingot", "Pulls in everything around you."],
    ["Guardian mace", "Mace + heart of the sea + netherite scrap", "Breaks guards and cannot be interrupted."],
    ["Storm bow", "Longbow + lightning rod + netherite scrap", "Loads three arrows that can burn and freeze."],
    ["Ancestral shield", "Heavy shield + totem of undying + netherite scrap", "Its counterattack is a wave that heals you."],
  ],
  otherTitle: "The weapons you already have",
  others: [
    ["Minecraft", "Swords: short sword. Axes: battle axe. Mace: mace. Trident: spear. Shield: light shield. The game's bow, crossbow and spears stay the same."],
    ["RPGRoll-Items", "21 weapons from its packs already have a family. The rest fight according to their material."],
    ["Other plugins", "ItemsAdder, Oraxen and Nexo: their weapons fight according to their material."],
  ],

  mastTitle: "Mastery",
  mastBody:
    "Fighting with a weapon raises its family's mastery, up to level 30. Each level gives 0.2% damage, 0.5% less stamina on attacks and one point for the tree. The tree has three branches (offence, defence and mobility), and you can only hold one branch's capstone. Resetting refunds the points, once every 24 hours. With everything maxed out you never go past 25% more damage.",
  altTree: "The katana's tree in game",
  shotTree: "A family's tree. One click buys a node.",
  farmBody:
    "Farms do not pay: one creature gives at most 1.5 times its health, spawner ones give a quarter, and players, pets and dummies give nothing. The numbers are in {file}.",

  paceTitle: "Attack speed and penetration",
  paceBody:
    "The player's attack speed shortens or lengthens melee attacks, between half and double: core traits, Ascension, Haste, Mining Fatigue and {speed} from RPGRoll-Items all count. {pen} (from Items or Ascension) ignores up to 75% of armour. {inspect} shows both values.",

  createTitle: "Create a weapon",
  createBody:
    "A weapon is a file in {weapons}. {readme}, in {combos}, explains every attack field (in Spanish). Then, {reload}. A badly written file does not load and the console says which field is wrong.",
  mapBody: "To make an RPGRoll-Items item fight with another family, just name it:",
  modelBody:
    "{model} is the {itemModel} key of a resource pack. Your own models go in SackResourcePack like those of any other item.",

  pvpTitle: "PvP and protections",
  pvpBody:
    "Every hit is a normal Minecraft attack, so a plugin that cancels damage protects just the same. WorldGuard is tested: the {pvp} and {animals} flags stop combos, techniques, chakrams and arrows. Damage against players is multiplied by 0.8 ({file}). List the worlds where combat stays as it always was in {worlds}, in {config}.",
  grimBody: "GrimAC 2.3.74, with its default settings, raises no alerts for playing with Combat. Other anticheats are not tested.",

  cmdTitle: "Commands",
  cmdBody: "It also answers to {es} and {en}, with subcommands in Spanish and Portuguese. Players only need the first one.",
  thCommand: "Command",
  thPermission: "Permission",
  commands: [
    ["/rpgcombat", "Opens the menus: families, arsenal, controls and tree.", "rpgcombat.use"],
    ["/rpgcombat weapons [family]", "The families, or one family's page.", "rpgcombat.use"],
    ["/rpgcombat controls", "Everything you can do and with which keys.", "rpgcombat.use"],
    ["/rpgcombat mastery [family]", "A family's tree.", "rpgcombat.use"],
    ["/rpgcombat mastery <family> set <level> [player]", "Sets a level. With xp <amount>, gives experience.", "rpgcombat.admin.mastery"],
    ["/rpgcombat give <player> <weapon> [amount]", "Gives a Combat weapon.", "rpgcombat.admin.give"],
    ["/rpgcombat inspect", "Which family you are holding, and your bonuses.", "rpgcombat.admin.inspect"],
    ["/rpgcombat debug", "The numbers of each of your hits.", "rpgcombat.admin.debug"],
    ["/rpgcombat reload", "Reloads the files.", "rpgcombat.admin.reload"],
  ],
  permBody: "Everyone has {use}. {admin} groups the rest and operators have it.",

  phBody: "With PlaceholderAPI. Those without a family use the one of the weapon in hand.",
  placeholders: [
    ["%rpgrollcombat_family%", "The family of the weapon in hand."],
    ["%rpgrollcombat_level%", "Its mastery level."],
    ["%rpgrollcombat_xp%", "Its experience."],
    ["%rpgrollcombat_points%", "Its unspent points."],
    ["%rpgrollcombat_stamina%", "The player's stamina."],
    ["%rpgrollcombat_level_<familia>%", "The level of one given family, by its id. Also xp_ and points_."],
  ],

  filesTitle: "Files",
  thFile: "File",
  files: [
    ["config.yml", "Language, worlds without Combat and menus."],
    ["combat.yml", "Timings, interruptions, attack speed and damage."],
    ["defense.yml", "Guard, parry, counterattack and dodge."],
    ["stamina.yml", "Where stamina comes from and what it costs."],
    ["pvp.yml", "Fighting between players."],
    ["mastery.yml", "Experience, levels and tree."],
    ["combos/", "Each family's moves."],
    ["weapons/", "Which item uses which family, and Combat's own weapons."],
    ["mastery/<uuid>.yml", "Each player's mastery. Do not edit it while they are online."],
  ],

  apiTitle: "Events for other plugins",
  apiBody: "They live in {pkg} and all of them can be cancelled.",
  events: [
    ["CombatAttackEvent", "A player starts an attack."],
    ["CombatHitEvent", "An attack is about to hit someone."],
    ["CombatGuardEvent", "A guard or a parry stops a hit."],
    ["CombatDodgeEvent", "A player dodges."],
    ["CombatMasteryEvent", "A player earns experience. The amount can be changed."],
  ],

  limitsTitle: "Known limits",
  limits: [
    "Without mods, the client can only move the arm. There are no full-body animations.",
    "Only shields and Combat's two-handed weapons can block. RPGRoll-Items and Minecraft weapons block with a shield in the other hand.",
    "The client's attack indicator still shows Minecraft's cooldown, which Combat does not use.",
    "Sweeping Edge does nothing on a weapon that fights with Combat: its sweep is replaced.",
    "The Ender Dragon is hit as in Minecraft.",
    "It is neither adapted to nor tested on Bedrock (Geyser).",
  ],

  troubleTitle: "Common problems",
  thSymptom: "What happens",
  thLook: "What to check",
  troubles: [
    ["Weapons show as a purple and black cube", "The player declined the resource pack, or /srp publish was not run after installing Combat."],
    ["Weapons look like a plain sword", "SackResourcePack is not installed."],
    ["The F key no longer swaps hands", "It does the weapon's technique. Sneak + F swaps hands."],
    ["The combo always stops at the same hit", "That step needs more mastery: the family's page shows it with a lock. Or you are out of stamina."],
    ["Another plugin's weapon fights as a short sword", "It fights according to its material. Give it another family with a file in weapons/."],
    ["There are no combos in one world", "Check disabled-worlds in config.yml."],
  ],
};

const pt: Copy = {
  title: "Combate (RPGRoll-Combat)",
  intro:
    "Cada tipo de arma luta do seu jeito: combos, ataques carregados, técnicas, guarda, aparo e esquiva, com 25 famílias e 34 armas próprias. O servidor calcula tudo, então o jogador entra com o cliente de sempre, sem mods. Tempos, dano e receitas se mudam em YAML.",
  altWeapons: "As armas do Combat penduradas na parede de um arsenal",
  shotWeapons: "As 34 armas que o Combat traz, com o pacote de recursos.",

  reqTitle: "Requisitos",
  reqBody: "Paper 26.1.1 ou posterior, Java 25 e {lib} ou posterior (grátis). Nada mais é obrigatório, nem o core: o que segue acrescenta coisas.",
  thPlugin: "Plugin",
  thGives: "O que acrescenta",
  plugins: [
    ["SackResourcePack", "Os modelos das armas e os menus desenhados. Sem ele, cada arma aparece como o seu material e os menus são baús normais."],
    ["RPGRoll-Items", "As armas dele lutam com a sua família, o dano delas conta em cada golpe, e os stats attack_speed e armor_penetration funcionam (desde o Items 1.1.15)."],
    ["RPGRoll-Extras", "Os ataques, a guarda e a esquiva gastam a stamina dele. Sem o Extras, o Combat usa uma própria na barra de ação."],
    ["RPGRoll-Effects", "Os estados que os golpes deixam, como o sangramento."],
    ["RPGRoll-Guilds", "Você não acerta quem é do seu team nem da sua guild."],
    ["RPGRoll-Magic", "O Cajado de Brasas luta como cajado sem perder os feitiços, e a técnica do cajado lança um."],
    ["PlaceholderAPI", "Os placeholders de maestria e stamina."],
  ],
  packTitle: "Os modelos precisam que o jogador aceite o pacote",
  packBody:
    "Quem recusa o pacote de recursos vê as armas do Combat como um cubo roxo e preto. Para ninguém entrar sem ele, ponha {key} em {file} e reinicie. Depois de instalar ou atualizar o Combat, use {publish}.",

  installTitle: "Instalação",
  i1: "Copie o jar para {dir}, junto do RPGRoll-Lib, e ligue o servidor.",
  i2: "Abra {file}, cole a sua chave no lugar de {placeholder} e reinicie. Sem uma chave válida o plugin se desativa e o console diz por quê.",
  i3: "Se você usa o SackResourcePack, execute {publish}.",
  firstBody:
    "Com isso, as espadas, machados, maças, tridentes e escudos do Minecraft já lutam com a sua família. Para testar uma arma própria: {give}. Os jogadores veem tudo o que podem fazer em {menu}.",

  atkTitle: "Ataques",
  thHow: "Como se faz",
  thWhat: "O que acontece",
  attacks: [
    ["Clique esquerdo, várias vezes", "O combo da família, golpe a golpe."],
    ["Agachado + clique", "Ataque pesado. Quanto mais tempo agachado, mais dano, até o limite."],
    ["Correndo + clique", "Ataque em corrida."],
    ["Pulando + clique", "Ataque de salto."],
    ["Caindo mais de 1,5 bloco + clique", "Ataque descendente."],
    ["Uma arma da mesma família em cada mão", "Combo duplo, com adagas e com machados de batalha."],
    ["Tecla F", "A técnica da família, a partir da maestria 5 e com recarga. Agachado + F continua trocando de mão."],
    ["Clique direito com um chakram", "Arremessa: acerta na ida e na volta."],
  ],
  atkBody:
    "Um ataque tem preparação, impacto e recuperação. Se você clica bem no final, o seguinte se encadeia. Receber um golpe durante a preparação corta o ataque, menos nos ataques imparáveis das armas pesadas. Em área, cada alvo recebe 15 % menos que o anterior, com um mínimo de 40 %.",
  targetBody:
    "Os ataques em área não alcançam quem não é hostil se não estiver na mira, nem os seus mascotes, nem quem é do seu team, guild ou equipe de scoreboard.",

  defTitle: "Defesa",
  defence: [
    ["Segurar o clique direito com um escudo", "Guarda: para tudo o que vem de frente."],
    ["Segurar o clique direito com uma arma do Combat de duas mãos", "Guarda: para uma parte do dano, no ângulo da sua família."],
    ["Levantar a guarda logo antes do golpe", "Aparo: você não recebe dano, não gasta stamina e quem ataca fica atordoado um segundo."],
    ["Toque duplo em A, D ou S", "Esquiva para esse lado, com uns instantes sem dano."],
    ["Atacar depois de um aparo ou de uma esquiva perfeita", "Contra-ataque: imparável e com 50 % mais dano."],
  ],
  defBody:
    "Cada golpe parado gasta stamina, e os pesados gastam o dobro ou o triplo. Sem stamina a guarda se quebra: não dá para bloquear por 3 segundos. Se não há stamina para um ataque, ele sai com metade do dano. Tudo isso está em {defense} e {stamina}.",

  famTitle: "As 25 famílias",
  thFamily: "Família",
  thHands: "Mãos",
  thPlays: "Como luta",
  families: [
    ["Espada curta", "1", "Três cortes rápidos e um remate largo."],
    ["Espada longa", "1", "Mais alcance; remata de cima para baixo."],
    ["Montante", "2", "Varre vários. O pesado é imparável."],
    ["Adaga", "1", "A mais curta e rápida. Bate mais pelas costas."],
    ["Katana", "2", "O pesado atravessa o inimigo e se carrega até ×2,2."],
    ["Florete", "1", "Estocadas longas em um só alvo."],
    ["Sabre", "1", "Combo de quatro cortes e pesado duplo."],
    ["Lança", "2", "Estocadas com muito alcance."],
    ["Alabarda", "2", "Corte amplo, estocada e machadada."],
    ["Foice longa", "2", "Giros de 360° que atraem."],
    ["Foice", "1", "Engancha e puxa. O pesado faz sangrar."],
    ["Maça", "1", "Pode deixar lento. Conserva o golpe em queda do jogo."],
    ["Martelo de guerra", "2", "Golpes no chão que levantam. O mais lento."],
    ["Machado de batalha", "1", "Machadadas de frente."],
    ["Manoplas", "1", "Diretos, gancho e golpe ascendente."],
    ["Garras", "1", "Sangramento e rajada de três."],
    ["Bastão", "2", "Afasta os inimigos e termina com um giro."],
    ["Chicote", "1", "6 blocos de alcance e pouco dano. Arrasta."],
    ["Escudo leve", "1", "Empurrões e o aparo mais fácil. É também o escudo do Minecraft."],
    ["Escudo pesado", "1", "Demora a subir e gasta pouca stamina."],
    ["Chakram", "1", "Cortes rápidos. Você arremessa e ele volta."],
    ["Cajado", "2", "Para os catalisadores do RPGRoll-Magic."],
    ["Arco longo", "2", "Puxa em 1,5 s. Flechas mais rápidas e fortes."],
    ["Arco curto", "2", "Puxa em 0,6 s. Flechas fracas e seguidas."],
    ["Besta pesada", "2", "Mais dano, e atravessa um inimigo a mais."],
  ],
  altFamily: "Ficha da katana no jogo, com os seus ataques",
  shotFamily: "A ficha de uma família: passe o mouse por um ícone para ver o que faz.",

  gunTitle: "As armas",
  gunBody:
    "Há uma de ferro por família, menos o cajado. São feitas na bancada de trabalho e o Arsenal ({menu}) mostra cada receita. A maça pede um núcleo pesado, como a do jogo. Estas dez são especiais: se forjam na mesa de ferraria com a de ferro da sua família, que conserva encantamentos, desgaste e nome.",
  altArsenal: "O arsenal, com as 34 armas",
  shotArsenal: "O arsenal. Um clique em uma arma mostra como se faz.",
  thWeapon: "Arma",
  thForge: "Na mesa de ferraria",
  thDoes: "O que a distingue",
  specials: [
    ["Espada ígnea", "Espada longa + vara de blaze + fragmento de netherita", "Queima."],
    ["Katana do vento", "Katana + vara de breeze + fragmento de netherita", "A técnica dela cruza o campo."],
    ["Foice espectral", "Foice longa + lágrima de ghast + fragmento de netherita", "A técnica dela cura 30 % do dano que faz."],
    ["Martelo sísmico", "Martelo de guerra + fragmento de eco + fragmento de netherita", "Sacode o chão ao redor."],
    ["Lança glacial", "Lança + gelo azul + fragmento de netherita", "Congela."],
    ["Adagas sombrias", "Adaga + membrana de phantom + fragmento de netherita", "Cegam, fazem sangrar e triplicam o dano pelas costas."],
    ["Espadão do vazio", "Montante + casco de shulker + barra de netherita", "Atrai todos os que estão ao redor."],
    ["Maça do guardião", "Maça + coração do mar + fragmento de netherita", "Quebra guardas e não se interrompe."],
    ["Arco tempestuoso", "Arco longo + para-raios + fragmento de netherita", "Carrega três flechas que podem queimar e congelar."],
    ["Escudo ancestral", "Escudo pesado + totem da imortalidade + fragmento de netherita", "O contra-ataque dele é uma onda que cura."],
  ],
  otherTitle: "As armas que você já tem",
  others: [
    ["Minecraft", "Espadas: espada curta. Machados: machado de batalha. Maça: maça. Tridente: lança. Escudo: escudo leve. O arco, a besta e as lanças do jogo continuam iguais."],
    ["RPGRoll-Items", "21 armas dos packs dele já têm família. As demais lutam conforme o material."],
    ["Outros plugins", "ItemsAdder, Oraxen e Nexo: as armas deles lutam conforme o material."],
  ],

  mastTitle: "Maestrias",
  mastBody:
    "Lutar com uma arma sobe a maestria da sua família, até o nível 30. Cada nível dá 0,2 % de dano, 0,5 % menos stamina nos ataques e um ponto para a árvore. A árvore tem três ramos (ofensiva, defesa e mobilidade), e só se pode ter o remate de um. Reiniciar devolve os pontos, uma vez a cada 24 horas. Com tudo no máximo não se passa de 25 % mais dano.",
  altTree: "Árvore da katana no jogo",
  shotTree: "A árvore de uma família. Um clique sobe um nó.",
  farmBody:
    "As fazendas não compensam: uma mesma criatura dá no máximo 1,5 vez a sua vida, as de spawner dão um quarto, e jogadores, mascotes e bonecos não dão nada. Os números estão em {file}.",

  paceTitle: "Velocidade de ataque e penetração",
  paceBody:
    "A velocidade de ataque do jogador encurta ou alonga os ataques corpo a corpo, entre a metade e o dobro: contam os traços do core, Ascension, Pressa, Fadiga de mineração e {speed} do RPGRoll-Items. {pen} (do Items ou do Ascension) ignora até 75 % da armadura. {inspect} mostra os dois valores.",

  createTitle: "Criar uma arma",
  createBody:
    "Uma arma é um arquivo em {weapons}. {readme}, em {combos}, explica todos os campos dos ataques (em espanhol). Depois, {reload}. Um arquivo mal escrito não carrega e o console diz qual campo falha.",
  mapBody: "Para que um item do RPGRoll-Items lute com outra família, basta citá-lo:",
  modelBody:
    "{model} é a chave {itemModel} de um pacote de recursos. Os modelos próprios vão no SackResourcePack como os de qualquer outro item.",

  pvpTitle: "PvP e proteções",
  pvpBody:
    "Cada golpe é um ataque normal do Minecraft, então um plugin que cancela o dano protege do mesmo jeito. Com o WorldGuard está comprovado: os flags {pvp} e {animals} param combos, técnicas, chakram e flechas. Contra jogadores o dano se multiplica por 0,8 ({file}). Em {worlds} de {config} vão os mundos onde o combate continua o de sempre.",
  grimBody: "O GrimAC 2.3.74, com a configuração de fábrica, não dá avisos por jogar com o Combat. Outros anticheats não foram testados.",

  cmdTitle: "Comandos",
  cmdBody: "Também responde a {es} e {en}, com os subcomandos em espanhol e português. Os jogadores só precisam do primeiro.",
  thCommand: "Comando",
  thPermission: "Permissão",
  commands: [
    ["/rpgcombat", "Abre os menus: famílias, arsenal, controles e árvore.", "rpgcombat.use"],
    ["/rpgcombat weapons [família]", "As famílias, ou a ficha de uma.", "rpgcombat.use"],
    ["/rpgcombat controls", "Tudo o que se pode fazer e com quais teclas.", "rpgcombat.use"],
    ["/rpgcombat mastery [família]", "A árvore de uma família.", "rpgcombat.use"],
    ["/rpgcombat mastery <família> set <nível> [jogador]", "Põe um nível. Com xp <quantidade>, dá experiência.", "rpgcombat.admin.mastery"],
    ["/rpgcombat give <jogador> <arma> [quantidade]", "Dá uma arma do Combat.", "rpgcombat.admin.give"],
    ["/rpgcombat inspect", "De qual família é o que você tem na mão e os seus bônus.", "rpgcombat.admin.inspect"],
    ["/rpgcombat debug", "Os números de cada golpe seu.", "rpgcombat.admin.debug"],
    ["/rpgcombat reload", "Recarrega os arquivos.", "rpgcombat.admin.reload"],
  ],
  permBody: "Todos têm {use}. {admin} reúne os demais e os operadores têm.",

  phBody: "Com o PlaceholderAPI. Os que não levam família usam a da arma que está na mão.",
  placeholders: [
    ["%rpgrollcombat_family%", "A família da arma na mão."],
    ["%rpgrollcombat_level%", "O nível de maestria dela."],
    ["%rpgrollcombat_xp%", "A experiência dela."],
    ["%rpgrollcombat_points%", "Os pontos sem gastar."],
    ["%rpgrollcombat_stamina%", "A stamina do jogador."],
    ["%rpgrollcombat_level_<familia>%", "O nível de uma família específica, pelo id. Também xp_ e points_."],
  ],

  filesTitle: "Arquivos",
  thFile: "Arquivo",
  files: [
    ["config.yml", "Idioma, mundos sem Combat e menus."],
    ["combat.yml", "Tempos, interrupções, velocidade de ataque e dano."],
    ["defense.yml", "Guarda, aparo, contra-ataque e esquiva."],
    ["stamina.yml", "De onde sai a stamina e quanto custa."],
    ["pvp.yml", "Combate entre jogadores."],
    ["mastery.yml", "Experiência, níveis e árvore."],
    ["combos/", "Os movimentos de cada família."],
    ["weapons/", "Qual item usa qual família, e as armas próprias."],
    ["mastery/<uuid>.yml", "A maestria de cada jogador. Não edite com ele conectado."],
  ],

  apiTitle: "Eventos para outros plugins",
  apiBody: "Estão em {pkg} e todos podem ser cancelados.",
  events: [
    ["CombatAttackEvent", "Um jogador começa um ataque."],
    ["CombatHitEvent", "Um ataque vai acertar alguém."],
    ["CombatGuardEvent", "Uma guarda ou um aparo para um golpe."],
    ["CombatDodgeEvent", "Um jogador esquiva."],
    ["CombatMasteryEvent", "Um jogador ganha experiência. Dá para mudar a quantidade."],
  ],

  limitsTitle: "Limites conhecidos",
  limits: [
    "Sem mods, o cliente só sabe mover o braço. Não há animações de corpo inteiro.",
    "Só bloqueiam os escudos e as armas de duas mãos do Combat. As do RPGRoll-Items e as do Minecraft bloqueiam com um escudo na outra mão.",
    "O indicador de ataque do cliente continua mostrando a recarga do Minecraft, que o Combat não usa.",
    "Alcance não faz nada em uma arma que luta com o Combat: a varredura dela é substituída.",
    "O Dragão Ender se acerta como no Minecraft.",
    "No Bedrock (Geyser) não está adaptado nem testado.",
  ],

  troubleTitle: "Problemas frequentes",
  thSymptom: "O que acontece",
  thLook: "O que olhar",
  troubles: [
    ["As armas aparecem como um cubo roxo e preto", "O jogador recusou o pacote de recursos, ou faltou /srp publish depois de instalar o Combat."],
    ["As armas aparecem como uma espada normal", "O SackResourcePack não está instalado."],
    ["A tecla F já não troca de mão", "Faz a técnica da arma. Agachado + F troca de mão."],
    ["O combo para sempre no mesmo golpe", "Esse passo pede mais maestria: na ficha aparece com um cadeado. Ou acabou a stamina."],
    ["Uma arma de outro plugin luta como espada curta", "Luta conforme o material. Dê outra família com um arquivo em weapons/."],
    ["Em um mundo não há combos", "Olhe disabled-worlds em config.yml."],
  ],
};

export const COMBAT_COPY: Record<Locale, Copy> = { es, en, pt };
