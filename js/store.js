// Увесь прогрес: один об'єкт у localStorage.
const KEY = 'en16'
export const INTERVALS = [1, 2, 4, 8, 16]
const HISTORY = 20 // скільки останніх відповідей пам'ятаємо для кожної форми й дієслова
const DAY_GOAL = 10 // стільки відповідей зараховують день до серії

const fresh = () => ({
  v: 1,
  settings: { newPerDay: 20, rate: 1, dir: 'mix', theme: 'auto', answer: 'pick', words: 'quiz', sound: true, schema: 'formula' },
  trainer: { mode: 'scheme', verbs: 'l1', tenses: ['future', 'present', 'past'], types: ['+', '-', '?'], count: 20, verb: '', group: '1-0', pronoun: 'she' },
  srs: {}, // 'урок/тема/слово': { b: коробка, d: дата повтору, e: помилок, n: відповідей }
  forms: {}, // 'past?': '1101…'
  times: {}, // 'past?': [мс правильних відповідей]
  verbs: {}, // 'come': '1101…'
  sent: {}, // '3/5': '01…'
  rules: {}, // '2/0': { b: коробка, d: дата повтору }
  seen: {}, // '2/0': [номери вже пройдених речень]
  games: {}, // вправа: { ключ слова: 1 } — які слова в ній пройдено
  accept: {}, // '3/5': [власні варіанти перекладу]
  lessons: {}, // 3: { r: {}, v: {}, p: {}, s: null }
  days: {}, // '2026-12-27': { a: відповідей, ok, n: нових слів, part, sec, done }
  best: { pick: 0, type: 0 }
})

const isObj = x => x && typeof x === 'object' && !Array.isArray(x)
function complete(raw) {
  const base = fresh()
  for (const k in base) {
    if (!isObj(base[k])) continue
    if (isObj(raw?.[k])) base[k] = { ...base[k], ...raw[k] }
  }
  return base
}

export let state = read()
function read() {
  try { return complete(JSON.parse(localStorage.getItem(KEY))) } catch { return complete(null) }
}
let onFail = () => {}
export const whenSaveFails = fn => { onFail = fn }
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { onFail() }
}
// Друга вкладка записала новіший прогрес: беремо його, щоб не затерти.
addEventListener('storage', e => { if (e.key === KEY) state = read() })

const pad = n => String(n).padStart(2, '0')
export const ymd = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return ymd(d) }

export const day = () => state.days[ymd()] ??= { a: 0, ok: 0, n: 0, part: 0, sec: 0, done: false }
export const counted = d => !!d && (d.done || d.a >= DAY_GOAL)
export function streak() {
  let s = ymd(), n = 0
  if (!counted(state.days[s])) s = addDays(s, -1)
  while (counted(state.days[s])) { n++; s = addDays(s, -1) }
  return n
}

const push = (bits, ok) => ((bits || '') + (ok ? 1 : 0)).slice(-HISTORY)
function answered(ok) { const d = day(); d.a++; if (ok) d.ok++ }

export function recordForm(verb, tense, type, ok, again, ms) {
  answered(ok)
  if (!again) {
    state.forms[tense + type] = push(state.forms[tense + type], ok)
    state.verbs[verb] = push(state.verbs[verb], ok)
    if (ok && ms) state.times[tense + type] = [...(state.times[tense + type] ?? []), Math.round(ms)].slice(-HISTORY)
  }
  save()
}

export const lessonState = id => state.lessons[id] ??= { r: {}, v: {}, p: {}, s: null }
export function recordSentence(lesson, i, ok, again) {
  answered(ok)
  const k = `${lesson}/${i}`
  if (!again) state.sent[k] = push(state.sent[k], ok)
  if (ok) lessonState(lesson).p[i] = 1
  save()
}
// «Мій варіант теж правильний»: виправляємо щойно записану помилку й запам'ятовуємо варіант.
export function acceptSentence(lesson, i, text, again) {
  const k = `${lesson}/${i}`
  ;(state.accept[k] ??= []).push(text)
  if (!again) state.sent[k] = state.sent[k].slice(0, -1) + '1'
  day().ok++
  lessonState(lesson).p[i] = 1
  save()
}

export function recordDrill(key, n, ok) {
  answered(ok)
  const seen = state.seen[key] ??= []
  if (!seen.includes(n)) seen.push(n)
  save()
}
// Правило повертається за тим самим розкладом, що й слова.
export function gradeRule(key, ok) {
  const [lesson, i] = key.split('/').map(Number), today = ymd(), c = state.rules[key] ??= { b: 0, d: today }
  if (!ok) { c.b = 1; c.d = addDays(today, 1) }
  else if (c.d <= today) { c.b = Math.min(5, c.b + 1); c.d = addDays(today, INTERVALS[c.b - 1]) }
  lessonState(lesson).r[i] = 1
  save()
}
export const newLeft = () => Math.max(0, state.settings.newPerDay - day().n)
export function introduce(key) {
  if (state.srs[key]) return
  state.srs[key] = { b: 0, d: ymd(), e: 0, n: 0 }
  day().n++
  save()
}
export function recordGame(game, key) { (state.games[game] ??= {})[key] = 1; save() }
export function gradeCard(key, ok) {
  introduce(key)
  const c = state.srs[key], today = ymd()
  answered(ok)
  c.n++
  if (!ok) { c.b = 1; c.d = addDays(today, 1); c.e++ }
  else if (c.d <= today) { c.b = Math.min(5, c.b + 1); c.d = addDays(today, INTERVALS[c.b - 1]) }
  // правильна відповідь раніше строку коробку не змінює
  save()
}

// Мета: відповідати не задумуючись.
export const GOAL_MS = 2000
export const median = list => list?.length ? [...list].sort((a, b) => a - b)[list.length >> 1] : null
export const secs = ms => (ms / 1000).toFixed(1).replace('.', ',') + ' с'
// Частка помилок в останніх відповідях. Без історії: null.
export const errorRate = bits => bits ? [...bits].filter(b => b === '0').length / bits.length : null

export const exportText = () => JSON.stringify({ app: 'english16', exported: new Date().toISOString(), state }, null, 1)
export function parseImport(text) {
  const x = JSON.parse(text)
  if (x?.app !== 'english16' || !isObj(x.state) || x.state.v !== 1) throw new Error('format')
  return complete(x.state)
}
export function replaceState(s) { state = s; save() }
