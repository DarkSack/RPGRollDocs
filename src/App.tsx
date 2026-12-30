import { useEffect } from "react";
import { useRoute } from "./hooks/useRoute";
import { useTheme } from "./hooks/useTheme";
import { useDocVersion } from "./hooks/useDocVersion";
import { Layout } from "./components/layout/Layout";
import { LocaleProvider, useI18n, localizedPageLabel } from "./i18n";
import { allSlugs, pageTitle } from "./content/nav";
import { addons } from "./content/addons";
import { DEFAULT_DESCRIPTION, SITE_URL, pageDescriptions, pagePath } from "./content/seo";

import { Home } from "./pages/Home";
import { Architecture } from "./pages/Architecture";
import { PlayerSystem } from "./pages/PlayerSystem";
import { RacesClasses } from "./pages/RacesClasses";
import { StatsCombat } from "./pages/StatsCombat";
import { SkillsTraits } from "./pages/SkillsTraits";
import { Jobs } from "./pages/Jobs";
import { Progression } from "./pages/Progression";
import { Npcs } from "./pages/Npcs";
import { Items } from "./pages/Items";
import { Enchantments } from "./pages/Enchantments";
import { Quests } from "./pages/Quests";
import { Ascension } from "./pages/Ascension";
import { Mobs } from "./pages/Mobs";
import { Chat } from "./pages/Chat";
import { Guilds } from "./pages/Guilds";
import { Crates } from "./pages/Crates";
import { Dungeons } from "./pages/Dungeons";
import { Traps } from "./pages/Traps";
import { Pass } from "./pages/Pass";
import { Furniture } from "./pages/Furniture";
import { Recipes } from "./pages/Recipes";
import { Structures } from "./pages/Structures";
import { Traders } from "./pages/Traders";
import { Combat } from "./pages/Combat";
import { Utilities } from "./pages/Utilities";
import { Vehicles } from "./pages/Vehicles";
import { Cooking } from "./pages/Cooking";
import { Disasters } from "./pages/Disasters";
import { Emotes } from "./pages/Emotes";
import { Machines } from "./pages/Machines";
import { WorldForge } from "./pages/WorldForge";
import { Particles } from "./pages/Particles";
import { Effects } from "./pages/Effects";
import { Magic } from "./pages/Magic";
import { Seasons } from "./pages/Seasons";
import { Fishing } from "./pages/Fishing";
import { SackResourcePack } from "./pages/SackResourcePack";
import { Ranching } from "./pages/Ranching";
import { Workers } from "./pages/Workers";
import { Economy } from "./pages/Economy";
import { Crafting } from "./pages/Crafting";
import { Tab } from "./pages/Tab";
import { Extras } from "./pages/Extras";
import { RoomDesigner } from "./pages/RoomDesigner";
import { TabDesigner } from "./pages/TabDesigner";
import { Commands } from "./pages/Commands";
import { Permissions } from "./pages/Permissions";
import { Configuration } from "./pages/Configuration";
import { Database } from "./pages/Database";
import { Api } from "./pages/Api";
import { QuickStart } from "./pages/QuickStart";
import { Requirements } from "./pages/Requirements";
import { Integrations } from "./pages/Integrations";
import { Placeholders } from "./pages/Placeholders";
import { Troubleshooting } from "./pages/Troubleshooting";

function App({ initialRoute }: { initialRoute?: string }) {
  return (
    <LocaleProvider>
      <Console initialRoute={initialRoute} />
    </LocaleProvider>
  );
}

function Console({ initialRoute }: { initialRoute?: string }) {
  const [route, navigate] = useRoute(initialRoute);
  const [theme, toggleTheme] = useTheme();
  const [version, setVersion] = useDocVersion();
  const { locale } = useI18n();

  const known = allSlugs.includes(route);
  const title = localizedPageLabel(route, pageTitle(route), locale);
  const fullTitle = !known
    ? "Página no encontrada — RPGRoll Docs"
    : route === "inicio"
      ? "RPGRoll — Docs"
      : `${title} — RPGRoll Docs`;

  // El primer HTML ya trae estos datos (los escribe scripts/prerender.mjs);
  // esto los mantiene al día cuando se navega sin recargar.
  useEffect(() => {
    document.title = fullTitle;
    const description =
      pageDescriptions[route] ?? addons.find((a) => a.slug === route)?.blurb ?? DEFAULT_DESCRIPTION;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", SITE_URL + pagePath(route));
    setMeta('link[rel="canonical"]', "href", SITE_URL + pagePath(route));
    setMeta('meta[name="robots"]', "content", known ? "index, follow" : "noindex");

    // `/dungeons#pegar-estructura`: la sección no existe hasta que la página
    // nueva se pinta, así que el salto nativo del navegador llega tarde.
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [route, fullTitle, known]);

  return (
    <Layout
      current={route}
      onNavigate={navigate}
      theme={theme}
      onToggleTheme={toggleTheme}
      version={version}
      onVersionChange={setVersion}
    >
      <Page route={route} onNavigate={navigate} />
    </Layout>
  );
}

function Page({ route, onNavigate }: { route: string; onNavigate: (slug: string) => void }) {
  switch (route) {
    case "inicio":
      return <Home onNavigate={onNavigate} />;
    case "arquitectura":
      return <Architecture onNavigate={onNavigate} />;
    case "jugadores":
      return <PlayerSystem onNavigate={onNavigate} />;
    case "razas-clases":
      return <RacesClasses onNavigate={onNavigate} />;
    case "stats-combate":
      return <StatsCombat onNavigate={onNavigate} />;
    case "habilidades-traits":
      return <SkillsTraits onNavigate={onNavigate} />;
    case "trabajos":
      return <Jobs onNavigate={onNavigate} />;
    case "progresion":
      return <Progression onNavigate={onNavigate} />;
    case "npcs":
      return <Npcs onNavigate={onNavigate} />;
    case "items":
      return <Items onNavigate={onNavigate} />;
    case "encantamientos":
      return <Enchantments onNavigate={onNavigate} />;
    case "quests":
      return <Quests onNavigate={onNavigate} />;
    case "ascension":
      return <Ascension onNavigate={onNavigate} />;
    case "mobs":
      return <Mobs onNavigate={onNavigate} />;
    case "chat":
      return <Chat onNavigate={onNavigate} />;
    case "guilds":
      return <Guilds onNavigate={onNavigate} />;
    case "crates":
      return <Crates onNavigate={onNavigate} />;
    case "dungeons":
      return <Dungeons onNavigate={onNavigate} />;
    case "pass":
      return <Pass onNavigate={onNavigate} />;
    case "furniture":
      return <Furniture onNavigate={onNavigate} />;
    case "recipes":
      return <Recipes onNavigate={onNavigate} />;
    case "structures":
      return <Structures onNavigate={onNavigate} />;
    case "traders":
      return <Traders onNavigate={onNavigate} />;
    case "combat":
      return <Combat onNavigate={onNavigate} />;
    case "utilities":
      return <Utilities onNavigate={onNavigate} />;
    case "vehicles":
      return <Vehicles onNavigate={onNavigate} />;
    case "cooking":
      return <Cooking onNavigate={onNavigate} />;
    case "worldforge":
      return <WorldForge onNavigate={onNavigate} />;
    case "machines":
      return <Machines onNavigate={onNavigate} />;
    case "traps":
      return <Traps onNavigate={onNavigate} />;
    case "rpgroll-particles":
      return <Particles onNavigate={onNavigate} />;
    case "rpgroll-effects":
      return <Effects onNavigate={onNavigate} />;
    case "magic":
      return <Magic onNavigate={onNavigate} />;
    case "disasters":
      return <Disasters onNavigate={onNavigate} />;
    case "emotes":
      return <Emotes onNavigate={onNavigate} />;
    case "seasons":
      return <Seasons onNavigate={onNavigate} />;
    case "fishing":
      return <Fishing onNavigate={onNavigate} />;
    case "sackresourcepack":
      return <SackResourcePack onNavigate={onNavigate} />;
    case "ranching":
      return <Ranching onNavigate={onNavigate} />;
    case "workers":
      return <Workers onNavigate={onNavigate} />;
    case "economy":
      return <Economy onNavigate={onNavigate} />;
    case "crafting":
      return <Crafting onNavigate={onNavigate} />;
    case "tab":
      return <Tab onNavigate={onNavigate} />;
    case "extras":
      return <Extras onNavigate={onNavigate} />;
    case "room-designer":
      return <RoomDesigner onNavigate={onNavigate} />;
    case "tab-designer":
      return <TabDesigner onNavigate={onNavigate} />;
    case "comandos":
      return <Commands onNavigate={onNavigate} />;
    case "permisos":
      return <Permissions onNavigate={onNavigate} />;
    case "configuracion":
      return <Configuration onNavigate={onNavigate} />;
    case "base-de-datos":
      return <Database onNavigate={onNavigate} />;
    case "api":
      return <Api onNavigate={onNavigate} />;
    case "primeros-pasos":
      return <QuickStart onNavigate={onNavigate} />;
    case "requisitos":
      return <Requirements onNavigate={onNavigate} />;
    case "integraciones":
      return <Integrations onNavigate={onNavigate} />;
    case "placeholders":
      return <Placeholders onNavigate={onNavigate} />;
    case "troubleshooting":
      return <Troubleshooting onNavigate={onNavigate} />;
    default:
      return <NotFound />;
  }
}

function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-semibold" style={{ color: "var(--text)" }}>
        Esta página no existe
      </h1>
      <p className="mt-4">
        Puede que el enlace sea antiguo o tenga una errata. Usa el buscador (Ctrl/Cmd+K) o vuelve a la{" "}
        <a className="underline" href="/">
          introducción
        </a>
        .
      </p>
    </>
  );
}

/** Actualiza un atributo de una etiqueta del `<head>`, si existe. */
function setMeta(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

export default App;
