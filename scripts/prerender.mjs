// Po buildu vyrenderuje každou trasu do statického HTML (rychlé první vykreslení, SEO, GitHub Pages bez 404)
import fs from 'node:fs'
import path from 'node:path'
import { setBase, routes, notFoundRoute, header, footer } from '../src/views.js'

const BASE = '/Geoloa/'
const SITE = 'https://denysovski.github.io/Geoloa/'
const dist = path.resolve('dist')
setBase(BASE)
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const org = { '@type': 'Organization', '@id': SITE + '#org', name: 'Geoloa', url: SITE, logo: SITE + 'brand/geoloa-mark.png', email: 'ahoj@geoloa.cz', telephone: '+420515900120', address: { '@type': 'PostalAddress', streetAddress: 'Studničná 18', postalCode: '602 00', addressLocality: 'Brno', addressCountry: 'CZ' } }

function page(key, r, { noindex = false } = {}) {
  const url = SITE + key
  let html = tpl
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(r.desc)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(r.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(r.desc)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace('<!--head-->', `<meta property="og:url" content="${url}">${noindex ? '<meta name="robots" content="noindex">' : ''}<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [org, { '@type': 'WebPage', name: r.title, description: r.desc, url, inLanguage: 'cs', isPartOf: { '@type': 'WebSite', name: 'Geoloa', url: SITE } }] })}</script>`)
    .replace('<!--shell-->', header())
    .replace('<!--app-->', r.view())
    .replace('<!--foot-->', footer())
  if (key === '') html = html.replace('<body>', '<body class="has-hero">').replace('<!--head-->', '').replace('</title>', `</title><link rel="preload" as="image" href="${BASE}img/heroful-1344.webp" imagesrcset="${BASE}img/heroful-960.webp 960w, ${BASE}img/heroful-1344.webp 1344w, ${BASE}img/heroful-1920.webp 1920w, ${BASE}img/heroful-2688.webp 2688w" imagesizes="(max-aspect-ratio: 16/9) 190vh, 100vw" fetchpriority="high">`)
  if (key === 'o-nas/') html = html.replace('<body>', '<body class="has-hero page-about">')
  if (key === 'kontakt/') html = html.replace('<body>', '<body class="has-chero">')
  return html
}

for (const [key, r] of Object.entries(routes)) {
  const dir = path.join(dist, key)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), page(key, r))
}
fs.writeFileSync(path.join(dist, '404.html'), page('404', notFoundRoute, { noindex: true }))
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(routes).map((k) => `  <url><loc>${SITE}${k}</loc></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`)
fs.writeFileSync(path.join(dist, 'llms.txt'), `# Geoloa\n\n> Koncept webu fiktivní české firmy pro hydrogeologii a ochranu vod (portfolio).\n\n${Object.entries(routes).map(([k, r]) => `- [${r.title}](${SITE}${k}): ${r.desc}`).join('\n')}\n`)
console.log('prerendered', Object.keys(routes).length + 1, 'pages')
