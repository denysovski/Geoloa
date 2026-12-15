import {
  site, nav, heroFacts, goals, services, team, partners, cases, grants, fund, faq,
  intents, jobs, timeline, values, articles, photoCredits, donations,
} from './content.js'
import { markBox, markPath } from './mark.js'
import { CZMAP } from './czmap.js'

// Base path (Vite BASE_URL v prohlížeči, při prerenderu nastaví skript)
let B = '/'
export const setBase = (b) => { B = b }
export const base = () => B

// Česká typografie: nezlomitelná mezera po jednopísmenných předložkách a spojkách
export const nb = (s = '') => String(s).replace(/(^|[\s(])([vkszouaiVKSZOUAI])\s/g, '$1$2 ')
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const t = (s) => nb(esc(s))

/* ---------- obrázky ---------- */
const IMG = {
  valleyhero: [2400, 1600, 1920], bluelake: [2400, 1600, 1920], cattle: [2400, 1600, 1920], tlake3: [2400, 1600, 1920],
  family: [1280, 854], peaks: [2400, 1600, 1920], alpine: [1344, 767, 1344], cow: [2400, 3600, 1920], forestwater: [2400, 3600, 1920], road: [2400, 3600, 1920], rockpeople: [2400, 3600, 1920],
  tlake1: [2400, 3600, 1920], tlake2: [2400, 3600, 1920], valleyroad: [2400, 4267, 1920],
}
const FOCUS = { family: '50% 30%', cow: '50% 72%', rockpeople: '68% 66%', forestwater: '55% 62%', road: '50% 62%', tlake1: '50% 70%', tlake2: '50% 62%', valleyroad: '50% 72%', cattle: '50% 62%', bluelake: '50% 60%', tlake3: '50% 60%' }
export const src = (k, w = 1280) => `${B}img/${k}-${w}.webp`
export function img(k, { alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const [w, h, big] = IMG[k] || [1600, 1067]
  const set = [640, 1280, big].filter((x) => x && x <= w).map((x) => `${src(k, x)} ${x}w`).join(', ')
  return `<img class="${cls}" src="${src(k, 1280)}" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${FOCUS[k] ? ` style="object-position:${FOCUS[k]}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
}
const person = (p, sizes = '(max-width: 700px) 50vw, 25vw', eager = false) =>
  `<img src="${B}img/team/${p.id}-400.webp" srcset="${B}img/team/${p.id}-400.webp 400w, ${B}img/team/${p.id}-800.webp 800w" sizes="${sizes}" width="800" height="1000" alt="${esc(p.name)}, ${esc(p.role)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`

/* ---------- ikony ---------- */
const I = {
  arrow: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  down: '<path d="M5.5 9.5L12 16l6.5-6.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  left: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  ext: '<path d="M8 16L16 8M9 8h7v7"/>',
  waves: '<path d="M3 9c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0M3 14c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0M3 19c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0"/>',
  drop: '<path d="M12 3.5c3.5 4.3 6 7.6 6 10.6a6 6 0 0 1-12 0c0-3 2.5-6.3 6-10.6z"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 10.5h16"/>',
  person: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.3-3.3 3.8-5 7-5s5.7 1.7 7 5"/>',
  alert: '<path d="M12 4l8.5 15h-17z"/><path d="M12 10v4M12 16.8v.2"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5M3.5 12.5h17"/>',
  heart: '<path d="M12 19s-7-4.4-7-9.5A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 2.5C19 14.6 12 19 12 19z"/>',
  phone: '<path d="M6.5 4h3l1.5 4-2 1.2a10 10 0 0 0 5.8 5.8L16 13l4 1.5v3A2.5 2.5 0 0 1 17.5 20 14.5 14.5 0 0 1 4 6.5 2.5 2.5 0 0 1 6.5 4z"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
  pin: '<path d="M12 20s6-5.4 6-10a6 6 0 0 0-12 0c0 4.6 6 10 6 10z"/><circle cx="12" cy="10" r="2.2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
}
export const icon = (n, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n]}</svg>`

/* ---------- logo ---------- */
export const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="${markBox}" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${markPath}"/></svg>`

/* ---------- tlačítka (3 varianty) ---------- */
// primary: plné, ghost: obrys, text: odkaz se šipkou
export function btn(label, href, { v = 'primary', ic = '', attrs = '', tag = 'a' } = {}) {
  const inner = `<span class="btn__label">${t(label)}</span>${ic ? `<span class="btn__icon">${icon(ic)}${icon(ic)}</span>` : ''}`
  if (tag === 'button') return `<button class="btn btn--${v}" ${attrs}>${inner}</button>`
  return `<a class="btn btn--${v}" href="${href}" ${attrs}>${inner}</a>`
}
const L = (p) => `${B}${p}`

/* ---------- hlavička, menu, patička ---------- */
export function header() {
  const left = nav.slice(1, 3).map((n) => `<a class="nav__link" href="${L(n.href)}" data-nav="${n.href}">${t(n.label)}</a>`).join('')
  return `
<a class="skip" href="#main">Přeskočit na obsah</a>
<header class="nav" data-nav-root>
  <div class="nav__bar">
    <nav class="nav__side nav__side--left" aria-label="Hlavní">${left}</nav>
    <a class="nav__logo" href="${L('')}" aria-label="Geoloa, úvod">${mark('mark nav__mark')}<span class="nav__word">Geoloa</span></a>
    <div class="nav__side nav__side--right">
      <a class="nav__link" href="${L('kontakt/')}" data-nav="kontakt/">Kontakt</a>
      <a class="nav__cta" href="${L('kontakt/?typ=projekt')}">Začít projekt</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-menu-open>
        <span class="burger__lines" aria-hidden="true"><i></i><i></i></span><span class="sr">Otevřít menu</span>
      </button>
    </div>
  </div>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="menu__scrim" data-menu-close></div>
  <aside class="menu__panel" data-lenis-prevent>
    <div class="menu__top">
      <a class="menu__logo" href="${L('')}">${mark('mark')}<span>Geoloa</span></a>
      <button class="iconbtn" type="button" data-menu-close aria-label="Zavřít menu">${icon('close')}</button>
    </div>
    <nav class="menu__nav" aria-label="Menu">
      ${nav.map((n) => `<a class="menu__link" href="${L(n.href)}" data-nav="${n.href}">${t(n.label)}</a>`).join('')}
    </nav>
    <div class="menu__sub">
      <a href="${L('#sluzby')}">Služby</a><a href="${L('#tym')}">Tým</a><a href="${L('#sbirka')}">Sbírka Pramen</a><a href="${L('#faq')}">Časté dotazy</a>
    </div>
    <div class="menu__card">
      ${img('cattle', { alt: '', sizes: '400px', cls: 'menu__img' })}
      <div class="menu__card-body">
        <p>Havarijní linka, nonstop</p>
        <a href="tel:${site.emergency.replace(/\s/g, '')}">${site.emergency}</a>
      </div>
    </div>
    <div class="menu__foot"><a href="mailto:${site.email}">${site.email}</a><span>${t(site.address.join(', '))}</span></div>
  </aside>
</div>`
}

export function footer() {
  const col = (h, links) => `<nav class="foot__col" aria-label="${h}"><h2>${h}</h2>${links.map(([l, href]) => `<a href="${href}">${t(l)}</a>`).join('')}</nav>`
  return `
<footer class="foot">
  <div class="foot__bg" aria-hidden="true">${img('tlake2', { alt: '', sizes: '100vw' })}</div>
  <div class="foot__in container">
    <div class="foot__top">
      <div class="foot__brand">
        <a class="foot__logo" href="${L('')}" aria-label="Geoloa, úvod">${mark('mark')}<span>Geoloa</span></a>
        <p>${t('Hydrogeologie, monitoring a ochrana vod v České republice. Měříme, abychom mohli radit.')}</p>
        <a class="foot__big" href="tel:${site.emergency.replace(/\s/g, '')}">${site.emergency}</a>
        <span class="foot__hint">Havarijní linka, nonstop</span>
      </div>
      ${col('Stránky', nav.map((n) => [n.label, L(n.href)]))}
      ${col('Služby', [['Hydrogeologický průzkum', L('kontakt/?typ=projekt&sluzba=pruzkum')], ['Monitoring kvality vod', L('kontakt/?typ=projekt&sluzba=monitoring')], ['Sanace a ochrana zdrojů', L('kontakt/?typ=projekt&sluzba=sanace')], ['Data, mapy a modely', L('kontakt/?typ=projekt&sluzba=data')]])}
      ${col('Firma', [['Náš tým', L('o-nas/#tym')], ['Kariéra', L('o-nas/#kariera')], ['Dotace', L('#dotace')], ['Sbírka Pramen', L('#sbirka')], ['Časté dotazy', L('#faq')]])}
      <div class="foot__col"><h2>Kontakt</h2><a href="mailto:${site.email}">${site.email}</a><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a><span>${t(site.address.join(', '))}</span><a href="${L('kontakt/?typ=problem')}">Nahlásit znečištění</a></div>
    </div>
    <div class="foot__bottom">
      <span>© 2026 Geoloa s.r.o.</span>
      <span class="foot__legal"><span>${t('Geoloa je koncept do portfolia. Firma, lidé a kontaktní údaje jsou smyšlené, data o stavu vod jsou citovaná.')}</span><span class="foot__row"><button class="foot__credits" type="button" data-credits>Autoři fotek</button><a class="foot__top-btn" href="#main" data-scrollto>Zpět nahoru</a></span></span>
    </div>
  </div>
</footer>`
}

/* ---------- sdílené sekce ---------- */
const head = (title, text = '', extra = '') => `
<div class="sec-head">
  <h2 class="h2">${title}</h2>
  ${text ? `<p class="lead">${t(text)}</p>` : ''}${extra}
</div>`

export function teamGrid(list, { more = false } = {}) {
  return `
<ul class="team" role="list">
  ${list.map((p, i) => `
  <li class="member">
    <div class="member__card" tabindex="0" aria-describedby="b-${p.id}">
      <div class="member__photo">${person(p)}</div>
      <span class="bubble" id="b-${p.id}" role="tooltip">${t(p.bubble)}</span>
    </div>
    <h3 class="member__name">${t(p.name)}</h3>
    <p class="member__role">${t(p.role)}</p>
  </li>`).join('')}
</ul>
${more ? `<div class="center">${btn('Celý tým a náš příběh', L('o-nas/#tym'), { v: 'ghost' })}</div>` : ''}`
}

export function grantsList() {
  return `
<ul class="grants" role="list">
  ${grants.map((g, i) => `
  <li class="grant">
    <button class="grant__row" type="button" aria-expanded="false" aria-controls="grant-${i}" data-grant>
      <span class="grant__program">${t(g.program)}</span>
      <span class="grant__project">${t(g.project)}</span>
      <span class="grant__amount">${t(g.amount)}</span>
      <span class="grant__years">${g.years}</span>
      <span class="pill ${g.state === 'Běží' ? 'pill--on' : ''}">${g.state}</span>
      <span class="grant__ico">${icon('plus')}</span>
    </button>
    <div class="grant__detail" id="grant-${i}" role="region" aria-label="${esc(g.project)}">
      <div class="grant__inner">
        <div class="grant__body">
          <p class="grant__text">${t(g.text)}</p>
          <dl class="grant__meta"><div><dt>Poskytovatel</dt><dd>${t(g.by)}</dd></div><div><dt>Výše podpory</dt><dd>${t(g.amount)}</dd></div><div><dt>Období</dt><dd>${g.years}</dd></div></dl>
          <ul class="grant__out" role="list">${g.outputs.map((o) => `<li><span class="dot" aria-hidden="true"></span>${t(o)}</li>`).join('')}</ul>
        </div>
        <div class="grant__imgs">${g.imgs.map((k) => `<div class="grant__img">${img(k, { alt: '', sizes: '(max-width: 900px) 50vw, 22vw' })}</div>`).join('')}</div>
      </div>
    </div>
  </li>`).join('')}
</ul>`
}

export function ctaBlock() {
  return `
<section class="cta container" aria-labelledby="cta-h">
  <div class="cta__card">
    <div class="cta__media">${img('tlake1', { alt: '', sizes: '100vw' })}</div>
    <div class="cta__body">
      <h2 class="h2" id="cta-h">S čím vám <em>pomůžeme?</em></h2>
      <p class="lead">${t('Vyberte, co potřebujete. Formulář se zeptá jen na to podstatné a ozveme se do jednoho pracovního dne.')}</p>
      <ul class="chips" role="list">
        ${intents.map((i) => `<li><a class="chip" href="${L('kontakt/?typ=' + i.id)}">${icon(i.icon)}<span>${t(i.title)}</span></a></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`
}

const fmtDate = (d) => new Date(d + 'T12:00:00').toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' })
export const dateCs = fmtDate

const AUTH = { 'pesticidy-v-povrchovych-vodach': 'klara', 'podzemni-vody-nad-limitem': 'jan', 'jak-stat-sleduje-podzemni-vody': 'matej', 'pesticidy-v-podzemni-vode': 'klara', 'mokrad-misto-meliorace': 'tomas', 'sit-online-sond': 'matej', 'je-vase-studna-v-poradku': 'ondrej', 'pramen-dvanacta-studanka': 'veronika', 'sucho-a-melke-vrty': 'eliska', 'fosfor-a-sinice': 'jan', 'nove-metody-laboratore': 'klara' }
export const byline = (a) => { const p = team.find((x) => x.id === (AUTH[a.slug] || 'jan')); return `<span class="by"><img src="${B}img/team/${p.id}-av.webp" width="48" height="48" alt="" loading="lazy"><span><button class="by__name" type="button" data-person="${p.id}" aria-label="Profil autora ${esc(p.name)}">${t(p.name)}</button>, <time datetime="${a.date}">${fmtDate(a.date)}</time></span></span>` }

export function articleCard(a, i = 0) {
  return `
<li class="acard" data-cat="${a.cat}">
  <div class="acard__link">
    <div class="acard__media">${img(a.img, { alt: '', sizes: '(max-width: 800px) 100vw, 33vw' })}</div>
    <h3 class="acard__title"><a class="hit" href="${L('novinky/?clanek=' + a.slug)}" data-article="${a.slug}">${t(a.title)}</a></h3>
    <p class="acard__text">${t(a.excerpt)}</p>
    <div class="acard__foot">${byline(a)}<span class="go" aria-hidden="true">${icon('arrow')}</span></div>
  </div>
</li>`
}

let faqN = 0
export function faqList(list = faq) {
  const faqName = 'faq-' + (++faqN)
  return `<div class="faq">${list.map((f, i) => `
  <details class="faq__item" name="${faqName}" ${i === 0 ? 'open' : ''}>
    <summary><span>${t(f.q)}</span><span class="faq__ico">${icon('plus')}</span></summary>
    <div class="faq__a"><p>${t(f.a)}</p></div>
  </details>`).join('')}</div>`
}

/* ---------- tým v bublinách ---------- */
const SOC = {
  ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
  in: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6S16 11.3 16 13v3"/>',
}
const soc = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SOC[n]}</svg>`
const MSPOTS = [[50, 7], [81, 18], [90, 45], [81, 72], [50, 83], [19, 72], [10, 45], [19, 18]]
const SPOTS = [[12, 20, 148], [33, 80, 122], [8, 68, 108], [70, 15, 132], [90, 52, 116], [68, 80, 140], [36, 14, 96], [92, 15, 92]]
const ANG = [[-200, -130, -60, 10], [-185, -110, -40, 30], [-170, -100, -30, 40], [-195, -120, -55, 15]]
const SIZ = [[52, 38, 46, 34], [38, 54, 34, 46], [46, 34, 54, 40], [34, 48, 40, 54]]
export function crew() {
  const order = [5, 1, 7, 3, 0, 6, 2, 4]
  return `
<div class="crew" data-crew>
  <div class="crew__center">
    <h2 class="h2" id="tym-h">Náš tým</h2>
    <p>${t('Hydrogeologové, chemici, technici a datoví analytici. Klikněte na člověka a poznejte ho blíž.')}</p>
    ${btn('Více o týmu', L('o-nas/#tym'), { v: 'green' })}
  </div>
  ${team.map((p, i) => { const [x, y, s] = SPOTS[i]; return `
  <div class="pb" style="--x:${x}%;--y:${y}%;--mx:${MSPOTS[i][0]}%;--my:${MSPOTS[i][1]}%;--sz:${s}px;--o:${order[i]}">
    <button class="pb__face" type="button" aria-label="${esc(p.name)}, ${esc(p.role)}. Zobrazit kontakty" aria-expanded="false" data-pb>
      <img src="${B}img/team/${p.id}-head.webp" width="320" height="320" alt="" loading="lazy" decoding="async">
    </button>
    <span class="pb__name" aria-hidden="true"><b>${t(p.name)}</b>${t(p.role)}</span>
    <span class="pb__soc" role="group" aria-label="Kontakty: ${esc(p.name)}">
      ${[
        `<a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram: ${esc(p.name)} (ukázka)" tabindex="-1">${soc('ig')}</a>`,
        `<a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn: ${esc(p.name)} (ukázka)" tabindex="-1">${soc('in')}</a>`,
        `<a href="mailto:${p.mail}" aria-label="E-mail: ${p.mail}" tabindex="-1">${icon('mail')}</a>`,
        `<button type="button" data-person="${p.id}" aria-label="Profil: ${esc(p.name)}" tabindex="-1">${icon('person')}</button>`,
      ].map((h, k) => h.replace(/^<(a|button) /, `<$1 class="pb__s" style="--a:${ANG[i % 4][k]}deg;--s:${SIZ[(i * 3 + 1) % 4][k]}px;--k:${k}" `)).join('')}
    </span>
  </div>`}).join('')}
</div>`
}

export function personPanel(id) {
  const p = team.find((x) => x.id === id)
  if (!p) return ''
  return `
<div class="pp__head">
  <img src="${B}img/team/${p.id}-head.webp" width="320" height="320" alt="">
  <div><h2 class="pp__name" id="pp-title">${t(p.name)}</h2><p class="pp__role">${t(p.role)}</p></div>
</div>
<p class="pp__bio">${t(p.bio)}</p>
<h3 class="pp__h">Na čem pracuje</h3>
<ul class="pp__focus" role="list">${p.focus.map((f) => `<li>${t(f)}</li>`).join('')}</ul>
<div class="pp__links">
  <a href="mailto:${p.mail}">${icon('mail')}<span>${p.mail}</span></a>
  <a href="https://www.linkedin.com/" target="_blank" rel="noopener">${soc('in')}<span>LinkedIn (ukázka)</span></a>
  <a href="https://www.instagram.com/" target="_blank" rel="noopener">${soc('ig')}<span>Instagram (ukázka)</span></a>
</div>`
}

export function personShell() {
  return `
<div class="pp" id="person" role="dialog" aria-modal="true" aria-labelledby="pp-title" hidden>
  <div class="pp__scrim" data-pp-close></div>
  <aside class="pp__card" tabindex="-1" data-lenis-prevent>
    <button class="iconbtn pp__close" type="button" data-pp-close aria-label="Zavřít profil">${icon('close')}</button>
    <div class="pp__content"></div>
  </aside>
</div>`
}

/* ---------- ÚVOD ---------- */
export const daysLeft = (end) => Math.max(0, Math.ceil((new Date(end + 'T00:00:00') - new Date()) / 864e5))
const HERO_SIZES = '(max-aspect-ratio: 16/9) 190vh, 100vw'
const heroLayer = (k, alt, cls) => `<img class="${cls}" src="${B}img/${k}-1344.webp" srcset="${[960, 1344, 1920, 2688].map((w) => `${B}img/${k}-${w}.webp ${w}w`).join(', ')}" sizes="${HERO_SIZES}" width="1344" height="756" alt="${esc(alt)}" fetchpriority="high" decoding="async">`
const MISSION = [
  { id: 'podzemni', tab: 'Podzemní vody', title: 'Chráníme vodu, kterou pijeme ze studní a vrtů.', cards: [['Čisté zdroje pitné vody', 'Hlídáme studny, prameny a vrty, ze kterých pijí obce i domácnosti.'], ['Monitoring vrtů a pramenů', 'Měříme hladinu i kvalitu, ručně i online sondami.'], ['Ochranná pásma', 'Navrhujeme pásma, která zdroj ochrání před znečištěním.']] },
  { id: 'povrchove', tab: 'Povrchové vody', title: 'Hlídáme řeky, potoky a rybníky.', cards: [['Méně dusičnanů a pesticidů', 'S farmáři hledáme hospodaření, které vodu v krajině chrání.'], ['Fosfor a sinice', 'Zjistíme, odkud živiny přitékají, a navrhneme, jak je zadržet.'], ['Havarijní služba', 'Při úniku znečištění jsme na místě do čtyř hodin.']] },
  { id: 'krajina', tab: 'Krajina a půda', title: 'Vracíme vodu do krajiny, aby ji udržela.', cards: [['Mokřady a tůně', 'Obnovujeme místa, která vodu zadrží a přirozeně vyčistí.'], ['Voda na polích', 'Meze, průlehy a pásy zpomalí odtok i erozi.'], ['Otevřená data pro obce', 'Výsledky měření dáváme starostům v přehledné mapě.']] },
]
const info = (text, pos) => `<span class="info info--${pos}"><span class="info__btn" aria-hidden="true">${icon('plus')}</span><span class="info__bubble" role="note">${t(text)}</span></span>`

const MEASURE = {'ph': `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="74" width="84" height="14" rx="7" fill="#E2EFE7"/><rect x="18" y="74" width="28" height="14" rx="7" fill="#9FD9B9"/><rect x="74" y="74" width="28" height="14" rx="7" fill="#7DB8DA"/><path d="M60 18c10 12 16 21 16 29a16 16 0 0 1-32 0c0-8 6-17 16-29z" fill="#D7E8F2" stroke="#0E1D1A" stroke-width="2.5"/><path d="M60 58v20" stroke="#0E1D1A" stroke-width="2.5" stroke-linecap="round"/><circle cx="60" cy="81" r="4" fill="#0E1D1A"/></svg>`, 'no3': `<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#0E1D1A" stroke-width="2.5"><path d="M60 60L60 26M60 60L31 77M60 60L89 77"/></g><circle cx="60" cy="24" r="13" fill="#7DB8DA" stroke="#0E1D1A" stroke-width="2.5"/><circle cx="29" cy="79" r="13" fill="#7DB8DA" stroke="#0E1D1A" stroke-width="2.5"/><circle cx="91" cy="79" r="13" fill="#7DB8DA" stroke="#0E1D1A" stroke-width="2.5"/><circle cx="60" cy="60" r="16" fill="#1E6A4C" stroke="#0E1D1A" stroke-width="2.5"/><text x="60" y="66" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="17" font-weight="500" fill="#fff">N</text></svg>`, 'pest': `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M26 92C26 52 52 28 94 26c0 42-24 68-64 68" fill="#9FD9B9" stroke="#0E1D1A" stroke-width="2.5" stroke-linejoin="round"/><path d="M28 92C46 70 62 56 80 42" stroke="#0E1D1A" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M88 66c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" fill="#D7E8F2" stroke="#0E1D1A" stroke-width="2.5"/><circle cx="50" cy="58" r="3" fill="#0E1D1A"/><circle cx="62" cy="70" r="3" fill="#0E1D1A"/></svg>`, 'metal': `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 16l38 22v44L60 104 22 82V38z" fill="#E3EDF4" stroke="#0E1D1A" stroke-width="2.5" stroke-linejoin="round"/><path d="M60 16v22M98 38L79 49M98 82L79 71M60 104V82M22 82l19-11M22 38l19 11" stroke="#0E1D1A" stroke-width="2.5"/><rect x="41" y="40" width="38" height="40" rx="8" fill="#18496B"/><text x="60" y="67" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-size="18" font-weight="500" fill="#fff">Pb</text></svg>`, 'micro': `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="#E2EFE7" stroke="#0E1D1A" stroke-width="2.5"/><circle cx="60" cy="60" r="32" fill="none" stroke="#0E1D1A" stroke-width="1.5" stroke-dasharray="3 5"/><ellipse cx="48" cy="50" rx="9" ry="5" transform="rotate(-25 48 50)" fill="#1E6A4C"/><ellipse cx="72" cy="66" rx="10" ry="5.5" transform="rotate(20 72 66)" fill="#1E6A4C"/><circle cx="66" cy="44" r="4" fill="#7DB8DA"/><circle cx="46" cy="72" r="5" fill="#7DB8DA"/><circle cx="80" cy="52" r="3" fill="#18496B"/></svg>`}

const avatars = (ids) => `<span class="avatars">${ids.map((id) => `<img src="${B}img/team/${id}-av.webp" width="48" height="48" alt="" loading="lazy">`).join('')}</span>`
const wbtn = (slug) => `<a class="widget__btn" href="${L('novinky/?clanek=' + slug)}" data-article="${slug}" aria-label="Číst článek">${icon('arrow')}</a>`
// počítadlo: každá číslice je válec, který plynule vyjede na svou hodnotu, šířka se nemění
export const odo = (val) => {
  const m = String(val).match(/^([\d\s,]*\d)(.*)$/)
  if (!m) return esc(val)
  const n = m[1]
  return `<span class="cnt" data-to="${esc(n)}" data-from="0"><span class="cnt__ghost" aria-hidden="true">${esc(n)}</span><span class="cnt__live">${esc(n)}</span></span>${m[2] ? esc(m[2]).replace(/^ /, '&nbsp;') : ''}`
}
const num = (v, unit = '') => `${v}${unit ? `<span class="unit">${unit}</span>` : ''}`

// nové objekty podle roku, součet 727 (ukázkové rozložení)
const BARS = [[2019, 74], [2020, 88], [2021, 61], [2022, 112], [2023, 96], [2024, 124], [2025, 172]]
export function home() {
  const pct = Math.round((fund.raised / fund.goal) * 100)
  return `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero__media">${heroLayer('heroful', 'Zasněžené horské štíty nad jezerem a travnatým hřbetem', 'hero__img')}</div>
  <div class="hero__shade" aria-hidden="true"></div>
  <h1 class="hero__word container" id="hero-h"><span class="line"><span>Geoloa</span><i class="hero__base" aria-hidden="true"></i></span><span class="sr"> · hydrogeologie a ochrana vod v Česku</span></h1>
  <div class="hero__hill" aria-hidden="true">${heroLayer('herohill', '', 'hero__img')}<span class="hero__hillshade"></span></div>
  <div class="hero__veil" aria-hidden="true"></div>
  <div class="hero__bottom container">
    <div class="hero__left">
      <p class="hero__claim">${t('Voda, které můžeme věřit.')}</p>
      <p class="hero__text">${t('Zjistíme, co teče ve vaší studni, vrtu nebo potoce, a poradíme, jak to udržet čisté. Od prvního vrtu po roky pravidelného měření.')}</p>
      <div class="btns">${btn('Začít projekt', L('kontakt/?typ=projekt'), { v: 'light', ic: 'arrow' })}${btn('Naše mise', '#mise', { v: 'glass', attrs: 'data-scrollto' })}</div>
    </div>
    <a class="proof" href="${L('o-nas/#tym')}">
      <span class="proof__media">${img('family', { alt: '', sizes: '160px' })}</span>
      <span class="proof__body">
        <strong class="proof__num">48 obcí</strong>
        <span class="proof__text">${t('nám svěřilo péči o své zdroje vody')}</span>
      </span>
    </a>
  </div>
  <div class="notch">
    <svg class="notch__shape" viewBox="0 0 200 80" aria-hidden="true"><path d="M0 80C38 80 56 76 60.4 56 62.6 46 63.4 34 65.2 26.7A36 36 0 0 1 134.8 26.7C136.6 34 137.4 46 139.6 56 144 76 162 80 200 80Z"/></svg>
    <a class="notch__btn" href="#mise" data-scrollto aria-label="Posunout na další sekci">${icon('down')}${icon('down')}</a>
  </div>
</section>

<ul class="stats container" role="list" aria-label="Geoloa v číslech">
  ${heroFacts.map((f) => `<li><strong>${odo(f.value)}</strong><span>${t(f.label)}</span></li>`).join('')}
</ul>

<section class="mission container" id="mise" aria-labelledby="mise-h">
  <div class="mission__top">
    <p class="mission__year">Od roku 2016</p>
    <h2 class="statement" id="mise-h">${t('Voda v krajině toho prozradí hodně. Stačí ji pravidelně měřit a výsledkům rozumět. To děláme každý den, aby zůstala čistá i pro naše děti.')}</h2>
  </div>
  <div class="mission__grid">
    <div class="mission__side" data-tabs>
      <div class="tabs" role="tablist" aria-label="Oblasti naší práce">
        ${MISSION.map((m, i) => `<button class="tab" type="button" role="tab" id="tab-${m.id}" aria-controls="panel-${m.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${m.tab}</button>`).join('')}
        <span class="tabs__ink" aria-hidden="true"></span>
      </div>
      <div class="tabpanels">
      ${MISSION.map((m, i) => `
      <div class="tabpanel ${i === 0 ? 'is-on' : ''}" role="tabpanel" id="panel-${m.id}" aria-labelledby="tab-${m.id}" ${i ? 'inert aria-hidden="true"' : ''}>
        <h3 class="h3">${t(m.title)}</h3>
        <ul class="mcards" role="list">${m.cards.map(([h, p]) => `<li class="mcard"><h4>${t(h)}</h4><p>${t(p)}</p></li>`).join('')}</ul>
      </div>`).join('')}
      </div>
      <div class="mission__btn">${btn('Více o nás', L('o-nas/'), { ic: 'arrow' })}</div>
    </div>
    <div class="mission__imgs">
      <figure class="mfig mfig--main">${img('tlake3', { alt: 'Tyrkysové jezero pod horami v mracích', sizes: '(max-width: 900px) 100vw, 50vw' })}
        <div class="mfig__stat"><strong>1 240</strong><span>vzorků vody ročně</span></div>
        ${info('Louky, meze a remízky zpomalují odtok vody z krajiny a pomáhají jí vsakovat do půdy.', 'tr')}
      </figure>
      <figure class="mfig">${img('cow', { alt: 'Kráva stojící v mělké vodě horského jezera', sizes: '(max-width: 900px) 50vw, 25vw' })}
        ${info('Jezera a nádrže sledujeme kvůli živinám. Fosfor z krajiny je hlavní příčinou sinic.', 'tr')}
      </figure>
      <figure class="mfig">${img('rockpeople', { alt: 'Lidé na skále uprostřed tyrkysového jezera', sizes: '(max-width: 900px) 50vw, 25vw' })}
        <div class="mfig__stat mfig__stat--sm"><strong>11</strong><span>krajů s projekty</span></div>
        ${info('Podzemní voda se v hlubších vrstvách obměňuje i desítky let. Proto je ochrana zdrojů běh na dlouhou trať.', 'tr')}
      </figure>
    </div>
  </div>
</section>

<section class="facts container" aria-labelledby="facts-h">
  ${head('Proč na tom <em>záleží</em>', 'Kvalita vod v Česku se zlepšuje jen pomalu. Nejčastěji ji zatěžují živiny, pesticidy a dusíkaté látky ze zemědělství.').replace('class="h2"', 'class="h2" id="facts-h"')}
  <div class="widgets">
    <article class="widget widget--green">
      <div class="widget__top"><span class="widget__ico">${icon('waves')}</span><span class="widget__tag">Povrchové vody</span></div>
      <p class="widget__label">${t('Profily povrchových vod s nálezem pesticidů')}</p>
      <div class="widget__foot"><p class="widget__value">${odo('93,9')}<span class="unit">%</span></p>${wbtn('pesticidy-v-povrchovych-vodach')}</div>
    </article>
    <article class="widget widget--sky" style="--d:90ms">
      <div class="widget__top"><span class="widget__ico">${icon('drop')}</span><span class="widget__tag">Podzemní vody</span></div>
      <p class="widget__label">${t('Vzorky nad limitem alespoň jednoho ukazatele')}</p>
      <svg class="widget__wave" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 50 20, 100 60, 150 40 S 250 20, 300 42 S 370 56, 400 38 L400 80 L0 80Z"/></svg>
      <div class="widget__foot"><p class="widget__value">${odo('82,4')}<span class="unit">%</span></p>${wbtn('podzemni-vody-nad-limitem')}</div>
    </article>
    <article class="widget widget--blue" style="--d:180ms">
      <div class="widget__top"><span class="widget__ico">${icon('pin')}</span><span class="widget__tag">Monitoring ČHMÚ</span></div>
      <p class="widget__label">${t('Objekty, ve kterých stát sleduje kvalitu podzemních vod')}</p>
      <div class="bars">${BARS.map(([y, n], i) => `<span class="bar" tabindex="0" role="img" aria-label="V roce ${y} přibylo ${n} objektů, ukázkové rozložení" style="--h:${(n / 172 * 100).toFixed(1)}%;--i:${i}"><b class="bar__tip" aria-hidden="true"><strong>${n}</strong>${y}</b></span>`).join('')}</div>
      <div class="widget__foot"><p class="widget__value">${odo('727')}</p>${wbtn('jak-stat-sleduje-podzemni-vody')}</div>
    </article>
  </div>
</section>

<section class="services" id="sluzby" aria-labelledby="sluzby-h">
  <div class="container">${head('Co pro vás <em>uděláme</em>', 'Od prvního telefonátu po poslední měření máte jeden tým a jednoho člověka, který o vašem projektu ví všechno.').replace('class="h2"', 'class="h2" id="sluzby-h"')}</div>
  <div class="stack container">
    ${services.map((s, i) => `
    <article class="stack__item tone-${s.tone}" style="--i:${i}">
      <div class="stack__card">
        <div class="stack__body">
                    <h3 class="h3">${t(s.title)}</h3>
          <p>${t(s.text)}</p>
          ${svcExtra(s)}
          ${btn('Více o službě', L('sluzby/' + s.id + '/'), { v: ['deep', 'blue', 'ink'].includes(s.tone) ? 'light' : 'primary', ic: 'arrow' })}
        </div>
        <div class="stack__media">${img(s.img, { alt: '', sizes: '(max-width: 900px) 100vw, 45vw' })}
          <div class="mini mini--${MINIPOS[i]}"><span class="mini__label">${t(s.widget.label)}</span><span class="mini__value"><span class="cnt" data-to="${s.widget.value}"><span class="cnt__ghost" aria-hidden="true">${s.widget.value}</span><span class="cnt__live">${s.widget.value}</span></span>${s.widget.unit ? `<span class="unit">${s.widget.unit}</span>` : ''}</span><span class="mini__bar"><i style="--w:${s.widget.p}%"></i></span></div>
        </div>
      </div>
    </article>`).join('')}
  </div>
</section>

<section class="container section" id="tym" aria-labelledby="tym-h">
  ${crew()}
</section>

<section class="container section" aria-labelledby="part-h">
  ${head('S kým <em>spolupracujeme</em>', 'Voda nezná hranice pozemků. Proto spojujeme ty, kdo sdílí jedno povodí.').replace('class="h2"', 'class="h2" id="part-h"')}
  <ul class="pgrid" role="list">
    ${partners.map((p, i) => `<li class="pcard"><strong>${t(p.count)}</strong><h3>${t(p.title)}</h3><p>${t(p.text)}</p></li>`).join('')}
  </ul>
  <div class="slider" data-slider aria-roledescription="carousel" aria-label="Vybrané projekty">
    ${cases.map((c, i) => `
    <div class="slide ${i === 0 ? 'is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} z ${cases.length}" ${i ? 'aria-hidden="true"' : ''}>
      ${img(c.img, { alt: '', sizes: '100vw' })}
      <div class="slide__cap">
        <h3 class="slide__title">${t(c.title)}</h3>
        <p>${t(c.text)}</p>
      </div>
      <div class="slide__widget" aria-hidden="true"><span class="mini__label">${t(c.kpi.label)}</span><span class="mini__value">${num(c.kpi.value, c.kpi.unit)}</span></div>
    </div>`).join('')}
    <div class="slider__tabs" role="tablist" aria-label="Vyberte projekt">
      ${cases.map((c, i) => `<button class="slider__tab" type="button" role="tab" aria-selected="${i === 0}" data-go="${i}"><span class="slider__bar"><i></i></span><span class="slider__lbl">${t(c.short)}</span></button>`).join('')}
    </div>
  </div>
</section>

<section class="container section measures" aria-labelledby="mer-h">
  ${head('Pět ukazatelů, které prozradí, jak je na tom <em>vaše voda</em>', 'Ve vlastní laboratoři rozebíráme vzorky z vrtů, studní i potoků. Tohle sledujeme nejčastěji.').replace('class="h2"', 'class="h2" id="mer-h"')}
  <div class="mgrid">
    ${[['ph', 'pH a vodivost', 'Rychlý ukazatel, že se ve vodě něco změnilo. Měříme ho i online sondami.', 'a'], ['no3', 'Dusičnany', 'Nejčastější stopa hnojení. Limit pro pitnou vodu je 50 mg/l.', 'b'], ['pest', 'Pesticidy', 'Účinné látky i jejich metabolity, které vydrží v půdě roky.', 'c'], ['metal', 'Kovy', 'Olovo, arsen, mangan nebo železo z podloží i starých rozvodů.', 'd'], ['micro', 'Mikrobiologie', 'Koliformní bakterie a enterokoky ukážou, jestli do zdroje nezatéká voda z povrchu.', 'f']].map(([k, h, p, area]) => `
    ${k === 'pest' ? `<article class="mtile mtile--${area} mtile--pest" tabindex="0" aria-label="Pesticidy, podrobnosti">
      <div class="mtile__front"><h3>${h}</h3><p>${t(p)}</p></div>
      <div class="mtile__more"><h3>Víte, že…</h3><p>${t('Limit pro pitnou vodu je jen 0,1 µg/l na látku. Nejčastěji nacházíme rozkladné produkty postřiků, které v podzemní vodě vydrží i desítky let.')}</p></div>
    </article>` : `<article class="mtile mtile--${area}"><div class="mtile__ico">${MEASURE[k]}</div><div><h3>${h}</h3><p>${t(p)}</p></div></article>`}`).join('')}
    <article class="mtile mtile--e mtile--cta">
      <h3>${t('Chcete vědět, co je ve vaší vodě?')}</h3>
      <p>${t('Připravíme rozbor na míru studni, vrtu i celému jímacímu území.')}</p>
      ${btn('Objednat rozbor', L('kontakt/?typ=projekt'), { v: 'light', ic: 'arrow' })}
    </article>
  </div>
</section>

<section class="container section" id="dotace" aria-labelledby="dot-h">
  ${head('Dotace, které <em>jsme získali</em>', 'Veřejné peníze bereme jako závazek. U každého projektu zveřejňujeme, k čemu slouží.').replace('class="h2"', 'class="h2" id="dot-h"')}
  ${grantsList()}
</section>

<section class="fund container section" id="sbirka" aria-labelledby="fund-h">
  <div class="fund__card">
    <div class="fund__media">${img('tlake2', { alt: 'Stébla trávy nad klidnou hladinou v ranní mlze', sizes: '(max-width: 900px) 100vw, 45vw' })}
      <div class="fund__badge" data-days="${fund.ends}">${daysLeft(fund.ends)} dní do konce</div>
      <figure class="fund__quote">
        <img src="${B}img/team/lucie-head.webp" width="200" height="200" alt="" loading="lazy">
        <blockquote><p>${t('„' + fund.quote.text + '“')}</p><figcaption>${t(fund.quote.name)}</figcaption></blockquote>
      </figure>
    </div>
    <div class="fund__body">
      <h2 class="h2" id="fund-h">Veřejná sbírka <em>Pramen</em></h2>
      <p class="lead">${t('Z darů obnovujeme studánky, platíme rozbory studní rodinám a vybavujeme školní laboratoře. Každá koruna jde na konkrétní pramen.')}</p>
      <div class="meter" role="group" aria-label="Stav sbírky">
        <div class="meter__row"><strong><span class="cnt" data-to="${fund.raised}" data-from="0"><span class="cnt__ghost" aria-hidden="true">${fund.raised.toLocaleString('cs-CZ')}</span><span class="cnt__live">${fund.raised.toLocaleString('cs-CZ')}</span></span><span class="unit">Kč</span></strong><span>Další milník <b class="meter__goal">${fund.goal.toLocaleString('cs-CZ')} Kč</b></span></div>
        <div class="meter__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Splněno ${pct} % milníku"><span style="--p:${(fund.raised / fund.goal * 100).toFixed(2)}%"></span></div>
        <div class="meter__row meter__row--small"><button class="donors" type="button" data-donors><span class="avatars">${[1, 2, 3, 4, 5].map((n) => `<img src="${B}img/donor-${n}.webp" width="96" height="96" alt="" loading="lazy">`).join('')}</span><span class="donors__n">${fund.donors.toLocaleString('cs-CZ')} dárců</span></button><span>od ${fund.since}</span></div>
      </div>
      <ul class="funded" role="list">${fund.funded.map((f) => `<li><strong>${f.value}</strong><span>${t(f.label)}</span></li>`).join('')}</ul>
      <p class="fund__next">${t(fund.next)}</p>
      <div class="btns btns--fund">${btn('Přispět do sbírky', L('kontakt/?typ=sbirka'), { ic: 'arrow' })}${btn('Jiné projekty', L('novinky/?clanek=pramen-dvanacta-studanka'), { v: 'ghost', attrs: 'data-article="pramen-dvanacta-studanka"' })}</div>
    </div>
  </div>
</section>

<section class="container section" id="novinky" aria-labelledby="news-h">
  ${head('Z terénu a <em>laboratoře</em>', '', `<div class="sec-head__btn">${btn('Všechny novinky', L('novinky/'), { v: 'ghost' })}<span class="aslide__nav"><button class="aslide__btn" type="button" data-aslide="-1" aria-label="Předchozí článek"><span>${icon('left')}</span></button><button class="aslide__btn" type="button" data-aslide="1" aria-label="Další článek"><span>${icon('arrow')}</span></button></span></div>`).replace('class="h2"', 'class="h2" id="news-h"')}
  <ul class="agrid agrid--home" role="list">${articles.slice(0, 3).map(articleCard).join('')}</ul>
</section>

<section class="container section faqsec" id="faq" aria-labelledby="faq-h">
  <div class="faqsec__head">
    <h2 class="h2" id="faq-h">Časté <em>dotazy</em></h2>
    <p>${t('Nenašli jste odpověď? Napište nám. Odpoví vám přímo odborník, ne call centrum.')}</p>
    ${btn('Zeptat se', L('kontakt/?typ=projekt'), { v: 'ghost' })}
  </div>
  ${faqList()}
</section>

${ctaBlock()}`
}

/* ---------- O NÁS ---------- */
export function about() {
  const steps = [
    ['Poptávka', 'Ozvete se a do druhého dne vám zavolá odborník. Řekneme, co je potřeba a co ne.'],
    ['Terén', 'Prohlédneme lokalitu, odebereme vzorky, případně navrtáme monitorovací vrty.'],
    ['Laboratoř a data', 'Vzorky rozebereme ve vlastní laboratoři a výsledky převedeme do mapy a modelu.'],
    ['Řešení', 'Navrhneme opatření, pomůžeme s dotací a hlídáme výsledek dalším měřením.'],
  ]
  return `
<section class="ahero" aria-labelledby="ab-h">
  <div class="ahero__media">${img('peaks', { alt: 'Zasněžené hory nad údolím a lesem', eager: true, sizes: '100vw' })}</div>
  <div class="ahero__in container">
    <svg class="ahero__mark" viewBox="${markBox}" aria-hidden="true" focusable="false"><path d="${markPath}" fill="currentColor" fill-rule="evenodd"/></svg>
    <h1 class="ahero__title" id="ab-h"><span class="line"><span>Baví nás, co děláme.</span></span></h1>
    <p class="ahero__lead">${t('Hydrogeologové, chemici, technici a datoví analytici. Spojuje nás cíl zajistit čistou vodu v české krajině i pro další generace.')}</p>
    <aside class="aproof" aria-label="Spokojení klienti">
      <div class="aproof__top"><span class="avatars">${[1, 2, 3].map((n) => `<img src="${B}img/donor-${n}.webp" width="96" height="96" alt="" decoding="async" fetchpriority="high">`).join('')}</span><div><strong><span class="aproof__n"><span><span class="cnt" data-to="250" data-from="0"><span class="cnt__ghost" aria-hidden="true">250</span><span class="cnt__live">250</span></span>+</span></span></strong><span>spokojených klientů</span></div></div>
      <p>${t('Obce, vodárny, farmy i majitelé studní. Přišli s různými starostmi a odcházeli s jasným plánem, co dál.')}</p>
    </aside>
  </div>
</section>

<section class="container section story" aria-labelledby="story-h">
  <div class="story__text">
    <h2 class="h2" id="story-h">Začali jsme <em>u studny</em></h2>
    <p>${t('Geoloa vznikla v roce 2016 z obyčejné zkušenosti. Lidé pili vodu ze studní, kterou nikdo nezkontroloval, a obce rozhodovaly o svých zdrojích naslepo.')}</p>
    <p>${t('Dnes máme vlastní laboratoř, síť online sond a devatenáct lidí. Princip zůstal stejný. Nejdřív měříme, potom radíme.')}</p>
  </div>
</section>

<section class="container river" aria-label="Naše cesta v letech 2016 až 2026">
  <svg class="river__line" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><clipPath id="river-clip"><rect class="river__fill" x="-50" y="0" width="200" height="0"/></clipPath></defs><path class="river__bed" d="${RIVER}"/><path class="river__flow" d="${RIVER}" clip-path="url(#river-clip)"/></svg>
  <p class="river__mark river__mark--start">Počátek</p>
  <ol class="river__list" role="list">${riverSides().map(([x, side]) => `<li class="river__item river__item--${side}">
    <span class="river__dot" aria-hidden="true"></span>
    <div class="river__card"><span class="river__y">${x.year}</span><h3>${t(x.title)}</h3><p>${t(x.text)}</p></div>
    ${x.img ? `<figure class="river__fig" tabindex="0">${img(x.img, { alt: '', sizes: '(max-width: 900px) 80vw, 36vw' })}<figcaption class="river__cap">${t(x.cap || '')}</figcaption></figure>` : ''}
  </li>`).join('')}</ol>
  <p class="river__mark river__mark--end">Nevzdáváme to.</p>
</section>

<section class="container section" aria-labelledby="val-h">
  ${head('Čím se <em>řídíme</em>').replace('class="h2"', 'class="h2" id="val-h"')}
  <ul class="grants grants--val" role="list">${values.map((v, i) => `
  <li class="grant grant--val ${i === 0 ? 'is-open' : ''}">
    <button class="grant__row" type="button" aria-expanded="${i === 0}" aria-controls="val-${i}" data-grant>
      <span class="grant__project">${t(v.title)}</span>
      <span class="grant__program">${t(v.text)}</span>
      <span class="grant__ico">${icon('plus')}</span>
    </button>
    <div class="grant__detail" id="val-${i}" role="region" aria-label="${esc(v.title)}">
      <div class="grant__inner">
        <div class="grant__body">
          <p class="grant__text">${t(v.intro)}</p>
          <ol class="flow" role="list">${v.steps.map((s) => `<li><span class="flow__dot" aria-hidden="true"></span><div><b>${t(s[0])}</b><p>${t(s[1])}</p></div></li>`).join('')}</ol>
        </div>
        <div class="grant__imgs">${v.imgs.map((k) => `<div class="grant__img">${img(k, { alt: '', sizes: '(max-width: 900px) 50vw, 22vw' })}</div>`).join('')}</div>
      </div>
    </div>
  </li>`).join('')}</ul>
</section>

<section class="hteam" id="tym" aria-labelledby="tym-h">
  <div class="hteam__pin">
    <div class="container hteam__head">${head('Náš <em>tým</em>', 'Devatenáct lidí z terénu, laboratoře i kanceláře. Klikněte na člověka a poznejte ho blíž.').replace('class="h2"', 'class="h2" id="tym-h"')}</div>
    <ul class="hteam__track" role="list">${team.map((p) => `<li><button class="hcard" type="button" data-person="${p.id}">
      <span class="hcard__meta"><b>${t(p.name)}</b><span>${t(p.role)}</span></span>
      <span class="hcard__go" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" focusable="false"><path d="M8 8l8 8M16 9.5V16H9.5"/></svg></span><span class="hcard__img"><img src="${B}img/team/${p.id}-cut.webp" width="800" height="1000" alt="" decoding="async"></span>
    </button></li>`).join('')}</ul>
      </div>
  <div class="container hteam__cta"><h3>Chcete pracovat s námi?</h3><p>${t('Hledáme lidi, které baví terén i laboratoř a chtějí, aby jejich práce měla smysl. Napište nám, i když zrovna nevidíte volnou pozici.')}</p>${btn('Přidejte se k nám', L('kontakt/?typ=prace'), { v: 'green', ic: 'arrow' })}</div>
</section>

<section class="process section" aria-labelledby="proc-h">
  <div class="container">
    ${head('Jak <em>pracujeme</em>', 'Čtyři kroky. U každého víte předem, co se bude dít a kolik to bude stát.').replace('class="h2"', 'class="h2" id="proc-h"')}
    <ol class="steps" role="list">${steps.map((s, i) => `<li class="step"><h3>${s[0]}</h3><p>${t(s[1])}</p></li>`).join('')}</ol>
    <div class="process__cta">${btn('Mám zájem o spolupráci', L('kontakt/?typ=spoluprace'), { v: 'light', ic: 'arrow' })}</div>
  </div>
  <svg class="process__mark" viewBox="${markBox}" aria-hidden="true" focusable="false"><path d="${markPath}" fill="currentColor" fill-rule="evenodd"/></svg>
</section>


<section class="container section jobs" id="kariera" aria-labelledby="job-h">
  <div class="jobs__head">
    <h2 class="h2" id="job-h">Pracujte <em>s námi</em></h2>
    <p>${t('Hledáme lidi, kteří se nebojí terénu ani tabulek. Nabízíme smysluplnou práci, vzdělávání a čtyřdenní terénní týdny.')}</p>
  </div>
  <ul class="jlist" role="list">${jobs.map((j) => `<li><a class="job" href="${L('kontakt/?typ=prace&pozice=' + encodeURIComponent(j.title))}"><span class="job__t">${t(j.title)}</span><span class="job__p">${t(j.place)}</span><span class="job__go">${icon('arrow')}</span></a></li>`).join('')}</ul>
</section>

${ctaBlock()}`
}

/* ---------- NOVINKY ---------- */
export function news() {
  const cats = ['Vše', ...new Set(articles.map((a) => a.cat))]
  const [first, ...rest] = articles
  return `
<section class="phero phero--news container" aria-labelledby="nw-h">
  <h1 class="phero__title" id="nw-h"><span class="line"><span>Novinky <em>z terénu</em></span></span></h1>
  <p class="phero__lead">${t('Výsledky měření, projekty, rady pro majitele studní a zprávy ze sbírky Pramen.')}</p>
  <div class="filters" role="group" aria-label="Filtrovat podle tématu">
    ${cats.map((c, i) => `<button class="filter" type="button" aria-pressed="${i === 0}" data-filter="${c}">${c}</button>`).join('')}
  </div>
</section>

<section class="container news" aria-label="Články">
  <article class="feature" data-cat="${first.cat}">
    <div class="feature__media">${img(first.img, { alt: '', eager: true, sizes: '(max-width: 900px) 100vw, 60vw' })}</div>
    <div class="feature__body">
      <svg class="feature__mark" viewBox="${markBox}" aria-hidden="true" focusable="false"><path d="${markPath}" fill="currentColor" fill-rule="evenodd"/></svg>
      <div class="acard__meta">${byline(first)}</div>
      <h2 class="h3"><a class="hit" href="${L('novinky/?clanek=' + first.slug)}" data-article="${first.slug}">${t(first.title)}</a></h2>
      <p>${t(first.excerpt)}</p>
      <span class="go go--lg" aria-hidden="true">${icon('arrow')}</span>
    </div>
  </article>
  <div class="gridpick" role="group" aria-label="Zobrazení článků">
    <span class="gridpick__lbl">Zobrazení</span>
    <button class="gridpick__btn" type="button" data-cols="1" aria-pressed="false" aria-label="Jeden článek na řádek"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="6" rx="2"/><rect x="3" y="11" width="14" height="6" rx="2"/></svg></button>
    <button class="gridpick__btn" type="button" data-cols="2" aria-pressed="true" aria-label="Dva články vedle sebe"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="2"/><rect x="11" y="3" width="6" height="6" rx="2"/><rect x="3" y="11" width="6" height="6" rx="2"/><rect x="11" y="11" width="6" height="6" rx="2"/></svg></button>
  </div>
  <ul class="agrid agrid--news" role="list">${rest.map((a, i) => { const y = a.date.slice(0, 4); return (i === 0 || rest[i - 1].date.slice(0, 4) !== y ? `<li class="ayear" data-year="${y}"><span>${y}</span></li>` : '') + articleCard(a) }).join('')}</ul>
  <p class="empty" hidden>V této kategorii zatím nic nemáme.</p>
</section>

${ctaBlock()}`
}

export function articleModal(a) {
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 2)
  return `
<div class="modal__media">${img(a.img, { alt: '', sizes: '(max-width: 900px) 100vw, 860px' })}</div>
<div class="modal__body">
  <div class="acard__meta">${byline(a)}<span>${a.read} min čtení</span></div>
  <h2 class="modal__title" id="modal-title">${t(a.title)}</h2>
  <p class="modal__lead">${t(a.excerpt)}</p>
  ${a.body.map((p) => `<p>${t(p)}</p>`).join('')}
  ${a.sources ? `<div class="modal__src"><h3>Zdroje</h3><ol>${a.sources.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener">${t(s.title)}${icon('ext')}</a></li>`).join('')}</ol></div>` : ''}
  <div class="modal__more">
    <h3>Další články</h3>
    <ul role="list">${others.map((o) => `<li><a href="${L('novinky/?clanek=' + o.slug)}" data-article="${o.slug}"><span>${t(o.title)}</span>${icon('arrow')}</a></li>`).join('')}</ul>
  </div>
</div>`
}

export function creditsModal() {
  return `
<div class="modal__body credits">
  <h2 class="modal__title" id="modal-title">Autoři fotek</h2>
  <p class="modal__lead">${t('Všechny fotografie na webu pochází z Unsplash. Děkujeme autorům.')}</p>
  <ul class="credits__list" role="list">
    ${photoCredits.map((c) => `<li><a href="https://unsplash.com/@${c.user}?utm_source=geoloa&utm_medium=referral" target="_blank" rel="noopener"><span class="credits__name">${t(c.name)}</span><span class="credits__what">${t(c.what)}</span>${icon('ext')}</a></li>`).join('')}
  </ul>
</div>`
}

export function donorsModal() {
  return `
<div class="modal__body donlist">
  <h2 class="modal__title" id="modal-title">Kdo už přispěl</h2>
  <p class="modal__lead">${t('Děkujeme všem, kdo pomáhají vracet čistou vodu do krajiny. Tady jsou poslední dary.')}</p>
  <ul class="donlist__list" role="list">${donations.map(([n, a, d, m]) => `<li><div class="donlist__top"><b>${t(n)}</b><span class="donlist__amt">${a.toLocaleString('cs-CZ')}\u00a0Kč</span></div><time datetime="${d}">${fmtDate(d)}</time>${m ? `<p>${t(m)}</p>` : ''}</li>`).join('')}</ul>
  <p class="donlist__note">${t('Ukázka do portfolia, jména a dary jsou smyšlené.')}</p>
</div>`
}

export function modalShell() {
  return `
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
  <div class="modal__scrim" data-modal-close></div>
  <div class="modal__wrap" data-lenis-prevent>
    <article class="modal__card" tabindex="-1">
      <button class="iconbtn modal__close" type="button" data-modal-close aria-label="Zavřít článek">${icon('close')}</button>
      <div class="modal__content"></div>
    </article>
  </div>
</div>`
}

/* ---------- KONTAKT ---------- */
export function contact() {
  return `
<section class="chero" aria-labelledby="ct-h">
  <div class="chero__media">${img('bluelake', { alt: 'Modré horské jezero mezi skalami a mraky', eager: true, sizes: '100vw' })}</div>
  <div class="chero__in container">
    <h1 class="chero__title" id="ct-h"><span class="line"><span>Pojďme to probrat</span></span></h1>
    <p class="chero__lead">${t('Vyberte, s čím přicházíte, a my vás spojíme se správným člověkem. Obvykle se ozveme do druhého dne.')}</p>
  </div>
</section>

<section class="container contact" aria-label="Kontaktní formulář a údaje">
  <div class="onb" data-onb>
    <ol class="onb__steps" aria-hidden="true"><li class="is-on">Téma</li><li>Zpráva</li></ol>
    <form class="onb__form" novalidate>
      <fieldset class="onb__pane is-active" data-pane="1">
        <legend class="onb__q">S čím přicházíte?</legend>
        <div class="intents">
          ${intents.map((i) => `
          <label class="intent">
            <input type="radio" name="typ" value="${i.id}" required>
            <span class="intent__ico">${icon(i.icon)}</span>
            <span class="intent__t">${t(i.title)}</span>
            <span class="intent__check" aria-hidden="true">${icon('check')}</span>
          </label>`).join('')}
        </div>
        <p class="err" data-err="typ" hidden>Vyberte prosím, s čím přicházíte.</p>
      </fieldset>
      <fieldset class="onb__pane" data-pane="2">
        <legend class="onb__q" data-q2>Napište nám</legend>
        <div data-warn></div>
        <div class="fgrid">
          <div class="field field--float"><input id="f-name" name="jmeno" autocomplete="name" placeholder=" " required><label for="f-name">Jméno a příjmení</label><p class="err" hidden>Vyplňte prosím jméno.</p></div>
          <div class="field field--float"><input id="f-mail" name="email" type="email" autocomplete="email" inputmode="email" placeholder=" " required><label for="f-mail">E-mail</label><p class="err" hidden>Zadejte e-mail ve tvaru jmeno@domena.cz.</p></div>
          <div class="field field--float field--full" data-amount hidden><input id="f-amount" name="castka" type="number" min="50" step="1" inputmode="numeric" placeholder=" "><label for="f-amount">Částka daru v Kč</label><p class="err" hidden>Zadejte částku, aspoň 50 Kč.</p></div>
          <div class="field field--full field--area"><label for="f-msg" data-msg-label>Vaše zpráva</label><textarea id="f-msg" name="zprava" rows="5" required></textarea><p class="err" hidden>Napište nám prosím pár slov.</p></div>
        </div>
        <p class="note">${t('Údaje použijeme jen k odpovědi na vaši zprávu.')}</p>
      </fieldset>
      <div class="onb__actions">
        <button class="btn btn--text" type="button" data-back hidden><span class="btn__label">Změnit téma</span></button>
        ${btn('Pokračovat', '', { tag: 'button', v: 'green', ic: 'arrow', attrs: 'type="submit" data-next' })}
      </div>
    </form>
    <div class="onb__done" hidden tabindex="-1">
      <span class="onb__ok">${icon('check')}</span>
      <h2 class="h3">Děkujeme, máme to</h2>
      <p data-done-text></p>
      <p class="note">${t('Toto je ukázka do portfolia, formulář data nikam neodesílá.')}</p>
      ${btn('Poslat další zprávu', '', { tag: 'button', v: 'ghost', attrs: 'type="button" data-reset' })}
    </div>
  </div>

  <aside class="cside">
    <div class="ccard ccard--alert">
      <h2>Havárie nebo akutní znečištění?</h2>
      <p>${t('Volejte nonstop linku. Při ohrožení života nebo velkém úniku volejte hasiče na 150.')}</p>
      <a class="ccard__big" href="tel:${site.emergency.replace(/\s/g, '')}">${site.emergency}</a>
    </div>
    <div class="ccard">
      <h2>Kancelář</h2>
      <p>${t(site.address.join(', '))}<br>Pondělí až pátek, 8 až 17 hodin</p>
      <a href="mailto:${site.email}">${site.email}</a><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a>
    </div>
    <div class="ccard">
      <h2>Příjem vzorků</h2>
      <p>${t(site.lab.join(', '))}<br>Pondělí až čtvrtek, 7 až 15 hodin</p>
    </div>
    <figure class="cside__fig">${img('cow', { alt: 'Kráva v mělké vodě horského jezera', sizes: '(max-width: 900px) 100vw, 30vw' })}</figure>
  </aside>
</section>

<section class="container section faqsec" aria-labelledby="faq-h">
  <div class="faqsec__head"><h2 class="h2" id="faq-h">Než napíšete</h2><p>${t('Odpovědi na nejčastější otázky.')}</p></div>
  ${faqList(faq.slice(0, 5))}
</section>`
}

export function notFound() {
  return `
<section class="phero container nf" aria-labelledby="nf-h">
  ${mark('mark nf__mark')}
  <h1 class="phero__title" id="nf-h"><span class="line"><span>Tady voda <em>nepramení</em></span></span></h1>
  <p class="phero__lead">Stránka neexistuje nebo se přesunula.</p>
  <div class="btns">${btn('Zpět na úvod', L(''))}${btn('Kontakt', L('kontakt/'), { v: 'ghost' })}</div>
</section>`
}

/* ---------- trasy a meta ---------- */

/* ---------- řeka v časové ose ---------- */
const RIVER = (() => { let d = 'M50 0'; for (let y = 0; y < 1000; y += 62.5) { const k = (y / 62.5) % 2 ? -1 : 1, a = 18 + 10 * Math.sin(y / 140); d += ` C${50 + k * a} ${y + 18} ${50 + k * a} ${y + 44} 50 ${y + 62.5}` } return d })()

// strany v časové ose: fotky se střídají vlevo a vpravo, text vždy naproti
const riverSides = () => { let n = 0, last = 'r'; return timeline.map((x) => { const side = x.img ? (n++ % 2 ? 'r' : 'l') : (last === 'l' ? 'r' : 'l'); last = side; return [x, side] }) }

/* ---------- doplňky karet služeb ---------- */
const MINIPOS = ['tr', 'bl', 'br', 'bl']
const QUOTE = '<svg class="say__q" viewBox="0 0 32 24" aria-hidden="true" focusable="false"><path d="M0 24V14C0 5.8 4.6 1.1 12 0l1.4 3.3C9 4.6 6.9 7.2 6.6 11H12v13H0zm18 0V14c0-8.2 4.6-12.9 12-14l1.4 3.3C27 4.6 24.9 7.2 24.6 11H30v13H18z" fill="currentColor"/></svg>'
const SITES = [
  { lo: 16.61, la: 49.19, name: 'Brno', what: 'Sídlo firmy a laboratoř', addr: 'Studničná 18 a Pramenná 4', img: 'rockpeople', tel: '+420 515 900 120', mail: 'brno@geoloa.cz' },
  { lo: 14.42, la: 50.08, name: 'Praha', what: 'Kancelář pro vodárny a úřady', addr: 'Na Výtoni 7', img: 'bluelake', tel: '+420 222 900 140', mail: 'praha@geoloa.cz' },
  { lo: 15.59, la: 49.40, name: 'Jihlava', what: 'Terénní základna Vysočina', addr: 'Pod Studánkou 3', img: 'cattle', tel: '+420 567 900 160', mail: 'jihlava@geoloa.cz' },
  { lo: 17.25, la: 49.59, name: 'Olomouc', what: 'Terénní tým pro Moravu', addr: 'U Mlýnského potoka 12', img: 'tlake2', tel: '+420 585 900 170', mail: 'olomouc@geoloa.cz' },
  { lo: 14.47, la: 48.97, name: 'České Budějovice', what: 'Monitoring jižních Čech', addr: 'Rybniční 21', img: 'forestwater', tel: '+420 387 900 180', mail: 'budejovice@geoloa.cz' },
]
function czMap() {
  const M = CZMAP
  const PX = (lo, la) => [(lo - M.minx) * M.C * M.K + M.pad, (M.maxy - la) * M.K + M.pad]
  return `<div class="czmap">
    <svg viewBox="0 0 ${M.W} ${M.H}" aria-hidden="true" focusable="false">
      <path class="czmap__land" d="${M.border}"/>
      <path class="czmap__r1" d="${M.rivers[1]}"/><path class="czmap__r2" d="${M.rivers[2]}"/><path class="czmap__r3" d="${M.rivers[3]}"/>
      <path class="czmap__edge" d="${M.border}"/>
    </svg>
    ${SITES.map((s) => { const [x, y] = PX(s.lo, s.la); const left = x / M.W > .55; return `<span class="czpin ${left ? 'czpin--l' : ''}" style="--x:${(x / M.W * 100).toFixed(2)}%;--y:${(y / M.H * 100).toFixed(2)}%"><span class="sr-only">${s.name}, ${t(s.what)}, ${t(s.addr)}, telefon ${s.tel}, e-mail ${s.mail}</span>
      <span class="czpin__dot"></span>${['Praha', 'Brno'].includes(s.name) ? `<span class="czpin__city" aria-hidden="true">${s.name}</span>` : ''}
      <span class="czpin__tip" aria-hidden="true"><b>${t(s.what)}</b><span>${s.name}, ${t(s.addr)}</span><span class="czpin__contact"><span>${icon('phone')}${s.tel.replace(/ /g, '\u00a0')}</span><span>${icon('mail')}${s.mail}</span></span><span class="czpin__img">${img(s.img, { alt: '', sizes: '160px' })}</span></span>
    </span>` }).join('')}
  </div>`
}
const SANACE = [
  { img: 'tlake1', h: 'Analýza rizika', p: 'Kdo a co je ohrožené.' },
  { h: 'Havarijní plány', p: 'Připravení dřív, než se něco stane.', more: 'Kdo zachází se závadnými látkami ve větším množství, musí mít podle vodního zákona schválený havarijní plán.' },
  { h: 'Návrh a dozor sanace', p: 'Vybereme vhodnou technologii, dohlížíme na stavbu i provoz a po skončení ověříme výsledek kontrolním monitoringem. Úřadům dodáme závěrečnou zprávu.', wide: true },
]
function svcExtra(s) {
  if (s.id === 'pruzkum') return `<div class="flowr">
    <div class="flowr__mark" style="--m:url(${B}brand/mark.svg)" role="img" aria-label="Logo Geoloa s fotkou kapek na listu"><img src="${B}img/leafdrop.webp" width="480" height="480" alt="" loading="lazy" decoding="async"></div>
    <ul class="flowr__list" role="list">${s.items.map((x) => `<li><span class="flowr__dot" style="--m:url(${B}brand/mark.svg)" aria-hidden="true"></span>${t(x)}</li>`).join('')}</ul>
  </div>`
  if (s.id === 'monitoring') return `<ul class="mchips" role="list">${s.items.slice(0, 3).map((x) => `<li>${t(x)}</li>`).join('')}</ul>
  <figure class="say">
    <figcaption class="say__who"><img src="${B}img/team/ondrej-av.webp" width="48" height="48" alt="" loading="lazy"><span><b>Ondřej Malý</b>Terénní technik</span></figcaption>
    <blockquote class="say__bubble">${QUOTE}<p>${t('Sonda nám pošle zprávu dřív, než si změny všimne kdokoli jiný. Do terénu pak jedeme s jasným cílem.')}</p>${QUOTE.replace('say__q', 'say__q say__q--end')}</blockquote>
  </figure>`
  if (s.id === 'sanace') return `<ul class="sgrid" role="list">${SANACE.map((c) => `<li class="scard ${c.img ? 'scard--img' : ''} ${c.wide ? 'scard--wide' : ''} ${c.more ? 'scard--more' : ''}" ${c.more ? 'tabindex="0"' : ''}>${c.more ? `<span class="scard__hint" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" focusable="false"><path d="M8 16L16 8M9.5 8H16v6.5"/></svg></span>` : ''}
      ${c.img ? img(c.img, { alt: '', sizes: '240px' }) : ''}
      <div class="scard__front"><h4>${t(c.h)}</h4><p>${t(c.p)}</p></div>
      ${c.more ? `<div class="scard__more"><b>Víte, že…</b><p>${t(c.more)}</p></div>` : ''}
    </li>`).join('')}</ul>`
  if (s.id === 'data') return czMap()
  return ''
}

/* ---------- podstránky služeb ---------- */
export function svcPage(s) {
  const P = s.page
  return `
<section class="phero container" aria-labelledby="sv-h">
  <h1 class="phero__title" id="sv-h"><span class="line"><span>${t(s.title)}</span></span></h1>
  <p class="phero__lead">${t(P.lead)}</p>
  <div class="btns">${btn('Poptat službu', L('kontakt/?typ=projekt&sluzba=' + s.id), { ic: 'arrow' })}${btn('Všechny služby', L('') + '#sluzby', { v: 'ghost' })}</div>
  <figure class="phero__fig" data-clip>${img(P.img, { alt: '', eager: true, sizes: '100vw' })}</figure>
</section>

<section class="process section" aria-labelledby="svp-h">
  <div class="container">
    ${head('Jak <em>postupujeme</em>', 'Čtyři kroky. U každého víte, co se děje a proč.').replace('class="h2"', 'class="h2" id="svp-h"')}
    <ol class="steps" role="list">${P.steps.map((x) => `<li class="step"><h3>${t(x[0])}</h3><p>${t(x[1])}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="container section svget" aria-labelledby="svg-h">
  <div class="svget__text">
    <h2 class="h2" id="svg-h">Co <em>dostanete</em></h2>
    <ul class="ticks" role="list">${P.get.map((x) => `<li>${icon('check')}${t(x)}</li>`).join('')}</ul>
  </div>
  <div class="svget__stat">
    <span class="svget__label">${t(s.widget.label)}</span>
    <strong>${s.widget.value}<span class="unit">${s.widget.unit}</span></strong>
    <p>${t(s.text)}</p>
  </div>
</section>

<section class="container section faqsec" aria-labelledby="svf-h">
  <div class="faqsec__head"><h2 class="h2" id="svf-h">Časté <em>dotazy</em></h2></div>
  ${faqList(P.faq)}
</section>

${ctaBlock()}`
}

export const routes = {
  '': { view: home, title: 'Geoloa · Hydrogeologie a ochrana vod', desc: 'Geoloa mapuje, měří a chrání podzemní i povrchové vody v Česku. Hydrogeologický průzkum, monitoring kvality vod, sanace a data pro obce.' },
  'o-nas/': { view: about, title: 'O nás · Geoloa', desc: 'Tým hydrogeologů, chemiků a datových analytiků z Brna. Náš příběh, hodnoty, lidé, dotace a volné pozice.' },
  'novinky/': { view: news, title: 'Novinky · Geoloa', desc: 'Výsledky měření, projekty, rady pro majitele studní a zprávy ze sbírky Pramen.' },
  ...Object.fromEntries(services.map((s) => [`sluzby/${s.id}/`, { view: () => svcPage(s), title: `${s.title} · Geoloa`, desc: s.page.lead }])),
  'kontakt/': { view: contact, title: 'Kontakt · Geoloa', desc: 'Nový projekt, schůzka, nahlášení znečištění nebo práce u nás. Ozveme se do jednoho pracovního dne.' },
}
export const notFoundRoute = { view: notFound, title: 'Stránka nenalezena · Geoloa', desc: 'Stránka neexistuje.' }
export { articles }
