import { RIDGE } from './ridge.js'
import './styles.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  setBase, routes, notFoundRoute, header, footer, modalShell, articleModal, creditsModal, donorsModal, articles, icon, nb, personShell, personPanel, daysLeft,
} from './views.js'

gsap.registerPlugin(ScrollTrigger)
const BASE = import.meta.env.BASE_URL
setBase(BASE)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const app = $('#app')

// Lenis: plynulý scroll na celém webu
const lenis = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}
// Lenis i uvnitř okna s článkem
let modalLenis = null
const modalScroll = () => {
  if (reduce || modalLenis) return
  const w = $('.modal__wrap')
  if (!w) return
  modalLenis = new Lenis({ wrapper: w, content: $('.modal__card', w), lerp: 0.1, smoothWheel: true, eventsTarget: w })
  gsap.ticker.add((time) => modalLenis.raf(time * 1000))
}
const scrollLock = (on) => { document.body.classList.toggle('is-locked', on); if (lenis) on ? lenis.stop() : lenis.start() }
let cleanups = []

/* ---------------- router ---------------- */
const keyOf = (path) => {
  let k = path.startsWith(BASE) ? path.slice(BASE.length) : path.replace(/^\//, '')
  if (k && !k.endsWith('/')) k += '/'
  return k
}
const routeOf = (path) => routes[keyOf(path)] || notFoundRoute

function setMeta(r) {
  document.title = r.title
  $('meta[name="description"]')?.setAttribute('content', r.desc)
  $('meta[property="og:title"]')?.setAttribute('content', r.title)
  $('meta[property="og:description"]')?.setAttribute('content', r.desc)
  const canon = $('link[rel="canonical"]')
  if (canon) canon.href = new URL(location.pathname, canon.href).href
}

function markNav() {
  const k = keyOf(location.pathname)
  $$('[data-nav]').forEach((a) => (a.dataset.nav === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')))
}

function pageClass() {
  const k = keyOf(location.pathname)
  document.body.classList.toggle('has-hero', k === '' || k === 'o-nas/')
  document.body.classList.toggle('page-about', k === 'o-nas/')
  document.body.classList.toggle('has-chero', k === 'kontakt/')
}

async function go(url, { push = true } = {}) {
  const u = new URL(url, location.href)
  const samePage = u.pathname === location.pathname
  if (samePage && u.hash) {
    if (push) history.pushState({}, '', u)
    scrollToHash(u.hash)
    return
  }
  if (samePage && !u.searchParams.has('clanek') && push && u.search === location.search) {
    lenis ? lenis.scrollTo(0, { duration: 1.2 }) : window.scrollTo(0, 0); return
  }
  closeMenu(true)
  const curtain = $('.curtain')
  if (!reduce) await gsap.fromTo(curtain, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .55, ease: 'power3.inOut' })
  if (push) history.pushState({}, '', u)
  render()
  lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0)
  if (u.hash) requestAnimationFrame(() => scrollToHash(u.hash, true))
  if (!reduce) {
    gsap.fromTo(curtain.querySelector('.mark'), { rotate: 0 }, { rotate: 60, duration: .6, ease: 'power3.out' })
    await gsap.to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'power3.inOut', delay: .05 })
  }
  enter()
  $('#main').focus({ preventScroll: true })
}

function scrollToHash(hash, instant = false) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -90, immediate: instant, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'auto', block: 'start' })
}

function render() {
  cleanups.forEach((f) => f()); cleanups = []
  ScrollTrigger.getAll().forEach((s) => s.kill())
  const r = routeOf(location.pathname)
  app.innerHTML = r.view()
  setMeta(r)
  pageClass()
  markNav()
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const a = e.target.closest('a')
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return
  const art = a.dataset.article
  if (art) { e.preventDefault(); openArticle(art); return }
  if (a.hasAttribute('data-scrollto')) { e.preventDefault(); scrollToHash(a.getAttribute('href')); return }
  const href = a.getAttribute('href')
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return
  const u = new URL(href, location.href)
  if (u.origin !== location.origin || !u.pathname.startsWith(BASE)) return
  e.preventDefault()
  if (u.pathname === location.pathname && u.hash) { closeMenu(); history.pushState({}, '', u); scrollToHash(u.hash); return }
  go(u.href)
})

window.addEventListener('popstate', () => {
  const art = new URLSearchParams(location.search).get('clanek')
  const modal = $('#modal')
  if (art) { openArticle(art, false); return }
  if (!modal.hidden) { closeArticle(false); return }
  render(); enter()
})

/* ---------------- navigace ---------------- */
// nápis Geoloa za kopcem: spodní hrana textu v 53 % výšky fotky (fotka je zarovnaná nahoru)
function heroHill() {
  const hero = $('.hero')
  if (!hero) return
  if (!hero.classList.contains('is-ready')) {
    const imgs = $$('.hero__media img, .hero__hill img', hero)
    const ready = () => hero.classList.add('is-ready')
    Promise.all(imgs.map((im) => (im.complete && im.naturalWidth ? (im.decode ? im.decode().catch(() => {}) : 0) : new Promise((r) => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }) }))))
      .then(() => requestAnimationFrame(ready))
    setTimeout(ready, 5000)
  }
  const hs = $('.hero__hillshade', hero)
  if (hs) hs.style.setProperty('--hillmask', `url(${$('.hero__hill img', hero).currentSrc || $('.hero__hill img', hero).src})`)
  // fotku umístíme sami: kopec musí vždy schovat spodek nápisu a nápis nesmí zasahovat do textu pod ním
  const word = $('.hero__word .line > span', hero)
  const set = () => {
    const w = hero.clientWidth, h = hero.clientHeight
    const bt = $('.hero__bottom', hero).offsetTop + ($('.hero__claim', hero)?.offsetTop || 0) - (w < 768 ? 26 : 14)
    const fs = parseFloat(getComputedStyle($('.hero__word', hero)).fontSize) || 100
    const wh = fs * 0.7, pad = Math.max(16, (w - word.offsetWidth) / 2)
    const wl = pad, wr = w - pad
    let ty = 0, sc = Math.max(w / 1344, h / 756), B = 0, ox = 0
    const prof = (ox, sc, ty) => {
      let sum = 0, n = 0, hi = Infinity, lo = -Infinity
      for (let x = wl; x <= wr; x += 6) {
        const y = RIDGE[Math.max(0, Math.min(RIDGE.length - 1, Math.floor((x - ox) / sc / 8)))] * sc + ty
        sum += y; n++; hi = Math.min(hi, y); lo = Math.max(lo, y)
      }
      return { avg: sum / n, hi, lo }
    }
    for (let k = 0; k < 8; k++) {
      sc = Math.max(w / 1344, (h - ty) / 756)
      // na úzkých displejích posuneme fotku vodorovně tam, kde je hřbet nejrovnější
      const span = w / sc
      ox = (w - 1344 * sc) / 2
      if (span < 1200) {
        let best = Infinity
        for (let cx = 430; cx <= 700; cx += 10) {
          const o = Math.min(0, Math.max(w - 1344 * sc, w / 2 - cx * sc))
          const p = prof(o, sc, ty), cost = (p.lo - p.hi) / sc + Math.abs(cx - 672) * 0.12
          if (cost < best) { best = cost; ox = o }
        }
      }
      const p = prof(ox, sc, ty)
      B = Math.min(p.avg + wh * 0.2, p.hi + wh * 0.34)
      const over = Math.min(B, p.lo) - bt
      if (Math.abs(over) < 1 || (over < 0 && ty === 0)) break
      ty = Math.min(0, ty - over)
    }
    hero.style.setProperty('--iw', `${Math.ceil(1344 * sc)}px`)
    hero.style.setProperty('--ih', `${Math.ceil(756 * sc)}px`)
    hero.style.setProperty('--ix', `${Math.round(ox)}px`)
    hero.style.setProperty('--iy', `${Math.round(ty)}px`)
    const h1 = $('.hero__word', hero), base = $('.hero__base', hero)
    const below = base ? h1.offsetHeight - (base.getBoundingClientRect().top - h1.getBoundingClientRect().top) : fs * 0.1
    hero.style.setProperty('--hill', `${Math.round(B + below)}px`)
    hero.classList.add('is-placed')
  }
  set()
  const ro = new ResizeObserver(set); ro.observe(hero); cleanups.push(() => ro.disconnect())
}

function initNav() {
  const nav = $('.nav')
  let last = scrollY, acc = 0, ticking = false
  const update = () => {
    ticking = false
    const y = Math.max(0, scrollY), d = y - last
    last = y
    if (document.body.classList.contains('is-locked')) return
    nav.classList.toggle('is-solid', y > 40)
    if (y < 10) { nav.classList.remove('is-hidden'); acc = 0; return }
    if ((d > 0 && acc < 0) || (d < 0 && acc > 0)) acc = 0
    acc += d
    if (acc > 6) nav.classList.add('is-hidden')
    else if (acc < -24) nav.classList.remove('is-hidden')
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }, { passive: true })
  update()
}

/* menu: sidebar vpravo, na mobilu přes celou šířku */
// stav se drží v jedné proměnné, časovače se ruší, takže rychlé otevírání a zavírání nic nerozbije
let lastFocus = null, menuOpen = false, menuHideT = 0, menuFocusT = 0, menuRaf = 0
function openMenu() {
  const m = $('#menu'), btn = $('[data-menu-open]')
  if (!m || menuOpen) return
  menuOpen = true
  clearTimeout(menuHideT); clearTimeout(menuFocusT); cancelAnimationFrame(menuRaf)
  if (!m.contains(document.activeElement)) lastFocus = document.activeElement
  if (m.hidden) {
    m.hidden = false
    $$('.menu__link', m).forEach((l, i) => l.style.setProperty('--i', i))
    void m.offsetWidth // výchozí stav se vykreslí dřív, než začne přechod
  }
  menuRaf = requestAnimationFrame(() => m.classList.add('is-open'))
  btn.setAttribute('aria-expanded', 'true')
  scrollLock(true)
  menuFocusT = setTimeout(() => { if (menuOpen) $('.menu__panel [data-menu-close]', m)?.focus({ preventScroll: true }) }, 80)
}
function closeMenu(instant = false) {
  const m = $('#menu')
  if (!m || (!menuOpen && m.hidden)) return
  menuOpen = false
  clearTimeout(menuHideT); clearTimeout(menuFocusT); cancelAnimationFrame(menuRaf)
  m.classList.remove('is-open')
  $('[data-menu-open]').setAttribute('aria-expanded', 'false')
  scrollLock(false)
  const done = () => { if (!menuOpen) m.hidden = true }
  if (instant) done()
  else { menuHideT = setTimeout(done, 750); lastFocus?.focus?.({ preventScroll: true }) }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-menu-open]')) openMenu()
  else if (e.target.closest('[data-menu-close]')) closeMenu()
  else if (e.target.closest('.menu a')) closeMenu(true)
})

function trap(e, root) {
  if (e.key !== 'Tab') return
  const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root).filter((x) => x.offsetParent !== null)
  if (!f.length) return
  const first = f[0], lastEl = f[f.length - 1]
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus() }
  else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus() }
}
document.addEventListener('keydown', (e) => {
  const m = $('#menu'), md = $('#modal'), pp = $('#person')
  if (!pp.hidden) { if (e.key === 'Escape') closePerson(); else trap(e, pp) }
  else if (!md.hidden) { if (e.key === 'Escape') closeArticle(); else trap(e, md) }
  else if (!m.hidden) { if (e.key === 'Escape') closeMenu(); else trap(e, m) }
})

/* ---------------- článek v okně s rozmazaným pozadím ---------------- */
let modalFrom = null
function openArticle(slug, push = true) {
  const a = articles.find((x) => x.slug === slug)
  if (!a) return
  const md = $('#modal')
  if (md.hidden) modalFrom = document.activeElement
  delete md.dataset.kind
  $('.modal__content', md).innerHTML = articleModal(a)
  modalScroll()
  $('.modal__wrap', md).scrollTop = 0
  modalLenis?.scrollTo(0, { immediate: true }); modalLenis?.resize()
  if (push) {
    const u = new URL(location.href); u.searchParams.set('clanek', slug)
    history[md.hidden ? 'pushState' : 'replaceState']({ modal: 1 }, '', u)
  }
  if (md.hidden) {
    md.hidden = false
    scrollLock(true)
    requestAnimationFrame(() => requestAnimationFrame(() => md.classList.add('is-open')))
  }
  document.title = `${a.title} · Geoloa`
  setTimeout(() => $('.modal__card', md).focus({ preventScroll: true }), 50)
}
function closeArticle(push = true) {
  const md = $('#modal')
  if (md.hidden) return
  md.classList.remove('is-open')
  scrollLock(false)
  setTimeout(() => { md.hidden = true }, 500)
  if (md.dataset.kind === 'credits') { delete md.dataset.kind; modalFrom?.focus?.({ preventScroll: true }); return }
  if (push) {
    const u = new URL(location.href); u.searchParams.delete('clanek')
    history.pushState({}, '', u)
  }
  document.title = routeOf(location.pathname).title
  modalFrom?.focus?.({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  // klik vedle karty zavře okno
  if (e.target.classList?.contains('modal__wrap')) { closeArticle(); return }
  if (e.target.closest('[data-modal-close]')) closeArticle()
  if (e.target.closest('[data-credits]')) openCredits()
  if (e.target.closest('[data-donors]')) openDonors()
})
function openDonors() {
  const md = $('#modal')
  modalFrom = document.activeElement
  $('.modal__content', md).innerHTML = donorsModal()
  modalScroll(); $('.modal__wrap', md).scrollTop = 0; modalLenis?.scrollTo(0, { immediate: true }); modalLenis?.resize()
  md.hidden = false
  md.dataset.kind = 'credits'
  scrollLock(true)
  requestAnimationFrame(() => requestAnimationFrame(() => md.classList.add('is-open')))
  setTimeout(() => $('.modal__card', md).focus({ preventScroll: true }), 50)
}
function openCredits() {
  const md = $('#modal')
  modalFrom = document.activeElement
  $('.modal__content', md).innerHTML = creditsModal()
  modalScroll(); $('.modal__wrap', md).scrollTop = 0; modalLenis?.scrollTo(0, { immediate: true }); modalLenis?.resize()
  md.hidden = false
  md.dataset.kind = 'credits'
  scrollLock(true)
  requestAnimationFrame(() => requestAnimationFrame(() => md.classList.add('is-open')))
  setTimeout(() => $('.modal__card', md).focus({ preventScroll: true }), 50)
}

/* ---------------- dotace: rozbalení detailu ---------------- */
function grantsAcc() {
  $$('[data-grant]').forEach((b) => b.addEventListener('click', () => {
    const li = b.closest('.grant'), on = !li.classList.contains('is-open')
    $$(':scope > .grant.is-open', li.parentElement).forEach((x) => { if (x !== li) { x.classList.remove('is-open'); $('[data-grant]', x).setAttribute('aria-expanded', 'false') } })
    li.classList.toggle('is-open', on); b.setAttribute('aria-expanded', String(on))
    if (on && lenis) setTimeout(() => { const r = li.getBoundingClientRect(); if (r.bottom > innerHeight) lenis.scrollTo(li, { offset: -100, duration: 1 }) }, 350)
  }))
}

/* ---------------- přepínač oblastí v misi ---------------- */
function tabs() {
  const root = $('[data-tabs]')
  if (!root) return
  const list = $('.tabs', root), btns = $$('.tab', root), panels = $$('.tabpanel', root), ink = $('.tabs__ink', root)
  const place = (b) => { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)` }
  const select = (i, focus = false) => {
    btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1 })
    panels.forEach((p, k) => { const on = k === i; p.classList.toggle('is-on', on); p.inert = !on; on ? p.removeAttribute('aria-hidden') : p.setAttribute('aria-hidden', 'true') })
    place(btns[i]); if (focus) btns[i].focus()
  }
  btns.forEach((b, i) => b.addEventListener('click', () => select(i)))
  list.addEventListener('keydown', (e) => {
    const i = btns.findIndex((b) => b.getAttribute('aria-selected') === 'true')
    if (e.key === 'ArrowRight') { e.preventDefault(); select((i + 1) % btns.length, true) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); select((i - 1 + btns.length) % btns.length, true) }
  })
  requestAnimationFrame(() => place(btns[0]))
  const ro = new ResizeObserver(() => place(btns.find((b) => b.getAttribute('aria-selected') === 'true')))
  ro.observe(list); cleanups.push(() => ro.disconnect())
}

/* ---------------- tým v bublinách ---------------- */
function crew() {
  const root = $('[data-crew]')
  if (!root) return
  const bubbles = $$('.pb', root)
  const close = (b) => { b.classList.remove('is-open'); $('[data-pb]', b).setAttribute('aria-expanded', 'false'); $$('.pb__s', b).forEach((s) => (s.tabIndex = -1)) }
  const open = (b) => { bubbles.forEach((x) => x !== b && close(x)); b.classList.add('is-open'); $('[data-pb]', b).setAttribute('aria-expanded', 'true'); $$('.pb__s', b).forEach((s) => (s.tabIndex = 0)) }
  bubbles.forEach((b) => {
    b.addEventListener('focusout', (e) => { if (e.relatedTarget && !b.contains(e.relatedTarget)) close(b) })
    $('[data-pb]', b).addEventListener('click', () => (b.classList.contains('is-open') ? close(b) : open(b)))
  })
  const outside = (e) => { if (!e.target.closest('.pb') && !e.target.closest('#person')) bubbles.forEach(close) }
  document.addEventListener('click', outside)
  cleanups.push(() => document.removeEventListener('click', outside))
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { root.classList.add('is-in'); io.disconnect() } }, { threshold: .2 })
  io.observe(root)
  cleanups.push(() => io.disconnect())
}

let personFrom = null
function openPerson(id) {
  const pp = $('#person')
  personFrom = document.activeElement
  $('.pp__content', pp).innerHTML = personPanel(id)
  pp.hidden = false
  scrollLock(true)
  requestAnimationFrame(() => requestAnimationFrame(() => pp.classList.add('is-open')))
  setTimeout(() => $('.pp__card', pp).focus({ preventScroll: true }), 60)
}
function closePerson() {
  const pp = $('#person')
  if (pp.hidden) return
  pp.classList.remove('is-open')
  scrollLock(false)
  setTimeout(() => { pp.hidden = true }, 320)
  personFrom?.focus?.({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-person]')
  if (b) { openPerson(b.dataset.person); return }
  if (e.target.closest('[data-pp-close]')) closePerson()
})

/* ---------------- animace stránky ---------------- */
const REVEAL = '.sec-head > *, .mission__top > *, .mission__side > *, .mfig, .widget, .pcard, .acard, .grant, .thumbs li, .faq__item, .faqsec__head > *, .fund__card, .cta__body > *, .vrow, .step, .tline li, .story__text > *, .job, .row, .feature, .ccard, .onb, .slider, .crew__center > *, .measures .statement, .center, .jobs__head > *, .cside__fig, .stack__card, .foot__top > *'
function reveals() {
  let batch = [], raf = 0
  const flush = () => {
    raf = 0
    batch.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
    batch.forEach((el, i) => { el.style.setProperty('--d', `${Math.min(i, 6) * 80}ms`); el.classList.add('is-in') })
    batch = []
  }
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return
      const el = en.target
      io.unobserve(el)
      if (el.matches('.stats, .widget__value')) { el.classList.add('is-counted'); countUp(el); return }
      if (el.matches('.meter__bar')) { el.classList.add('is-in'); countUp(el.closest('.meter')); return }
      if (el.matches('[data-clip], .meter__bar, .bars')) { el.classList.add('is-in'); return }
      batch.push(el); if (!raf) raf = requestAnimationFrame(flush)
    })
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 })
  $$(`${REVEAL}, [data-clip], .meter__bar, .bars, .stats, .widget__value`).forEach((el) => io.observe(el))
  // malé karty: nejdřív plynule přijedou, teprve pak se rozběhne počítání
  const mio = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return
    const el = en.target
    mio.unobserve(el)
    el.classList.add('is-in')
    setTimeout(() => countUp(el), reduce ? 0 : 120)
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.6 })
  $$('.mini').forEach((el) => { primeCnt(el); mio.observe(el) })
  $$('.meter, .stats, .widget__value').forEach(primeCnt)
  cleanups.push(() => { io.disconnect(); mio.disconnect() })
}



// 3D vrstvení: předchozí sekce odjede do pozadí, další přijede do popředí
function stack() {
  const items = $$('.stack__item')
  if (reduce || items.length < 2) return
  items.forEach((it, i) => {
    const next = items[i + 1]
    if (!next) return
    const card = $('.stack__card', it)
    gsap.to(card, {
      scale: .94, yPercent: -2, '--dim': .28, ease: 'none', force3D: false,
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: 0.8 },
    })
  })
}

function hero() {
  const img = $('.hero__img')
  if (!img || reduce) return
  // jemné ztmavení a zmenšení karty při odjezdu, bez parallaxu
  gsap.to('.hero__shade', { opacity: 1.0, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
}

function teamBubbles() {
  $$('.member__card').forEach((c) => {
    const move = (e) => {
      const r = c.getBoundingClientRect()
      c.style.setProperty('--bx', `${Math.max(16, Math.min(r.width - 16, e.clientX - r.left))}px`)
      c.style.setProperty('--by', `${Math.max(40, Math.min(r.height * .7, e.clientY - r.top))}px`)
    }
    c.addEventListener('pointermove', move)
    c.addEventListener('click', (e) => {
      if (e.pointerType === 'mouse') return
      const on = !c.classList.contains('is-tapped')
      $$('.member__card.is-tapped').forEach((x) => x.classList.remove('is-tapped'))
      c.classList.toggle('is-tapped', on)
    })
  })
}

// slider projektů: automatický posun, pauza při najetí, záložky s průběhem
function slider() {
  const root = $('[data-slider]')
  if (!root) return
  const slides = $$('.slide', root), tabs = $$('.slider__tab', root)
  const DUR = 6000
  root.style.setProperty('--dur', DUR + 'ms')
  let i = 0, timer = null, left = DUR, started = 0
  const show = (n) => {
    i = (n + slides.length) % slides.length
    slides.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.setAttribute('aria-hidden', String(k !== i)) })
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.classList.toggle('is-done', k < i) })
    tabs[i].querySelector('i').style.animation = 'none'; void tabs[i].offsetWidth; tabs[i].querySelector('i').style.animation = ''
    left = DUR; run()
  }
  const run = () => { clearTimeout(timer); if (reduce || root.classList.contains('is-paused')) return; started = Date.now(); timer = setTimeout(() => show(i + 1), left) }
  const pause = () => { if (root.classList.contains('is-paused')) return; root.classList.add('is-paused'); clearTimeout(timer); left -= Date.now() - started }
  const resume = () => { root.classList.remove('is-paused'); run() }
  tabs.forEach((t, k) => t.addEventListener('click', () => show(k)))
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? resume() : pause()))
  io.observe(root)
  cleanups.push(() => { clearTimeout(timer); io.disconnect() })
  if (reduce) root.classList.add('is-paused')
}

function faqAnim() {
  $$('.faq__item').forEach((d) => {
    if (!reduce) d.removeAttribute('name')
    const s = $('summary', d), body = $('.faq__a', d)
    s.addEventListener('click', (e) => {
      if (reduce) return
      e.preventDefault()
      if (d.open) {
        gsap.to(body, { height: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { d.open = false; body.style.height = '' } })
      } else {
        $$('.faq__item[open]', d.parentElement).forEach((o) => { if (o === d) return; const ob = $('.faq__a', o); gsap.to(ob, { height: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { o.open = false; ob.style.height = '' } }) })
        d.open = true
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: .55, ease: 'power3.out', onComplete: () => { body.style.height = '' } })
      }
    })
  })
}

// filtrování: vyblednout a klesnout, vyměnit, vystoupat (MO-29)
// mobil: volba jednoho nebo dvou článků vedle sebe, zapamatuje se v prohlížeči
function gridPick() {
  const list = $('.agrid--news'), bs = $$('.gridpick__btn')
  if (!list || !bs.length) return
  const set = (n, anim) => {
    bs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cols === n)))
    const apply = () => list.classList.toggle('agrid--one', n === '1')
    if (!anim || reduce) return apply()
    gsap.to(list, { opacity: 0, duration: .2, ease: 'power1.in', onComplete: () => { apply(); gsap.to(list, { opacity: 1, duration: .35, ease: 'power2.out' }) } })
  }
  let saved = '2'
  try { saved = localStorage.getItem('geoloa-cols') || '2' } catch {}
  set(saved, false)
  bs.forEach((b) => b.addEventListener('click', () => { if (b.getAttribute('aria-pressed') === 'true') return; set(b.dataset.cols, true); try { localStorage.setItem('geoloa-cols', b.dataset.cols) } catch {} }))
}
function newsFilter() {
  gridPick()
  const btns = $$('[data-filter]')
  if (!btns.length) return
  const items = $$('.agrid--news .acard, .feature')
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    const f = b.dataset.filter
    const shown = items.filter((r) => !r.hidden)
    const swap = () => {
      let n = 0
      items.forEach((r) => { r.hidden = !(f === 'Vše' || r.dataset.cat === f); if (!r.hidden) n++ })
      $('.empty').hidden = n > 0
      $$('.ayear').forEach((y) => { y.hidden = !items.some((r) => !r.hidden && r.matches('.acard') && r.querySelector('time')?.getAttribute('datetime').startsWith(y.dataset.year)) })
      if (!reduce) gsap.fromTo(items.filter((r) => !r.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .045 })
    }
    if (reduce) return swap()
    gsap.to(shown, { opacity: 0, y: 14, duration: .45, ease: 'power2.in' })
    setTimeout(swap, 260)
  }))
}

/* ---------------- kontaktní formulář: nejdřív téma, pak tři pole (FO-19) ---------------- */
const formMemory = {}
const topics = {
  projekt: { q: 'Řekněte nám o projektu', label: 'Co řešíte a kde', ph: 'Lokalita, co potřebujete a odkdy. Pokud máte posudky nebo data, zmiňte je.', who: 'projektový manažer' },
  schuzka: { q: 'Domluvme schůzku', label: 'Kdy a o čem', ph: 'Navrhněte pár termínů a napište, jestli online, u nás v Brně, nebo u vás.', who: 'obchodní oddělení' },
  spoluprace: { q: 'Pojďme spolupracovat', label: 'O jakou spolupráci jde', ph: 'Kdo jste, jakou spolupráci si představujete a v jakém území.', who: 'Jan Kalina, zakladatel' },
  problem: { q: 'Co a kde se stalo?', label: 'Popis a místo', ph: 'Co jste viděli (barva, zápach, uhynulé ryby, skvrna), kde přesně a kdy.', who: 'služba terénního týmu' },
  prace: { q: 'Pracujte s námi', label: 'O vás', ph: 'O jakou pozici máte zájem, pár vět o vás a odkaz na CV nebo LinkedIn.', who: 'Tomáš Dvořák' },
  sbirka: { q: 'Podpořte sbírku Pramen', label: 'Komentář k daru', ph: 'Napište nám pár slov k vašemu daru. Třeba který pramen chcete podpořit.', who: 'Veronika Říhová' },
}

function onboarding() {
  const root = $('[data-onb]')
  if (!root) return
  const form = $('form', root), panes = $$('.onb__pane', root), back = $('[data-back]', root), next = $('[data-next]', root)
  const q = new URLSearchParams(location.search)
  let step = 1
  const setStep = (s, focus = true) => {
    step = s
    panes.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.pane) === s))
    root.style.setProperty('--s', s)
    $$('.onb__steps li', root).forEach((li, k) => { li.classList.toggle('is-on', k < s); li.classList.toggle('is-now', k === s - 1) })
    back.hidden = s === 1
    $('.btn__label', next).textContent = s === 2 ? 'Odeslat zprávu' : 'Pokračovat'
    if (s === 2 && focus) setTimeout(() => $('#f-name', root).focus({ preventScroll: true }), 80)
  }
  const applyTopic = () => {
    const tp = topics[form.typ.value]
    if (!tp) return
    $('[data-q2]', root).textContent = tp.q
    $('[data-msg-label]', root).textContent = tp.label
    form.zprava.placeholder = tp.ph
    const amt = $('[data-amount]', root), isGift = form.typ.value === 'sbirka'
    amt.hidden = !isGift; form.castka.required = isGift
    form.zprava.required = !isGift
    $('[data-warn]', root).innerHTML = form.typ.value === 'problem'
      ? `<div class="warn">${icon('alert')}<span>${nb('Jde o akutní únik nebo ohrožení? Volejte hned havarijní linku +420 515 900 199 nebo hasiče na 150.')}</span></div>` : ''
    if (form.typ.value === 'prace' && q.get('pozice') && !form.zprava.value) form.zprava.value = `Mám zájem o pozici ${q.get('pozice')}.\n`
    if (form.typ.value === 'projekt' && q.get('sluzba') && !form.zprava.value) {
      const s = { pruzkum: 'Hydrogeologický průzkum', monitoring: 'Monitoring kvality vod', sanace: 'Sanace a ochrana zdrojů', data: 'Data, mapy a modely' }[q.get('sluzba')]
      if (s) form.zprava.value = `Mám zájem o službu ${s}.\n`
    }
  }
  // rozepsaný formulář zůstává vyplněný, dokud návštěvník neopustí web
  const remember = () => { $$('input, textarea, select', form).forEach((el) => { if (!el.name) return; if (el.type === 'radio') { if (el.checked) formMemory[el.name] = el.value } else if (el.type === 'checkbox') formMemory[el.name] = el.checked; else formMemory[el.name] = el.value }) }
  $$('input, textarea, select', form).forEach((el) => {
    if (!el.name || !(el.name in formMemory)) return
    if (el.type === 'radio') el.checked = el.value === formMemory[el.name]
    else if (el.type === 'checkbox') el.checked = formMemory[el.name]
    else el.value = formMemory[el.name]
  })
  form.addEventListener('input', remember); form.addEventListener('change', remember)
  let pre = q.get('typ')
  if (pre && topics[pre]) form.querySelector(`input[name="typ"][value="${pre}"]`).checked = true
  else if (formMemory.typ && topics[formMemory.typ] && Object.entries(formMemory).some(([k, v]) => k !== 'typ' && typeof v === 'string' && v.trim())) pre = formMemory.typ
  form.addEventListener('change', (e) => { if (e.target.name === 'typ') $('[data-err="typ"]', root).hidden = true })
  form.addEventListener('input', (e) => {
    const f = e.target.closest('.field'); if (f && f.classList.contains('is-bad') && e.target.checkValidity()) { f.classList.remove('is-bad'); $('.err', f).hidden = true }
  })
  const validate = () => {
    if (step === 1) {
      const ok = !!form.typ.value; $('[data-err="typ"]', root).hidden = ok
      if (!ok) {
        const g = $('.intents', root); g.classList.remove('is-shake'); void g.offsetWidth; g.classList.add('is-shake')
        form.querySelector('input[name="typ"]').focus({ preventScroll: true })
      }
      return ok
    }
    let first = null
    $$('input, textarea', panes[1]).forEach((el) => {
      const f = el.closest('.field'); const good = el.checkValidity()
      f.classList.toggle('is-bad', !good); $('.err', f).hidden = good; el.setAttribute('aria-invalid', String(!good))
      if (!good && !first) first = el
    })
    first?.focus()
    return !first
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (next.disabled || !validate()) return
    if (step === 1) { applyTopic(); setStep(2); return }
    next.classList.add('is-loading'); next.disabled = true
    setTimeout(() => {
      next.classList.remove('is-loading'); next.disabled = false
      const tp = topics[form.typ.value]
      const name = form.jmeno.value.trim().split(' ')[0]
      $('[data-done-text]', root).textContent = nb(`${name}, děkujeme. Zprávu dostal ${tp.who} a odpoví vám na ${form.email.value.trim()} do jednoho pracovního dne.`)
      form.hidden = true; root.style.setProperty('--s', 3)
      const done = $('.onb__done', root); done.hidden = false; done.focus()
      if (form.typ.value === 'sbirka') giftToast(Number(form.castka.value))
      Object.keys(formMemory).forEach((k) => delete formMemory[k])
    }, 900)
  })
  back.addEventListener('click', () => setStep(1))
  $('.intents', root).addEventListener('animationend', (e) => { if (e.animationName === 'shakeX') e.currentTarget.classList.remove('is-shake') })
  // kroky nahoře jdou kliknout: Zpráva bez vybraného tématu zatřese a ukáže hlášku
  const stepsEl = $$('.onb__steps li', root)
  stepsEl[0]?.addEventListener('click', () => { if (step === 2) setStep(1) })
  stepsEl[1]?.addEventListener('click', () => { if (step === 1 && validate()) { applyTopic(); setStep(2) } })
  $('[data-reset]', root).addEventListener('click', () => {
    form.reset(); form.hidden = false; $('.onb__done', root).hidden = true; setStep(1)
  })
  if (pre && topics[pre]) { applyTopic(); setStep(2, false) } else setStep(1, false)
}

/* ---------------- start stránky ---------------- */
function enter(delay = 0) {
  $$('[data-days]').forEach((el) => { el.textContent = `${daysLeft(el.dataset.days)} dní do konce` }); reveals(); heroHill(); onboarding(); newsFilter(); crew(); tabs(); grantsAcc(); aslide(); barTips(); proof()
  const later = () => {
    stack(); hero(); teamBubbles(); slider(); faqAnim(); river(); hteam(); ScrollTrigger.refresh()
    // když se změní výška stránky (rozbalení sekce), přepočítat připnuté sekce, ať nic neskáče
    let h = document.body.scrollHeight, t
    const ro = new ResizeObserver(() => { const nh = document.body.scrollHeight; if (Math.abs(nh - h) < 4) return; h = nh; clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 250) })
    ro.observe(document.querySelector('main') || document.body); cleanups.push(() => { ro.disconnect(); clearTimeout(t) })
  }
  'requestIdleCallback' in window ? requestIdleCallback(later, { timeout: 900 }) : setTimeout(later, 200)
  const art = new URLSearchParams(location.search).get('clanek')
  if (art) openArticle(art, false)
}

// ochrana obsahu: bez kopírování textu a přetahování obrázků (pole formuláře zůstávají použitelná)
const editable = (el) => el?.closest?.('input, textarea, [contenteditable]')
document.addEventListener('copy', (e) => { if (!editable(e.target)) e.preventDefault() })
document.addEventListener('cut', (e) => { if (!editable(e.target)) e.preventDefault() })
document.addEventListener('dragstart', (e) => { if (e.target.closest?.('img, a, svg')) e.preventDefault() })
document.addEventListener('contextmenu', (e) => { if (e.target.closest?.('img')) e.preventDefault() })

// shell (hlavička, menu, modal, opona) a obsah
document.documentElement.classList.add('js')
const shell = $('#shell')
if (shell && !shell.children.length) shell.innerHTML = header()
if (!$('#modal')) document.body.insertAdjacentHTML('beforeend', modalShell())
if (!$('#person')) document.body.insertAdjacentHTML('beforeend', personShell())
if (!$('.curtain')) document.body.insertAdjacentHTML('beforeend', `<div class="curtain" aria-hidden="true">${$('.nav__logo .mark').outerHTML}</div>`)
const ft = $('#foot')
if (ft && !ft.children.length) ft.innerHTML = footer()
if (!app.children.length) { const r = routeOf(location.pathname); app.innerHTML = r.view(); setMeta(r) }
pageClass(); markNav(); initNav()
enter(0)

function river() {
  const sec = $('.river')
  if (!sec) return
  const svg = $('.river__line', sec), flow = $('.river__flow', sec), bed = $('.river__bed', sec)
  const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } }), { rootMargin: '0px 0px -18% 0px', threshold: 0.2 })
  $$('.river__item', sec).forEach((el) => io.observe(el))
  cleanups.push(() => io.disconnect())
  // tečky vždy přesně na čáře řeky
  const place = () => {
    const box = svg.getBoundingClientRect(), len = bed.getTotalLength()
    $$('.river__dot', sec).forEach((d) => {
      const li = d.parentElement, r = li.getBoundingClientRect()
      const yPx = (r.top + r.height / 2) - box.top, yv = (yPx / box.height) * 1000
      let lo = 0, hi = len
      for (let n = 0; n < 24; n++) { const mid = (lo + hi) / 2; if (bed.getPointAtLength(mid).y < yv) lo = mid; else hi = mid }
      const p = bed.getPointAtLength(lo)
      d.style.left = (box.left - r.left + (p.x / 100) * box.width) + 'px'
      d.style.top = yPx - (r.top - box.top) + 'px'
    })
  }
  place()
  const ro = new ResizeObserver(place); ro.observe(sec); cleanups.push(() => ro.disconnect())
  const fill = $('.river__fill', sec)
  if (reduce) { fill.setAttribute('height', 1000); return }
  // proud sleduje střed obrazovky: dolů se plní, nahoru se vrací
  ScrollTrigger.create({ trigger: svg, start: 'top center', end: 'bottom center', onUpdate: (s) => gsap.to(fill, { attr: { height: s.progress * 1000 }, duration: 0.25, ease: 'power1.out', overwrite: true }), onRefresh: (s) => fill.setAttribute('height', s.progress * 1000) })
}
function hteam() {
  const sec = $('.hteam')
  if (!sec || reduce) return
  const track = $('.hteam__track', sec), pin = $('.hteam__pin', sec)
  const dist = () => Math.max(0, track.scrollWidth - innerWidth)
  const st = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, pinSpacing: true, scrub: 1, invalidateOnRefresh: true } })
}
function aslide() {
  const list = $('.agrid--home')
  if (!list) return
  const prev = $('[data-aslide="-1"]'), next = $('[data-aslide="1"]')
  const items = () => $$(':scope > li', list)
  const width = () => { const it = items(); return it.length > 1 ? it[1].offsetLeft - it[0].offsetLeft : list.clientWidth }
  const index = () => Math.round(list.scrollLeft / Math.max(1, width()))
  const sync = () => {
    const n = items().length, i = index(), scrolls = list.scrollWidth > list.clientWidth + 2
    prev.disabled = !scrolls || i <= 0
    next.disabled = !scrolls || i >= n - 1
  }
  const go = (dir) => {
    const n = items().length, i = Math.min(n - 1, Math.max(0, index() + dir))
    list.scrollTo({ left: i * width(), behavior: reduce ? 'auto' : 'smooth' })
    prev.disabled = i <= 0; next.disabled = i >= n - 1
  }
  const press = (b) => { b.classList.add('is-press'); clearTimeout(b._pt); b._pt = setTimeout(() => b.classList.remove('is-press'), 450) }
  prev.addEventListener('click', () => { press(prev); go(-1) }); next.addEventListener('click', () => { press(next); go(1) })
  let t; list.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(sync, 80) }, { passive: true })
  const ro = new ResizeObserver(sync); ro.observe(list); cleanups.push(() => ro.disconnect())
  sync()
}
function giftToast(amount) {
  $('.toast')?.remove()
  const el = document.createElement('div')
  el.className = 'toast'; el.setAttribute('role', 'status')
  el.innerHTML = `<span class="toast__ico">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>'}</span><div><b>Děkujeme za váš dar</b><p>${amount ? amount.toLocaleString('cs-CZ') + '\u00a0Kč ' : ''}právě putuje do našeho prasátka. Pošleme vám potvrzení e-mailem.</p></div><button type="button" class="toast__x" aria-label="Zavřít oznámení"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`
  document.body.appendChild(el)
  const close = () => { el.classList.remove('is-on'); setTimeout(() => el.remove(), 500) }
  el.querySelector('.toast__x').addEventListener('click', close)
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-on')))
  setTimeout(close, 7000)
}
function barTips() {
  $$('.bars').forEach((bars) => {
    const card = bars.closest('.widget') || bars.parentElement
    const tip = document.createElement('div'); tip.className = 'bartip'; tip.setAttribute('aria-hidden', 'true'); card.appendChild(tip)
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const loop = () => { x += (tx - x) * .22; y += (ty - y) * .22; tip.style.transform = `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 14px))`; raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(loop) : 0 }
    const move = (e) => {
      const r = card.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top
      const bar = e.target.closest('.bar')
      if (bar) { const b = $('.bar__tip', bar); if (tip.dataset.k !== bar.style.cssText) { tip.innerHTML = b.innerHTML; tip.dataset.k = bar.style.cssText }; $$('.bar', bars).forEach((s) => s.classList.toggle('is-hot', s === bar)) }
      const hw = tip.offsetWidth / 2 + 8; tx = Math.max(hw, Math.min(r.width - hw, tx))
      if (!tip.classList.contains('is-on')) { x = tx; y = ty }
      tip.classList.toggle('is-on', !!bar)
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const hide = () => { tip.classList.remove('is-on'); $$('.bar', bars).forEach((s) => s.classList.remove('is-hot')) }
    bars.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') move(e) })
    bars.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide() })
    // dotyk: ťuknutí nebo tažení prstem přes sloupce ukáže bublinu nad sloupcem a nechá ji svítit
    const touch = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const bar = el?.closest?.('.bar')
      if (!bar || !bars.contains(bar)) return
      const r = card.getBoundingClientRect(), br = bar.getBoundingClientRect()
      move({ target: bar, clientX: br.left + br.width / 2, clientY: br.top })
    }
    bars.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') touch(e) })
    bars.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') touch(e) })
    bars.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation() })
    const off = (e) => { if (!bars.contains(e.target)) hide() }
    document.addEventListener('pointerdown', off, { passive: true })
    cleanups.push(() => document.removeEventListener('pointerdown', off))
  })
}
function pins() {
  const ps = $$('.czpin')
  if (!ps.length) return
  const off = (e) => { if (!e.target.closest('.czpin')) ps.forEach((p) => p.classList.remove('is-on')) }
  ps.forEach((p) => p.addEventListener('click', () => { const on = !p.classList.contains('is-on'); ps.forEach((q) => q.classList.remove('is-on')); p.classList.toggle('is-on', on) }))
  document.addEventListener('click', off)
  cleanups.push(() => document.removeEventListener('click', off))
}
// karta klientů v hlavičce O nás: nejdřív se dekódují fotky, pak karta přijede a číslo se rozpočítá
function proof() {
  const el = $('.aproof')
  if (!el) return
  primeCnt(el)
  const imgs = $$('img', el)
  const ready = Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve())))
  let go = false
  const start = () => {
    if (go) return
    go = true
    requestAnimationFrame(() => {
      el.classList.add('is-in')
      setTimeout(() => countUp(el), reduce ? 0 : 450)
    })
  }
  ready.then(start)
  const t = setTimeout(start, 1500)
  cleanups.push(() => clearTimeout(t))
}
function cntParse(c) {
  const raw = c.dataset.to.replace(/\s/g, '')
  const neg = /^[−-]/.test(raw)
  const num = parseFloat(raw.replace(/^[−-]/, '').replace(',', '.'))
  const dec = (raw.split(',')[1] || '').length
  const fmt = (x) => (neg ? '−' : '') + x.toLocaleString('cs-CZ', { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace(/ | /g, ' ')
  const from = c.dataset.from != null ? +c.dataset.from : num * 0.28
  return { num, fmt, from }
}
function primeCnt(root) {
  if (reduce) return
  $$('.cnt', root).forEach((c) => { const { num, fmt, from } = cntParse(c); $('.cnt__ghost', c).textContent = fmt(num); $('.cnt__live', c).textContent = fmt(from) })
}
function countUp(root) {
  $$('.cnt', root).forEach((c) => {
    if (c.dataset.done) return
    c.dataset.done = '1'
    const { num, fmt, from } = cntParse(c)
    const live = $('.cnt__live', c)
    $('.cnt__ghost', c).textContent = fmt(num)
    if (reduce) { live.textContent = fmt(num); return }
    const dur = num > 10000 ? 2600 : 1800, t0 = performance.now()
    const step = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / dur))
      const e = 1 - Math.pow(1 - p, 5)
      live.textContent = fmt(from + (num - from) * e)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  })
}
