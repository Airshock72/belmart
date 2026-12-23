import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode, isSsrBuild }) => {
  const siteUrl = loadEnv(mode, rootDir).VITE_SITE_URL?.replace(/\/$/, '') ?? ''

  return {
    // A site in a subfolder, such as GitHub Pages, needs that folder in front of every file and route.
    base: siteUrl ? `${new URL(siteUrl).pathname.replace(/\/$/, '')}/` : '/',
    resolve: {
      alias: [{ find: /^src\//, replacement: `${path.resolve(rootDir, 'src')}/` }]
    },
    plugins: [react(), tailwindcss()],
    // Bundled, so the prerender does not depend on how each package exposes its Node entry.
    ssr: { noExternal: ['gsap', 'lenis', 'lucide-react'] },
    server: { port: 3000 },
    build: isSsrBuild ? {} : {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'vendor-react', test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 30 },
              { name: 'vendor-gsap', test: /[\\/]node_modules[\\/](gsap|lenis)[\\/]/, priority: 20 }
            ]
          }
        }
      }
    }
  }
})
