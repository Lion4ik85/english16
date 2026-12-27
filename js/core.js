// Дані уроків, дрібні помічники, озвучення.
import { state } from './store.js'
import { picOf } from './pics.js'

export let LESSONS = [], WORDS = [], VERBS = [], WORD = {}, VERB = {}, BE_OBJECT = 'at home'

export const VERB_TOPIC = 'Дієслова', PAST_TOPIC = 'Минула форма'
export const verbKey = v => `${v.lesson}/${VERB_TOPIC}/${v.en}`
export const picHtml = w => w?.pic ? `<span class="pic" aria-hidden="true">${w.pic}</span>` : ''
export const ipaHtml = w => w.ipa ? `<span class="ipa">/${esc(w.ipa)}/</span>` : ''
export async function loadData() {
  const res = await fetch('data/english16-data.json')
  if (!res.ok) throw new Error(res.status)
  const data = await res.json()
  BE_OBJECT = data.be.object
  // be і can мають власні форми, тому їх немає серед verbs у JSON. Їхнє місце в уроці 3.
  const extra = [
    { en: 'be', ipa: 'biː', uk: 'бути', past: 'was, were', participle: 'been', regular: false },
    { en: 'can', ipa: 'kæn', uk: 'могти, вміти', past: 'could', participle: '', regular: false }
  ]
  // Дієслова вчимо ще й як слова: значення, а для неправильних окремо минулу форму.
  const verbTopics = verbs => {
    const past = verbs.filter(v => !v.regular && v.past !== v.en && v.en !== 'be')
    return [
      { title: VERB_TOPIC, words: verbs.map(v => ({ en: v.en, ipa: v.ipa, uk: v.uk, note: [v.en, v.past, v.participle].filter(Boolean).join(' – ') })) },
      { title: PAST_TOPIC, words: past.map(v => ({ en: v.past, base: v.en, ipa: '', uk: `${v.en} у минулому`, note: `${v.uk}: ${[v.en, v.past, v.participle].filter(Boolean).join(' – ')}` })) }
    ].filter(t => t.words.length)
  }
  LESSONS = data.lessons.map(l => {
    const verbs = l.id === 3 ? [...extra, ...l.verbs] : l.verbs
    return { ...l, verbs, topics: [...verbTopics(verbs), ...l.topics] }
  })
  for (const l of LESSONS) {
    for (const t of l.topics) {
      t.words = t.words.map(w => ({ ...w, key: `${l.id}/${t.title}/${w.en}`, lesson: l.id, topic: t.title, pic: picOf(l.id, w.base ?? w.en) }))
      WORDS.push(...t.words)
    }
    for (const v of l.verbs) { v.lesson = l.id; VERBS.push(v); VERB[v.en] = v }
  }
  for (const w of WORDS) WORD[w.key] = w
}

export const $ = (s, el = document) => el.querySelector(s)
export const $$ = (s, el = document) => [...el.querySelectorAll(s)]
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export const rnd = n => Math.floor(Math.random() * n)
export const pick = a => a[rnd(a.length)]
export function shuffle(a) {
  a = [...a]
  for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
export function weighted(items, weight) {
  const w = items.map(weight), sum = w.reduce((a, b) => a + b, 0)
  let r = Math.random() * sum
  for (let i = 0; i < items.length; i++) if ((r -= w[i]) < 0) return items[i]
  return items[items.length - 1]
}
// num(5, 'слово', 'слова', 'слів') → «5 слів»
export function plural(n, one, few, many) {
  const a = n % 10, b = n % 100
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many
}
export const num = (n, ...f) => `${n} ${plural(n, ...f)}`

let toastTimer
export function toast(text) {
  const t = $('#toast')
  t.textContent = text
  t.classList.add('on')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => t.classList.remove('on'), 3500)
}

// Прибирання таймерів і клавіш, коли екран змінюється.
let cleanups = []
export const onLeave = fn => cleanups.push(fn)
export function leave() { const c = cleanups; cleanups = []; c.forEach(f => f()) }
export function onKey(fn) {
  document.addEventListener('keydown', fn)
  onLeave(() => document.removeEventListener('keydown', fn))
}

// Озвучення
const synth = window.speechSynthesis
synth?.getVoices() // перший виклик лише запускає завантаження голосів
export function voice() {
  // Онлайнові голоси без інтернету мовчать, тоді беремо встановлений на пристрої.
  const all = (synth?.getVoices() ?? []).filter(v => navigator.onLine || v.localService), lang = v => v.lang.replace('_', '-').toLowerCase()
  return all.find(v => lang(v) === 'en-gb') ?? all.find(v => lang(v).startsWith('en'))
}
let speaking, startTimer // посилання потрібне: без нього Chrome інколи губить озвучення
export function say(text) {
  if (!synth) return toast('Цей браузер не вміє озвучувати')
  clearTimeout(startTimer)
  if (synth.speaking || synth.pending) synth.cancel()
  synth.resume()
  const play = v => {
    const u = speaking = new SpeechSynthesisUtterance(text.replace(/…/g, ''))
    u.lang = v?.lang.replace('_', '-') ?? 'en-GB'
    if (v) u.voice = v
    u.rate = state.settings.rate
    // Онлайновий голос може мовчати. Тоді вмикаємо встановлений на пристрої.
    const local = v && !v.localService && synth.getVoices().find(x => x.localService && /^en/i.test(x.lang))
    const spare = () => { if (speaking === u && local) { clearTimeout(startTimer); speaking = null; synth.cancel(); play(local) } }
    u.onstart = () => clearTimeout(startTimer)
    u.onerror = e => { if (!['interrupted', 'canceled', 'not-allowed'].includes(e.error)) spare() }
    synth.speak(u)
    if (local) startTimer = setTimeout(spare, 2000)
  }
  play(voice())
}
// Слово звучить само, якщо це не вимкнено на сторінці «Прогрес».
export const autoSay = text => { if (state.settings.sound && synth) say(text) }
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/></svg>'
export const speaker = (text, label = text) => `<button type="button" class="say" data-say="${esc(text)}" aria-label="Послухати: ${esc(label)}">${SPEAKER}</button>`
// Минуле від read пишеться так само, але звучить /red/.
export const pastSound = v => v.en === 'read' ? 'red' : v.past
