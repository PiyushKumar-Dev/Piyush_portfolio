import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/**
 * Social previews (LinkedIn, WhatsApp, X) need ABSOLUTE URLs for og:image / og:url.
 * Set SITE_URL when building for your real domain, e.g.
 *   SITE_URL=https://piyushkumar.dev npm run build
 * With it set, this adds canonical + og:url + absolute og:image/twitter:image and writes sitemap.xml.
 * Without it, a relative og:image is used and a warning is printed.
 */
function siteMeta(): Plugin {
  const site = (process.env.SITE_URL || '').replace(/\/$/, '')
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const img = `${site}/og.png`
      const tags = [
        `<meta property="og:image" content="${img}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta property="og:image:alt" content="Piyush Kumar — Software Developer" />`,
        `<meta name="twitter:image" content="${img}" />`,
      ]
      if (site) tags.unshift(`<link rel="canonical" href="${site}/" />`, `<meta property="og:url" content="${site}/" />`)
      return html.replace('<!-- site-meta -->', tags.join('\n    '))
    },
    generateBundle() {
      if (!site) {
        this.warn('SITE_URL not set: og:image is relative and no canonical/sitemap is emitted. Set it before deploying.')
        return
      }
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`,
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
  base: './',
})
