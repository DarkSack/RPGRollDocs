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
import { COOKING_COPY } from "./copy/cooking";

const mono = "font-mono text-xs";

const DISH_YAML =
  "# plugins/RPGRoll-Cooking/recipes/mis_recetas.yml\n" +
  "toast_from_rolls:\n" +
  '  output: "minecraft:bread"\n' +
  "  amount: 2\n" +
  "  station: pan\n" +
  "  ingredients:                  # 1-6\n" +
  '    - {item: "minecraft:wheat", amount: 3}\n' +
  '    - {any: ["minecraft:egg", "minecraft:sugar"]}\n' +
  "  water: 1\n" +
  "  duration_ticks: 240           # 20 = 1 s\n" +
  "  heat: medium                  # none, low, medium, high\n" +
  "  unlock: {level: 12}\n";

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

export function Cooking({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const { locale } = useI18n();
  const c = COOKING_COPY[locale];
  const shot = (key: string) => (
    <Screenshot src={`/capturas/cooking/${key}.webp`} alt={c.shots[key][0]} caption={c.shots[key][1]} />
  );
  const list = (items: string[]) => <ol>{items.map((item) => <li key={item}>{item}</li>)}</ol>;

  return (
    <>
      <PageHeader title={c.title} slug="cooking">
        {c.intro}
      </PageHeader>
      {shot("cocina")}

      <SectionHeading id="requisitos">{c.reqTitle}</SectionHeading>
      <p>{c.reqBody}</p>
      <Rows head={[c.thPlugin, c.thGives]} rows={c.plugins} />

      <SectionHeading id="instalacion">{c.installTitle}</SectionHeading>
      <ol>
        <li>{fill(c.i1, { dir: <code>plugins/</code> })}</li>
        <li>
          {fill(c.i2, {
            a: <code>plugins/RPGRoll-Cooking/license.yml</code>,
            placeholder: <code>%%__LICENSE__%%</code>,
          })}
        </li>
        <li>{fill(c.i3, { publish: <code>/srp publish</code> })}</li>
      </ol>

      <SectionHeading id="empezar">{c.startTitle}</SectionHeading>
      {list(c.steps)}
      <p>{c.startBody}</p>
      {shot("libro")}

      <SectionHeading id="estaciones">{c.stTitle}</SectionHeading>
      <p>{c.stBody}</p>
      <Rows head={[c.thStation, c.thWhat]} rows={c.stations} />
      <p>{c.heatBody}</p>
      <p>{c.toolBody}</p>

      <SectionHeading id="cultivos">{c.cropTitle}</SectionHeading>
      <p>{c.cropBody}</p>
      {shot("huerto")}
      <Rows head={["", c.thWhat]} rows={c.crops} />
      {shot("invernadero")}
      <p>{c.cropNote}</p>

      <SectionHeading id="comer">{c.foodTitle}</SectionHeading>
      <p>{c.foodBody}</p>
      {shot("mesa")}
      <Rows head={["", c.thWhat]} rows={c.food} />

      <SectionHeading id="cocina">{c.kitTitle}</SectionHeading>
      <p>{fill(c.kitBody, { kitchen: <code>/rpgcooking kitchen</code> })}</p>
      {list(c.kitSteps)}
      {shot("conectada")}
      <p>{c.kitNote}</p>

      <SectionHeading id="restaurantes">{c.restTitle}</SectionHeading>
      {list(c.restSteps)}
      {shot("restaurante")}

      <SectionHeading id="concursos">{c.contTitle}</SectionHeading>
      <p>{fill(c.contBody, { menu: <code>/rpgcooking</code>, key: <code>contests.rewards</code> })}</p>
      {shot("concurso")}

      <SectionHeading id="industrial">{c.indTitle}</SectionHeading>
      <p>{fill(c.indBody, { a: <code>plugins/RPGRoll-Cooking-Industrial/license.yml</code> })}</p>
      {shot("industrial")}
      <Rows head={[c.thMachine, c.thWhat]} rows={c.machines} />
      <Callout tone="info">{c.indNote}</Callout>

      <SectionHeading id="yaml">{c.yamlTitle}</SectionHeading>
      <p>
        {fill(c.yamlBody, {
          foods: <code>foods/</code>,
          crops: <code>crops/</code>,
          reload: <code>/rpgcooking reload</code>,
          validate: <code>/rpgcooking validate</code>,
        })}
      </p>
      <CodeBlock language="yaml" filename="recipes/mis_recetas.yml" code={DISH_YAML} />

      <SectionHeading id="comandos">{c.cmdTitle}</SectionHeading>
      <p>{fill(c.cmdBody, { main: <code>/rpgcooking</code>, es: <code>/{locale === "en" ? "cooking" : locale === "pt" ? "cozinha" : "cocina"}</code> })}</p>
      <Rows code head={[c.thCommand, c.thWhat, c.thPermission]} rows={c.commands} />

      <SectionHeading id="archivos">{c.filesTitle}</SectionHeading>
      <Rows code head={[c.thOption, c.thWhat]} rows={c.files} />

      <SectionHeading id="limites">{c.limitsTitle}</SectionHeading>
      <ul>
        {c.limits.map((limit) => <li key={limit}>{limit}</li>)}
      </ul>

      <SectionHeading id="problemas">{c.troubleTitle}</SectionHeading>
      <Rows head={[c.thSymptom, c.thLook]} rows={c.troubles} />

      <PrevNext current="cooking" onNavigate={onNavigate} />
    </>
  );
}
