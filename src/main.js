import './styles.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  setBase, routes, notFoundRoute, header, footer, modalShell, articleModal, articles, icon, nb,
} from './views.js'
import { jobs, intents } from './content.js'

gsap.registerPlugin(ScrollTrigger)
const BASE = import.meta.env.BASE_URL
setBase(BASE)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const app = $('#app')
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
  document.body.classList.toggle('has-hero', k === '')
  document.body.classList.toggle('page-about', k === 'o-nas/')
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
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return
  }
  closeMenu(true)
  const curtain = $('.curtain')
  if (!reduce) await gsap.fromTo(curtain, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .55, ease: 'power3.inOut' })
  if (push) history.pushState({}, '', u)
  render()
  window.scrollTo(0, 0)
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
  el.scrollIntoView({ behavior: reduce || instant ? 'auto' : 'smooth', block: 'start' })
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
function initNav() {
  const nav = $('.nav')
  let last = scrollY
  const onScroll = () => {
    const y = scrollY
    nav.classList.toggle('is-solid', y > 40)
    nav.classList.toggle('is-hidden', y > 320 && y > last + 2 && !document.body.classList.contains('is-locked'))
    if (y < last - 2) nav.classList.remove('is-hidden')
    last = y
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

/* menu: sidebar vpravo, na mobilu přes celou šířku */
let lastFocus = null
function openMenu() {
  const m = $('#menu'), btn = $('[data-menu-open]')
  lastFocus = document.activeElement
  m.hidden = false
  $$('.menu__link', m).forEach((l, i) => l.style.setProperty('--i', i))
  requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('is-open')))
  btn.setAttribute('aria-expanded', 'true')
  document.body.classList.add('is-locked')
  setTimeout(() => $('.menu__panel [data-menu-close]', m).focus(), 60)
}
function closeMenu(instant = false) {
  const m = $('#menu')
  if (!m || m.hidden) return
  m.classList.remove('is-open')
  $('[data-menu-open]').setAttribute('aria-expanded', 'false')
  document.body.classList.remove('is-locked')
  const done = () => { m.hidden = true }
  instant ? done() : setTimeout(done, 650)
  if (!instant) lastFocus?.focus?.()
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
  const m = $('#menu'), md = $('#modal')
  if (!md.hidden) { if (e.key === 'Escape') closeArticle(); else trap(e, md) }
  else if (!m.hidden) { if (e.key === 'Escape') closeMenu(); else trap(e, m) }
})

/* ---------------- článek v okně s rozmazaným pozadím ---------------- */
let modalFrom = null
function openArticle(slug, push = true) {
  const a = articles.find((x) => x.slug === slug)
  if (!a) return
  const md = $('#modal')
  if (md.hidden) modalFrom = document.activeElement
  $('.modal__content', md).innerHTML = articleModal(a)
  $('.modal__wrap', md).scrollTop = 0
  if (push) {
    const u = new URL(location.href); u.searchParams.set('clanek', slug)
    history[md.hidden ? 'pushState' : 'replaceState']({ modal: 1 }, '', u)
  }
  if (md.hidden) {
    md.hidden = false
    document.body.classList.add('is-locked')
    requestAnimationFrame(() => requestAnimationFrame(() => md.classList.add('is-open')))
  }
  document.title = `${a.title} · Geoloa`
  setTimeout(() => $('.modal__card', md).focus({ preventScroll: true }), 50)
}
function closeArticle(push = true) {
  const md = $('#modal')
  if (md.hidden) return
  md.classList.remove('is-open')
  document.body.classList.remove('is-locked')
  setTimeout(() => { md.hidden = true }, 500)
  if (push) {
    const u = new URL(location.href); u.searchParams.delete('clanek')
    history.pushState({}, '', u)
  }
  document.title = routeOf(location.pathname).title
  modalFrom?.focus?.({ preventScroll: true })
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-modal-close]')) closeArticle() })

/* ---------------- animace stránky ---------------- */
function reveals() {
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  $$('[data-reveal], [data-clip], .meter__bar').forEach((el) => io.observe(el))
  cleanups.push(() => io.disconnect())
}

function heroIntro(delay = 0) {
  const lines = $$('.hero__word .line > span, .phero__title .line > span')
  if (reduce || !lines.length) return
  const tl = gsap.timeline({ delay })
  tl.from(lines, { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .09 })
  const img = $('.hero__img')
  if (img) tl.from(img, { scale: 1.12, duration: 2, ease: 'power3.out' }, 0)
  const aside = $$('.hero__left > *, .proof, .phero__lead, .filters')
  if (aside.length) tl.from(aside, { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .06 }, .25)
  const notch = $('.notch')
  if (notch) tl.from(notch, { yPercent: 100, duration: .9, ease: 'power3.out' }, .5)
}

function statementWords() {
  $$('[data-words]').forEach((el) => {
    const words = el.textContent.split(/(\s+)/)
    el.innerHTML = words.map((w) => (/\s+/.test(w) ? w : `<span class="w">${w}</span>`)).join('')
    const ws = $$('.w', el)
    if (reduce) return
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', end: 'bottom 50%', scrub: true,
      onUpdate: (s) => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)) },
    })
  })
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
      scale: .9, rotateX: 8, yPercent: -3, '--dim': .32, ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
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
  root.addEventListener('pointerenter', pause); root.addEventListener('pointerleave', resume)
  root.addEventListener('focusin', pause); root.addEventListener('focusout', resume)
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? resume() : pause()))
  io.observe(root)
  cleanups.push(() => { clearTimeout(timer); io.disconnect() })
  if (reduce) root.classList.add('is-paused')
}

function faqAnim() {
  $$('.faq__item').forEach((d) => {
    const s = $('summary', d), body = $('.faq__a', d)
    s.addEventListener('click', (e) => {
      if (reduce) return
      e.preventDefault()
      if (d.open) {
        gsap.to(body, { height: 0, duration: .45, ease: 'power3.inOut', onComplete: () => { d.open = false; body.style.height = '' } })
      } else {
        d.open = true
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: .55, ease: 'power3.out', onComplete: () => { body.style.height = '' } })
      }
    })
  })
}

function newsFilter() {
  const btns = $$('[data-filter]')
  if (!btns.length) return
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    const f = b.dataset.filter
    let shown = 0
    $$('.rows .row, .feature').forEach((r) => {
      const on = f === 'Vše' || r.dataset.cat === f
      r.hidden = !on
      if (on) { shown++; r.classList.remove('is-in'); requestAnimationFrame(() => r.classList.add('is-in')) }
    })
    $('.empty').hidden = shown > 0
  }))
}

/* ---------------- onboarding formulář ---------------- */
const opts = (name, list, type = 'radio') => `<div class="opts" role="group">${list.map((o) => `<label class="opt"><input type="${type}" name="${name}" value="${o}"><span>${o}</span></label>`).join('')}</div>`
const field = (id, label, inner, full = false, opt = false) => `<div class="field ${full ? 'field--full' : ''}"><label for="${id}">${label}${opt ? ' <small>nepovinné</small>' : ''}</label>${inner}<p class="err" hidden>Toto pole prosím vyplňte.</p></div>`
const group = (label, inner) => `<div class="field field--full"><span class="flabel">${label}</span>${inner}</div>`
const details = {
  projekt: (q) => `<div class="fgrid">
    ${group('O jakou oblast jde?', opts('oblast', ['Průzkum', 'Monitoring', 'Sanace', 'Data a GIS', 'Zatím nevím']))}
    ${field('d-loc', 'Lokalita', '<input id="d-loc" name="lokalita" placeholder="Obec nebo katastr" required>')}
    ${field('d-when', 'Kdy chcete začít', '<select id="d-when" name="termin" required><option value="">Vyberte</option><option>Co nejdřív</option><option>Do 3 měsíců</option><option>Letos</option><option>Zatím zjišťuji</option></select>')}
    ${field('d-msg', 'Popište projekt', '<textarea id="d-msg" name="zprava" placeholder="Co řešíte, co už máte (posudky, data), případně rozpočet" required></textarea>', true)}
  </div>`,
  schuzka: () => `<div class="fgrid">
    ${group('Kde se potkáme?', opts('forma', ['Online', 'U nás v Brně', 'U vás']))}
    ${field('d-date', 'Preferovaný den', '<input id="d-date" name="den" type="date" required>')}
    ${field('d-time', 'Čas', '<select id="d-time" name="cas" required><option value="">Vyberte</option><option>Dopoledne</option><option>Odpoledne</option><option>Je mi to jedno</option></select>')}
    ${field('d-msg', 'Téma schůzky', '<textarea id="d-msg" name="zprava" placeholder="O čem chcete mluvit" required></textarea>', true)}
  </div>`,
  vedeni: () => `<div class="fgrid">
    ${field('d-subj', 'Předmět', '<input id="d-subj" name="predmet" placeholder="Např. partnerství, investice" required>', true)}
    ${field('d-msg', 'Zpráva pro vedení', '<textarea id="d-msg" name="zprava" required></textarea>', true)}
  </div>`,
  problem: () => `<div class="warn">${icon('alert')}<span>${nb('Jde o akutní únik nebo ohrožení? Volejte hned havarijní linku +420 515 900 199 nebo hasiče na 150.')}</span></div>
  <div class="fgrid">
    ${group('Co jste viděli?', opts('jev', ['Změna barvy nebo zápachu', 'Uhynulé ryby', 'Olejová skvrna', 'Pěna nebo kal', 'Jiné'], 'checkbox'))}
    ${field('d-loc', 'Kde to je', '<input id="d-loc" name="misto" placeholder="Obec, vodní tok, popis místa" required>')}
    ${field('d-when', 'Kdy jste si toho všimli', '<input id="d-when" name="kdy" type="datetime-local" required>')}
    ${field('d-photo', 'Fotka', '<input id="d-photo" name="foto" type="file" accept="image/*">', true, true)}
    ${field('d-msg', 'Popis', '<textarea id="d-msg" name="zprava" placeholder="Co přesně jste viděli" required></textarea>', true)}
  </div>`,
  prace: (q) => `<div class="fgrid">
    ${field('d-pos', 'Pozice', `<select id="d-pos" name="pozice" required><option value="">Vyberte</option>${jobs.map((j) => `<option ${q.get('pozice') === j.title ? 'selected' : ''}>${j.title}</option>`).join('')}<option>Otevřená přihláška</option></select>`)}
    ${field('d-cv', 'Odkaz na CV nebo LinkedIn', '<input id="d-cv" name="cv" type="url" inputmode="url" placeholder="https://">', false, true)}
    ${field('d-msg', 'Proč právě vy', '<textarea id="d-msg" name="zprava" placeholder="Pár vět o vás a o tom, co vás na vodě baví" required></textarea>', true)}
  </div>`,
  sbirka: () => `<div class="fgrid">
    ${group('Typ příspěvku', opts('typdaru', ['Jednorázový dar', 'Pravidelný dar', 'Firemní dar']))}
    ${group('Částka', opts('castka', ['500 Kč', '1 000 Kč', '2 500 Kč', 'Jiná částka']))}
    ${field('d-msg', 'Vzkaz', '<textarea id="d-msg" name="zprava" placeholder="Chcete podpořit konkrétní pramen?"></textarea>', true, true)}
  </div>`,
}
const q2 = { projekt: 'Řekněte nám víc o projektu', schuzka: 'Domluvme termín', vedeni: 'Zpráva pro vedení', problem: 'Co a kde se stalo?', prace: 'Která pozice vás zajímá?', sbirka: 'Jak chcete pomoct?' }

function onboarding() {
  const root = $('[data-onb]')
  if (!root) return
  const form = $('form', root), panes = $$('.onb__pane', root), back = $('[data-back]', root), next = $('[data-next]', root)
  const q = new URLSearchParams(location.search)
  let step = 1
  const setStep = (s) => {
    step = s
    panes.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.pane) === s))
    root.style.setProperty('--s', s)
    $('[data-step-n]', root).textContent = s
    back.hidden = s === 1
    $('.btn__label', next).textContent = s === 3 ? 'Odeslat' : 'Pokračovat'
    const pane = panes[s - 1]
    if (s > 1) setTimeout(() => $('input, select, textarea', pane)?.focus({ preventScroll: true }), 80)
    const top = root.getBoundingClientRect().top + scrollY - 100
    if (scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }
  const fillDetails = () => {
    const typ = form.typ.value
    $('[data-q2]', root).textContent = q2[typ] || 'Pár podrobností'
    $('[data-details]', root).innerHTML = (details[typ] || (() => ''))(q)
    if (typ === 'projekt' && q.get('sluzba')) {
      const map = { pruzkum: 'Průzkum', monitoring: 'Monitoring', sanace: 'Sanace', data: 'Data a GIS' }
      const r = form.querySelector(`input[name="oblast"][value="${map[q.get('sluzba')]}"]`)
      if (r) r.checked = true
    }
  }
  const pre = q.get('typ')
  if (pre && intents.some((i) => i.id === pre)) {
    form.querySelector(`input[name="typ"][value="${pre}"]`).checked = true
  }
  form.addEventListener('change', (e) => {
    if (e.target.name === 'typ') { $('[data-err="typ"]', root).hidden = true; fillDetails() }
    const f = e.target.closest('.field'); if (f) { f.classList.remove('is-bad'); $('.err', f) && ($('.err', f).hidden = true) }
  })
  form.addEventListener('input', (e) => {
    const f = e.target.closest('.field'); if (f && f.classList.contains('is-bad') && e.target.checkValidity()) { f.classList.remove('is-bad'); $('.err', f).hidden = true }
  })
  const validate = (pane) => {
    let ok = true, firstBad = null
    $$('input, select, textarea', pane).forEach((el) => {
      if (el.type === 'radio' || el.type === 'checkbox') return
      const f = el.closest('.field'); const good = el.checkValidity()
      f?.classList.toggle('is-bad', !good)
      if (f && $('.err', f)) $('.err', f).hidden = good
      el.setAttribute('aria-invalid', String(!good))
      if (!good && !firstBad) firstBad = el
      ok = ok && good
    })
    if (step === 1 && !form.typ.value) { ok = false; $('[data-err="typ"]', root).hidden = false; firstBad = firstBad || form.querySelector('input[name="typ"]') }
    if (step === 3 && !form.souhlas.checked) { ok = false; $('[data-err="souhlas"]', root).hidden = false; firstBad = firstBad || form.souhlas }
    else if (step === 3) $('[data-err="souhlas"]', root).hidden = true
    firstBad?.focus()
    return ok
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!validate(panes[step - 1])) return
    if (step === 1) { fillDetails(); setStep(2); return }
    if (step === 2) { setStep(3); return }
    next.classList.add('is-loading'); next.disabled = true
    setTimeout(() => {
      next.classList.remove('is-loading'); next.disabled = false
      const typ = intents.find((i) => i.id === form.typ.value)
      const name = form.jmeno.value.trim().split(' ')[0]
      $('[data-done-text]', root).textContent = nb(`${name}, děkujeme. Vaši zprávu (${typ.title.toLowerCase()}) jsme předali správnému člověku a ozveme se na ${form.email.value.trim()} do jednoho pracovního dne.`)
      form.hidden = true; $('.onb__step', root).hidden = true; root.style.setProperty('--s', 3)
      const done = $('.onb__done', root); done.hidden = false; done.focus()
    }, 900)
  })
  back.addEventListener('click', () => setStep(Math.max(1, step - 1)))
  $('[data-reset]', root).addEventListener('click', () => {
    form.reset(); form.hidden = false; $('.onb__step', root).hidden = false; $('.onb__done', root).hidden = true; setStep(1)
  })
  if (pre && intents.some((i) => i.id === pre)) { fillDetails(); setStep(2) } else setStep(1)
}

/* ---------------- start stránky ---------------- */
function enter(delay = 0) {
  reveals(); heroIntro(delay); onboarding(); newsFilter()
  const later = () => { statementWords(); stack(); hero(); teamBubbles(); slider(); faqAnim(); ScrollTrigger.refresh() }
  'requestIdleCallback' in window ? requestIdleCallback(later, { timeout: 900 }) : setTimeout(later, 200)
  const art = new URLSearchParams(location.search).get('clanek')
  if (art) openArticle(art, false)
}

function intro() {
  const el = $('.intro')
  if (!el || document.documentElement.classList.contains('visited') || reduce) { el?.remove(); return 0 }
  try { sessionStorage.setItem('geoloa-intro', '1') } catch {}
  const tl = gsap.timeline()
  tl.from('.intro .mark', { rotate: -120, scale: .4, opacity: 0, duration: .7, ease: 'power4.out' })
    .from('.intro__word span', { yPercent: 110, duration: .55, ease: 'power4.out' }, .15)
    .to('.intro .mark', { rotate: 60, duration: .5, ease: 'power3.inOut' }, .65)
    .to(el, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease: 'power4.inOut' }, .8)
    .add(() => el.remove())
  // pojistka: když prohlížeč pozastaví animace (skrytá karta), intro po chvíli zmizí samo
  setTimeout(() => { if (el.isConnected) { el.remove(); gsap.set('.hero__word .line > span, .hero__left > *, .proof, .notch', { clearProps: 'all' }) } }, 2600)
  return .85
}

// shell (hlavička, menu, modal, opona) a obsah
document.documentElement.classList.add('js')
const shell = $('#shell')
if (shell && !shell.children.length) shell.innerHTML = header()
if (!$('#modal')) document.body.insertAdjacentHTML('beforeend', modalShell())
if (!$('.curtain')) document.body.insertAdjacentHTML('beforeend', `<div class="curtain" aria-hidden="true">${$('.nav__logo .mark').outerHTML}</div>`)
const ft = $('#foot')
if (ft && !ft.children.length) ft.innerHTML = footer()
if (!app.children.length) { const r = routeOf(location.pathname); app.innerHTML = r.view(); setMeta(r) }
pageClass(); markNav(); initNav()
const d = intro()
enter(d)
