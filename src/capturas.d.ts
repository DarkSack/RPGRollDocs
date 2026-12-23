/** Lo genera el plugin `capturas` de vite.config.ts. */
declare module "virtual:capturas" {
  const sizes: Record<string, [width: number, height: number] | undefined>;
  export default sizes;
}
