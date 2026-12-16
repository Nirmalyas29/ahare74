import { mkdirSync, writeFileSync } from 'node:fs'
const html = '<!doctype html><meta charset="utf-8"><title>frontend-root diagnostic</title><pre>' + [
  'CWD: ' + process.cwd(),
  'NODE: ' + process.version,
  'FILES: ' + (await import('node:fs')).readdirSync('.').join(', '),
  'INSTALL: ' + (await import('node:fs')).readFileSync('.diag/install.json', 'utf8'),
].join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') + '</pre>'
mkdirSync('diag-out', { recursive: true })
writeFileSync('diag-out/index.html', html)
process.exit(0)