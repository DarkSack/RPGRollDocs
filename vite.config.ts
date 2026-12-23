import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imageSizeFromFile } from 'image-size/fromFile'

/**
 * `virtual:capturas`: ancho y alto de cada imagen de `public/capturas`, por su
 * ruta pública. `Screenshot` los escribe en el `<img>` para que el navegador
 * reserve el hueco antes de descargarla. Con `npm run dev`, una captura nueva
 * no tiene medidas hasta reiniciar el servidor.
 */
function capturas(): Plugin {
  const id = 'virtual:capturas'
  let publicDir = ''
  return {
    name: 'capturas',
    configResolved(config) {
      publicDir = config.publicDir
    },
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    async load(moduleId) {
      if (moduleId !== `\0${id}`) return
      const sizes: Record<string, [number, number]> = {}
      const files = readdirSync(join(publicDir, 'capturas'), { recursive: true, encoding: 'utf8' })
      for (const file of files.filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()) {
        const { width, height } = await imageSizeFromFile(join(publicDir, 'capturas', file))
        sizes[`/capturas/${file.replaceAll('\\', '/')}`] = [width, height]
      }
      return `export default ${JSON.stringify(sizes)}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), capturas()],
  // Rutas absolutas: con URLs como /npcs, un './assets' relativo seguiría
  // funcionando, pero con /npcs/ (barra final) apuntaría a /npcs/assets.
  base: '/',
})
