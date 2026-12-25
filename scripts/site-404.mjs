#!/usr/bin/env node
// Writes the site's own not-found page over the template's. GitHub Pages serves
// 404.html at any depth, so the page carries a <base> on the site root.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const outDir = resolve(process.argv[2] || 'out')
const page = readFileSync(new URL('./site-404.html', import.meta.url), 'utf8')
writeFileSync(
  join(outDir, '404.html'),
  page.replaceAll('%BASE%', process.env.NEXT_PUBLIC_BASE_PATH || '')
)
for (const dir of ['404', '_not-found']) {
  rmSync(join(outDir, dir), { recursive: true, force: true })
}
console.log("[site-404] 404.html written in the site's own design")
