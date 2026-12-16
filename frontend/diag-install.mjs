import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
const result = spawnSync('npm', ['install', '--include=dev'], { encoding: 'utf8', shell: true })
mkdirSync('.diag', { recursive: true })
writeFileSync('.diag/install.json', JSON.stringify({ status: result.status, stdout: (result.stdout || '').slice(-3000), stderr: (result.stderr || '').slice(-3000) }, null, 2))
process.exit(0)