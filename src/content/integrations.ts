/**
 * Catálogo de integraciones con plugins de terceros.
 *
 * Cada entrada está verificada contra el `plugin.yml` real de cada módulo en
 * el repositorio del proyecto Java (`depend` vs `softdepend`), más lo que la
 * página del addon documenta sobre qué deja de funcionar si el plugin falta.
 * No se lista nada "porque suele integrarse": si no está en el código, no
 * está acá.
 *
 * `nonIntegrations` es igual de importante: responde de una la pregunta
 * "¿anda con WorldGuard?" sin que haya que leer cinco páginas.
 */

export type Requirement = "required" | "optional" | "provided";

export interface IntegrationUse {
  /** Página del addon que lo usa. */
  slug: string;
  requirement: Requirement;
  /** Qué aporta, y qué pasa si el plugin no está instalado. */
  note: string;
}

export interface Integration {
  id: string;
  name: string;
  /** Requisito más fuerte entre todos los addons que lo usan. */
  requirement: Requirement;
  summary: string;
  usedBy: IntegrationUse[];
}

export const integrations: Integration[] = [
  {
    id: "placeholderapi",
    name: "PlaceholderAPI",
    requirement: "optional",
    summary:
      "Once expansiones registran 60 placeholders del ecosistema. Sin PlaceholderAPI todo sigue funcionando: simplemente no hay placeholders para otros plugins.",
    usedBy: [
      { slug: "jugadores", requirement: "optional", note: "Expansión rpgroll: nivel, raza, clase, stats, salud/maná, XP." },
      { slug: "items", requirement: "optional", note: "Expansión rpgrollitems: stats agregados y datos del ítem en mano." },
      { slug: "encantamientos", requirement: "optional", note: "Expansión rpgrollenchantments." },
      { slug: "quests", requirement: "optional", note: "Expansión rpgrollquests." },
      { slug: "ascension", requirement: "optional", note: "Expansión rpgrollascension." },
      { slug: "mobs", requirement: "optional", note: "Expansión rpgrollmobs." },
      { slug: "chat", requirement: "optional", note: "Expansión rpgrollchat." },
      { slug: "guilds", requirement: "optional", note: "Expansión rpgrollguilds." },
      { slug: "dungeons", requirement: "optional", note: "Expansión rpgrolldungeons." },
      { slug: "economy", requirement: "optional", note: "Expansión rpgeconomy." },
      { slug: "tab", requirement: "optional", note: "Resuelve placeholders de terceros dentro de las plantillas de TAB." },
      { slug: "extras", requirement: "optional", note: "Expone las barras de supervivencia como placeholders." },
      { slug: "traps", requirement: "optional", note: "Condiciones de trampa basadas en placeholders." },
      { slug: "rpgroll-effects", requirement: "optional", note: "Expansión rpgrolleffects." },
      { slug: "traders", requirement: "optional", note: "Expansión rpgtraders." },
      { slug: "combat", requirement: "optional", note: "Expansión rpgrollcombat: maestría y stamina." },
    ],
  },
  {
    id: "vault",
    name: "Vault",
    requirement: "provided",
    summary:
      "RPGRoll-Economy no consume Vault: se registra como proveedor del servicio Economy. Del otro lado, los addons que cobran o pagan toman la economía de Vault a través de RPGRoll-Lib, sin pasar por el core — así que funcionan igual con RPGRoll-Economy, EssentialsX o cualquier otro proveedor.",
    usedBy: [
      { slug: "economy", requirement: "provided", note: "Se registra como proveedor del servicio Economy de Vault — lo implementa, no lo consume." },
      { slug: "items", requirement: "optional", note: "Costos monetarios de mejora y reparación." },
      { slug: "guilds", requirement: "optional", note: "Balance de guild y costos de operaciones." },
      { slug: "workers", requirement: "optional", note: "Salario de los NPCs trabajadores." },
      { slug: "extras", requirement: "optional", note: "Costos asociados a las condiciones de supervivencia." },
      { slug: "crafting", requirement: "optional", note: "Costo monetario opcional de una receta (vía RPGRoll-Economy)." },
      { slug: "quests", requirement: "optional", note: "Recompensa GIVE_MONEY y requisitos de dinero para aceptar una misión." },
      { slug: "mobs", requirement: "optional", note: "Recompensas en dinero al matar mobs." },
      { slug: "dungeons", requirement: "optional", note: "Recompensas en dinero de las mazmorras." },
      { slug: "pass", requirement: "optional", note: "Recompensas money: del pase, el diario y los votos. Sin economía, el pago queda pendiente y se reintenta mientras el jugador esté conectado." },
      { slug: "furniture", requirement: "optional", note: "Recetas del carpintero que cobran dinero. Sin economía, esas recetas no se pueden fabricar." },
      { slug: "structures", requirement: "optional", note: "Dinero opcional al mejorar la mesa (upgrade-money) y al construir (money: de cada estructura, cobrado entero al confirmar). Sin economía, la mesa no cobra dinero y una estructura con money: no se puede confirmar." },
      { slug: "traders", requirement: "optional", note: "El dinero de los intercambios cuando no está RPGRoll-Economy. Sin ninguno de los dos solo funcionan los trueques." },
      { slug: "crates", requirement: "optional", note: "Acción MONEY de los lucky blocks. Sin economía, esa acción no paga nada." },
    ],
  },
  {
    id: "protocollib",
    name: "ProtocolLib",
    requirement: "optional",
    summary:
      "Opcional y solo en RPGRoll-TAB. Ningún addon lo exige: RPGRoll-NPCs lo usaba para dibujar jugadores falsos por paquetes, pero desde que sus NPCs son Mannequins nativos del servidor ya no lo necesita.",
    usedBy: [
      { slug: "tab", requirement: "optional", note: "TAB funciona completo sin ProtocolLib (header/footer, sorting, teams, nametags, sidebar, bossbars vía API nativa de Paper/Adventure); con él se suma control a nivel de paquete." },
    ],
  },
  {
    id: "worldedit",
    name: "WorldEdit / FastAsyncWorldEdit",
    requirement: "optional",
    summary:
      "Origen alternativo de salas en Dungeons: importar un .schem en vez de usar Structure Blocks vanilla. Usa la API de WorldEdit (ClipboardHolder + EditSession) para resolver rotación y espejo.",
    usedBy: [
      {
        slug: "dungeons",
        requirement: "optional",
        note: "Importar schematics a la Biblioteca. Declarado en softdepend del plugin.yml de RPGRoll-Dungeons. Sin WorldEdit, el comando de importación avisa y el resto de Dungeons sigue funcionando igual.",
      },
    ],
  },
  {
    id: "votifier",
    name: "Votifier (NuVotifier / AzuVotifier)",
    requirement: "optional",
    summary:
      "Recibe los votos de las páginas de listas de servidores. RPGRoll-Pass se engancha por reflexión al VotifierEvent, así que sirve cualquier fork que lo emita.",
    usedBy: [
      {
        slug: "pass",
        requirement: "optional",
        note: "Recompensas, racha y puntos de pase por votar. Sin Votifier, /votar sigue mostrando los enlaces y /passadmin vote simula un voto.",
      },
    ],
  },
  {
    id: "decentholograms",
    name: "DecentHolograms",
    requirement: "optional",
    summary: "Líneas de holograma sobre los crates físicos.",
    usedBy: [
      {
        slug: "crates",
        requirement: "optional",
        note: "Sin DecentHolograms los crates funcionan igual (click derecho, ruleta, recompensas): solo se ignoran las líneas de holograma.",
      },
    ],
  },
];

/**
 * Plugins que suelen darse por supuestos y que RPGRoll NO integra.
 *
 * En todos estos casos la funcionalidad existe, pero implementada desde cero
 * dentro del ecosistema — por eso no hace falta instalarlos, y por eso
 * tampoco van a interoperar.
 */
export const nonIntegrations: { name: string; reason: string; slugs: string[] }[] = [
  {
    name: "WorldGuard",
    reason:
      "Las regiones de Quests, Mobs, Seasons, Fishing y Economy son cuboides propios (AABB), no regiones de WorldGuard. No se leen ni se escriben regiones de WorldGuard.",
    slugs: ["quests", "mobs", "seasons", "fishing", "economy"],
  },
  {
    name: "ModelEngine / BetterModel",
    reason:
      "Los reskins visuales de Mobs, Ranching y Workers están implementados desde cero sobre la entidad vanilla real, sin esa dependencia.",
    slugs: ["mobs", "ranching", "workers"],
  },
];

export interface AddonDependencies {
  slug: string;
  /** `depend` en el plugin.yml: sin esto el addon no carga. */
  hard: string[];
  /** `softdepend`: mejora o habilita funciones, pero no bloquea la carga. */
  soft: string[];
}

/**
 * Grafo de dependencias declarado por cada addon.
 *
 * Transcripto de `<modulo>/src/main/resources/plugin.yml` en el repositorio
 * del proyecto Java, no de los bloques de ejemplo de cada página: varios de
 * esos bloques estaban desactualizados (ver el commit que agregó esta nota).
 * Si cambiás un plugin.yml, actualizá también esta tabla.
 */
export const addonDependencies: AddonDependencies[] = [
  { slug: "npcs", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-Quests"] },
  {
    slug: "items",
    hard: ["RPGRoll-Lib"],
    soft: ["RPGRoll", "RPGRoll-FX", "RPGRoll-Enchantments", "Vault", "PlaceholderAPI", "SackResourcePack"],
  },
  { slug: "encantamientos", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-FX", "PlaceholderAPI", "Vault"] },
  { slug: "quests", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "Vault", "PlaceholderAPI"] },
  {
    slug: "ascension",
    hard: ["RPGRoll-Lib", "RPGRoll"],
    soft: ["SackResourcePack", "RPGRoll-Enchantments", "RPGRoll-Quests", "RPGRoll-Mobs", "RPGRoll-Items", "Vault", "PlaceholderAPI"],
  },
  {
    slug: "mobs",
    hard: ["RPGRoll-Lib"],
    soft: ["RPGRoll", "Vault", "RPGRoll-Items", "RPGRoll-Quests", "RPGRoll-Magic", "PlaceholderAPI", "SackResourcePack", "FreeMinecraftModels"],
  },
  { slug: "chat", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-Guilds", "PlaceholderAPI"] },
  { slug: "guilds", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "RPGRoll-Items", "RPGRoll-Quests", "Vault", "PlaceholderAPI", "SackResourcePack"] },
  { slug: "crates", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "DecentHolograms", "Vault", "RPGRoll-Items", "RPGRoll-Mobs"] },
  {
    slug: "dungeons",
    hard: ["RPGRoll-Lib", "RPGRoll-Mobs", "RPGRoll-Guilds"],
    soft: ["SackResourcePack", "RPGRoll", "Vault", "RPGRoll-Items", "RPGRoll-Quests", "PlaceholderAPI", "WorldEdit"],
  },
  { slug: "rpgroll-particles", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll"] },
  { slug: "rpgroll-effects", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-FX", "RPGRoll-Guilds", "PlaceholderAPI"] },
  { slug: "magic", hard: ["RPGRoll-Lib", "RPGRoll"], soft: ["RPGRoll-FX", "RPGRoll-Effects", "SackResourcePack"] },
  { slug: "seasons", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-FX", "RPGRoll-Effects", "RPGRoll-Mobs"] },
  { slug: "disasters", hard: ["RPGRoll-Lib"], soft: ["RPGRoll-Seasons", "RPGRoll-Mobs", "GriefPrevention", "WorldGuard"] },
  { slug: "emotes", hard: ["RPGRoll-Lib", "BetterModel"], soft: ["RPGRoll-Magic", "SackResourcePack"] },
  { slug: "fishing", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "RPGRoll-FX", "RPGRoll-Effects", "RPGRoll-Seasons", "SackResourcePack"] },
  { slug: "ranching", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "RPGRoll-FX", "RPGRoll-Effects", "RPGRoll-Seasons", "SackResourcePack", "Vault", "FreeMinecraftModels"] },
  {
    slug: "workers",
    hard: ["RPGRoll-Lib"],
    soft: ["RPGRoll", "RPGRoll-FX", "RPGRoll-Effects", "RPGRoll-Seasons", "RPGRoll-Ranching", "RPGRoll-Fishing", "RPGRoll-Guilds", "Vault", "SackResourcePack"],
  },
  { slug: "economy", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "Vault", "PlaceholderAPI", "RPGRoll-Guilds", "RPGRoll-Seasons", "RPGRoll-Items", "RPGRoll-Enchantments", "RPGRoll-Furniture", "RPGRoll-Machines"] },
  { slug: "crafting", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "RPGRoll-Items", "RPGRoll-Economy", "RPGRoll-Guilds", "RPGRoll-Seasons", "SackResourcePack"] },
  { slug: "tab", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "ProtocolLib", "PlaceholderAPI", "SackResourcePack"] },
  { slug: "extras", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll", "RPGRoll-TAB", "RPGRoll-Seasons", "RPGRoll-Items", "PlaceholderAPI", "Vault"] },
  {
    slug: "traps",
    hard: ["RPGRoll-Lib"],
    soft: ["RPGRoll", "RPGRoll-Items", "RPGRoll-Effects", "RPGRoll-Mobs", "RPGRoll-FX", "RPGRoll-Guilds", "PlaceholderAPI", "SackResourcePack"],
  },
  { slug: "furniture", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "Vault"] },
  { slug: "recipes", hard: ["RPGRoll-Lib"], soft: ["RPGRoll", "RPGRoll-Crafting", "RPGRoll-Items", "RPGRoll-Furniture", "RPGRoll-Extras", "SackResourcePack"] },
  { slug: "machines", hard: ["RPGRoll-Lib"], soft: ["Vault", "GriefPrevention", "RPGRoll-Items", "RPGRoll-Crates", "SackResourcePack"] },
  { slug: "utilities", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "WorldGuard", "GriefPrevention", "RPGRoll-Recipes"] },
  { slug: "vehicles", hard: ["RPGRoll-Lib", "RPGRoll-Utilities"], soft: ["SackResourcePack", "RPGRoll-Workers"] },
  { slug: "cooking", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll-Recipes", "RPGRoll-Extras", "RPGRoll-Effects", "RPGRoll-Seasons", "Vault", "WorldGuard", "Nexo", "ItemsAdder", "Oraxen"] },
  { slug: "structures", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "WorldEdit", "FastAsyncWorldEdit", "WorldGuard", "GriefPrevention", "Vault", "floodgate", "RPGRoll-Items", "RPGRoll-Furniture", "MythicMobs"] },
  {
    slug: "traders",
    hard: ["RPGRoll-Lib"],
    soft: ["SackResourcePack", "RPGRoll-Economy", "Vault", "RPGRoll-Items", "RPGRoll-NPCs", "RPGRoll-Mobs", "RPGRoll-Ascension", "RPGRoll-Quests", "RPGRoll-Crafting", "RPGRoll-Seasons", "RPGRoll-Dungeons", "RPGRoll-Structures", "RPGRoll-Cooking", "FreeMinecraftModels", "PlaceholderAPI", "ItemsAdder", "Oraxen", "Nexo"],
  },
  { slug: "combat", hard: ["RPGRoll-Lib"], soft: ["SackResourcePack", "RPGRoll-Items", "RPGRoll-Extras", "RPGRoll-Effects", "RPGRoll-Guilds", "RPGRoll-Magic", "PlaceholderAPI"] },
  { slug: "worldforge", hard: [], soft: [] },
  {
    slug: "pass",
    hard: ["RPGRoll-Lib"],
    soft: ["RPGRoll", "RPGRoll-Quests", "RPGRoll-Mobs", "RPGRoll-Crates", "RPGRoll-Items", "Votifier", "Vault", "SackResourcePack"],
  },
  // SackResourcePack es un pipeline independiente: no depende de RPGRoll; solo
  // arranca después de FreeMinecraftModels si está.
  { slug: "sackresourcepack", hard: [], soft: ["FreeMinecraftModels"] },
];
