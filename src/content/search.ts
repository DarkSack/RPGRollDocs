import { nav } from "./nav";

export interface SearchEntry {
  /** Slug de página (matchea con el router de hash). */
  slug: string;
  /** Título de la página, tal como aparece en la sidebar. */
  pageTitle: string;
  /** Id de la sección dentro de la página (SectionHeading), si esta entrada es una sub-sección. */
  heading?: string;
  /** Texto visible del heading, si aplica. */
  headingLabel?: string;
}

/**
 * Índice de búsqueda estático: una entrada por página (title) y una entrada por
 * cada SectionHeading dentro de esa página. Se genera a mano a partir de los
 * `id`s reales usados en cada página bajo src/pages — si agregas una
 * SectionHeading nueva, agregá su entrada acá para que sea buscable.
 */
export const searchIndex: SearchEntry[] = [
  ...nav.flatMap((section) => section.items.map((item) => ({ slug: item.slug, pageTitle: item.label }))),

  // Novedades 1.1.9
  h("extras", "Menú de admin de necesidades", "v119-menu-necesidades"),
  h("extras", "Ordenar cofres e inventario (/ordenar, varita)", "v119-ordenar"),
  h("extras", "Elevadores y Reforzador", "v119-elevadores"),
  h("encantamientos", "Súper encantador por lista", "v119-super-encantador"),
  h("encantamientos", "Infusor", "v119-infusor"),
  h("mobs", "Rarezas, barra de vida y bestiario", "v119-rarezas"),
  h("economy", "Tope diario de venta", "v119-tope-diario"),
  h("economy", "Menús con fondo dibujado", "v119-menus-economia"),
  h("machines", "Cantera y marco de spawners", "v119-cantera"),
  h("recipes", "Catálogo por tipos", "v119-categorias"),
  h("quests", "/quest continuar", "v119-continuar"),
  h("guilds", "Placeholders nuevos (rangos y tesorería)", "v119-placeholders"),
  h("furniture", "Apagar las recetas del carpintero", "v119-crafting"),
  h("configuracion", "Menús con fondo dibujado", "v119-menus-dibujados"),
  h("configuracion", "Daño recibido", "v119-dano-recibido"),
  h("pass", "Menús con fondo dibujado", "v119-menus-pase"),
  h("chat", "Aviso de cercanía", "v119-cercania"),
  h("tab", "Sidebar", "v119-sidebar"),
  h("disasters", "Chunks descargados", "v119-chunks"),

  // Arquitectura
  h("arquitectura", "Los módulos del núcleo", "modulos"),
  h("arquitectura", "Grafo de dependencias", "grafo"),
  h("arquitectura", "Estructura de paquetes (dentro de core)", "paquetes"),
  h("arquitectura", "Arranque (Bootstrap)", "bootstrap"),
  h("arquitectura", "Empaquetado (Shadow)", "empaquetado"),
  h("arquitectura", "Módulos de addon (ej. npcs)", "addons"),
  h("arquitectura", "RPGRoll-Lib: la librería compartida", "rpgroll-lib"),
  h("arquitectura", "Colores y formato de texto — ComponentUtils", "componentutils"),
  h("arquitectura", "Tab-completion — TabCompleteUtil", "tabcompleteutil"),
  h("arquitectura", "GUIs: volver al navegador anterior", "gui-back-navigation"),

  // Primeros pasos
  h("primeros-pasos", "Confirmá los requisitos", "requisitos"),
  h("primeros-pasos", "Instalá el núcleo", "instalacion"),
  h("primeros-pasos", "Arrancá el servidor y verificá", "primer-arranque"),
  h("primeros-pasos", "Ajustá la configuración", "configuracion"),
  h("primeros-pasos", "Creá tu primer personaje", "primer-personaje"),
  h("primeros-pasos", "Próximos pasos", "siguientes-pasos"),

  // Requisitos
  h("requisitos", "Núcleo", "core"),
  h("requisitos", "Plataforma", "plataforma"),
  h("requisitos", "Qué se instala", "instalacion"),
  h("requisitos", "Dependencias duras de terceros", "dependencias-duras"),
  h("requisitos", "Persistencia", "persistencia"),

  // Integraciones
  h("integraciones", "PlaceholderAPI", "placeholderapi"),
  h("integraciones", "Vault", "vault"),
  h("integraciones", "ProtocolLib", "protocollib"),
  h("integraciones", "WorldEdit / FastAsyncWorldEdit", "worldedit"),
  h("integraciones", "DecentHolograms", "decentholograms"),
  h("integraciones", "Lo que NO integra", "no-integrado"),
  h("integraciones", "Grafo de dependencias entre addons", "grafo"),

  // Placeholders
  h("placeholders", "Buscar", "buscar"),

  // Troubleshooting
  h("troubleshooting", "Diagnóstico por síntoma", "sintomas"),
  h("troubleshooting", "Comportamientos documentados", "comportamientos"),

  // Comandos
  h("comandos", "Comandos de jugador", "jugador"),
  h("comandos", "Comandos de administrador", "admin"),
  h("comandos", "Comandos en tu idioma (español, inglés y portugués)", "idioma"),
  h("comandos", "Atajos: /dar, /invocar y /abrir", "atajos"),

  // Base de datos
  h("base-de-datos", "Sistema de migraciones", "migraciones"),
  h("base-de-datos", "Esquema actual (tablas principales)", "esquema"),
  h("base-de-datos", "Configuración de conexión", "conexion"),

  // Crates
  h("crates", "Requisitos", "requisitos"),
  h("crates", "Tipo de crate vs. ubicación física", "modelo"),
  h("crates", "Recompensas ponderadas", "recompensas"),
  h("crates", "Ejemplos de archivo YAML", "formato-yaml"),
  h("crates", "GUI: navegador, editor y ruleta", "gui"),
  h("crates", "Comandos", "comandos"),
  h("crates", "Lucky blocks", "lucky-blocks"),

  // Ascension
  h("ascension", "Requisitos", "requisitos"),
  h("ascension", "Evolución de raza", "race-evolution"),
  h("ascension", "Especialización de clase y árbol de talentos", "specialization"),
  h("ascension", "Prestigio", "prestige"),
  h("ascension", "Afinidades elementales", "affinities"),
  h("ascension", "Legado: el reset definitivo", "legacy"),
  h("ascension", "Sistemas de datos: logros, títulos, facciones, job evolutions, secretos", "datos"),
  h("ascension", "Achievement", "achievements"),
  h("ascension", "Title", "titles-format"),
  h("ascension", "Faction", "factions-format"),
  h("ascension", "Job Evolution", "job-evolutions-format"),
  h("ascension", "Secret Unlock Requirement", "secrets-format"),
  h("ascension", "Integraciones", "integraciones"),
  h("ascension", "GUI: navegador y editor para los 10 tipos de contenido", "gui"),
  h("ascension", "Comandos de jugador — /ascend", "comandos-jugador"),
  h("ascension", "Comandos de administrador — /ascendadmin", "comandos-admin"),
  h("ascension", "Placeholders (PlaceholderAPI)", "placeholders"),

  // RPGRoll-Effects
  h("rpgroll-effects", "Requisitos", "requisitos"),
  h("rpgroll-effects", "Anatomía de un efecto", "modelo"),
  h("rpgroll-effects", "Categorías", "categorias"),
  h("rpgroll-effects", "Componentes — qué hace el efecto", "componentes"),
  h("rpgroll-effects", "Triggers — cuándo dispara cada componente", "triggers"),
  h("rpgroll-effects", "Condiciones — requisitos para aplicarse", "condiciones"),
  h("rpgroll-effects", "Acumulación (stacking)", "stacking"),
  h("rpgroll-effects", "Conflictos e inmunidades", "conflictos-inmunidades"),
  h("rpgroll-effects", "Ejemplos de archivo YAML", "formato-yaml"),
  h("rpgroll-effects", "GUI: Effect Studio", "gui"),
  h("rpgroll-effects", "API para addons — EffectsAPI", "api"),
  h("rpgroll-effects", "Comandos", "comandos"),
  h("rpgroll-effects", "Placeholders", "placeholders"),

  // API
  h("api", "Configurar tu addon", "setup"),
  h("api", "Métodos disponibles", "metodos"),
  h("api", "Eventos", "eventos"),
  h("api", "Bonos de experiencia", "bonos-exp"),
  h("api", "Que tu módulo salga en /dar y /invocar (Things)", "dar-invocar"),
  h("api", "Addons que no dependen del core", "sin-core"),
  h("api", "Dónde viven estos archivos, físicamente", "donde-viven"),

  // Chat
  h("chat", "Requisitos", "requisitos"),
  h("chat", "Canales (ChatChannel)", "canales"),
  h("chat", "Idiomas", "idiomas"),
  h("chat", "Roles de chat", "roles"),
  h("chat", "Emotes", "emotes"),
  h("chat", "GUI: navegador y editor para los 4 tipos de contenido", "gui"),
  h("chat", "Comandos de jugador", "comandos-jugador"),
  h("chat", "Comandos de administrador", "comandos-admin"),
  h("chat", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Enchantments
  h("encantamientos", "Requisitos", "requisitos"),
  h("encantamientos", "Cómo se guarda un encantamiento en el ítem", "modelo"),
  h("encantamientos", "Categorías y restricción de ítem", "categorias"),
  h("encantamientos", "Niveles: fórmula o tabla", "niveles"),
  h("encantamientos", "Triggers", "triggers"),
  h("encantamientos", "Condiciones", "condiciones"),
  h("encantamientos", "Efectos", "efectos"),
  h("encantamientos", "Efectos nuevos en la 1.2.0", "efectos-120"),
  h("encantamientos", "Los 55 de la 1.2.0", "incluidos-120"),
  h("encantamientos", "Hasta dónde llegan los niveles", "maximos"),
  h("encantamientos", "Ejemplos de archivo YAML", "formato-yaml"),
  h("encantamientos", "Integración con RPGRoll-Items", "integracion-items"),
  h("encantamientos", "Desencantador: quitar un encantamiento con dinero o olvidita", "desencantador"),
  h("encantamientos", "GUI: navegador y editor", "gui"),
  h("encantamientos", "Comandos", "comandos"),
  h("encantamientos", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Fishing
  h("fishing", "Requisitos", "requisitos"),
  h("fishing", "Especies de peces", "especies"),
  h("fishing", "Peces legendarios", "legendarios"),
  h("fishing", "Cañas y carnadas", "canas-carnadas"),
  h("fishing", "Tesoros y basura", "tesoros-basura"),
  h("fishing", "Regiones de pesca", "regiones"),
  h("fishing", "Minijuego de forcejeo (modo RPG)", "minijuego"),
  h("fishing", "Ejemplos de archivo YAML", "formato-yaml"),
  h("fishing", "GUI: Fishing Studio", "gui"),
  h("fishing", "API para addons — FishingAPI", "api"),
  h("fishing", "Comandos", "comandos"),

  // Dungeons
  h("dungeons", "Requisitos", "requisitos"),
  h("dungeons", "Una mazmorra es una lista de salas", "estructura"),
  h("dungeons", "Dificultades", "dificultades"),
  h("dungeons", "Checkpoints y revivir", "checkpoints"),
  h("dungeons", "Estructuras físicas: la Biblioteca", "estructuras-fisicas"),
  h("dungeons", "Importar un Structure Block", "importar-structure-block"),
  h("dungeons", "Formato CUSTOM: paleta + capas", "formato-custom"),
  h("dungeons", "Pegar una estructura", "pegar-estructura"),
  h("dungeons", "Ruinas naturales", "ruinas-naturales"),
  h("dungeons", "Ruinas naturales: guardianes y cofres", "ruinas-guardianes"),
  h("dungeons", "Mazmorras instanciadas", "mazmorras-instanciadas"),
  h("dungeons", "Pasar una mazmorra a instanciada", "instancias-pasar"),
  h("dungeons", "Instancias: entrar, desconectarse y retomar", "instancias-corridas"),
  h("dungeons", "Portales y NPC de entrada", "portales-npc"),
  h("dungeons", "Ejemplos de archivo YAML", "formato-yaml"),
  h("dungeons", "GUI: navegador y editor con pantallas dedicadas", "gui"),
  h("dungeons", "Comandos de jugador — /dungeon", "comandos-jugador"),
  h("dungeons", "Comandos de administrador — /dungeonadmin", "comandos-admin"),
  h("dungeons", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Guilds
  h("guilds", "Requisitos", "requisitos"),
  h("guilds", "Teams vs. Guilds", "teams-vs-guilds"),
  h("guilds", "No hay una \"plantilla\" de Guild en YAML", "contenido"),
  h("guilds", "Misiones de guild (GuildQuestDefinition)", "guild-quests"),
  h("guilds", "Roles y permisos dentro de una guild", "roles"),
  h("guilds", "GUI: hub de guild + navegador/editor de misiones", "gui"),
  h("guilds", "Comandos de jugador — /team", "comandos-team"),
  h("guilds", "Comandos de jugador — /guild", "comandos-guild"),
  h("guilds", "Comandos de administrador — /guildadmin", "comandos-admin"),
  h("guilds", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Home
  h("inicio", "¿Para quién es esta documentación?", "para-quien-es"),
  h("inicio", "Stack técnico", "stack"),
  h("inicio", "Instalación rápida", "quick-start"),

  // Jobs
  h("trabajos", "Los 6 trabajos", "trabajos-disponibles"),
  h("trabajos", "Unirse y abandonar", "unirse-abandonar"),
  h("trabajos", "Cómo funciona una recompensa", "recompensas"),
  h("trabajos", "Explorador: un caso especial", "explorador"),
  h("trabajos", "Administración", "admin"),

  // Items
  h("items", "Requisitos", "requisitos"),
  h("items", "Rareza", "rareza"),
  h("items", "Dos sistemas de números: stats propios vs. atributos vanilla", "stats"),
  h("items", "Sockets y gemas", "sockets"),
  h("items", "Skins, mejoras y durabilidad", "skins-mejoras-durabilidad"),
  h("items", "Texturas propias: item-model", "texturas-propias"),
  h("items", "Menas propias", "menas"),
  h("items", "Triggers, habilidades y condiciones", "comportamiento"),
  h("items", "Requisitos de uso", "requisitos-de-uso"),
  h("items", "Amuletos (accesorios) y /amuletos", "amuletos"),
  h("items", "Recetas", "recetas"),
  h("items", "GUI: navegador y editor", "gui"),
  h("items", "Ejemplos de archivo YAML", "formato-yaml"),
  h("items", "Comandos", "comandos"),
  h("items", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Mobs
  h("mobs", "Requisitos", "requisitos"),
  h("mobs", "Un mob es una composición de sistemas independientes", "filosofia"),
  h("mobs", "IA simulada, no vanilla", "ia"),
  h("mobs", "Motor de combate", "combate"),
  h("mobs", "Fases de jefe", "fases"),
  h("mobs", "Loot", "loot"),
  h("mobs", "Formato del archivo YAML", "formato-yaml"),
  h("mobs", "Skills, triggers y condiciones", "skills"),
  h("mobs", "Modelos 3D animados (FreeMinecraftModels)", "modelos-3d"),
  h("mobs", "Reglas de spawn natural", "spawn"),
  h("mobs", "Criaturas originales", "originales"),
  h("mobs", "Élites y dificultad", "elites"),
  h("mobs", "Jefes con altar", "jefes"),
  h("mobs", "IA de las criaturas", "ia"),
  h("mobs", "Regiones de mob (MobRegion)", "regiones"),
  h("mobs", "Tamaño aleatorio de los mobs", "tamano-aleatorio"),
  h("mobs", "GUI: navegador y editor", "gui"),
  h("mobs", "Comandos", "comandos"),
  h("mobs", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Magic
  h("magic", "Requisitos", "requisitos"),
  h("magic", "Escuelas y afinidades", "escuelas"),
  h("magic", "Anatomía de un hechizo", "hechizos"),
  h("magic", "Triggers de cast", "triggers"),
  h("magic", "Componentes del pipeline (Spell Engine)", "componentes"),
  h("magic", "Hechizos en manos de criaturas", "criaturas"),
  h("magic", "Runas", "runas"),
  h("magic", "Catalizadores", "catalizadores"),
  h("magic", "Grimorios", "grimorios"),
  h("magic", "Ejemplos de archivo YAML", "formato-yaml"),
  h("magic", "GUI: Magic Studio", "gui"),
  h("magic", "API para addons — MagicAPI", "api"),
  h("magic", "Comandos", "comandos"),
  h("magic", "Alcance: núcleo y progresión", "alcance"),

  // NPCs
  h("npcs", "Requisitos", "requisitos"),
  h("npcs", "Cómo funcionan los NPCs", "como-funciona"),
  h("npcs", "Crear y editar un NPC", "crear-npc"),
  h("npcs", "Formato del archivo YAML", "formato-yaml"),
  h("npcs", "Acciones (MenuAction)", "acciones"),
  h("npcs", "CONDITIONAL: sub-acciones y condiciones", "condicionales"),
  h("npcs", "Menús (tiendas)", "menus"),
  h("npcs", "Comandos", "comandos"),

  // Permissions
  h("permisos", "Nodos generales", "wildcards"),
  h("permisos", "Permisos individuales", "individuales"),

  // PlayerSystem
  h("jugadores", "RPGPlayer", "rpgplayer"),
  h("jugadores", "PlayerManager", "playermanager"),
  h("jugadores", "Ciclo de vida: join / quit", "ciclo-de-vida"),
  h("jugadores", "¿Cuándo está \"completo\" un personaje?", "identidad-completa"),
  h("jugadores", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Quests
  h("quests", "Requisitos", "requisitos"),
  h("quests", "Una misión es una lista de etapas", "estructura"),
  h("quests", "Objetivos", "objetivos"),
  h("quests", "Condiciones", "condiciones"),
  h("quests", "Regiones (sin WorldGuard)", "regiones"),
  h("quests", "Recompensas y encadenado", "recompensas"),
  h("quests", "Integración con RPGRoll-NPCs", "npcs"),
  h("quests", "GUI: navegador y editor para Quest y Region", "gui"),
  h("quests", "Ejemplo de archivo YAML", "formato-yaml"),
  h("quests", "Comandos", "comandos"),
  h("quests", "Placeholders (PlaceholderAPI)", "placeholders"),

  // Progression
  h("progresion", "Ganar experiencia", "ganar-xp"),
  h("progresion", "Bonos de experiencia", "bonos-exp"),
  h("progresion", "Fórmula de experiencia requerida", "formula"),
  h("progresion", "Qué se aplica exactamente al subir de nivel", "que-pasa"),
  h("progresion", "Recompensas configuradas por defecto", "tabla-rewards"),
  h("progresion", "Comandos relacionados", "comandos-relacionados"),

  // RacesClasses
  h("razas-clases", "Dónde viven los archivos", "donde-viven"),
  h("razas-clases", "Formato de un archivo de raza", "formato-raza"),
  h("razas-clases", "Formato de un archivo de clase", "formato-clase"),
  h("razas-clases", "Referencia de campos", "campos"),
  h("razas-clases", "Modificadores físicos (solo razas)", "modificadores-fisicos"),
  h("razas-clases", "Cómo se aplican los bonos de atributo", "bonos-de-atributo"),
  h("razas-clases", "Cambiar de raza o clase después de creado", "cambio-raza-clase"),

  // Ranching
  h("ranching", "Requisitos", "requisitos"),
  h("ranching", "Genética: alelos y dominancia", "genetica"),
  h("ranching", "Linaje y endogamia", "linaje"),
  h("ranching", "Especies y razas", "especies-razas"),
  h("ranching", "Reproducción y embarazo", "reproduccion"),
  h("ranching", "Nutrición y bienestar", "bienestar"),
  h("ranching", "Enfermedades, vacunas y medicina", "salud"),
  h("ranching", "Producción y calidad", "produccion"),
  h("ranching", "Modelos 3D e ítems", "modelos"),
  h("ranching", "Modelos 3D de animales (FreeMinecraftModels)", "modelos-animales"),
  h("ranching", "Dueños, mercado y corral", "duenos"),
  h("ranching", "Ejemplos de archivo YAML", "formato-yaml"),
  h("ranching", "GUI: Ranch Studio", "gui"),
  h("ranching", "API para addons — RanchingAPI", "api"),
  h("ranching", "Comandos", "comandos"),

  // RPGRoll-FX
  h("rpgroll-particles", "Requisitos", "requisitos"),
  h("rpgroll-particles", "Un efecto es una secuencia de pasos", "modelo"),
  h("rpgroll-particles", "Tipos de paso", "tipos-de-paso"),
  h("rpgroll-particles", "Formas de partícula", "formas"),
  h("rpgroll-particles", "A quién/dónde apunta cada paso", "targets"),
  h("rpgroll-particles", "Ejemplos de archivo YAML", "formato-yaml"),
  h("rpgroll-particles", "GUI: Effect Studio de RPGRoll-FX", "gui"),
  h("rpgroll-particles", "API para addons — EffectsAPI y EffectBuilder", "api"),
  h("rpgroll-particles", "Comandos", "comandos"),

  // SackResourcePack
  h("sackresourcepack", "Módulos de contenido", "modulos-de-contenido"),
  h("sackresourcepack", "Resolución de dependencias", "resolucion"),
  h("sackresourcepack", "Motor de fusión", "fusion"),
  h("sackresourcepack", "CustomModelData estable", "custom-model-data"),
  h("sackresourcepack", "Motor de validación", "validacion"),
  h("sackresourcepack", "Build: ZIP + SHA1 + caché incremental", "build-cache"),
  h("sackresourcepack", "Distribución", "distribucion"),
  h("sackresourcepack", "Datapack (data/)", "datapack"),
  h("sackresourcepack", "Packs de otros plugins (external-packs)", "packs-externos"),
  h("sackresourcepack", "Modo desarrollo", "modo-desarrollo"),
  h("sackresourcepack", "API para addons — AssetsAPI", "assets-api"),
  h("sackresourcepack", "GUI: Dashboard y Explorador de Assets", "gui"),
  h("sackresourcepack", "Comandos", "comandos"),

  // Seasons
  h("seasons", "Requisitos", "requisitos"),
  h("seasons", "Calendarios y estaciones", "calendarios"),
  h("seasons", "Subestaciones", "subestaciones"),
  h("seasons", "Sistema climático y temperatura", "clima"),
  h("seasons", "Vegetación dinámica", "vegetacion"),
  h("seasons", "Mobs y jefe exclusivo de temporada", "mobs-jefes"),
  h("seasons", "Eventos mundiales", "eventos"),
  h("disasters", "Requisitos", "requisitos"),
  h("disasters", "Cómo funcionan — sorteo diario, aviso, barra de jefe", "como-funcionan"),
  h("disasters", "Niveles 1-6", "niveles"),
  h("disasters", "Fenómenos — tornado, meteoritos, lluvia ácida, terremoto, socavón, tsunami, mobs", "fenomenos"),
  h("disasters", "Destrucción — claims, WorldGuard, zona segura, resistencia", "destruccion"),
  h("disasters", "Configurar la regeneración — regenerate, regenerate-seconds", "regeneracion"),
  h("disasters", "Ejemplos de archivo YAML", "formato-yaml"),
  h("disasters", "Combinar desastres", "combinar"),
  h("disasters", "Si vienes de RPGRoll-Seasons 1.1.2", "desde-seasons"),
  h("disasters", "Comandos — /disastersadmin", "comandos"),
  h("disasters", "Permisos", "permisos"),
  h("disasters", "Configuración", "configuracion"),
  h("disasters", "Archivos", "archivos"),
  h("emotes", "Requisitos — BetterModel, solo Java", "requisitos"),
  h("emotes", "Instalación", "instalacion"),
  h("emotes", "El pack de recursos — /srp publish", "pack"),
  h("emotes", "Cómo se juega — /emotes, Shift + F, favoritos", "como-se-juega"),
  h("emotes", "Qué corta un emote — combate, enfriamiento", "cortes"),
  h("emotes", "Comandos — /emotesadmin", "comandos"),
  h("emotes", "Permisos", "permisos"),
  h("emotes", "Desbloquear desde el pase, cajas, misiones y NPC", "desbloquear"),
  h("emotes", "Formato de un emote (YAML)", "formato"),
  h("emotes", "Música", "musica"),
  h("emotes", "Añadir animaciones propias — .bbmodel", "animaciones-propias"),
  h("emotes", "Integración con RPGRoll-Magic — conjurar, canalizar", "magic"),
  h("emotes", "Configuración", "configuracion"),
  h("emotes", "Límites", "limites"),
  h("seasons", "Regiones", "regiones"),
  h("seasons", "Ejemplos de archivo YAML", "formato-yaml"),
  h("seasons", "GUI: Season Studio", "gui"),
  h("seasons", "API para addons — SeasonsAPI", "api"),
  h("seasons", "Comandos", "comandos"),

  // Economy
  h("economy", "Requisitos", "requisitos"),
  h("economy", "Monedas", "monedas"),
  h("economy", "Wallets", "wallets"),
  h("economy", "Bancos y préstamos", "bancos-prestamos"),
  h("economy", "Mercado dinámico", "mercado-dinamico"),
  h("economy", "Tienda del servidor (/tienda)", "tienda-servidor"),
  h("economy", "El comprador (NPC que compra de todo)", "comprador"),
  h("economy", "Tiendas de jugador", "tiendas"),
  h("economy", "Casa de Subastas (/subasta)", "subastas"),
  h("economy", "Empresas", "empresas"),
  h("economy", "Impuestos", "impuestos"),
  h("economy", "Inflación", "inflacion"),
  h("economy", "Libro mayor de transacciones", "libro-mayor"),
  h("economy", "Ejemplos de archivo YAML", "formato-yaml"),
  h("economy", "GUI: Economy Studio", "gui"),
  h("economy", "API para addons — EconomyAPI", "api"),
  h("economy", "Saldos compartidos entre servidores — WalletBackend", "wallet-backend"),
  h("economy", "Integración con Vault", "integracion-vault"),
  h("economy", "Placeholders (PlaceholderAPI)", "placeholders"),
  h("economy", "Comandos", "comandos"),

  // Crafting
  h("crafting", "Requisitos", "requisitos"),
  h("crafting", "Identidad de ítem", "identidad-de-item"),
  h("crafting", "Ingredientes", "ingredientes"),
  h("crafting", "Condiciones", "condiciones"),
  h("crafting", "Sistema de calidad", "calidad"),
  h("crafting", "Estaciones personalizadas", "estaciones-personalizadas"),
  h("crafting", "Estructura multibloque", "estructura-multibloque"),
  h("crafting", "Niveles de estación (Forja I-V)", "niveles-de-estacion"),
  h("crafting", "Proficiencia de crafteo", "proficiencia"),
  h("crafting", "Recetas personalizadas", "recetas-personalizadas"),
  h("crafting", "Puente con estaciones vanilla", "recetas-vanilla"),
  h("crafting", "Motores dedicados", "motores-dedicados"),
  h("crafting", "Piedra de amolar", "piedra-de-amolar"),
  h("crafting", "Mesa de cartografía", "mesa-de-cartografia"),
  h("crafting", "Telar", "telar"),
  h("crafting", "Comercio de aldeanos", "comercio-de-aldeanos"),
  h("crafting", "Automatización de Crafter", "automatizacion-de-crafter"),
  h("crafting", "Descubrimiento de recetas", "descubrimiento"),
  h("crafting", "Procesamiento con el dueño offline", "procesamiento-offline"),
  h("crafting", "Ejemplos de archivo YAML", "formato-yaml"),
  h("crafting", "GUI: Crafting Studio", "gui"),
  h("crafting", "API para addons — CraftingAPI + eventos", "api"),
  h("crafting", "Comandos", "comandos"),

  // StatsCombat
  h("stats-combate", "Los 6 atributos", "atributos"),
  h("stats-combate", "CombatStats: el recurso de salud/maná", "combatstats"),
  h("stats-combate", "Puntos de estadística", "puntos-de-stat"),
  h("stats-combate", "Reiniciar atributos (admin)", "respec"),
  h("stats-combate", "Consecuencias reales en combate", "combate-real"),
  h("stats-combate", "Regeneración pasiva", "regeneracion"),
  h("stats-combate", "Indicador en pantalla", "hud"),

  // SkillsTraits
  h("habilidades-traits", "Habilidades (Skills)", "skills"),
  h("habilidades-traits", "Usar una habilidad", "usar-skill"),
  h("habilidades-traits", "Ver tus habilidades", "listar-skills"),
  h("habilidades-traits", "Traits", "traits"),

  // RoomDesigner
  h("room-designer", "Cómo usarlo", "como-usar"),
  h("room-designer", "La herramienta", "herramienta"),
  h("room-designer", "Siguiente paso", "siguiente-paso"),

  // TabDesigner
  h("tab-designer", "Cómo usarlo", "como-usar"),
  h("tab-designer", "La herramienta", "herramienta"),
  h("tab-designer", "Siguiente paso", "siguiente-paso"),

  // Workers
  h("workers", "Requisitos", "requisitos"),
  h("workers", "IA por reglas", "ia"),
  h("workers", "Necesidades y personalidad", "necesidades-personalidad"),
  h("workers", "Profesiones y habilidades", "profesiones-habilidades"),
  h("workers", "Inventario y logística", "inventario-logistica"),
  h("workers", "Vivienda", "vivienda"),
  h("workers", "Economía: salarios, contratos y moral", "economia"),
  h("workers", "Eventos de worker", "eventos"),
  h("workers", "Ejemplo de archivo YAML", "formato-yaml"),
  h("workers", "GUI: Worker Studio", "gui"),
  h("workers", "API para addons — WorkersAPI", "api"),
  h("workers", "Comandos", "comandos"),

  // Traps & Defenses
  h("traps", "Requisitos", "requisitos"),
  h("traps", "Definición vs. instancia colocada", "modelo"),
  h("traps", "Triggers", "triggers"),
  h("traps", "Acciones", "acciones"),
  h("traps", "Condiciones", "condiciones"),
  h("traps", "Bloques protegidos y llaves", "bloques-protegidos"),
  h("traps", "Cadenas de mecanismos", "cadenas"),
  h("traps", "Estados (state machine)", "estados"),
  h("traps", "Torretas", "torretas"),
  h("traps", "Cámaras y monitores", "camaras"),
  h("traps", "Ejemplos de archivo YAML", "ejemplos"),
  h("traps", "Comandos — /trapadmin", "comandos"),

  // Pass
  h("pass", "Requisitos", "requisitos"),
  h("pass", "Cómo funciona", "como-funciona"),
  h("pass", "Formato de recompensas", "recompensas"),
  h("pass", "Temporadas", "temporadas"),
  h("pass", "Requisitos por nivel", "requisitos-nivel"),
  h("pass", "Misiones", "misiones"),
  h("pass", "Recompensa diaria", "diario"),
  h("pass", "Votos (Votifier)", "votos"),
  h("pass", "Pase premium", "premium"),
  h("pass", "Comandos — /pase, /diario, /votar, /passadmin", "comandos"),
  h("pass", "Permisos", "permisos"),
  h("pass", "Archivos", "archivos"),

  // Furniture
  h("furniture", "Requisitos", "requisitos"),
  h("furniture", "Cómo funciona", "como-funciona"),
  h("furniture", "Colocar y usar", "controles"),
  h("furniture", "Protección y límites", "proteccion"),
  h("furniture", "Los muebles de fábrica", "catalogo"),
  h("furniture", "El carpintero", "carpintero"),
  h("furniture", "Otras formas de conseguirlos", "obtener"),
  h("furniture", "Formato de un mueble", "formato-yaml"),
  h("furniture", "Funciones: asiento, almacén, luz, estados, estante", "funciones"),
  h("furniture", "Bedrock (Geyser, GeyserDisplayEntity)", "bedrock"),
  h("furniture", "Resource pack", "resource-pack"),
  h("furniture", "Comandos — /muebles, /furnitureadmin", "comandos"),
  h("furniture", "Permisos", "permisos"),
  h("furniture", "Configuración", "configuracion"),
  h("furniture", "Archivos", "archivos"),

  // Recetario
  h("recipes", "Requisitos", "requisitos"),
  h("recipes", "Qué recetas lee — vanilla, plugins, fermentación, Crafting, muebles", "que-lee"),
  h("recipes", "Usarlo — cómo se hace, para qué sirve, filtros, búsqueda", "usar"),
  h("recipes", "El libro del recetario", "libro"),
  h("recipes", "Recetas a mano — extra/*.yml", "extra"),
  h("recipes", "Para desarrolladores — RecipeSource", "api"),
  h("recipes", "Comandos — /recetas, /jei", "comandos"),
  h("recipes", "Permisos", "permisos"),
  h("recipes", "Configuración", "configuracion"),
  h("recipes", "Archivos", "archivos"),

  // Máquinas
  h("machines", "Requisitos", "requisitos"),
  h("machines", "Hornos, altos hornos y ahumadores por niveles", "hornos"),
  h("machines", "Spawners — mejoras, pila y toque de seda", "spawners"),
  h("machines", "Canteras — área, velocidad, fortuna, autofundido, filtro", "canteras"),
  h("machines", "Costes — dinero de Vault e ítems", "costes"),
  h("machines", "Modelos y marcos del resource pack", "modelos"),
  h("machines", "Comandos — /machines", "comandos"),
  h("machines", "Permisos", "permisos"),
  h("machines", "Archivos", "archivos"),
  h("utilities", "Requisitos", "requisitos"),
  h("utilities", "Instalación", "instalacion"),
  h("utilities", "Los primeros pasos de un jugador", "empezar"),
  h("utilities", "Energía — RE, generadores, cables y baterías", "energia"),
  h("utilities", "Fluidos, tanques y bomba", "fluidos"),
  h("utilities", "Las 41 máquinas", "maquinas"),
  h("utilities", "Caras, mejoras, acceso y redstone", "usar"),
  h("utilities", "Montar una máquina de varios bloques", "varios-bloques"),
  h("utilities", "Tuberías, conductos y enlaces — Transport", "tuberias"),
  h("utilities", "Llevar material de un cofre a las máquinas", "cofres"),
  h("utilities", "Indexador — buscar y sacar de todos los cofres", "indexador"),
  h("utilities", "Enlaces inalámbricos y entre dimensiones", "enlaces"),
  h("utilities", "Cajones, cofres, discos y terminal — Storage", "almacen"),
  h("utilities", "Usar la terminal de almacén", "terminal"),
  h("utilities", "Pedidos — fabricar desde la terminal", "pedidos"),
  h("utilities", "Cambiar o crear bloques — YAML", "yaml"),
  h("utilities", "Qué pasa al actualizar", "actualizar"),
  h("utilities", "Comandos — /rpgu", "comandos"),
  h("utilities", "Permisos", "permisos"),
  h("utilities", "Archivos y límites por jugador", "archivos"),
  h("utilities", "Límites conocidos", "limites"),
  h("utilities", "Problemas frecuentes", "problemas"),
  h("vehicles", "Requisitos", "requisitos"),
  h("vehicles", "Instalación", "instalacion"),
  h("vehicles", "Los primeros pasos de un jugador", "empezar"),
  h("vehicles", "Conducir — teclas y panel", "conducir"),
  h("vehicles", "Formas de manejar el brazo de una excavadora", "brazo"),
  h("vehicles", "Vista en primera persona", "vista"),
  h("vehicles", "Las 64 máquinas", "maquinas"),
  h("vehicles", "Módulos — taladros, ruedas, motores, luces", "modulos"),
  h("vehicles", "Cargar, remolcar, izar, talar y colocar", "trabajar"),
  h("vehicles", "Plantas móviles", "plantas"),
  h("vehicles", "Carreteras, asfalto, coches y pintura", "carreteras"),
  h("vehicles", "Trabajadores que conducen — perforista, talador, excavador, maquinista", "trabajadores"),
  h("vehicles", "Crear máquinas y módulos — YAML", "yaml"),
  h("vehicles", "Comandos — /rpgvehicles", "comandos"),
  h("vehicles", "Permisos", "permisos"),
  h("vehicles", "Opciones de config.yml", "archivos"),
  h("vehicles", "Límites conocidos", "limites"),
  h("vehicles", "Problemas frecuentes", "problemas"),
  h("cooking", "Requisitos", "requisitos"),
  h("cooking", "Instalación", "instalacion"),
  h("cooking", "El primer pan", "empezar"),
  h("cooking", "Estaciones — molino, sartén, olla, horno, calor y combustible", "estaciones"),
  h("cooking", "Cultivos — clima, suelo, macetas, enrejados, invernadero", "cultivos"),
  h("cooking", "Comer, nutrición, calidad, niveles y especialidad", "comer"),
  h("cooking", "Cocina conectada y despensa", "cocina"),
  h("cooking", "Restaurantes — carta, mesas y pedidos", "restaurantes"),
  h("cooking", "Concursos de cocina", "concursos"),
  h("cooking", "Cooking-Industrial — cocina industrial, molino, prensa y horno eléctricos", "industrial"),
  h("cooking", "Crear platos, recetas y cultivos — YAML", "yaml"),
  h("cooking", "Comandos — /cocina, /rpgcooking", "comandos"),
  h("cooking", "Opciones de config.yml", "archivos"),
  h("cooking", "Límites conocidos", "limites"),
  h("cooking", "Problemas frecuentes", "problemas"),

  // Estructuras
  h("structures", "Requisitos", "requisitos"),
  h("structures", "Los tres niveles — Constructor, Ingeniero, Arquitecto", "niveles"),
  h("structures", "Fabricarla — receta de la mesa", "fabricar"),
  h("structures", "Colocarla, usarla y romperla", "uso"),
  h("structures", "Protección — explosiones, pistones, romper ajeno", "proteccion"),
  h("structures", "Los menús — Centro, Mejoras, Acceso, Ayuda, Confirmar", "menus"),
  h("structures", "Capturas", "capturas"),
  h("structures", "Aspecto: bloque o modelo", "aspecto"),
  h("structures", "Dónde se guardan las mesas — SQLite, MySQL", "almacenamiento"),
  h("structures", "Comandos — /structures, /structuresadmin", "comandos"),
  h("structures", "Permisos", "permisos"),
  h("structures", "Configuración", "configuracion"),
  h("structures", "Archivos", "archivos"),
  h("traders", "Requisitos", "requisitos"),
  h("traders", "Instalación", "instalacion"),
  h("traders", "Primeros pasos", "primeros-pasos"),
  h("traders", "Los veinte comerciantes", "comerciantes"),
  h("traders", "Crear un comerciante — editor y YAML", "crear"),
  h("traders", "Cómo se escriben los ítems", "items"),
  h("traders", "Stock, límites y rotación", "stock"),
  h("traders", "Aparición — biomas, cuevas, eventos", "aparicion"),
  h("traders", "Cuerpos — skins y modelos", "cuerpos"),
  h("traders", "Precios — demanda, descuentos, mercado", "precios"),
  h("traders", "Ganancia sin fin — arbitraje", "arbitraje"),
  h("traders", "Reputación y facciones", "reputacion"),
  h("traders", "Encargos — tableros y contratos", "contratos"),
  h("traders", "Puestos de jugador", "puestos"),
  h("traders", "Objetos — monedas, cupón, silbato", "objetos"),
  h("traders", "Comandos — /rpgtraders", "comandos"),
  h("traders", "Permisos", "permisos"),
  h("traders", "Placeholders", "placeholders"),
  h("traders", "Integraciones", "integraciones"),
  h("traders", "Archivos y base de datos", "archivos"),
  h("traders", "Límites conocidos", "limites"),
  h("traders", "Problemas frecuentes", "problemas"),
  h("combat", "Requisitos", "requisitos"),
  h("combat", "Instalación", "instalacion"),
  h("combat", "Ataques — combo, pesado, técnica (F)", "ataques"),
  h("combat", "Defensa — guardia, parry, esquiva", "defensa"),
  h("combat", "Las 25 familias de armas", "familias"),
  h("combat", "Las armas — recetas y especiales", "armas"),
  h("combat", "Armas de Minecraft y de RPGRoll-Items", "otras-armas"),
  h("combat", "Maestrías y árbol", "maestrias"),
  h("combat", "Velocidad de ataque y penetración de armadura", "velocidad"),
  h("combat", "Crear un arma — YAML", "crear"),
  h("combat", "PvP, WorldGuard y anticheat", "pvp"),
  h("combat", "Comandos — /rpgcombat", "comandos"),
  h("combat", "Placeholders", "placeholders"),
  h("combat", "Archivos", "archivos"),
  h("combat", "Eventos para otros plugins", "eventos"),
  h("combat", "Límites conocidos", "limites"),
  h("combat", "Problemas frecuentes", "problemas"),

  // WorldForge
  h("worldforge", "Requisitos — Paper y Folia 26.1.2, sin RPGRoll-Lib", "requisitos"),
  h("worldforge", "Instalación", "instalacion"),
  h("worldforge", "Primeros pasos — mundo principal en bukkit.yml", "primeros-pasos"),
  h("worldforge", "Presets de serie", "presets"),
  h("worldforge", "Proveedores — vanilla, empty, flat, hybrid, terrain, plugin", "proveedores"),
  h("worldforge", "Formato del preset — menas, plantillas, gravedad", "formato"),
  h("worldforge", "Editar, exportar e importar presets", "editar-exportar"),
  h("worldforge", "Varios mundos como Multiverse — Nether, End, importar, tp", "varios-mundos"),
  h("worldforge", "Plantillas — estructuras y mazmorras .nbt", "plantillas"),
  h("worldforge", "Dimensiones nuevas por datapack — tall, towering, caves", "dimensiones"),
  h("worldforge", "Terrenos al estilo Terralith y Tectonic — height-scale", "terrenos"),
  h("worldforge", "Tres maneras de usar un terreno — terrain main", "usar-terrenos"),
  h("worldforge", "Regeneración de chunks — plan, confirmación, respaldo", "regeneracion"),
  h("worldforge", "Zonas protegidas", "zonas-protegidas"),
  h("worldforge", "Si el servidor se apaga a mitad — NEEDS_RECOVERY", "recuperacion"),
  h("worldforge", "Menú /wf gui — fondos dibujados con SackResourcePack", "menu"),
  h("worldforge", "Folia", "folia"),
  h("worldforge", "Comandos — /wf", "comandos"),
  h("worldforge", "Permisos", "permisos"),
  h("worldforge", "Límites", "limites"),
  h("worldforge", "Problemas frecuentes", "problemas"),

  // Extras
  h("extras", "Jugadores AFK", "afk"),
  h("extras", "Menú del servidor (brújula)", "menu-servidor"),
  h("extras", "Mochilas mejorables", "mochilas"),
  h("extras", "Viajes: /rtp, /death y warps", "viajes"),
  h("extras", "Bloques protegidos: Reforzador y cerraduras con código", "proteccion-bloques"),
];

function h(slug: string, headingLabel: string, heading: string): SearchEntry {
  const pageTitle = nav.flatMap((s) => s.items).find((i) => i.slug === slug)?.label ?? slug;
  return { slug, pageTitle, heading, headingLabel };
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Búsqueda simple por substring, priorizando: título de página > heading > coincidencia parcial. */
export function searchDocs(query: string, limit = 8): SearchEntry[] {
  const q = normalize(query.trim());
  if (!q) return [];

  const scored = searchIndex
    .map((entry) => {
      const title = normalize(entry.pageTitle);
      const heading = entry.headingLabel ? normalize(entry.headingLabel) : "";
      let score = -1;

      if (!entry.heading && title === q) score = 100;
      else if (!entry.heading && title.startsWith(q)) score = 90;
      else if (entry.heading && heading.startsWith(q)) score = 80;
      else if (!entry.heading && title.includes(q)) score = 70;
      else if (entry.heading && heading.includes(q)) score = 60;
      else if (normalize(entry.slug).includes(q)) score = 40;

      return { entry, score };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((r) => r.entry);
}
