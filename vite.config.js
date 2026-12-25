import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import config from './site.config.json' with { type: 'json' }

// Title, description and link preview come from the settings file.
const head = {
  name: 'head-from-settings',
  transformIndexHtml() {
    const title = `${config.name}, ${config.tagline.fr}`
    const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' })
    return [
      { tag: 'title', children: title, injectTo: 'head' },
      meta('name', 'description', config.description.fr),
      meta('property', 'og:title', title),
      meta('property', 'og:description', config.description.fr),
    ]
  },
}

export default defineConfig({ plugins: [react(), head], server: { proxy: { '/api': 'http://localhost:8787' } } })
