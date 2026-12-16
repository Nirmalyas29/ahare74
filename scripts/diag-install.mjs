import { spawnSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

const result = spawnSync('npm', ['ci', '--include=dev'], { encoding: 'utf8', shell: process.platform === 'win32' })
mkdirSync('.diag', { recursive: true })
writeFileSync('.diag/install.json', JSON.stringify({
  status: result.status,
  signal: result.signal,
  error: result.error ? String(result.error) : null,
  stdout: (result.stdout || '').slice(-6000),
  stderr: (result.stderr || '').slice(-6000),
}, null, 2))
process.exit(0)
