/**
 * Generates local placeholder product images into public/img/<id>.svg.
 *
 * The take-home doesn't ship real Wyze product photography, so we render clean,
 * self-contained SVG placeholders instead of depending on an external image
 * host. They load offline and from a clean clone. Re-run with:
 *
 *   npm run placeholders
 *
 * Swap the `image` fields in src/data/products.json for real photo URLs to make
 * the UI pixel-perfect.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const { default: data } = await import(
  pathToFileUrl(resolve(root, 'src/data/products.json'))
)

function pathToFileUrl(p) {
  return new URL(`file://${p}`)
}

// Outline glyphs (24×24, stroke) per step icon — mirrors src/components/Icons.tsx.
const GLYPHS = {
  camera:
    '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><circle cx="12" cy="13" r="3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  sensor: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
}

function escapeXml(s) {
  return s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]))
}

function svgFor(name, icon) {
  const glyph = GLYPHS[icon] ?? GLYPHS.camera
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-label="${escapeXml(name)}">
  <rect width="200" height="200" rx="16" fill="#eef0fb"/>
  <g transform="translate(76 52) scale(2.0)" fill="none" stroke="#4E2FD2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9">${glyph}</g>
  <foreignObject x="14" y="128" width="172" height="58">
    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,system-ui,sans-serif;font-size:13px;font-weight:700;color:#4E2FD2;text-align:center;line-height:1.25;display:flex;align-items:center;justify-content:center;height:100%;">${escapeXml(name)}</div>
  </foreignObject>
</svg>
`
}

const outDir = resolve(root, 'public/img')
mkdirSync(outDir, { recursive: true })

let count = 0
for (const step of data.steps) {
  for (const product of step.products) {
    writeFileSync(resolve(outDir, `${product.id}.svg`), svgFor(product.name, step.icon))
    count++
  }
}

console.log(`Generated ${count} placeholder images into public/img/`)
