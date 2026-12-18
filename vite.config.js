import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Production pages get their head from scripts/prerender.js. This does the
// same in development, so each path shows its own title and metadata.
const devPageHead = {
  name: 'dev-page-head',
  apply: 'serve',
  async transformIndexHtml(html, { server, originalUrl }) {
    if (!server) return html
    const { renderHead } = await server.ssrLoadModule('/src/seo.js')
    const { pathname } = new URL(originalUrl ?? '/', 'http://localhost')
    return html.replace('<!--page-head-->', () => renderHead(pathname))
  },
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), devPageHead],
  build: { copyPublicDir: !isSsrBuild },
}))
