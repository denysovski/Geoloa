import {
  site, nav, heroFacts, goals, facts, services, team, partners, cases, grants, fund, faq,
  intents, jobs, timeline, values, articles,
} from './content.js'
import { markBox, markPath } from './mark.js'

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
  hero: [2600, 1733, 1920], about: [2400, 1600, 1920], cta: [2400, 3000, 1920], contact: [2000, 1600, 1920],
  mission: [1800, 1201], texture: [1800, 1350], fund: [1800, 2400], stones: [1600, 2400], moss: [1600, 1067],
  dew: [1600, 1067], aerial: [1600, 900], stream: [1600, 1067], grants: [1600, 1067],
  'a-cov': [1600, 900], 'a-filter': [1600, 1067], 'a-lab': [1600, 1004], 'a-lake': [1600, 1067], 'a-plastic': [1600, 1200],
  'a-pond': [1600, 1067], 'a-reeds': [1600, 2400], 'a-wetland': [1600, 1069],
}
export const src = (k, w = 1280) => `${B}img/${k}-${w}.webp`
export function img(k, { alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const [w, h, big] = IMG[k] || [1600, 1067]
  const set = [640, 1280, big].filter(Boolean).map((x) => `${src(k, x)} ${x}w`).join(', ')
  return `<img class="${cls}" src="${src(k, 1280)}" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
}
const person = (p, sizes = '(max-width: 700px) 50vw, 25vw', eager = false) =>
  `<img src="${B}img/team/${p.id}-400.webp" srcset="${B}img/team/${p.id}-400.webp 400w, ${B}img/team/${p.id}-800.webp 800w" sizes="${sizes}" width="800" height="1000" alt="${esc(p.name)}, ${esc(p.role)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`

/* ---------- ikony ---------- */
const I = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  ext: '<path d="M8 16L16 8M9 8h7v7"/>',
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
export function btn(label, href, { v = 'primary', ic = 'arrow', attrs = '', tag = 'a' } = {}) {
  const inner = `<span class="btn__label">${t(label)}</span><span class="btn__icon">${icon(ic)}${icon(ic)}</span>`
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
  <aside class="menu__panel">
    <div class="menu__top">
      <a class="menu__logo" href="${L('')}">${mark('mark')}<span>Geoloa</span></a>
      <button class="iconbtn" type="button" data-menu-close aria-label="Zavřít menu">${icon('close')}</button>
    </div>
    <nav class="menu__nav" aria-label="Menu">
      ${nav.map((n) => `<a class="menu__link" href="${L(n.href)}" data-nav="${n.href}"><span>${t(n.label)}</span>${icon('arrow')}</a>`).join('')}
    </nav>
    <div class="menu__sub">
      <a href="${L('#sluzby')}">Služby</a><a href="${L('#tym')}">Tým</a><a href="${L('#sbirka')}">Sbírka Pramen</a><a href="${L('#faq')}">Časté dotazy</a>
    </div>
    <div class="menu__card">
      ${img('dew', { alt: '', sizes: '400px', cls: 'menu__img' })}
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
  return `
<footer class="foot">
  <div class="container">
    <div class="foot__top">
      <div class="foot__brand">
        <a class="foot__logo" href="${L('')}" aria-label="Geoloa, úvod">${mark('mark')}<span>Geoloa</span></a>
        <p>${t('Hydrogeologie, monitoring a ochrana vod v České republice. Měříme, abychom mohli radit.')}</p>
      </div>
      <nav class="foot__col" aria-label="Stránky"><h2>Stránky</h2>${nav.map((n) => `<a href="${L(n.href)}">${t(n.label)}</a>`).join('')}</nav>
      <div class="foot__col"><h2>Kontakt</h2><a href="mailto:${site.email}">${site.email}</a><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a><span>${t(site.address.join(', '))}</span></div>
      <div class="foot__col"><h2>Havarijní linka</h2><a class="foot__big" href="tel:${site.emergency.replace(/\s/g, '')}">${site.emergency}</a><span>Nonstop, celá ČR</span></div>
    </div>
    <div class="foot__bottom">
      <span>© 2026 Geoloa s.r.o.</span>
      <span>${t('Koncept do portfolia. Firma je smyšlená, data o stavu vod jsou citovaná ze zdrojů. Fotografie: Unsplash.')}</span>
      <a class="foot__top-btn" href="#main" data-scrollto>Zpět nahoru ${icon('down', 'ico ico--up')}</a>
    </div>
    <div class="foot__word" aria-hidden="true">Geoloa</div>
  </div>
</footer>`
}

/* ---------- sdílené sekce ---------- */
const head = (title, text = '', extra = '') => `
<div class="sec-head" data-reveal>
  <h2 class="h2">${title}</h2>
  ${text ? `<p class="lead">${t(text)}</p>` : ''}${extra}
</div>`

export function teamGrid(list, { more = false } = {}) {
  return `
<ul class="team" role="list">
  ${list.map((p, i) => `
  <li class="member" data-reveal style="--d:${(i % 4) * 70}ms">
    <div class="member__card" tabindex="0" aria-describedby="b-${p.id}">
      <div class="member__photo">${person(p)}</div>
      <span class="bubble" id="b-${p.id}" role="tooltip">${t(p.bubble)}</span>
    </div>
    <h3 class="member__name">${t(p.name)}</h3>
    <p class="member__role">${t(p.role)}</p>
  </li>`).join('')}
</ul>
${more ? `<div class="center" data-reveal>${btn('Celý tým a náš příběh', L('o-nas/#tym'), { v: 'ghost' })}</div>` : ''}`
}

export function grantsList() {
  return `
<ul class="grants" role="list">
  ${grants.map((g) => `
  <li class="grant" data-reveal>
    <span class="grant__program">${t(g.program)}</span>
    <span class="grant__project">${t(g.project)}</span>
    <span class="grant__amount">${t(g.amount)}</span>
    <span class="grant__years">${g.years}</span>
    <span class="pill ${g.state === 'Běží' ? 'pill--live' : ''}">${g.state}</span>
  </li>`).join('')}
</ul>`
}

export function ctaBlock() {
  return `
<section class="cta container" aria-labelledby="cta-h">
  <div class="cta__card" data-reveal>
    <div class="cta__media">${img('cta', { alt: '', sizes: '100vw' })}</div>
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

export function articleCard(a, i = 0) {
  return `
<li class="acard" data-reveal style="--d:${i * 80}ms">
  <a class="acard__link" href="${L('novinky/?clanek=' + a.slug)}" data-article="${a.slug}">
    <div class="acard__media">${img(a.img, { alt: '', sizes: '(max-width: 800px) 100vw, 33vw' })}</div>
    <div class="acard__meta"><span>${a.cat}</span><time datetime="${a.date}">${fmtDate(a.date)}</time></div>
    <h3 class="acard__title">${t(a.title)}</h3>
    <p class="acard__text">${t(a.excerpt)}</p>
  </a>
</li>`
}

export function faqList(list = faq) {
  return `<div class="faq">${list.map((f, i) => `
  <details class="faq__item" data-reveal ${i === 0 ? 'open' : ''}>
    <summary><span>${t(f.q)}</span><span class="faq__ico">${icon('plus')}</span></summary>
    <div class="faq__a"><p>${t(f.a)}</p></div>
  </details>`).join('')}</div>`
}

/* ---------- ÚVOD ---------- */
const avatars = (ids) => `<span class="avatars">${ids.map((id) => `<img src="${B}img/team/${id}-av.webp" width="48" height="48" alt="" loading="lazy">`).join('')}</span>`
const num = (v, unit = '') => `${v}${unit ? `<span class="unit">${unit}</span>` : ''}`

export function home() {
  const pct = Math.round((fund.raised / fund.goal) * 100)
  return `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero__media">${img('hero', { alt: 'Mlha nad zalesněnými břehy klidného jezera', eager: true, cls: 'hero__img' })}</div>
  <div class="hero__shade" aria-hidden="true"></div>
  <h1 class="hero__word container" id="hero-h"><span class="line"><span>Geoloa</span></span><span class="sr"> · hydrogeologie a ochrana vod v Česku</span></h1>
  <div class="hero__bottom container">
    <div class="hero__left">
      <p class="hero__claim">${t('Voda, které můžeme věřit.')}</p>
      <p class="hero__text">${t('Mapujeme, měříme a chráníme podzemní i povrchové vody v Česku. Od prvního vrtu po dlouhodobý monitoring.')}</p>
      <div class="btns">${btn('Začít projekt', L('kontakt/?typ=projekt'), { v: 'light' })}${btn('Co děláme', '#sluzby', { v: 'glass', ic: 'down', attrs: 'data-scrollto' })}</div>
    </div>
    <a class="proof" href="${L('o-nas/#tym')}">
      <span class="proof__media">${img('stream', { alt: '', sizes: '160px' })}</span>
      <span class="proof__body">
        <span class="proof__top">${avatars(['jan', 'klara', 'tomas'])}<strong>48</strong></span>
        <span class="proof__text">${t('obcí nám svěřilo péči o své zdroje vody')}</span>
      </span>
    </a>
  </div>
  <div class="notch">
    <svg class="notch__shape" viewBox="0 0 220 56" preserveAspectRatio="none" aria-hidden="true"><path d="M0 56C34 56 44 48 54 32 66 12 84 0 110 0s44 12 56 32c10 16 20 24 54 24z"/></svg>
    <a class="notch__btn" href="#mise" data-scrollto aria-label="Posunout na další sekci">${icon('down')}${icon('down')}</a>
  </div>
</section>

<ul class="stats container" role="list" aria-label="Geoloa v číslech">
  ${heroFacts.map((f, i) => `<li data-reveal style="--d:${i * 80}ms"><strong>${f.value}</strong><span>${t(f.label)}</span></li>`).join('')}
</ul>

<section class="mission container" id="mise" aria-labelledby="mise-h">
  <div class="mission__top">
    <p class="mission__year" data-reveal>Od roku 2016</p>
    <h2 class="statement" id="mise-h" data-words>${t('Každý litr vody má svůj příběh. My ho umíme přečíst a pomáháme, aby pokračoval čistý i pro další generace.')}</h2>
  </div>
  <div class="mission__grid">
    <div class="mission__side">
      <ul class="tags" role="list" data-reveal><li>Podzemní vody</li><li>Povrchové vody</li><li>Krajina a půda</li></ul>
      <h3 class="h3" data-reveal>Pracujeme pro obce, vodárny, farmy i rodiny se studnou.</h3>
      <ol class="goals" role="list">
        ${goals.map((g, i) => `<li class="goal" data-reveal style="--d:${i * 90}ms"><span class="goal__n">0${i + 1}</span><div><h4>${t(g.title)}</h4><p>${t(g.text)}</p></div></li>`).join('')}
      </ol>
      <div data-reveal>${btn('Více o nás', L('o-nas/'), { v: 'primary' })}</div>
    </div>
    <div class="mission__imgs">
      <figure class="mission__fig" data-clip>${img('mission', { alt: 'Rákos v mlze na hladině jezera', sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>
      <figure class="mission__fig mission__fig--b" data-clip>${img('dew', { alt: 'Rosa na stéblech trávy', sizes: '(max-width: 900px) 50vw, 20vw' })}</figure>
      <figure class="mission__fig mission__fig--c" data-clip>${img('a-lake', { alt: 'Zelené jezero pod zalesněným svahem', sizes: '(max-width: 900px) 50vw, 20vw' })}</figure>
    </div>
  </div>
</section>

<section class="facts container" aria-labelledby="facts-h">
  ${head('Proč na tom <em>záleží</em>', 'Kvalita vod v Česku se zlepšuje jen pomalu. Nejčastěji ji zatěžují živiny, pesticidy a dusíkaté látky ze zemědělství.').replace('class="h2"', 'class="h2" id="facts-h"')}
  <div class="widgets">
    <article class="widget widget--green" data-reveal>
      <div class="widget__top"><span class="widget__ico">${icon('drop')}</span><span class="widget__chip"><i></i>Povrchové vody</span></div>
      <p class="widget__label">${t('Profily povrchových vod s nálezem pesticidů')}</p>
      <p class="widget__value">${num('93,9', '%')}</p>
      <a class="widget__src" href="${facts[1].href}" target="_blank" rel="noopener">${t('493 z 525 profilů · Povodí, 2020')} ${icon('ext')}</a>
    </article>
    <article class="widget widget--sky" data-reveal style="--d:90ms">
      <div class="widget__top"><span class="widget__ico">${icon('drop')}</span><span class="widget__chip"><i></i>Podzemní vody</span></div>
      <p class="widget__label">${t('Vzorky nad limitem alespoň jednoho ukazatele')}</p>
      <svg class="widget__wave" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 50 20, 100 60, 150 40 S 250 20, 300 42 S 370 56, 400 38 L400 80 L0 80Z"/></svg>
      <p class="widget__value">${num('82,4', '%')}</p>
      <a class="widget__src" href="${facts[0].href}" target="_blank" rel="noopener">${t('Modrá zpráva MZe a MŽP, data 2020')} ${icon('ext')}</a>
    </article>
    <article class="widget widget--blue" data-reveal style="--d:180ms">
      <div class="widget__top"><span class="widget__ico">${icon('pin')}</span><span class="widget__chip"><i></i>Monitoring ČHMÚ</span></div>
      <p class="widget__label">${t('Objekty, ve kterých stát sleduje kvalitu podzemních vod')}</p>
      <div class="bars" aria-hidden="true">${[46, 62, 38, 80, 58, 70, 92].map((h, i) => `<span style="--h:${h}%;--i:${i}"></span>`).join('')}</div>
      <p class="widget__value">${num('727')}</p>
      <a class="widget__src" href="${facts[2].href}" target="_blank" rel="noopener">${t('Ročenka ČHMÚ 2025')} ${icon('ext')}</a>
    </article>
  </div>
</section>

<section class="services" id="sluzby" aria-labelledby="sluzby-h">
  <div class="container">${head('Co pro vás <em>uděláme</em>', 'Čtyři oblasti, jeden tým. Projekt vedeme od první schůzky po poslední měření.').replace('class="h2"', 'class="h2" id="sluzby-h"')}</div>
  <div class="stack container">
    ${services.map((s, i) => `
    <article class="stack__item tone-${s.tone}" style="--i:${i}">
      <div class="stack__card">
        <div class="stack__body">
          <div class="stack__row"><span class="stack__n">0${i + 1}</span><span class="stack__of">/ 0${services.length}</span></div>
          <h3 class="h3">${t(s.title)}</h3>
          <p>${t(s.text)}</p>
          <ul class="ticks" role="list">${s.items.map((x) => `<li>${icon('check')}${t(x)}</li>`).join('')}</ul>
          ${btn('Poptat službu', L('kontakt/?typ=projekt&sluzba=' + s.id), { v: s.tone === 'deep' || s.tone === 'blue' ? 'light' : 'primary' })}
        </div>
        <div class="stack__media">${img(s.img, { alt: '', sizes: '(max-width: 900px) 100vw, 45vw' })}
          <div class="mini"><span class="mini__label">${t(s.widget.label)}</span><span class="mini__value">${num(s.widget.value, s.widget.unit)}</span><span class="mini__bar"><i style="--w:${s.widget.p}%"></i></span></div>
        </div>
      </div>
    </article>`).join('')}
  </div>
</section>

<section class="container section" id="tym" aria-labelledby="tym-h">
  ${head('Lidé, kteří vodu <em>znají</em>', 'Najeďte na člověka a uvidíte, čím do týmu přispívá.').replace('class="h2"', 'class="h2" id="tym-h"')}
  ${teamGrid(team.slice(0, 6), { more: true })}
</section>

<section class="container section" aria-labelledby="part-h">
  ${head('S kým <em>spolupracujeme</em>', 'Voda nezná hranice pozemků. Proto spojujeme ty, kdo sdílí jedno povodí.').replace('class="h2"', 'class="h2" id="part-h"')}
  <ul class="pgrid" role="list">
    ${partners.map((p, i) => `<li class="pcard" data-reveal style="--d:${i * 70}ms"><strong>${t(p.count)}</strong><h3>${t(p.title)}</h3><p>${t(p.text)}</p></li>`).join('')}
  </ul>
  <div class="slider" data-slider data-reveal aria-roledescription="carousel" aria-label="Vybrané projekty">
    ${cases.map((c, i) => `
    <figure class="slide ${i === 0 ? 'is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} z ${cases.length}" ${i ? 'aria-hidden="true"' : ''}>
      ${img(c.img, { alt: '', sizes: '100vw' })}
      <figcaption class="slide__cap">
        <span class="pill pill--glass">${t(c.meta)}</span>
        <h3 class="slide__title">${t(c.title)}</h3>
        <p>${t(c.text)}</p>
      </figcaption>
      <div class="slide__widget" aria-hidden="true"><span class="mini__label">${t(c.kpi.label)}</span><span class="mini__value">${num(c.kpi.value, c.kpi.unit)}</span><span class="segs">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= c.kpi.segs ? 'on' : ''}"></i>`).join('')}</span></div>
    </figure>`).join('')}
    <div class="slider__tabs" role="tablist" aria-label="Vyberte projekt">
      ${cases.map((c, i) => `<button class="slider__tab" type="button" role="tab" aria-selected="${i === 0}" data-go="${i}"><span class="slider__bar"><i></i></span><span class="slider__lbl">${t(c.short)}</span></button>`).join('')}
    </div>
  </div>
</section>

<section class="container section measures" aria-labelledby="mer-h">
  <h2 class="statement statement--center" id="mer-h" data-words>${t('Měříme to, na čem záleží: od pH a vodivosti přes dusičnany až po stopy pesticidů a kovů.')}</h2>
  <ul class="thumbs" role="list">
    ${[['texture', 'pH a vodivost'], ['dew', 'Dusičnany'], ['moss', 'Pesticidy'], ['stones', 'Kovy'], ['a-pond', 'Mikrobiologie']].map(([k, l], i) => `<li data-reveal style="--d:${i * 70}ms"><div class="thumbs__img">${img(k, { alt: '', sizes: '(max-width: 700px) 45vw, 18vw' })}</div><span>${l}</span></li>`).join('')}
  </ul>
</section>

<section class="container section" id="dotace" aria-labelledby="dot-h">
  ${head('Dotace, které <em>jsme získali</em>', 'Veřejné peníze bereme jako závazek. U každého projektu zveřejňujeme, k čemu slouží.').replace('class="h2"', 'class="h2" id="dot-h"')}
  ${grantsList()}
</section>

<section class="fund container section" id="sbirka" aria-labelledby="fund-h">
  <div class="fund__card" data-reveal>
    <div class="fund__media">${img('fund', { alt: 'Stébla trávy nad klidnou hladinou v ranní mlze', sizes: '(max-width: 900px) 100vw, 45vw' })}
      <div class="fund__badge"><span class="live" aria-hidden="true"></span>Sbírka běží bez konce</div>
    </div>
    <div class="fund__body">
      <h2 class="h2" id="fund-h">Veřejná sbírka <em>Pramen</em></h2>
      <p class="lead">${t('Z darů obnovujeme studánky, platíme rozbory studní rodinám a vybavujeme školní laboratoře. Každá koruna jde na konkrétní pramen.')}</p>
      <div class="meter" role="group" aria-label="Stav sbírky">
        <div class="meter__row"><strong>${num(fund.raised.toLocaleString('cs-CZ'), 'Kč')}</strong><span>${t('z dalšího milníku ' + fund.goal.toLocaleString('cs-CZ') + ' Kč')}</span></div>
        <div class="meter__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Splněno ${pct} % milníku"><span style="--p:${pct}%"></span></div>
        <div class="meter__row meter__row--small"><span>${avatars(['tereza', 'matej', 'eliska'])}${fund.donors.toLocaleString('cs-CZ')} dárců</span><span>od ${fund.since}</span></div>
      </div>
      <ul class="funded" role="list">${fund.funded.map((f) => `<li><strong>${f.value}</strong><span>${t(f.label)}</span></li>`).join('')}</ul>
      <p class="fund__next">${t(fund.next)}</p>
      <div class="btns">${btn('Přispět do sbírky', L('kontakt/?typ=sbirka'))}${btn('Co jsme už postavili', L('novinky/?clanek=pramen-dvanacta-studanka'), { v: 'ghost', attrs: 'data-article="pramen-dvanacta-studanka"' })}</div>
    </div>
  </div>
</section>

<section class="container section" id="novinky" aria-labelledby="news-h">
  ${head('Z terénu a <em>laboratoře</em>', '', `<div class="sec-head__btn">${btn('Všechny novinky', L('novinky/'), { v: 'ghost' })}</div>`).replace('class="h2"', 'class="h2" id="news-h"')}
  <ul class="agrid" role="list">${articles.slice(0, 3).map(articleCard).join('')}</ul>
</section>

<section class="container section faqsec" id="faq" aria-labelledby="faq-h">
  <div class="faqsec__head" data-reveal>
    <h2 class="h2" id="faq-h">Časté <em>dotazy</em></h2>
    <p>${t('Nenašli jste odpověď? Napište nám, odpovídá přímo odborník.')}</p>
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
<section class="phero container" aria-labelledby="ab-h">
  <h1 class="phero__title" id="ab-h"><span class="line"><span>Jsme lidé</span></span><span class="line"><span>od <em>vody.</em></span></span></h1>
  <p class="phero__lead">${t('Hydrogeologové, chemici, technici a datoví analytici. Spojuje nás jedno: chceme, aby voda v české krajině zůstala čistá i pro další generace.')}</p>
  <figure class="phero__fig" data-clip>${img('about', { alt: 'Mlha nad lesem a hladinou jezera', eager: true, sizes: '100vw' })}</figure>
</section>

<section class="container section story" aria-labelledby="story-h">
  <div class="story__text" data-reveal>
    <h2 class="h2" id="story-h">Začali jsme <em>u studny</em></h2>
    <p>${t('Geoloa vznikla v roce 2016 z prosté zkušenosti: lidé měli ve studnách vodu, kterou nikdo nezkontroloval, a obce rozhodovaly o zdrojích bez dat.')}</p>
    <p>${t('Dnes máme vlastní laboratoř, síť online sond a tým devatenácti lidí. Princip zůstal stejný: nejdřív měříme, pak radíme.')}</p>
  </div>
  <ol class="tline" role="list">${timeline.map((x, i) => `<li data-reveal style="--d:${i * 90}ms"><span class="tline__y">${x.year}</span><p>${t(x.text)}</p></li>`).join('')}</ol>
</section>

<section class="container section" aria-labelledby="val-h">
  ${head('Čím se <em>řídíme</em>').replace('class="h2"', 'class="h2" id="val-h"')}
  <ul class="vgrid" role="list">${values.map((v, i) => `<li class="vcard" data-reveal style="--d:${i * 90}ms">${mark('mark vcard__mark')}<h3>${t(v.title)}</h3><p>${t(v.text)}</p></li>`).join('')}</ul>
</section>

<section class="container section" id="tym" aria-labelledby="tym-h">
  ${head('Náš <em>tým</em>', 'Najeďte na člověka a uvidíte, čím do týmu přispívá.').replace('class="h2"', 'class="h2" id="tym-h"')}
  ${teamGrid(team)}
</section>

<section class="process section" aria-labelledby="proc-h">
  <div class="container">
    ${head('Jak <em>pracujeme</em>', 'Čtyři kroky. U každého víte, co se děje a kolik to stojí.').replace('class="h2"', 'class="h2" id="proc-h"')}
    <ol class="steps" role="list">${steps.map((s, i) => `<li class="step" data-reveal style="--d:${i * 90}ms"><span class="step__n">0${i + 1}</span><h3>${s[0]}</h3><p>${t(s[1])}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="container section" aria-labelledby="dot-h">
  ${head('Dotace a <em>granty</em>', 'Přehled veřejné podpory, kterou jsme získali.').replace('class="h2"', 'class="h2" id="dot-h"')}
  ${grantsList()}
</section>

<section class="container section jobs" id="kariera" aria-labelledby="job-h">
  <div class="jobs__head" data-reveal>
    <h2 class="h2" id="job-h">Pracujte <em>s námi</em></h2>
    <p>${t('Hledáme lidi, kteří se nebojí terénu ani tabulek. Nabízíme smysluplnou práci, vzdělávání a čtyřdenní terénní týdny.')}</p>
  </div>
  <ul class="jlist" role="list">${jobs.map((j) => `<li data-reveal><a class="job" href="${L('kontakt/?typ=prace&pozice=' + encodeURIComponent(j.title))}"><span class="job__t">${t(j.title)}</span><span class="job__p">${t(j.place)}</span><span class="job__go">${icon('arrow')}</span></a></li>`).join('')}</ul>
</section>

${ctaBlock()}`
}

/* ---------- NOVINKY ---------- */
export function news() {
  const cats = ['Vše', ...new Set(articles.map((a) => a.cat))]
  const [first, ...rest] = articles
  return `
<section class="phero phero--news container" aria-labelledby="nw-h">
  <h1 class="phero__title" id="nw-h"><span class="line"><span><em>Novinky</em> z terénu</span></span></h1>
  <p class="phero__lead">${t('Výsledky měření, projekty, rady pro majitele studní a zprávy ze sbírky Pramen.')}</p>
  <div class="filters" role="group" aria-label="Filtrovat podle tématu">
    ${cats.map((c, i) => `<button class="filter" type="button" aria-pressed="${i === 0}" data-filter="${c}">${c}</button>`).join('')}
  </div>
</section>

<section class="container news" aria-label="Články">
  <a class="feature" href="${L('novinky/?clanek=' + first.slug)}" data-article="${first.slug}" data-cat="${first.cat}" data-reveal>
    <div class="feature__media">${img(first.img, { alt: '', eager: true, sizes: '(max-width: 900px) 100vw, 60vw' })}</div>
    <div class="feature__body">
      <div class="acard__meta"><span>${first.cat}</span><time datetime="${first.date}">${fmtDate(first.date)}</time></div>
      <h2 class="h3">${t(first.title)}</h2>
      <p>${t(first.excerpt)}</p>
      <span class="btn btn--text"><span class="btn__label">Číst článek</span><span class="btn__icon">${icon('arrow')}${icon('arrow')}</span></span>
    </div>
  </a>
  <ul class="rows" role="list">
    ${rest.map((a, i) => `
    <li class="row" data-cat="${a.cat}" data-reveal>
      <a class="row__link" href="${L('novinky/?clanek=' + a.slug)}" data-article="${a.slug}">
        <time class="row__date" datetime="${a.date}">${fmtDate(a.date)}</time>
        <span class="row__cat">${a.cat}</span>
        <span class="row__main"><span class="row__title">${t(a.title)}</span><span class="row__text">${t(a.excerpt)}</span></span>
        <span class="row__media">${img(a.img, { alt: '', sizes: '240px' })}</span>
      </a>
    </li>`).join('')}
  </ul>
  <p class="empty" hidden>V této kategorii zatím nic nemáme.</p>
</section>

${ctaBlock()}`
}

export function articleModal(a) {
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 2)
  return `
<div class="modal__media">${img(a.img, { alt: '', sizes: '(max-width: 900px) 100vw, 860px' })}</div>
<div class="modal__body">
  <div class="acard__meta"><span>${a.cat}</span><time datetime="${a.date}">${fmtDate(a.date)}</time><span>${a.read} min čtení</span></div>
  <h2 class="modal__title" id="modal-title">${t(a.title)}</h2>
  <p class="modal__lead">${t(a.excerpt)}</p>
  ${a.body.map((p) => `<p>${t(p)}</p>`).join('')}
  <div class="modal__more">
    <h3>Další články</h3>
    <ul role="list">${others.map((o) => `<li><a href="${L('novinky/?clanek=' + o.slug)}" data-article="${o.slug}"><span>${t(o.title)}</span>${icon('arrow')}</a></li>`).join('')}</ul>
  </div>
</div>`
}

export function modalShell() {
  return `
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
  <div class="modal__scrim" data-modal-close></div>
  <div class="modal__wrap">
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
<section class="phero phero--contact container" aria-labelledby="ct-h">
  <h1 class="phero__title" id="ct-h"><span class="line"><span>Napište nám,</span></span><span class="line"><span><em>ozveme se.</em></span></span></h1>
  <p class="phero__lead">${t('Formulář se nejdřív zeptá, s čím přicházíte. Podle toho vás spojíme se správným člověkem, většinou do jednoho pracovního dne.')}</p>
</section>

<section class="container contact" aria-label="Kontaktní formulář a údaje">
  <div class="onb" data-onb>
    <div class="onb__progress" aria-hidden="true"><span></span></div>
    <p class="onb__step" aria-live="polite">Krok <b data-step-n>1</b> ze 3</p>
    <form class="onb__form" novalidate>
      <fieldset class="onb__pane is-active" data-pane="1">
        <legend class="onb__q">S čím přicházíte?</legend>
        <div class="intents">
          ${intents.map((i) => `
          <label class="intent">
            <input type="radio" name="typ" value="${i.id}" required>
            <span class="intent__ico">${icon(i.icon)}</span>
            <span class="intent__t">${t(i.title)}</span>
            <span class="intent__d">${t(i.text)}</span>
          </label>`).join('')}
        </div>
        <p class="err" data-err="typ" hidden>Vyberte prosím, s čím přicházíte.</p>
      </fieldset>
      <fieldset class="onb__pane" data-pane="2"><legend class="onb__q" data-q2>Pár podrobností</legend><div data-details></div></fieldset>
      <fieldset class="onb__pane" data-pane="3">
        <legend class="onb__q">Jak se vám ozveme?</legend>
        <div class="fgrid">
          <div class="field"><label for="f-name">Jméno a příjmení</label><input id="f-name" name="jmeno" autocomplete="name" required><p class="err" hidden>Vyplňte prosím jméno.</p></div>
          <div class="field"><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" inputmode="email" required><p class="err" hidden>Zadejte e-mail ve tvaru jmeno@domena.cz.</p></div>
          <div class="field"><label for="f-tel">Telefon <small>nepovinné</small></label><input id="f-tel" name="telefon" type="tel" autocomplete="tel" inputmode="tel"></div>
          <div class="field"><label for="f-org">Organizace <small>nepovinné</small></label><input id="f-org" name="organizace" autocomplete="organization"></div>
        </div>
        <label class="check"><input type="checkbox" name="souhlas" required><span>${t('Souhlasím se zpracováním údajů za účelem odpovědi na můj dotaz.')}</span></label>
        <p class="err" data-err="souhlas" hidden>Bez souhlasu vám nemůžeme odpovědět.</p>
      </fieldset>
      <div class="onb__actions">
        <button class="btn btn--text onb__back" type="button" data-back hidden><span class="btn__icon btn__icon--left">${icon('left')}${icon('left')}</span><span class="btn__label">Zpět</span></button>
        ${btn('Pokračovat', '', { tag: 'button', attrs: 'type="submit" data-next' })}
      </div>
    </form>
    <div class="onb__done" hidden tabindex="-1">
      <span class="onb__ok">${icon('check')}</span>
      <h2 class="h3">Děkujeme, máme to.</h2>
      <p data-done-text></p>
      <p class="note">${t('Toto je ukázka do portfolia, formulář data nikam neodesílá.')}</p>
      ${btn('Poslat další zprávu', '', { tag: 'button', v: 'ghost', attrs: 'type="button" data-reset' })}
    </div>
  </div>

  <aside class="cside">
    <div class="ccard ccard--alert" data-reveal>
      <span class="ccard__ico">${icon('alert')}</span>
      <h2>Havárie nebo akutní znečištění?</h2>
      <p>${t('Volejte nonstop linku. Při ohrožení života nebo velkém úniku volejte hasiče na 150.')}</p>
      <a class="ccard__big" href="tel:${site.emergency.replace(/\s/g, '')}">${site.emergency}</a>
    </div>
    <div class="ccard" data-reveal>
      <span class="ccard__ico">${icon('pin')}</span>
      <h2>Kancelář</h2>
      <p>${t(site.address.join(', '))}<br>Po–Pá 8:00–17:00</p>
      <a href="mailto:${site.email}">${site.email}</a><a href="tel:${site.phone.replace(/\s/g, '')}">${site.phone}</a>
    </div>
    <div class="ccard" data-reveal>
      <span class="ccard__ico">${icon('drop')}</span>
      <h2>Příjem vzorků</h2>
      <p>${t(site.lab.join(', '))}<br>Po–Čt 7:00–15:00</p>
    </div>
    <figure class="cside__fig" data-reveal>${img('contact', { alt: 'Ostrůvek se stromy v husté mlze', sizes: '(max-width: 900px) 100vw, 30vw' })}</figure>
  </aside>
</section>

<section class="container section faqsec" aria-labelledby="faq-h">
  <div class="faqsec__head" data-reveal><h2 class="h2" id="faq-h">Než napíšete</h2><p>${t('Odpovědi na nejčastější otázky.')}</p></div>
  ${faqList(faq.slice(0, 5))}
</section>`
}

export function notFound() {
  return `
<section class="phero container nf" aria-labelledby="nf-h">
  ${mark('mark nf__mark')}
  <h1 class="phero__title" id="nf-h"><span class="line"><span>Tady voda <em>nepramení.</em></span></span></h1>
  <p class="phero__lead">Stránka neexistuje nebo se přesunula.</p>
  <div class="btns">${btn('Zpět na úvod', L(''))}${btn('Kontakt', L('kontakt/'), { v: 'ghost' })}</div>
</section>`
}

/* ---------- trasy a meta ---------- */
export const routes = {
  '': { view: home, title: 'Geoloa · Hydrogeologie a ochrana vod', desc: 'Geoloa mapuje, měří a chrání podzemní i povrchové vody v Česku. Hydrogeologický průzkum, monitoring kvality vod, sanace a data pro obce.' },
  'o-nas/': { view: about, title: 'O nás · Geoloa', desc: 'Tým hydrogeologů, chemiků a datových analytiků z Brna. Náš příběh, hodnoty, lidé, dotace a volné pozice.' },
  'novinky/': { view: news, title: 'Novinky · Geoloa', desc: 'Výsledky měření, projekty, rady pro majitele studní a zprávy ze sbírky Pramen.' },
  'kontakt/': { view: contact, title: 'Kontakt · Geoloa', desc: 'Nový projekt, schůzka, nahlášení znečištění nebo práce u nás. Ozveme se do jednoho pracovního dne.' },
}
export const notFoundRoute = { view: notFound, title: 'Stránka nenalezena · Geoloa', desc: 'Stránka neexistuje.' }
export { articles }
