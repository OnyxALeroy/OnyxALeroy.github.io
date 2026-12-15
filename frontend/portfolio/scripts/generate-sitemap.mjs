#!/usr/bin/env node
// Writes dist/sitemap.xml and dist/robots.txt from the routes and projects.json.
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://onyxaleroy.github.io'
const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))

const paths = ['/', '/projects', '/cv', ...projects.map((p) => `/projects/${p.slug}`)]
const today = new Date().toISOString().slice(0, 10)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`

writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml)
writeFileSync(new URL('../dist/robots.txt', import.meta.url), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`✓ sitemap.xml (${paths.length} URLs) and robots.txt written`)
