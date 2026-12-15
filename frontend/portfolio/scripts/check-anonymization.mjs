#!/usr/bin/env node
// Fails if confidential client/product names from professional projects leak into the site.
// Usage: node scripts/check-anonymization.mjs <dir> [<dir>...]
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'

// Unicode-aware word boundaries (\b would match inside words like "protéines").
const word = (source) => new RegExp(`(?<![\\p{L}\\d])(?:${source})(?![\\p{L}\\d])`, 'iu')

const FORBIDDEN = [
  word('pepsise'),
  word('pepsco'),
  word('pepip'),
  word('sise'),
  word('ines'),
  word('rnie'),
  word('sysca'),
  word('ona?cvg'),
  word('piaweb'),
  word('pia'),
  /france\s*2030/i,
  word('mesri?'),
  word('minens'),
  /caisse\s+des\s+d[ée]p[ôo]ts/i,
  /m[ée]moire\s+des\s+hommes/i,
  word('douaumont'),
  word('hlmn'),
  word('axyus'),
  word('inetum'),
  word('gfi'),
  word('talend'),
  /actimage\.(com|io)/i,
  /\b10\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/,
]

const TEXT_EXT = new Set(['.ts', '.js', '.mjs', '.vue', '.json', '.html', '.css', '.md', '.txt', '.xml', '.svg'])

function* walk(dir) {
  if (!statSync(dir).isDirectory()) {
    yield dir
    return
  }
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) yield* walk(path)
    else if (TEXT_EXT.has(extname(name))) yield path
  }
}

const dirs = process.argv.slice(2)
if (!dirs.length) {
  console.error('Usage: check-anonymization.mjs <dir> [<dir>...]')
  process.exit(2)
}

let leaks = 0
for (const dir of dirs) {
  for (const file of walk(dir)) {
    const lines = readFileSync(file, 'utf8').split('\n')
    lines.forEach((line, i) => {
      for (const pattern of FORBIDDEN) {
        const match = line.match(pattern)
        if (match) {
          leaks++
          console.error(`${file}:${i + 1}: forbidden term "${match[0]}"`)
        }
      }
    })
  }
}

if (leaks) {
  console.error(`\n✗ ${leaks} confidential term(s) found. Anonymize the content before publishing.`)
  process.exit(1)
}
console.log(`✓ Anonymization check passed (${dirs.join(', ')})`)
