import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
const build = spawnSync('npm', ['run', 'build'], { encoding: 'utf8', shell: true })
const report = {
  cwd: process.cwd(),
  node: process.version,
  parentFiles: readdirSync('..'),
  cwdFiles: readdirSync('.'),
  serverExists: existsSync('../server'),
  apiExists: existsSync('../api'),
  envKeys: Object.keys(process.env).filter(k => /^(VITE_|DATABASE|REDIS|UPSTASH|ADMIN|PG|POSTGRES|NODE_ENV|VERCEL)/.test(k)).sort(),
  install: existsSync('.diag/install.json') ? readFileSync('.diag/install.json', 'utf8').slice(-3000) : 'no install log',
  buildStatus: build.status,
  buildStdout: (build.stdout || '').slice(-5000),
  buildStderr: (build.stderr || '').slice(-3000),
  distFiles: existsSync('dist') ? readdirSync('dist') : [],
}
const payload = JSON.stringify(report, null, 2)
try {
  await fetch('https://ntfy.sh/ahare74-diag-9f3k2x', { method: 'POST', body: payload.slice(0, 3500) })
} catch (e) {}
mkdirSync('diag-out', { recursive: true })
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
writeFileSync('diag-out/index.html', '<!doctype html><meta charset="utf-8"><title>diag</title><pre>' + esc(payload) + '</pre>')
process.exit(0)