import { useI18n, fill, type Locale } from "../i18n";

const COPY: Record<Locale, string> = {
  es: "Desde la {version} necesita {lib} o posterior (gratis): actualízala primero, porque con una anterior este módulo {link}.",
  en: "Since {version} it needs {lib} or later (free): update it first, because with an older one this module {link}.",
  pt: "Desde a {version} precisa do {lib} ou posterior (grátis): atualize-o primeiro, porque com um anterior este módulo {link}.",
};
const LINK: Record<Locale, string> = { es: "se desactiva al arrancar", en: "disables itself at startup", pt: "se desativa ao iniciar" };

/** Aviso de la RPGRoll-Lib que exige un módulo; va en su sección de requisitos. */
export function LibMinima({ version }: { version: string }) {
  const { locale } = useI18n();
  return (
    <p>
      {fill(COPY[locale], {
        version,
        lib: <strong>RPGRoll-Lib 1.1.16</strong>,
        link: (
          <a href="/troubleshooting#lib-vieja" className="underline">
            {LINK[locale]}
          </a>
        ),
      })}
    </p>
  );
}
