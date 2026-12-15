#!/usr/bin/env node
// Writes dist/sitemap.xml and dist/robots.txt from the routes and projects.json, and
// copies index.html to <route>.html for every route: GitHub Pages then serves deep links
// with HTTP 200 (instead of the 404.html SPA fallback, which search engines treat as missing).
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://onyxaleroy.github.io'
const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))

const paths = ['/', '/projects', '/cv', ...projects.map((p) => `/projects/${p.slug}`)]
const today = new Date().toISOString().slice(0, 10)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`

const dist = new URL('../dist/', import.meta.url)
for (const path of paths.filter((p) => p !== '/')) {
  const target = new URL(`.${path}.html`, dist)
  mkdirSync(new URL('./', target), { recursive: true })
  copyFileSync(new URL('index.html', dist), target)
}

writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../dist/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`✓ sitemap.xml (${paths.length} URLs), robots.txt and ${paths.length - 1} route pages written`)
