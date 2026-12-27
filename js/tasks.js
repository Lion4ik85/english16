// Завдання: з чого складаються, що вважаємо правильним, чому помилка.
// build, buildUk, ukPresent, check, normalize, PRONOUNS, TENSES, TYPES, UK, cap — з english16-trainer.js.
import { LESSONS, VERBS, VERB, WORDS, WORD, BE_OBJECT, esc, pick, rnd, shuffle, weighted } from './core.js'
import { state, ymd, errorRate, newLeft, lessonState, recordForm, recordSentence, acceptSentence } from './store.js'

export const TENSE_UK = { future: 'майбутнє', present: 'теперішнє', past: 'минуле' }
export const TYPE_UK = { '+': 'ствердження', '-': 'заперечення', '?': 'питання' }
export const SIGN = { '+': '+', '-': '−', '?': '?' }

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

// Одна правильна й три схожі відповіді: інший час і типові помилки.
export function options(k) {
  const { verb, p, t, y } = k, right = enOf(k), o = objOf(k), v = verb.en, wrong = []
  const say = (a, b) => cap(y === '?' ? `${a} ${p} ${b}?` : `${p} ${a}${y === '-' ? ' not' : ''} ${b}.`)
  if (v === 'be') {
    const all = t === 'past' ? ['was', 'were', 'did be'] : t === 'present' ? ['am', 'is', 'are', 'do be'] : ['will be', 'will is', 'is be']
    for (const a of all) {
      const [x, z = ''] = a.split(' ')
      wrong.push(say(x, `${z} ${o}`.trim()))
    }
  } else if (v === 'can') {
    wrong.push(say(t === 'past' ? 'can' : 'could', o), say('will can', o), say(t === 'present' ? 'does can' : 'did can', o))
  } else if (y === '+') {
    wrong.push(cap(`${p} ${t === 'present' && isThird(p) ? v : addS(v)}.`), cap(`${p} will ${t === 'future' ? addS(v) : v}.`))
    wrong.push(cap(`${p} ${verb.regular ? 'did ' + verb.past : v.replace(/e$/, '') + 'ed'}.`))
  } else {
    wrong.push(say(isThird(p) ? 'do' : 'does', v), say('did', verb.past), say(t === 'present' && isThird(p) ? 'does' : 'will', addS(v)))
  }
  for (const t2 of shuffle(TENSES)) if (t2 !== t) wrong.push(enOf({ ...k, t: t2 }))
  const out = [right]
  for (const w of shuffle(wrong)) if (out.length < 4 && !out.some(x => normalize(x) === normalize(w))) out.push(w)
  return shuffle(out)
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
export const answersOf = k => k.kind === 'form' ? [enOf(k)] : sentData(k).en
export const isRight = (k, text) => [...answersOf(k), ...(k.kind === 'sentence' ? state.accept[`${k.lesson}/${k.i}`] ?? [] : [])].some(a => same(text, a))
export const record = (k, ok) => k.kind === 'form' ? recordForm(k.verb.en, k.t, k.y, ok, k.again) : recordSentence(k.lesson, k.i, ok, k.again)
export const accept = (k, text) => acceptSentence(k.lesson, k.i, text, k.again)

// Великий знак одразу каже, що писати: ? питання, + ствердження, − заперечення.
export const signHtml = (k, tone = '') => `<span class="sign ${tone}" role="img" aria-label="${TYPE_UK[k.y]}">${SIGN[k.y]}</span>`
export const askFor = k => k.kind === 'sentence' ? 'Переклад англійською' : `Напишіть ${TYPE_UK[k.y]}`
export function promptHtml(k) {
  if (k.kind === 'sentence') return `<p class="ask-top">Перекладіть</p><p class="ask">${esc(sentData(k).uk)}</p>`
  return `<div class="ask-form">${signHtml(k, k.t)}<div><p class="ask-top"><b class="${k.t}">${TENSE_UK[k.t]}</b>, ${TYPE_UK[k.y]}</p>
    <p class="ask scheme"><span>${k.p}</span> <i>·</i> <span>${esc(verbLabel(k))}</span></p></div></div>`
}
// ---------- добір завдань ----------

const weakness = bits => errorRate(bits?.slice(-12)) ?? 0.3
export const pronoun = () => weighted(PRONOUNS, p => p === 'it' ? 0.5 : 1)

export function makeForms(n, { pool, tenses = TENSES, types = TYPES }) {
  const cells = tenses.flatMap(t => types.map(y => ({ t, y })))
  const out = []
  while (out.length < n) {
    const c = weighted(cells, c => 1 + 4 * weakness(state.forms[c.t + c.y]))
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
export function wordPlan(maxLesson) {
  const due = WORDS.filter(w => isDue(w.key)).sort((a, b) => state.srs[a.key].d < state.srs[b.key].d ? -1 : 1)
  const fresh = WORDS.filter(w => w.lesson <= maxLesson && !state.srs[w.key]).slice(0, newLeft())
  return { due: due.slice(0, MAX_REVIEW), allDue: due.length, fresh }
}
// Нові слова рівномірно розкладаємо між повтореннями.
export function cardQueue(due, fresh) {
  const a = shuffle(due).map(w => card(w.key)), b = fresh.map(w => card(w.key, true))
  if (!b.length) return a
  const out = [], step = a.length / b.length
  let taken = 0
  b.forEach((x, i) => { out.push(x); while (taken < Math.round(step * (i + 1))) out.push(a[taken++]) })
  return out
}
export function cardSide(key) {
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
const COST = { rule: 1, verb: 2.5, sentence: 0.5 }
export function stepOf(id, budget = 10) {
  const l = LESSONS[id - 1], s = lessonState(id), pr = progress(id), out = []
  const add = (list, cost, make) => {
    const got = []
    for (const x of list) { if (budget < cost) break; budget -= cost; got.push(x) }
    if (got.length) out.push(...make(got))
    return got.length === list.length
  }
  const all = add(l.rules.map((_, i) => i).filter(i => !s.r[i]), COST.rule, idx => [{ kind: 'rules', lesson: id, idx }])
    && add(l.verbs.filter(v => !s.v[v.en]), COST.verb, vs => vs.map(v => ({ kind: 'verb', lesson: id, verb: v })))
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
  return shuffle([...forms, ...sents, ...words.map(w => card(w.key))])
}
export const gap = () => 3 + rnd(3) // через скільки завдань повертається помилка
