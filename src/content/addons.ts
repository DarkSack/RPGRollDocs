import type { ComponentType } from "react";
import type { IconProps } from "../components/icons/Icon";
import {
  NpcIcon,
  UsersIcon,
  GemIcon,
  WandIcon,
  FlagIcon,
  LayersIcon,
  SwordIcon,
  ChatIcon,
  ShieldIcon,
  BoxesIcon,
  CompassIcon,
  ArmchairIcon,
  HardHatIcon,
  BookIcon,
  SparklesIcon,
  HeartPulseIcon,
  LeafIcon,
  FishIcon,
  PackageIcon,
  RabbitIcon,
  RobotIcon,
  CoinsIcon,
  HammerIcon,
  TableListIcon,
  WrenchIcon,
  CubeIcon,
  AlertTriangleIcon,
  CalendarIcon,
  FactoryIcon,
  GridIcon,
} from "../components/icons/Icon";

export interface AddonMeta {
  slug: string;
  icon: ComponentType<IconProps>;
  /** Descripción de una línea para la grilla de la home. */
  blurb: string;
  /** Tono de acento para el ícono en la grilla (paleta ya usada en Badge). */
  tone: "violet" | "green" | "amber" | "red" | "blue" | "neutral";
}

/**
 * Metadata visual (ícono, blurb, tono) para los 24 addons oficiales — separado
 * de content/nav.ts a propósito para no tocar la forma de NavItem/NavSection
 * que ya consumen Sidebar/PrevNext/search.ts. Sidebar y Home leen de acá.
 */
export const addons: AddonMeta[] = [
  { slug: "npcs", icon: NpcIcon, blurb: "NPCs con diálogo, tiendas y acciones condicionales.", tone: "blue" },
  { slug: "items", icon: GemIcon, blurb: "Ítems custom: rareza, sockets, stats, skins y recetas.", tone: "violet" },
  { slug: "encantamientos", icon: SparklesIcon, blurb: "Encantamientos con niveles, triggers y condiciones propias.", tone: "amber" },
  { slug: "quests", icon: FlagIcon, blurb: "Misiones multi-etapa con objetivos, regiones y recompensas.", tone: "green" },
  { slug: "ascension", icon: LayersIcon, blurb: "Evolución de raza, prestigio, afinidades y legado post-max-level.", tone: "violet" },
  { slug: "mobs", icon: SwordIcon, blurb: "Mobs y jefes con IA simulada, fases y motor de combate propio.", tone: "red" },
  { slug: "chat", icon: ChatIcon, blurb: "Canales, idiomas, roles de chat y emotes.", tone: "blue" },
  { slug: "guilds", icon: ShieldIcon, blurb: "Guilds y teams con roles, permisos y misiones grupales.", tone: "blue" },
  { slug: "crates", icon: BoxesIcon, blurb: "Cajas con recompensas ponderadas y ruleta animada.", tone: "amber" },
  { slug: "dungeons", icon: CompassIcon, blurb: "Mazmorras por salas, instancias para cada grupo y ruinas naturales.", tone: "red" },
  { slug: "rpgroll-particles", icon: SparklesIcon, blurb: "Librería de partículas y sonido reusable por otros addons.", tone: "violet" },
  { slug: "rpgroll-effects", icon: HeartPulseIcon, blurb: "Motor de efectos de estado: stacking, inmunidades y componentes.", tone: "red" },
  { slug: "magic", icon: WandIcon, blurb: "Hechizos por pipeline de componentes, runas y grimorios.", tone: "violet" },
  { slug: "seasons", icon: LeafIcon, blurb: "Calendario, clima, temperatura y vegetación dinámica.", tone: "green" },
  { slug: "disasters", icon: AlertTriangleIcon, blurb: "Tornados, terremotos, meteoritos y más: destrucción real que se regenera, con niveles y aviso.", tone: "red" },
  { slug: "emotes", icon: UsersIcon, blurb: "Emotes y animaciones del jugador con BetterModel: menú, favoritos, desbloqueos y conjuros de Magic.", tone: "violet" },
  { slug: "fishing", icon: FishIcon, blurb: "Especies, cañas, carnadas y minijuego de forcejeo.", tone: "blue" },
  { slug: "sackresourcepack", icon: PackageIcon, blurb: "Pipeline de resource pack: fusión, build, distribución.", tone: "neutral" },
  { slug: "ranching", icon: RabbitIcon, blurb: "Genética, linaje, reproducción y bienestar animal.", tone: "green" },
  { slug: "workers", icon: RobotIcon, blurb: "NPCs trabajadores autónomos con IA por reglas y salario.", tone: "amber" },
  { slug: "economy", icon: CoinsIcon, blurb: "Wallets, bancos, mercado dinámico, subastas y empresas.", tone: "amber" },
  { slug: "crafting", icon: HammerIcon, blurb: "Recetas y estaciones custom + puente con estaciones vanilla.", tone: "violet" },
  { slug: "tab", icon: TableListIcon, blurb: "TabList, scoreboard, nametags y bossbars por placeholders.", tone: "blue" },
  { slug: "extras", icon: WrenchIcon, blurb: "Sed, stamina, temperatura y condiciones de supervivencia.", tone: "green" },
  { slug: "traps", icon: AlertTriangleIcon, blurb: "Trampas, torretas y mecanismos configurables: triggers, condiciones, cadenas y bloques protegidos.", tone: "red" },
  { slug: "pass", icon: CalendarIcon, blurb: "Pase de temporada gratis y premium, misiones, recompensa diaria y votos.", tone: "amber" },
  { slug: "furniture", icon: ArmchairIcon, blurb: "Muebles con modelo 3D: asientos, almacén, luz, carpintero y versiones por madera y color.", tone: "amber" },
  { slug: "recipes", icon: BookIcon, blurb: "Recetario al estilo JEI: cómo se hace y para qué sirve todo, de cualquier plugin.", tone: "violet" },
  { slug: "machines", icon: FactoryIcon, blurb: "Hornos por niveles, spawners con mejoras y pila, y canteras que excavan solas.", tone: "neutral" },
  { slug: "utilities", icon: FactoryIcon, blurb: "Energía, cables, tanques, mesas, 41 máquinas, tuberías y almacén en red con pedidos, sin mods en el cliente.", tone: "blue" },
  { slug: "vehicles", icon: FactoryIcon, blurb: "64 vehículos que se conducen: excavadoras, grúas, taladoras, plantas móviles y coches, con módulos y carreteras.", tone: "amber" },
  { slug: "cooking", icon: LeafIcon, blurb: "Cocina por pasos: 76 platos, 37 cultivos, cocinas conectadas, nutrición, restaurantes y concursos.", tone: "green" },
  { slug: "structures", icon: HardHatIcon, blurb: "Mesa de construcción de tres niveles (Constructor, Ingeniero, Arquitecto): se fabrica, se mejora en el sitio y se comparte con jugadores de confianza.", tone: "amber" },
  { slug: "traders", icon: CoinsIcon, blurb: "Veinte comerciantes con stock, precios que se mueven, reputación y encargos, y puestos para que vendan los jugadores.", tone: "amber" },
  { slug: "combat", icon: SwordIcon, blurb: "Combate sin mods: 25 familias de armas con combos, técnicas, guardia, parry, esquiva y maestrías, y 34 armas con modelo propio.", tone: "red" },
  { slug: "worldforge", icon: GridIcon, blurb: "Mundos como Multiverse, terrenos al estilo Terralith, dimensiones nuevas y regeneración con respaldo. Sin RPGRoll-Lib.", tone: "green" },
];

export function addonMeta(slug: string): AddonMeta | undefined {
  return addons.find((a) => a.slug === slug);
}

/** Ícono genérico de respaldo para nav items que no son addons (secciones core, referencia). */
export const DefaultNavIcon = CubeIcon;
