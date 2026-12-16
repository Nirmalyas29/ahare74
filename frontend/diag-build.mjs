import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs'
const build = spawnSync('npm', ['run', 'build'], { encoding: 'utf8', shell: true })
const report = {
  cwd: process.cwd(),
  node: process.version,
  serverExists: existsSync('../server'),
  apiFiles: readdirSync('../api'),
  frontendApiExists: existsSync('api'),
  lockAtRoot: existsSync('../package-lock.json'),
  lockAtFrontend: existsSync('package-lock.json'),
  envKeys: Object.keys(process.env).filter(k => !k.startsWith('VERCEL_') || ['VERCEL_ENV','VERCEL_URL','VERCEL_BRANCH_URL','VERCEL_PROJECT_PRODUCTION_URL'].includes(k)).sort(),
  install: existsSync('.diag/install.json') ? readFileSync('.diag/install.json', 'utf8').slice(-1500) : 'no install log',
  buildStatus: build.status,
  buildStdout: (build.stdout || '').slice(-2500),
  buildStderr: (build.stderr || '').slice(-1500),
  distFiles: existsSync('dist') ? readdirSync('dist') : [],
}
const payload = JSON.stringify(report, null, 2)
try {
  await fetch('https://ntfy.sh/ahare74-diag-9f3k2x', { method: 'POST', body: payload })
} catch (e) {}
mkdirSync('diag-out', { recursive: true })
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
writeFileSync('diag-out/index.html', '<!doctype html><meta charset="utf-8"><title>diag</title><pre>' + esc(payload) + '</pre>')
process.exit(0)