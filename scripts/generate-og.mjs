import { spawnSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const chrome = candidates.find((candidate) => existsSync(candidate))

if (!chrome) {
  console.error('Chrome not found. Set CHROME_PATH to the Chrome executable.')
  process.exit(1)
}

const source = pathToFileURL(path.join(root, 'scripts/og-card.html')).href
const output = path.join(root, 'public/og.png')

const result = spawnSync(
  chrome,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    `--screenshot=${output}`,
    source,
  ],
  { stdio: 'inherit' },
)

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

const { size } = statSync(output)
console.log(`Wrote ${path.relative(root, output)} (${(size / 1024).toFixed(0)} KB)`)
