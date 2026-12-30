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
import { UTILITIES_COPY } from "./copy/utilities";

const mono = "font-mono text-xs";

/** energy.yml: nivel, búfer y transferencia. */
const TIERS = [
  ["T1", "10 000 RE", "100 RE"],
  ["T2", "100 000 RE", "500 RE"],
  ["T3", "1 000 000 RE", "2 000 RE"],
  ["T4", "10 000 000 RE", "10 000 RE"],
  ["T5", "100 000 000 RE", "50 000 RE"],
];

const BLOCK_YAML =
  "# plugins/RPGRoll-Utilities/blocks/gen_madera.yml\n" +
  "type: generator_fuel\n" +
  "enabled: true\n" +
  "tier: 1\n" +
  "name:\n" +
  '  es: "Generador de madera"\n' +
  '  en: "Wood generator"\n' +
  '  pt_BR: "Gerador a madeira"\n' +
  "re-per-tick: 5\n" +
  "fuels:                         # ticks\n" +
  "  OAK_LOG: 300\n" +
  "  BIRCH_LOG: 300\n" +
  "craft: {tier: 1, ingredients: {casing_basic: 1, FURNACE: 1, coil: 1}}\n";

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

function Rows3({ head, rows }: { head: [string, string, string]; rows: string[][] }) {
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

export function Utilities({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const { locale } = useI18n();
  const c = UTILITIES_COPY[locale];
  const shot = (key: string, file = key) => (
    <Screenshot src={`/capturas/utilities/${file}.webp`} alt={c.shots[key][0]} caption={c.shots[key][1]} />
  );

  return (
    <>
      <PageHeader title={c.title} slug="utilities">
        {c.intro}
      </PageHeader>
      <Callout tone="info" title={c.earlyTitle}>{c.earlyBody}</Callout>
      {shot("sala")}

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
        <li>
          {fill(c.i2, {
            a: <code>plugins/RPGRoll-Utilities/license.yml</code>,
            b: <code>plugins/RPGRoll-Utilities-Machines/license.yml</code>,
            c: <code>plugins/RPGRoll-Utilities-Transport/license.yml</code>,
            d: <code>plugins/RPGRoll-Utilities-Storage/license.yml</code>,
            placeholder: <code>%%__LICENSE__%%</code>,
          })}
        </li>
        <li>{fill(c.i3, { publish: <code>/srp publish</code> })}</li>
        <li>{fill(c.i4, { validate: <code>/rpgu validate</code> })}</li>
      </ol>

      <SectionHeading id="empezar">{c.startTitle}</SectionHeading>
      <p>{c.startBody}</p>
      <ol>
        {c.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <CodeBlock language="text" filename={c.startShape} code={"C I C\nC T C\nS S S\n"} />
      {shot("mesa", "mesa-menu")}
      <p>{fill(c.recipesBody, { recipes: <code>/rpgu recipes</code> })}</p>

      <SectionHeading id="energia">{c.energyTitle}</SectionHeading>
      <p>{c.energyBody}</p>
      {shot("energia")}
      <Rows3 head={[c.thTier, c.thStore, c.thMove]} rows={TIERS} />
      <Rows3 head={[c.thGen, c.thMakes, c.thBurns]} rows={c.generators} />
      <p>{c.batteryBody}</p>

      <SectionHeading id="fluidos">{c.fluidTitle}</SectionHeading>
      <p>{c.fluidBody}</p>

      <SectionHeading id="maquinas">{c.machTitle}</SectionHeading>
      <p>{c.machBody}</p>
      {c.groups.map(([group, rows]) => (
        <div key={group}>
          <h3>{group}</h3>
          <Rows3 head={[c.thMachine, c.thTier, c.thDoes]} rows={rows} />
        </div>
      ))}

      <SectionHeading id="usar">{c.useTitle}</SectionHeading>
      {shot("menu")}
      <Rows head={["", c.thWhat]} rows={c.uses} />
      <SectionHeading id="varios-bloques" level={3}>{c.multiTitle}</SectionHeading>
      <p>{c.multiBody}</p>
      {shot("montaje")}
      {shot("grandes")}

      <SectionHeading id="tuberias">{c.trTitle}</SectionHeading>
      <p>{c.trBody}</p>
      {shot("tuberias")}
      <Rows3 head={[c.thPiece, c.thTier, c.thDoes]} rows={c.pieces} />
      <SectionHeading id="cofres" level={3}>{c.trHowTitle}</SectionHeading>
      <ol>
        {c.trHow.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <p>{c.trFilter}</p>
      <SectionHeading id="indexador" level={3}>{c.ixTitle}</SectionHeading>
      <p>{c.ixBody}</p>
      {shot("almacen")}
      {shot("indexador")}
      <Rows head={["", c.thWhat]} rows={c.ix} />
      <p>{fill(c.trCfg, { names: <code>indexer.download-names: false</code> })}</p>
      <SectionHeading id="enlaces" level={3}>{c.lkTitle}</SectionHeading>
      <p>{fill(c.lkBody, { links: <code>links</code>, config: <code>config.yml</code> })}</p>
      {shot("enlaces")}

      <SectionHeading id="almacen">{c.stTitle}</SectionHeading>
      <p>{c.stBody}</p>
      {shot("cajones")}
      <Rows3 head={[c.thPiece, c.thTier, c.thDoes]} rows={c.stPieces} />
      <SectionHeading id="terminal" level={3}>{c.tmTitle}</SectionHeading>
      {shot("terminal")}
      <Rows head={["", c.thWhat]} rows={c.tm} />
      <SectionHeading id="pedidos" level={3}>{c.orTitle}</SectionHeading>
      <ol>
        {c.or.map((step) => <li key={step}>{step}</li>)}
      </ol>
      {shot("pedido")}
      <p>{fill(c.orBody, { orders: <code>orders</code>, config: <code>config.yml</code> })}</p>

      <SectionHeading id="yaml">{c.yamlTitle}</SectionHeading>
      <p>
        {fill(c.yamlBody, {
          blocks: <code>blocks/</code>,
          reload: <code>/rpgu reload</code>,
          validate: <code>/rpgu validate</code>,
        })}
      </p>
      <CodeBlock language="yaml" filename="blocks/gen_madera.yml" code={BLOCK_YAML} />
      <SectionHeading id="actualizar" level={3}>{c.updTitle}</SectionHeading>
      <p>{fill(c.updBody, { backups: <code>backups/</code>, stock: <code>.stock/</code> })}</p>

      <SectionHeading id="comandos">{c.cmdTitle}</SectionHeading>
      <p>{fill(c.cmdBody, { main: <code>/rpgu</code>, alias: <code>/utilidades</code> })}</p>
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
      <Rows code head={[c.thPermission, c.thWhat]} rows={c.perms} />

      <SectionHeading id="archivos">{c.filesTitle}</SectionHeading>
      <Rows code head={[c.thFile, c.thWhat]} rows={c.files} />
      <p>{fill(c.limitCfg, { limits: <code>limits</code>, config: <code>config.yml</code> })}</p>

      <SectionHeading id="limites">{c.limitsTitle}</SectionHeading>
      <ul>
        {c.limits.map((limit) => <li key={limit}>{limit}</li>)}
      </ul>

      <SectionHeading id="problemas">{c.troubleTitle}</SectionHeading>
      <Rows head={[c.thSymptom, c.thLook]} rows={c.troubles} />

      <PrevNext current="utilities" onNavigate={onNavigate} />
    </>
  );
}
