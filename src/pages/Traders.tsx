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
import { TRADERS_COPY } from "./copy/traders";

const mono = "font-mono text-xs";

const TRADE_YAML =
  "id: mi_pico\n" +
  "direction: SELL_TO_PLAYER      # el jugador compra; BUY_FROM_PLAYER = el jugador vende\n" +
  "costs:                         # lo que entrega el jugador\n" +
  "  - { item: iron_ingot, amount: 3 }\n" +
  "result:                        # lo que recibe\n" +
  "  - { item: iron_pickaxe, amount: 1 }\n" +
  "max-uses: 3                    # 0 = sin límite\n" +
  "price: { base: 120, min: 60, max: 240 }\n" +
  "requires: { reputation: known }   # opcional\n";

const TRADER_YAML =
  "id: mi_herrero\n" +
  'display-name: "&7Mi herrero"\n' +
  "trades: [mi_pico]\n" +
  "stock:\n" +
  "  scope: PLAYER                # PLAYER, TRADER o GLOBAL\n" +
  "  restock: { every: 2h }\n" +
  'body: "villager:toolsmith"\n' +
  "spawn:\n" +
  "  type: BIOME\n" +
  "  biomes: [plains, meadow]\n" +
  '  hours: "06:00-18:00"\n' +
  "  rarity: uncommon\n";

const CONTRACT_YAML =
  "boards:\n" +
  "  campo:\n" +
  '    name: "&6Tablero del campo"\n' +
  "    daily: 2\n" +
  "    weekly: 1\n" +
  "    special-chance: 0.15\n" +
  "    templates: [cosecha]\n" +
  "templates:\n" +
  "  cosecha:\n" +
  "    type: FARM\n" +
  '    title: "&aCosecha"\n' +
  "    icon: WHEAT\n" +
  "    slot: daily                # daily, weekly o special\n" +
  "    duration: 24h\n" +
  "    variants:\n" +
  '      trigo_32: { name: "32 de trigo", crop: WHEAT, amount: 32, reward: { money: 30, reputation: { farmer: 8 } } }\n';

const EVENT_YAML = "components:\n  - type: COMMAND\n    command: \"rpgtraders event %world% vacio 20m\"\n";

const STORAGE_YAML =
  "storage:\n" +
  "  type: mysql                  # sqlite (por defecto) o mysql\n" +
  "  mysql:\n" +
  "    host: localhost\n" +
  "    port: 3306\n" +
  "    database: rpgrolltraders\n" +
  "    user: root\n" +
  '    password: ""\n';

/** Filas de dos columnas: lo escrito en código y su explicación. */
function Rows({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <Table>
      <Thead>
        <Th>{head[0]}</Th>
        <Th>{head[1]}</Th>
      </Thead>
      <tbody>
        {rows.map(([key, what]) => (
          <Tr key={key}><Td className={mono}>{key}</Td><Td>{what}</Td></Tr>
        ))}
      </tbody>
    </Table>
  );
}

export function Traders({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const { locale } = useI18n();
  const c = TRADERS_COPY[locale];

  return (
    <>
      <PageHeader title={c.title} slug="traders">
        {c.intro}
      </PageHeader>
      <Screenshot src="/capturas/traders/oficios.webp" alt={c.altTrades} caption={c.shotTrades} />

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
        <li>{fill(c.i2, { file: <code>plugins/RPGRoll-Traders/license.yml</code>, placeholder: <code>%%__LICENSE__%%</code> })}</li>
        <li>{fill(c.i3, { publish: <code>/srp publish</code> })}</li>
      </ol>
      <p>{fill(c.updateBody, { dir: <code>.rpgroll/actualizaciones/</code> })}</p>

      <SectionHeading id="primeros-pasos">{c.firstTitle}</SectionHeading>
      <CodeBlock language="text" code={c.firstCode} />
      <p>{c.firstBody}</p>
      <div className="max-w-sm">
        <Screenshot src="/capturas/traders/tienda.webp" alt={c.altShop} caption={c.shotShop} />
      </div>

      <SectionHeading id="comerciantes">{c.catTitle}</SectionHeading>
      <p>{c.catBody}</p>
      <Table>
        <Thead>
          <Th>{c.thId}</Th>
          <Th>{c.thTrader}</Th>
          <Th>{c.thWhere}</Th>
        </Thead>
        <tbody>
          {c.traders.map(([id, name, where]) => (
            <Tr key={id}><Td className={mono}>{id}</Td><Td>{name}</Td><Td className="min-w-48">{where}</Td></Tr>
          ))}
        </tbody>
      </Table>
      <Screenshot src="/capturas/traders/goblins.webp" alt={c.altGoblins} caption={c.shotGoblins} />
      <p>{fill(c.catOff, { cmd: <code>/rpgtraders remove &lt;id&gt;</code>, enabled: <code>enabled: false</code> })}</p>

      <SectionHeading id="crear">{c.createTitle}</SectionHeading>
      <p>{fill(c.createGame, { cmd: <code>/rpgtraders create mi_herrero</code>, admin: <code>/rpgtraders admin</code> })}</p>
      <div className="max-w-sm">
        <Screenshot src="/capturas/traders/editor.webp" alt={c.altEditor} caption={c.shotEditor} />
      </div>
      <p>{fill(c.createYaml, { ref: <code>_reference_full.yml</code>, reload: <code>/rpgtraders reload</code> })}</p>
      <CodeBlock language="yaml" filename="trades/mi_pico.yml" code={TRADE_YAML} />
      <CodeBlock language="yaml" filename="traders/mi_herrero.yml" code={TRADER_YAML} />
      <SectionHeading id="items" level={3}>{c.itemsTitle}</SectionHeading>
      <Rows head={[c.thWrite, c.thWhat]} rows={c.itemRefs} />
      <p>{c.cleanBody}</p>
      <SectionHeading id="stock" level={3}>{c.stockTitle}</SectionHeading>
      <Rows head={["scope", c.thWhat]} rows={c.scopes} />
      <p>
        {fill(c.stockBody, {
          every: <code>every</code>,
          at: <code>at</code>,
          min: <code>min</code>,
          max: <code>max</code>,
          perDay: <code>per-day</code>,
          rotation: <code>rotation</code>,
          unique: <code>kind: UNIQUE</code>,
          unlockable: <code>kind: UNLOCKABLE</code>,
        })}
      </p>

      <SectionHeading id="aparicion">{c.spawnTitle}</SectionHeading>
      <p>{fill(c.spawnBody, { file: <code>spawn.yml</code>, block: <code>spawn:</code> })}</p>
      <Rows head={["spawn.type", c.thWhere]} rows={c.spawnTypes} />
      <p>{c.spawnConditions}</p>
      <p>{fill(c.eventBody, { cmd: <code>/rpgtraders event &lt;mundo&gt; &lt;evento&gt; [duración|stop]</code>, dir: <code>events/</code> })}</p>
      <CodeBlock language="yaml" code={EVENT_YAML} />

      <SectionHeading id="cuerpos">{c.bodyTitle}</SectionHeading>
      <Rows head={["body", c.thWhat]} rows={c.bodies} />
      <p>{fill(c.bodyBody, { fallback: <code>fallback-body</code>, biome: <code>body-by-biome</code> })}</p>

      <SectionHeading id="precios">{c.priceTitle}</SectionHeading>
      <p>{fill(c.priceBody, { base: <code>price.base</code>, file: <code>economy.yml</code> })}</p>
      <ul>
        {c.priceParts.map((part) => <li key={part}>{part}</li>)}
      </ul>
      <p>{c.currencyBody}</p>
      <SectionHeading id="arbitraje" level={3}>{c.arbTitle}</SectionHeading>
      <p>
        {fill(c.arbBody, {
          cmd: <code>/rpgtraders audit arbitrage</code>,
          key: <code>arbitrage.on-cycle: disable</code>,
          spread: <code>min-spread</code>,
        })}
      </p>

      <SectionHeading id="reputacion">{c.repTitle}</SectionHeading>
      <p>{fill(c.repBody, { file: <code>reputation.yml</code> })}</p>
      <Table>
        <Thead>
          <Th>{c.thLevel}</Th>
          <Th>{c.thFrom}</Th>
          <Th>{c.thDiscount}</Th>
        </Thead>
        <tbody>
          {c.levels.map(([level, from, discount]) => (
            <Tr key={level}><Td>{level}</Td><Td>{from}</Td><Td>{discount}</Td></Tr>
          ))}
        </tbody>
      </Table>
      <p>{fill(c.factionBody, { dir: <code>factions/</code>, key: <code>ascension-faction</code> })}</p>

      <SectionHeading id="contratos">{c.conTitle}</SectionHeading>
      <p>{fill(c.conBody, { file: <code>contracts.yml</code> })}</p>
      <Rows head={["type", c.thWhat]} rows={c.contractTypes} />
      <CodeBlock language="yaml" filename="contracts.yml" code={CONTRACT_YAML} />
      <p>{fill(c.conAccess, { npc: <code>{"COMMAND: rpgtraders board mina {player}"}</code> })}</p>

      <SectionHeading id="puestos">{c.stallTitle}</SectionHeading>
      <p>{c.stallIntro}</p>
      <ol>
        <li>{fill(c.s1, { cmd: <code>/economy shop</code> })}</li>
        <li>{c.s2}</li>
        <li>{c.s3}</li>
        <li>{c.s4}</li>
      </ol>
      <p>{fill(c.stallConfig, { block: <code>stalls:</code>, file: <code>config.yml</code> })}</p>

      <SectionHeading id="objetos">{c.objTitle}</SectionHeading>
      <p>{fill(c.objBody, { file: <code>items.yml</code>, give: <code>/dar traders:&lt;id&gt;</code> })}</p>
      <Rows head={[c.thId, c.thWhat]} rows={c.objects} />

      <SectionHeading id="comandos">{c.cmdTitle}</SectionHeading>
      <p>{fill(c.cmdBody, { es: <code>/comerciantes</code>, en: <code>/traders</code> })}</p>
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

      <SectionHeading id="permisos">{c.permTitle}</SectionHeading>
      <p>{c.permBody}</p>
      <Rows head={[c.thPermission, c.thWhat]} rows={c.permissions} />

      <SectionHeading id="placeholders">Placeholders</SectionHeading>
      <p>{c.phBody}</p>
      <Rows head={["Placeholder", c.thWhat]} rows={c.placeholders} />

      <SectionHeading id="integraciones">{c.intTitle}</SectionHeading>
      <p>{fill(c.intBody, { file: <code>integrations.yml</code> })}</p>
      <Rows head={[c.thPlugin, c.thWhat]} rows={c.integrations} />

      <SectionHeading id="archivos">{c.filesTitle}</SectionHeading>
      <Rows head={[c.thFile, c.thWhat]} rows={c.files} />
      <p>{fill(c.reloadBody, { reload: <code>/rpgtraders reload</code> })}</p>
      <CodeBlock language="yaml" filename="config.yml" code={STORAGE_YAML} />
      <p>{c.dbBody}</p>

      <SectionHeading id="limites">{c.limitsTitle}</SectionHeading>
      <ul>
        {c.limits.map((limit) => <li key={limit}>{limit}</li>)}
      </ul>

      <SectionHeading id="problemas">{c.troubleTitle}</SectionHeading>
      <Table>
        <Thead>
          <Th>{c.thSymptom}</Th>
          <Th>{c.thLook}</Th>
        </Thead>
        <tbody>
          {c.troubles.map(([symptom, look]) => (
            <Tr key={symptom}><Td>{symptom}</Td><Td>{look}</Td></Tr>
          ))}
        </tbody>
      </Table>

      <PrevNext current="traders" onNavigate={onNavigate} />
    </>
  );
}
