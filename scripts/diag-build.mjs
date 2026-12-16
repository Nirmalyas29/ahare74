import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { escapeHtml } from './diag-util.mjs'

const build = spawnSync('npm', ['run', 'build'], { encoding: 'utf8', shell: process.platform === 'win32' })
const install = existsSync('.diag/install.json') ? readFileSync('.diag/install.json', 'utf8') : 'no install log'
const report = [
  'CWD: ' + process.cwd(),
  'NODE: ' + process.version,
  'NODE_ENV: ' + String(process.env.NODE_ENV),
  'ROOT FILES: ' + (await import('node:fs')).readdirSync('.').join(', '),
  'BUILD STATUS: ' + String(build.status),
  'BUILD ERROR: ' + (build.error ? String(build.error) : 'none'),
  '--- INSTALL LOG ---',
  install,
  '--- BUILD STDOUT ---',
  (build.stdout || '').slice(-8000),
  '--- BUILD STDERR ---',
  (build.stderr || '').slice(-8000),
].join('\n')
mkdirSync('.diag', { recursive: true })
writeFileSync('.diag/build.json', report)
mkdirSync('frontend/dist', { recursive: true })
writeFileSync('frontend/dist/index.html', '<!doctype html><meta charset="utf-8"><title>build diagnostic</title><pre>' + escapeHtml(report) + '</pre>')
process.exit(0)
