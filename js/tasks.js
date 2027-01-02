// Завдання: з чого складаються, що вважаємо правильним, чому помилка.
// build, buildUk, ukPresent, check, normalize, PRONOUNS, TENSES, TYPES, UK, cap — з english16-trainer.js.
import { verbKey, picHtml, LESSONS, VERBS, VERB, WORDS, WORD, BE_OBJECT, esc, pick, rnd, shuffle, weighted } from './core.js'
import { DRILLS } from './drills.js'
import { state, median, GOAL_MS, ymd, errorRate, newLeft, lessonState, recordForm, recordSentence, acceptSentence } from './store.js'

export const TENSE_UK = { future: 'майбутнє', present: 'теперішнє', past: 'минуле' }
export const TYPE_UK = { '+': 'ствердження', '-': 'заперечення', '?': 'питання' }
export const SIGN = { '+': '+', '-': '−', '?': '?' }
export const COLS = ['?', '+', '-'] // порядок стовпців, як у підручнику

// ---------- дев'ять форм ----------

// Саме «can» без дії звучить обірвано, тож додаємо дієслово.
const CAN_DO = [['swim', 'плавати'], ['help', 'допомогти'], ['come', 'прийти'], ['wait', 'почекати'], ['pay', 'заплатити'], ['stay', 'залишитися']]
const CAN_UK = { ya: 'можу', vin: 'може', vony: 'можуть', past: ['міг', 'могла', 'могло', 'могли'] }
const CAN_FUTURE = { I: 'зможу', you: 'зможеш', he: 'зможе', she: 'зможе', it: 'зможе', we: 'зможемо', they: 'зможуть' }

export const form = (verb, p, t, y, x) => ({ kind: 'form', verb, p, t, y, x: verb.en === 'can' ? x ?? pick(CAN_DO) : null })
const objOf = k => k.verb.en === 'be' ? BE_OBJECT : k.x ? k.x[0] : ''
export const enOf = k => build(k.verb, k.p, k.t, k.y, objOf(k))
export function ukOf(k) {
  if (!k.x) return buildUk(k.verb, k.p, k.t, k.y)
  const v = k.t === 'future' ? CAN_FUTURE[k.p]
    : k.t === 'present' ? ukPresent(CAN_UK, k.p)
    : CAN_UK.past[{ she: 1, it: 2, we: 3, they: 3 }[k.p] || 0]
  return cap(`${UK[k.p]} ${k.y === '-' ? 'не ' : ''}${v} ${k.x[1]}${k.y === '?' ? '?' : '.'}`)
}
export const verbLabel = k => [k.verb.en, objOf(k)].filter(Boolean).join(' ')
// Для озвучення: минуле «read» звучить як red.
export const soundOf = k => k.verb.en === 'read' && k.t === 'past' && k.y === '+' ? enOf(k).replace('read', 'red') : enOf(k)

const isThird = p => ['he', 'she', 'it'].includes(p)
export function reason({ verb, p, t, y }) {
  const v = verb.en
  if (v === 'be') {
    if (t === 'future') return y === '?' ? 'Майбутнє: will виходить перед підмет, be лишається.' : 'Майбутнє: will be для всіх.'
    const f = t === 'present' ? (p === 'I' ? 'I: am' : isThird(p) ? 'he, she, it: is' : 'you, we, they: are')
      : p === 'I' || isThird(p) ? 'I, he, she, it: was' : 'you, we, they: were'
    return f + (y === '?' ? '. У питанні воно стає перед підметом, без do.' : y === '-' ? '. Not стоїть одразу після нього, без do.' : '.')
  }
  if (v === 'can') {
    if (t === 'future') return 'У майбутньому замість can кажемо will be able to.'
    const w = t === 'present' ? 'can' : 'could'
    return `${w} однакове для всіх, далі дія без to і без -s.` + (y === '?' ? ` У питанні ${w} стоїть першим.` : '')
  }
  if (t === 'future') return y === '?' ? 'Майбутнє: will виходить перед підмет, дієслово не змінюється.' : 'Майбутнє: will для всіх, дієслово не змінюється.'
  if (y === '+') {
    if (t === 'present') return isThird(p) ? `he, she, it: ${addS(v)}` : `I, you, we, they: ${v}, без -s`
    return verb.regular ? `Правильне дієслово, у минулому ${verb.past}.` : `Неправильне: ${v} – ${verb.past}${verb.participle ? ' – ' + verb.participle : ''}.`
  }
  const aux = t === 'past' ? 'did' : isThird(p) ? 'does' : 'do'
  const who = t === 'past' ? 'Минуле' : isThird(p) ? 'he, she, it' : 'I, you, we, they'
  return `${who}: ${aux}, а ${v} лишається в початковій формі.`
}

// Варіанти для вибору: у кожному виді речення по одному на кожну форму, займенник уже вписаний.
export function choices({ verb, p, x }) {
  const v = verb.en, P = cap(p)
  if (v === 'be' || v === 'can') {
    const o = x ? x[0] : BE_OBJECT
    const forms = v === 'can'
      ? [['future', 'will be able to', 'will not be able to'], ['present', 'can', 'can\'t'], ['past', 'could', 'couldn\'t']]
      : [['future', 'will be', 'will not be'], ['present', 'am', 'am not'], ['present', 'is', 'isn\'t'], ['present', 'are', 'aren\'t'], ['past', 'was', 'wasn\'t'], ['past', 'were', 'weren\'t']]
    return forms.map(([t, yes, no]) => {
      const [aux, ...rest] = yes.split(' ')
      return { t, cells: { '?': `${[cap(aux), p, ...rest, o].join(' ')}?`, '+': `${P} ${yes} ${o}.`, '-': `${P} ${no} ${o}.` } }
    })
  }
  // put, read, set, let у минулому такі самі, тож замість повтору даємо типову помилку на -ed
  const past = verb.past === v ? v + 'ed' : verb.past
  return [['future', 'will', `will ${v}`, 'will not'], ['present', 'do', v, 'don\'t'], ['present', 'does', addS(v), 'doesn\'t'], ['past', 'did', past, 'didn\'t']]
    .map(([t, aux, yes, no]) => ({ t, cells: { '?': `${cap(aux)} ${p} ${v}?`, '+': `${P} ${yes}.`, '-': `${P} ${no} ${v}.` } }))
}
// ---------- перевірка ----------

const SAME = [['learnt', 'learned'], ['dreamt', 'dreamed'], ['spoilt', 'spoiled'], ['traveled', 'travelled'], ['apologise', 'apologize'], ['apologises', 'apologizes'], ['apologised', 'apologized'], ['everyone', 'everybody'], ['no one', 'nobody']]
function prep(s) {
  s = String(s).toLowerCase().replace(/[’‘`´ʼ′]/g, "'").replace(/[–—-]/g, ' ')
    .replace(/'ve\b/g, ' have').replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 would')
  for (const [a, b] of SAME) s = s.replace(new RegExp(`\\b${a}\\b`, 'g'), b)
  return s
}
export const same = (a, b) => check(prep(a), prep(b))
export const hasCyrillic = s => /[а-яіїєґ]/i.test(s)

// ---------- спільний вигляд завдань із відповіддю ----------

export const sentence = (lesson, i) => ({ kind: 'sentence', lesson, i })
const sentData = k => LESSONS[k.lesson - 1].practice[k.i]
// Слова зразка для складання речення: без розділових знаків і без великої літери на початку.
export const wordsOf = k => sentData(k).en[0].replace(/[–—]/g, ' ').replace(/[.,?!…]/g, '').split(/\s+/).filter(Boolean)
  .map((w, i) => i || /^I('|$)/.test(w) ? w : w[0].toLowerCase() + w.slice(1))
export const answersOf = k => k.kind === 'form' ? [enOf(k)] : sentData(k).en
export const isRight = (k, text) => [...answersOf(k), ...(k.kind === 'sentence' ? state.accept[`${k.lesson}/${k.i}`] ?? [] : [])].some(a => same(text, a))
export const record = (k, ok, ms) => k.kind === 'form' ? recordForm(k.verb.en, k.t, k.y, ok, k.again, ms) : recordSentence(k.lesson, k.i, ok, k.again)
export const accept = (k, text) => acceptSentence(k.lesson, k.i, text, k.again)

// Великий знак одразу каже, що писати: ? питання, + ствердження, − заперечення.
export const signHtml = (k, tone = '') => `<span class="sign ${tone}" role="img" aria-label="${TYPE_UK[k.y]}">${SIGN[k.y]}</span>`
export const askFor = k => k.kind === 'sentence' ? 'Переклад англійською' : `Напишіть ${TYPE_UK[k.y]}`
export function promptHtml(k) {
  if (k.kind === 'sentence') return `<p class="ask-top">Перекладіть</p><p class="ask">${esc(sentData(k).uk)}</p>`
  return `<div class="ask-form">${signHtml(k, k.t)}<div><p class="ask-top"><b class="${k.t}">${TENSE_UK[k.t]}</b>, ${TYPE_UK[k.y]}</p>
    <p class="ask scheme"><span>${k.p}</span> <i>·</i> <span>${esc(verbLabel(k))}</span></p>${(state.srs[verbKey(k.verb)]?.b ?? 0) < 3 ? `<p class="mean">${picHtml(WORD[verbKey(k.verb)])} ${esc(k.verb.uk)}</p>` : ''}</div></div>`
}
// ---------- добір завдань ----------

// Повільні клітинки таблиці теж трапляються частіше: від 0 до 2.
const slowness = key => { const m = median(state.times[key]); return m ? Math.min(2, Math.max(0, m / GOAL_MS - 1)) : 0.5 }
const weakness = bits => errorRate(bits?.slice(-12)) ?? 0.3
export const pronoun = () => weighted(PRONOUNS, p => p === 'it' ? 0.5 : 1)

export function makeForms(n, { pool, tenses = TENSES, types = TYPES }) {
  const cells = tenses.flatMap(t => types.map(y => ({ t, y })))
  const out = []
  while (out.length < n) {
    const c = weighted(cells, c => 1 + 4 * weakness(state.forms[c.t + c.y]) + slowness(c.t + c.y))
    const v = weighted(pool, v => 1 + 4 * weakness(state.verbs[v.en]))
    const prev = out[out.length - 1]
    if (prev && pool.length > 1 && prev.verb === v) continue
    out.push(form(v, pronoun(), c.t, c.y))
  }
  return out
}
// Дев'ять форм одного дієслова врозсип, займенники майже без повторів.
export function nineForms(verb) {
  const ps = [...shuffle(PRONOUNS), ...shuffle(PRONOUNS)]
  return shuffle(TENSES.flatMap(t => TYPES.map(y => [t, y]))).map(([t, y], i) => form(verb, ps[i], t, y))
}

// ---------- чотири дієслова разом ----------

const meaning = v => v.ukForms?.inf ?? v.en
// По чотири, без двох дієслів з однаковим перекладом (cook і prepare), бо їх за реченням не розрізнити.
export function verbGroups(verbs) {
  const out = Array.from({ length: Math.ceil(verbs.length / 4) }, () => [])
  const fits = (g, v) => !g.some(x => meaning(x) === meaning(v)), open = g => g.length < 4
  for (const v of verbs) {
    const g = out.find(g => open(g) && fits(g, v))
    if (g) { g.push(v); continue }
    // Вільна лише група з таким самим перекладом: міняємось місцями з дієсловом з іншої групи.
    const free = out.find(open), donor = out.find(g => fits(g, v) && g.some(m => fits(free, m)))
    if (!donor) { out.push([v]); continue }
    const m = donor.findLastIndex(m => fits(free, m))
    free.push(donor[m])
    donor[m] = v
  }
  return out.filter(g => g.length)
}
// Українською ці дієслова звучать майже однаково, тому без підказки завдання мало б дві правильні відповіді.
const HINT = { learn: 'засвоїти щось нове', study: 'займатися предметом', teach: 'навчати інших' }
export const hintOf = k => k.group && HINT[k.verb.en] ? `(${HINT[k.verb.en]})` : ''
export const groupName = g => g.map(v => v.en).join(', ')
// 18 речень: кожна форма двічі, дієслова порівну й ніколи те саме двічі поспіль.
export function groupTasks(group) {
  const cells = [0, 1].flatMap(() => shuffle(TENSES.flatMap(t => TYPES.map(y => [t, y]))))
  let round = []
  return cells.map(([t, y]) => {
    if (!round.length) {
      round = shuffle(group)
      if (group.length > 1 && round[0] === groupTasks.last) round.push(round.shift())
    }
    const v = groupTasks.last = round.shift()
    return { ...form(v, pronoun(), t, y), group }
  })
}
// Варіанти стовпця: потрібне дієслово й форма, інші дієслова в тій самій формі, потрібне дієслово в хибній формі.
export function groupChoices(k, y) {
  const { verb: v, p, t, group } = k, P = cap(p)
  const say = (verb, tense) => ({ t: tense, v: verb.en, text: enOf(form(verb, p, tense, y, verb === v ? k.x : undefined)) })
  const near = [...shuffle(group), ...shuffle(LESSONS[v.lesson - 1].verbs), ...shuffle(VERBS)]
  const others = near.filter((x, i) => meaning(x) !== meaning(v) && near.findIndex(z => meaning(z) === meaning(x)) === i).slice(0, 3)
  const tenses = shuffle(TENSES.filter(x => x !== t))
  const plain = v.en !== 'be' && v.en !== 'can', third = isThird(p)
  const mistake = plain && t === 'present' && rnd(2) ? { t, text: y === '+' ? `${P} ${third ? v.en : addS(v.en)}.` : y === '-' ? `${P} ${third ? 'don\'t' : 'doesn\'t'} ${v.en}.` : `${third ? 'Do' : 'Does'} ${p} ${v.en}?` } : say(v, tenses[0])
  const out = []
  for (const o of [say(v, t), say(others[0], t), say(others[1], t), mistake, say(v, tenses[1]), say(v, tenses[0]), say(others[2], t), say(others[0], tenses[0])]) {
    if (out.length < 4 && !out.some(x => same(x.text, o.text))) out.push(o)
  }
  return shuffle(out)
}

export function verbPool(id) {
  if (id === 'irregular') return VERBS.filter(v => !v.regular)
  if (id === 'weak') return weakVerbs(10).map(v => VERB[v])
  if (/^l\d+$/.test(id)) return LESSONS[id.slice(1) - 1]?.verbs ?? VERBS
  return VERBS
}
const worst = (obj, min) => Object.entries(obj).filter(([, b]) => b.length >= min && b.includes('0')).sort((a, b) => errorRate(b[1]) - errorRate(a[1])).map(x => x[0])
export const weakVerbs = n => worst(state.verbs, 2).filter(v => VERB[v]).slice(0, n)
export const weakForms = n => worst(state.forms, 3).filter(f => errorRate(state.forms[f]) >= 0.2).slice(0, n)
export const weakWords = n => Object.entries(state.srs).filter(([k, c]) => WORD[k] && c.e > 0 && c.b < 4).sort((a, b) => b[1].e - a[1].e).slice(0, n).map(([k]) => WORD[k])

// ---------- слова ----------

export const isDue = key => state.srs[key]?.d <= ymd()
const MAX_REVIEW = 40
export const card = (key, isNew = false) => ({ kind: isNew ? 'new' : 'card', key })
// Слова впереміш, без поділу на теми. Минула форма завжди йде після свого дієслова.
export function mixWords(words) {
  const out = shuffle(words.filter(w => !w.base))
  for (const w of shuffle(words.filter(w => w.base))) {
    const at = out.findIndex(x => x.en === w.base && !x.base && x.lesson === w.lesson) + 1
    out.splice(at + rnd(out.length - at + 1), 0, w)
  }
  return out
}
export function wordPlan(maxLesson) {
  const due = WORDS.filter(w => isDue(w.key)).sort((a, b) => state.srs[a.key].d < state.srs[b.key].d ? -1 : 1)
  const fresh = LESSONS.slice(0, maxLesson).flatMap(l => portions(l.id).flat()).filter(w => !state.srs[w.key]).slice(0, newLeft())
  return { due: due.slice(0, MAX_REVIEW), allDue: due.length, fresh }
}
// Чотири способи вчити слова, як на канікулярному сайті.
export const WORD_MODES = { cards: 'Картки', quiz: 'Вікторина', pairs: 'Пари', build: 'Склади слово' }
// Чотири вправи блоку слів. Поступ у кожній свій.
export const GAMES = {
  pics: ['🖼️', 'Картинки', 'Запам\'ятайте слово з малюнком'],
  quiz: ['❓', 'Вікторина', 'Виберіть переклад із чотирьох'],
  pairs: ['🔗', 'Пари', 'З\'єднайте слова з перекладами'],
  build: ['🔤', 'Склади слово', 'Зберіть слово з літер']
}
export const canBuild = w => w.en.replace(/[^a-zé]/gi, '').length <= 14
export const gameWords = (game, words) => game === 'build' ? words.filter(canBuild) : words
export const gameDone = (game, w) => !!state.games[game]?.[w.key]
// Слова уроку порціями приблизно по 7. Порядок перемішаний, але завжди той самий, щоб порції не змінювалися.
// Минула форма йде після свого дієслова.
const portionCache = {}
export function portions(id) {
  if (portionCache[id]) return portionCache[id]
  let seed = id * 7919
  const rand = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 2147483648 * n) }
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a }
  const all = LESSONS[id - 1].topics.flatMap(t => t.words), out = mix(all.filter(w => !w.base))
  for (const w of mix(all.filter(w => w.base))) {
    const at = out.findIndex(x => x.en === w.base && !x.base) + 1
    out.splice(at + rand(out.length - at + 1), 0, w)
  }
  const n = Math.max(1, Math.round(out.length / 7))
  return portionCache[id] = Array.from({ length: n }, (_, i) => out.slice(Math.round(i * out.length / n), Math.round((i + 1) * out.length / n)))
}
export const portionDone = words => Object.keys(GAMES).every(g => gameWords(g, words).every(w => gameDone(g, w)))
export const nextPortion = id => { const i = portions(id).findIndex(p => !portionDone(p)); return i < 0 ? 0 : i }
export function gameQueue(game, words) {
  const one = (w, mode) => ({ ...card(w.key), mode, game })
  if (game === 'pics') return mixWords(words).map(w => ({ ...card(w.key, true), solo: true, game }))
  if (game === 'pairs') return groups(shuffle(words), words.length > 6 && words.length < 9 ? 4 : 6).flatMap(g => g.length < 3 ? g.map(w => one(w, 'quiz')) : [{ kind: 'pairs', keys: g.map(w => w.key), game }])
  return shuffle(words).map(w => one(w, game))
}
// Довгу фразу по літерах не складаємо, пара для одного слова не має сенсу: тоді вікторина.
export function wordMode(w) {
  const m = state.settings.words
  return m === 'cards' ? m : m === 'build' && canBuild(w) ? m : 'quiz'
}
const meanings = s => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;!?]/).map(x => x.trim()).filter(Boolean)
const clash = (a, b) => a.en.toLowerCase() === b.en.toLowerCase() || meanings(a.uk).some(m => meanings(b.uk).includes(m))
// Правильне слово й три інші: спершу з того ж уроку, потім будь-які. Минулі форми лише між собою.
export function wordOptions(w) {
  const out = [w]
  for (const list of [WORDS.filter(x => x.lesson === w.lesson && !x.base === !w.base), WORDS.filter(x => !x.base === !w.base)]) {
    for (const x of shuffle(list)) if (out.length < 4 && !out.some(y => clash(x, y))) out.push(x)
  }
  return shuffle(out)
}
// Групи до 6 слів без однакових значень. Слово, якому немає пари, піде окремо.
function groups(words, max = 6) {
  const out = []
  for (const w of words) {
    const g = out.find(g => g.length < max && !g.some(x => clash(x, w)))
    g ? g.push(w) : out.push([w])
  }
  return out
}
// Нові слова рівномірно розкладаємо між повтореннями.
export function cardQueue(due, fresh) {
  if (state.settings.words === 'pairs') {
    const game = g => g.length < 3 ? g.map(w => card(w.key)) : [{ kind: 'pairs', keys: g.map(w => w.key) }]
    return [...groups(shuffle(due)).flatMap(game), ...groups(fresh).flatMap(g => [...g.map(w => ({ ...card(w.key, true), solo: true })), ...game(g)])]
  }
  const a = shuffle(due).map(w => card(w.key)), b = fresh.map(w => card(w.key, true))
  if (!b.length) return a
  const out = [], step = a.length / b.length
  let taken = 0
  b.forEach((x, i) => { out.push(x); while (taken < Math.round(step * (i + 1))) out.push(a[taken++]) })
  return out
}export function cardSide(key) {
  const d = state.settings.dir
  return d === 'mix' ? (state.srs[key]?.n ?? 0) % 2 ? 'uk' : 'en' : d
}

// ---------- кроки уроку ----------

export function progress(id) {
  const l = LESSONS[id - 1], s = lessonState(id)
  const words = l.topics.flatMap(t => t.words)
  const parts = {
    rules: [l.rules.filter((_, i) => s.r[i]).length, l.rules.length],
    words: [words.filter(w => state.srs[w.key]).length, words.length],
    verbs: [l.verbs.filter(v => s.v[v.en]).length, l.verbs.length],
    practice: [l.practice.filter((_, i) => s.p[i]).length, l.practice.length],
    summary: [s.s ? 1 : 0, 1]
  }
  const used = Object.values(parts).filter(p => p[1])
  const share = used.reduce((a, p) => a + p[0] / p[1], 0) / used.length
  return { ...parts, pct: share === 1 ? 100 : Math.min(99, Math.round(share * 100)) }
}
export const currentLesson = () => LESSONS.find(l => progress(l.id).pct < 100)?.id ?? LESSONS.length

// Порція уроку приблизно на 10 хвилин. Слова йдуть окремою частиною заняття.
// Вправи до правил
export const ruleTitle = key => { const [l, i] = key.split('/'); return LESSONS[l - 1].rules[i].title }
export const drillOf = k => DRILLS[ruleTitle(k.rule)][k.n]
// Спершу речення, яких ще не було. Коли закінчаться, коло починається знову, крім щойно пройдених.
export function drills(key, n = 6) {
  const all = DRILLS[ruleTitle(key)].map((_, i) => i)
  let seen = state.seen[key] ?? []
  if (all.length - seen.length < n) seen = state.seen[key] = seen.slice(-n)
  const fresh = shuffle(all.filter(i => !seen.includes(i))), out = []
  // сусідні номери — той самий шаблон, тому беремо з різних місць
  for (const far of [5, 2, 0]) for (const i of fresh) {
    if (out.length < n && !out.includes(i) && out.every(j => Math.abs(i - j) >= far)) out.push(i)
  }
  return out.map(i => ({ kind: 'drill', rule: key, n: i }))
}

export const dueRules = () => Object.keys(state.rules).filter(k => state.rules[k].d <= ymd()).sort((a, b) => state.rules[a].d < state.rules[b].d ? -1 : 1).slice(0, 5)

const COST = { rule: 3.5, group: 5, sentence: 0.5 }
export function stepOf(id, budget = 10) {
  const l = LESSONS[id - 1], s = lessonState(id), pr = progress(id), out = []
  const add = (list, cost, make) => {
    const got = []
    for (const x of list) { if (budget < cost) break; budget -= cost; got.push(x) }
    if (got.length) out.push(...make(got))
    return got.length === list.length
  }
  const all = add(l.rules.map((_, i) => i).filter(i => !s.r[i]), COST.rule, idx => [{ kind: 'rules', lesson: id, idx }])
    && add(verbGroups(l.verbs).filter(g => g.some(v => !s.v[v.en])), COST.group, gs => gs.map(group => ({ kind: 'group', lesson: id, group })))
    && add(l.practice.map((_, i) => i).filter(i => !s.p[i]), COST.sentence, idx => [{ kind: 'practice', lesson: id, idx }])
  if (all && !out.length && !s.s && pr.words[0] === pr.words[1]) out.push({ kind: 'summary', lesson: id })
  return out
}
export function todayStep() {
  for (let id = currentLesson(); id <= LESSONS.length; id++) {
    const step = stepOf(id)
    if (step.length) return { lesson: id, step }
  }
  return { lesson: LESSONS.length, step: [] }
}
export function summaryQueue(id) {
  const l = LESSONS[id - 1], words = shuffle(l.topics.flatMap(t => t.words).filter(w => state.srs[w.key])).slice(0, 4)
  const forms = makeForms(words.length ? 6 : 8, { pool: l.verbs })
  const sents = shuffle(l.practice.map((_, i) => i)).slice(0, 4).map(i => sentence(id, i))
  return shuffle([...forms, ...sents, ...shuffle(l.rules.map((_, i) => `${id}/${i}`)).slice(0, 4).flatMap(k => drills(k, 1)), ...words.map(w => card(w.key))])
}
export const gap = () => 3 + rnd(3) // через скільки завдань повертається помилка
