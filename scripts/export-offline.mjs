import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('dist')
const routes = ['index.html', 'satisfaction/index.html', 'methodology/index.html']

if (!fs.existsSync(distDir)) {
  console.error('dist folder not found. Run: npm run build')
  process.exit(1)
}

const indexPath = path.join(distDir, 'index.html')
const html = fs.readFileSync(indexPath, 'utf-8')

for (const r of routes.slice(1)) {
  const target = path.join(distDir, r)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, html, 'utf-8')
}

console.log('Offline snapshots prepared in dist/.')
