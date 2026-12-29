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
import { VEHICLES_COPY } from "./copy/vehicles";
import { VEHICLE_ROWS } from "./copy/vehiclesRows";

const mono = "font-mono text-xs";

const MODULE_YAML =
  "# plugins/RPGRoll-Vehicles/modules/mi_motor.yml\n" +
  "slot: engine\n" +
  "size: small                    # small, medium, large\n" +
  "tier: 2                        # 1-5\n" +
  "name: {es: Motor de carreras, en: Racing engine, pt_BR: Motor de corrida}\n" +
  'item: "rpgroll_vehicles:engine_turbo"\n' +
  "stats: {speed: 1.5, drive-energy: 2}\n" +
  "parts:\n" +
  '  - {model: "rpgroll_vehicles:engine_turbo", at: [0, 0, 0]}\n';

const ROADS_YAML =
  "roads:\n" +
  "  floors:\n" +
  "    PETRIFIED_OAK_SLAB: 1\n" +
  '    "*_CONCRETE": 0.9\n' +
  "    DIRT_PATH: 0.6\n" +
  "  speed: 1.3\n" +
  "  energy: 0.6\n";

/** Filas de dos o tres columnas; `code` pone la primera en letra de código. */
function Rows({ head, rows, code }: { head: string[]; rows: string[][]; code?: boolean }) {
  return (
    <Table>
      <Thead>
        {head.map((title, i) => <Th key={i}>{title}</Th>)}
      </Thead>
      <tbody>
        {rows.map((row) => (
          <Tr key={row[0]}>
            {row.map((cell, i) => <Td key={i} className={i ? "min-w-48" : code ? mono : "min-w-40"}>{cell}</Td>)}
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}

export function Vehicles({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const { locale } = useI18n();
  const c = VEHICLES_COPY[locale];
  const shot = (key: string) => (
    <Screenshot src={`/capturas/vehicles/${key}.webp`} alt={c.shots[key][0]} caption={c.shots[key][1]} />
  );
  const publish = <code>/srp publish</code>;

  return (
    <>
      <PageHeader title={c.title} slug="vehicles">
        {c.intro}
      </PageHeader>
      <Callout tone="info" title={c.earlyTitle}>{c.earlyBody}</Callout>
      {shot("obra")}

      <SectionHeading id="requisitos">{c.reqTitle}</SectionHeading>
      <p>{c.reqBody}</p>
      <Rows head={[c.thPlugin, c.thGives]} rows={c.plugins} />
      <Callout tone="warning" title={c.packTitle}>
        {fill(c.packBody, {
          publish,
          key: <code>distribution.required: true</code>,
          file: <code>plugins/SackResourcePack/config.yml</code>,
        })}
      </Callout>

      <SectionHeading id="instalacion">{c.installTitle}</SectionHeading>
      <ol>
        <li>{fill(c.i1, { dir: <code>plugins/</code> })}</li>
        <li>
          {fill(c.i2, {
            a: <code>plugins/RPGRoll-Vehicles/license.yml</code>,
            placeholder: <code>%%__LICENSE__%%</code>,
          })}
        </li>
        <li>{fill(c.i3, { publish })}</li>
      </ol>
      <Callout tone="warning">{c.i4}</Callout>

      <SectionHeading id="empezar">{c.startTitle}</SectionHeading>
      <ol>
        {c.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      {shot("perforadora")}
      <p>{fill(c.startBody, { recipes: <code>/rpgu recipes</code> })}</p>

      <SectionHeading id="conducir">{c.driveTitle}</SectionHeading>
      <Rows head={[c.thKey, c.thWhat]} rows={c.keys} />
      <p>{fill(c.driveBody, { trust: <code>/rpgu trust</code> })}</p>
      <SectionHeading id="brazo" level={3}>{c.armTitle}</SectionHeading>
      <p>{c.armBody}</p>
      <Rows head={["", c.thWhat]} rows={c.arms} />
      <SectionHeading id="vista" level={3}>{c.viewTitle}</SectionHeading>
      <p>{c.viewBody}</p>

      <SectionHeading id="maquinas">{c.machTitle}</SectionHeading>
      <p>{c.machBody}</p>
      {Object.entries(VEHICLE_ROWS[locale]).map(([family, rows]) => (
        <div key={family}>
          <h3>{c.families[family]}</h3>
          {family === "forest" && shot("bosque")}
          <Rows head={[c.thMachine, c.thTier, c.thDoes]} rows={rows} />
        </div>
      ))}

      <SectionHeading id="modulos">{c.modTitle}</SectionHeading>
      <p>{c.modBody}</p>
      {shot("modulos")}
      <Rows head={["", c.thWhat]} rows={c.mods} />

      <SectionHeading id="trabajar">{c.workTitle}</SectionHeading>
      <Rows head={["", c.thWhat]} rows={c.works} />

      <SectionHeading id="plantas">{c.plantTitle}</SectionHeading>
      <p>{c.plantBody}</p>
      {shot("plantas")}

      <SectionHeading id="carreteras">{c.roadTitle}</SectionHeading>
      <p>{c.roadBody}</p>
      {shot("coches")}
      <ol>
        {c.roadSteps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      {shot("asfalto")}
      <p>{c.roadNote}</p>
      <CodeBlock language="yaml" filename="config.yml" code={ROADS_YAML} />

      <SectionHeading id="trabajadores">{c.staffTitle}</SectionHeading>
      <p>
        {fill(c.staffBody, {
          spawn: <code>/workersadmin spawn digger</code>,
          hire: <code>/workers hire</code>,
        })}
      </p>
      <Rows head={[c.thJob, c.thWhat]} rows={c.staff} />
      {shot("excavador")}
      <p>{c.staffNote}</p>

      <SectionHeading id="yaml">{c.yamlTitle}</SectionHeading>
      <p>
        {fill(c.yamlBody, {
          vehicles: <code>vehicles/</code>,
          modules: <code>modules/</code>,
          reload: <code>/rpgvehicles reload</code>,
          off: <code>enabled: false</code>,
        })}
      </p>
      <CodeBlock language="yaml" filename="modules/mi_motor.yml" code={MODULE_YAML} />
      <Rows code head={[c.thStat, c.thWhat]} rows={c.stats} />
      <p>{fill(c.yamlRecipe, { recipes: <code>recipes.yml</code>, give: <code>/rpgu give</code> })}</p>

      <SectionHeading id="comandos">{c.cmdTitle}</SectionHeading>
      <p>{fill(c.cmdBody, { main: <code>/rpgvehicles</code>, es: <code>/vehiculos</code>, pt: <code>/veiculos</code> })}</p>
      <Rows code head={[c.thCommand, c.thWhat, c.thPermission]} rows={c.commands} />

      <SectionHeading id="permisos">{c.permTitle}</SectionHeading>
      <Rows code head={[c.thPermission, c.thWhat]} rows={c.perms} />

      <SectionHeading id="archivos">{c.filesTitle}</SectionHeading>
      <Rows code head={[c.thOption, c.thWhat]} rows={c.files} />

      <SectionHeading id="limites">{c.limitsTitle}</SectionHeading>
      <ul>
        {c.limits.map((limit) => <li key={limit}>{limit}</li>)}
      </ul>

      <SectionHeading id="problemas">{c.troubleTitle}</SectionHeading>
      <Rows head={[c.thSymptom, c.thLook]} rows={c.troubles} />

      <PrevNext current="vehicles" onNavigate={onNavigate} />
    </>
  );
}
