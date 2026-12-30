import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, extname } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const output = resolve(root, 'hellscape-academy.html')

if (!existsSync(resolve(dist, 'index.html'))) {
  throw new Error('Execute npm run build antes de gerar o HTML único.')
}

let html = readFileSync(resolve(dist, 'index.html'), 'utf8')
const cssTag = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const jsTag = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/)

if (!cssTag || !jsTag) throw new Error('Não encontrei os assets de CSS e JavaScript no build.')

const css = readFileSync(resolve(dist, cssTag[1].replace(/^\//, '')), 'utf8').replaceAll('</style', '<\\/style')
const js = readFileSync(resolve(dist, jsTag[1].replace(/^\//, '')), 'utf8').replaceAll('</script', '<\\/script')
html = html.replace(cssTag[0], () => `<style>\n${css}\n</style>`)
html = html.replace(jsTag[0], () => `<script type="module">\n${js}\n</script>`)

const mime = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

html = html.replace(/\/manual\/[A-Za-z0-9_.-]+/g, (reference) => {
  const file = resolve(root, 'public', reference.replace(/^\//, ''))
  if (!existsSync(file)) throw new Error(`Imagem não encontrada: ${reference}`)
  const type = mime[extname(file)] ?? 'application/octet-stream'
  return `data:${type};base64,${readFileSync(file).toString('base64')}`
})

const markupOnly = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
if (/(?:src|href)="\/(?:assets|manual)\//.test(markupOnly)) {
  throw new Error('Ainda há referências externas nas tags do HTML único.')
}
if (!html.includes('<div id="root"></div>') || !html.includes('data:image/jpeg;base64,')) {
  throw new Error('O HTML único não contém a aplicação e as imagens esperadas.')
}

writeFileSync(output, html, 'utf8')
console.log(`HTML único gerado: ${output} (${Buffer.byteLength(html)} bytes)`)
