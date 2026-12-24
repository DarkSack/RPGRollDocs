import {
  PageHeader,
  SectionHeading,
  Callout,
  CodeBlock,
  Table,
  Thead,
  Th,
  Tr,
  Td,
  PrevNext,
  Screenshot,
} from "../components/ui";
import { useI18n, fill } from "../i18n";
import { COMBAT_COPY } from "./copy/combat";

const mono = "font-mono text-xs";

const WEAPON_YAML =
  "id: mi_katana\n" +
  'display-name: "Mi katana"\n' +
  "family: katana                 # el nombre de un archivo de combos/\n" +
  "item:\n" +
  "  material: IRON_SWORD\n" +
  "  model: mipack:mi_katana      # opcional\n" +
  "  damage: 7\n" +
  "  speed: 1.5\n" +
  "  craft:                       # mesa de crafteo; el espacio es un hueco\n" +
  '    shape: ["  I", " I ", "L  "]\n' +
  "    keys: {I: IRON_INGOT, L: LEATHER}\n" +
  "attacks:                       # opcional: cambia un ataque de la familia solo para esta arma\n" +
  "  technique: {shape: thrust, reach: 7, radius: 0.8, windup: 8, recovery: 12, damage: 2.4, stamina: 15, cooldown: 320}\n";

const MAP_YAML =
  "id: mis_katanas\n" +
  'display-name: "Mis katanas"\n' +
  "family: katana\n" +
  "items:                         # ids de RPGRoll-Items\n" +
  "  - katana_carmesi\n";

/** Filas de dos columnas; `code` pone la primera en letra de código. */
function Rows({ head, rows, code }: { head: [string, string]; rows: [string, string][]; code?: boolean }) {
  return (
    <Table>
      <Thead>
        <Th>{head[0]}</Th>
        <Th>{head[1]}</Th>
      </Thead>
      <tbody>
        {rows.map(([key, what]) => (
          <Tr key={key}><Td className={code ? mono : "min-w-40"}>{key}</Td><Td>{what}</Td></Tr>
        ))}
      </tbody>
    </Table>
  );
}

function Rows3({ head, rows }: { head: [string, string, string]; rows: [string, string, string][] }) {
  return (
    <Table>
      <Thead>
        {head.map((title) => <Th key={title}>{title}</Th>)}
      </Thead>
      <tbody>
        {rows.map(([a, b, d]) => (
          <Tr key={a}><Td>{a}</Td><Td>{b}</Td><Td className="min-w-48">{d}</Td></Tr>
        ))}
      </tbody>
    </Table>
  );
}

export function Combat({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const { locale } = useI18n();
  const c = COMBAT_COPY[locale];

  return (
    <>
      <PageHeader title={c.title} slug="combat">
        {c.intro}
      </PageHeader>
      <Screenshot src="/capturas/combat/armas.webp" alt={c.altWeapons} caption={c.shotWeapons} />

      <SectionHeading id="requisitos">{c.reqTitle}</SectionHeading>
      <p>{fill(c.reqBody, { lib: <strong>RPGRoll-Lib 1.1.16</strong> })}</p>
      <Rows head={[c.thPlugin, c.thGives]} rows={c.plugins} />
      <Callout tone="warning" title={c.packTitle}>
        {fill(c.packBody, {
          publish: <code>/srp publish</code>,
          key: <code>distribution.required: true</code>,
          file: <code>plugins/SackResourcePack/config.yml</code>,
        })}
      </Callout>

      <SectionHeading id="instalacion">{c.installTitle}</SectionHeading>
      <ol>
        <li>{fill(c.i1, { dir: <code>plugins/</code> })}</li>
        <li>{fill(c.i2, { file: <code>plugins/RPGRoll-Combat/license.yml</code>, placeholder: <code>%%__LICENSE__%%</code> })}</li>
        <li>{fill(c.i3, { publish: <code>/srp publish</code> })}</li>
      </ol>
      <p>{fill(c.firstBody, { give: <code>/rpgcombat give Steve iron_katana</code>, menu: <code>/rpgcombat</code> })}</p>

      <SectionHeading id="ataques">{c.atkTitle}</SectionHeading>
      <Rows head={[c.thHow, c.thWhat]} rows={c.attacks} />
      <p>{c.atkBody}</p>
      <p>{c.targetBody}</p>

      <SectionHeading id="defensa">{c.defTitle}</SectionHeading>
      <Rows head={[c.thHow, c.thWhat]} rows={c.defence} />
      <p>{fill(c.defBody, { defense: <code>defense.yml</code>, stamina: <code>stamina.yml</code> })}</p>

      <SectionHeading id="familias">{c.famTitle}</SectionHeading>
      <Rows3 head={[c.thFamily, c.thHands, c.thPlays]} rows={c.families} />
      <Screenshot src="/capturas/combat/katana.webp" alt={c.altFamily} caption={c.shotFamily} />

      <SectionHeading id="armas">{c.gunTitle}</SectionHeading>
      <p>{fill(c.gunBody, { menu: <code>/rpgcombat</code> })}</p>
      <Rows3 head={[c.thWeapon, c.thForge, c.thDoes]} rows={c.specials} />
      <Screenshot src="/capturas/combat/arsenal.webp" alt={c.altArsenal} caption={c.shotArsenal} />
      <SectionHeading id="otras-armas" level={3}>{c.otherTitle}</SectionHeading>
      <Rows head={[c.thPlugin, c.thPlays]} rows={c.others} />

      <SectionHeading id="maestrias">{c.mastTitle}</SectionHeading>
      <p>{c.mastBody}</p>
      <Screenshot src="/capturas/combat/arbol.webp" alt={c.altTree} caption={c.shotTree} />
      <p>{fill(c.farmBody, { file: <code>mastery.yml</code> })}</p>

      <SectionHeading id="velocidad">{c.paceTitle}</SectionHeading>
      <p>
        {fill(c.paceBody, {
          speed: <code>attack_speed</code>,
          pen: <code>armor_penetration</code>,
          inspect: <code>/rpgcombat inspect</code>,
        })}
      </p>

      <SectionHeading id="crear">{c.createTitle}</SectionHeading>
      <p>
        {fill(c.createBody, {
          weapons: <code>weapons/</code>,
          readme: <code>_LEEME.txt</code>,
          combos: <code>combos/</code>,
          reload: <code>/rpgcombat reload</code>,
        })}
      </p>
      <CodeBlock language="yaml" filename="weapons/mi_katana.yml" code={WEAPON_YAML} />
      <p>{fill(c.modelBody, { model: <code>model</code>, itemModel: <code>item_model</code> })}</p>
      <p>{c.mapBody}</p>
      <CodeBlock language="yaml" filename="weapons/mis_katanas.yml" code={MAP_YAML} />

      <SectionHeading id="pvp">{c.pvpTitle}</SectionHeading>
      <p>
        {fill(c.pvpBody, {
          pvp: <code>pvp</code>,
          animals: <code>damage-animals</code>,
          file: <code>pvp.yml</code>,
          worlds: <code>disabled-worlds</code>,
          config: <code>config.yml</code>,
        })}
      </p>
      <p>{c.grimBody}</p>

      <SectionHeading id="comandos">{c.cmdTitle}</SectionHeading>
      <p>{fill(c.cmdBody, { es: <code>/combate</code>, en: <code>/combat</code> })}</p>
      <Table>
        <Thead>
          <Th>{c.thCommand}</Th>
          <Th>{c.thWhat}</Th>
          <Th>{c.thPermission}</Th>
        </Thead>
        <tbody>
          {c.commands.map(([cmd, what, perm]) => (
            <Tr key={cmd}><Td className={mono}>{cmd}</Td><Td className="min-w-48">{what}</Td><Td className={mono}>{perm}</Td></Tr>
          ))}
        </tbody>
      </Table>
      <p>{fill(c.permBody, { use: <code>rpgcombat.use</code>, admin: <code>rpgcombat.admin.*</code> })}</p>

      <SectionHeading id="placeholders">Placeholders</SectionHeading>
      <p>{c.phBody}</p>
      <Rows code head={["Placeholder", c.thWhat]} rows={c.placeholders} />

      <SectionHeading id="archivos">{c.filesTitle}</SectionHeading>
      <Rows code head={[c.thFile, c.thWhat]} rows={c.files} />

      <SectionHeading id="eventos">{c.apiTitle}</SectionHeading>
      <p>{fill(c.apiBody, { pkg: <code>com.sack.rpgroll.combat.api</code> })}</p>
      <Rows code head={["Event", c.thWhat]} rows={c.events} />

      <SectionHeading id="limites">{c.limitsTitle}</SectionHeading>
      <ul>
        {c.limits.map((limit) => <li key={limit}>{limit}</li>)}
      </ul>

      <SectionHeading id="problemas">{c.troubleTitle}</SectionHeading>
      <Rows head={[c.thSymptom, c.thLook]} rows={c.troubles} />

      <PrevNext current="combat" onNavigate={onNavigate} />
    </>
  );
}
