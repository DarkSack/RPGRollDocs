import { Kbd } from "../components/ui";
import { useI18n, fill, type Locale } from "../i18n";

const COPY: Record<Locale, string> = {
  es: "Con SackResourcePack instalado, todos los menús de este módulo llevan su propio fondo dibujado: el arte viene en el jar y se registra solo. Al actualizar desde una versión anterior a la {version}, pon {pack} en {config} a {auto} (el archivo que ya tenías lo trae vacío), reinicia y ejecuta {publish}; hasta entonces, y a quien no acepte el paquete, se le ven los menús de cofre normales. {empty} los deja siempre de cofre. Si usas un paquete tuyo, tiene que traer todos los fondos y modelos de {assets}.",
  en: "With SackResourcePack installed, every menu of this module has its own drawn background: the art ships in the jar and registers itself. When updating from a version older than {version}, set {pack} in {config} to {auto} (the file you already have leaves it empty), restart and run {publish}; until then, and for anyone who does not accept the pack, the regular chest menus are shown. {empty} always keeps the chest menus. If you use your own pack, it must include every background and model in {assets}.",
  pt: "Com o SackResourcePack instalado, todos os menus deste módulo têm seu próprio fundo desenhado: a arte vem no jar e se registra sozinha. Ao atualizar de uma versão anterior à {version}, coloque {pack} no {config} em {auto} (o arquivo que você já tem o traz vazio), reinicie e execute {publish}; até lá, e para quem não aceitar o pacote, aparecem os menus de baú normais. {empty} mantém sempre os de baú. Se você usa um pacote próprio, ele precisa trazer todos os fundos e modelos de {assets}.",
};

/** Cómo encender los fondos dibujados de un módulo que los trae en el jar; va en su sección de menús. */
export function MenusDibujados({ module, version }: { module: string; version: string }) {
  const { locale } = useI18n();
  return (
    <p>
      {fill(COPY[locale], {
        version,
        publish: <Kbd>/srp publish</Kbd>,
        pack: <code>menus.pack</code>,
        config: <code>config.yml</code>,
        auto: <code>auto</code>,
        empty: <code>""</code>,
        assets: <code>{`resourcepack/assets/rpgroll_${module}`}</code>,
      })}
    </p>
  );
}
