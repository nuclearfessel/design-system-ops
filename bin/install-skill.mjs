#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const kitRoot = path.resolve(__dirname, '..')
const src = path.join(kitRoot, 'skill', 'ds-ops')
const dest = path.join(
  process.env.USERPROFILE || process.env.HOME || '',
  '.cursor',
  'skills',
  'ds-ops',
)

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true })
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, entry.name)
    const d = path.join(to, entry.name)
    if (entry.isDirectory()) copyDir(s, d)
    else fs.copyFileSync(s, d)
  }
}

if (!fs.existsSync(src)) {
  console.error(`✗ missing skill source at ${src}`)
  process.exit(1)
}

if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true })
copyDir(src, dest)
console.log(`✓ installed ds-ops skill → ${dest}`)
