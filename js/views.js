// Сторінки сайту.
import { $, $$, ipaHtml, picHtml, verbKey, onLeave, LESSONS, WORDS, VERBS, WORD, VERB, esc, num, plural, toast, say, speaker, pastSound, shuffle, pick, voice } from './core.js'
import {
  state, save, median, secs, GOAL_MS, day, streak, counted, ymd, addDays, toDate, errorRate, newLeft, lessonState,
  INTERVALS, exportText, parseImport, replaceState
} from './store.js'
import {
  TENSE_UK, TYPE_UK, SIGN, COLS, form, enOf, ukOf, soundOf, sentence, makeForms, verbGroups, groupName, verbPool, weakVerbs, weakForms, weakWords,
  isDue, wordPlan, cardQueue, WORD_MODES, GAMES, gameWords, gameDone, gameQueue, portions, portionDone, nextPortion, progress, currentLesson, stepOf, todayStep, summaryQueue
} from './tasks.js'
import { mini, forRule } from './mini.js'
import { drills, dueRules } from './tasks.js'
import { run, sheet, rules, result, ruleHtml } from './session.js'

const app = $('#app')
const go = path => { location.hash = '#/' + path }
const cap1 = s => s[0].toUpperCase() + s.slice(1)
const WORD_F = ['слово', 'слова', 'слів'], RULE_F = ['правило', 'правила', 'правил'], VERB_F = ['дієслово', 'дієслова', 'дієслів'],
  SENT_F = ['речення', 'речення', 'речень'], DAY_F = ['день', 'дні', 'днів']
const opt = (v, text, cur) => `<option value="${esc(v)}"${String(v) === String(cur) ? ' selected' : ''}>${esc(text)}</option>`
const bar = pct => `<span class="bar"><i style="width:${pct}%"></i></span>`
const pctOk = bits => Math.round((1 - errorRate(bits)) * 100)

// Розташування як у підручнику: рядок — час, стовпець — питання, ствердження, заперечення.

// Дев'ять готових речень для одного займенника.
function grid(verb, p, { uk = true, acc = false } = {}) {
  let x
  return `<div class="grid" role="group" aria-label="Дев'ять форм: ${esc(verb.en)}"><span class="head"></span>${COLS.map(y => `<span class="head" aria-label="${TYPE_UK[y]}">${SIGN[y]}</span>`).join('')}${TENSES.map(t =>
    `<h3 class="${t}"><span>${cap1(TENSE_UK[t])}</span></h3>` + COLS.map(y => {
      const k = form(verb, p, t, y, x)
      x = k.x ?? x
      const bits = acc && state.forms[t + y]
      return `<button type="button" class="${t}" data-say="${esc(soundOf(k))}"><b>${esc(enOf(k))}</b>${uk ? `<span lang="uk">${esc(ukOf(k))}</span>` : ''}${acc ? `<em>${bits ? pctOk(bits) + '%' + (state.times[t + y] ? ', ' + secs(median(state.times[t + y])) : '') : 'ще не було'}</em>` : ''}</button>`
    }).join('')).join('')}</div>`
}

// Повна схема з усіма займенниками. Без verb показує формулу, з verb — приклад, де займенник озвучує речення.
const MANY = ['I', 'you', 'we', 'they'], ONE = ['he', 'she', 'it']
function schema(verb) {
  const base = verb ? esc(verb.en) : 'дієслово'
  const ending = (full, tail) => !verb ? `${base} <i>+ ${tail}</i>` : full.startsWith(verb.en) ? `${base}<i>${esc(full.slice(verb.en.length))}</i>` : `<i>${esc(full)}</i>`
  const who = (list, t, y) => `<td class="who"><ul>${list.map(p => {
    const text = y === '?' ? p : cap1(p)
    return `<li>${verb ? `<button type="button" data-say="${esc(soundOf(form(verb, p, t, y)))}" aria-label="${esc(enOf(form(verb, p, t, y)))}">${text}</button>` : text}</li>`
  }).join('')}</ul></td>`
  const steps = words => `<td class="steps">${words.map(w => `<span>${w}</span>`).join(' ')}</td>`
  const row = (t, list, { label = '', aux, plus, not, span = 1, first = true }) => `<tr>${label}<td class="aux">${cap1(aux)}</td>${who(list, t, '?')}${first ? `<td${span > 1 ? ` rowspan="${span}"` : ''}>${base}</td>` : ''}${who(list, t, '+')}<td>${plus}</td>${who(list, t, '-')}${steps([...not, base])}</tr>`
  const label = (t, span) => `<th scope="rowgroup" rowspan="${span}"><span>${cap1(TENSE_UK[t])}</span></th>`
  const all = [...MANY, ...ONE]
  return `<table class="schema"><thead><tr><td></td>${[['?', 3], ['+', 2], ['-', 2]].map(([y, n]) => `<th scope="colgroup" colspan="${n}" aria-label="${TYPE_UK[y]}">${SIGN[y]}</th>`).join('')}</tr></thead>
    <tbody class="future">${row('future', all, { label: label('future', 1), aux: 'will', plus: `will ${base}`, not: ['will', 'not'] })}</tbody>
    <tbody class="present">${row('present', MANY, { label: label('present', 2), aux: 'do', plus: base, not: ['don\'t'], span: 2 })}${row('present', ONE, { aux: 'does', plus: ending(verb ? addS(verb.en) : '', '-s'), not: ['doesn\'t'], first: false })}</tbody>
    <tbody class="past">${row('past', all, { label: label('past', 1), aux: 'did', plus: ending(verb?.past ?? '', '-ed'), not: ['didn\'t'] })}</tbody></table>`
}
const pronouns = cur => `<div class="seg" role="group" aria-label="Займенник">${PRONOUNS.map(p => `<button type="button" data-p="${p}" aria-pressed="${p === cur}">${p}</button>`).join('')}</div>`
const verbSelect = cur => LESSONS.map(l => `<optgroup label="Урок ${l.id}">${l.verbs.map(v => opt(v.en, `${v.en}: ${v.uk}`, cur)).join('')}</optgroup>`).join('')
const lessonOptions = (cur, prefix = '') => LESSONS.map(l => opt(prefix + l.id, `Урок ${l.id}. ${l.title}`, cur)).join('')
const dots = c => `<span class="dots" role="img" aria-label="${c ? `коробка ${c.b} з 5` : 'ще не вчили'}">${[1, 2, 3, 4, 5].map(i => `<i class="${c && c.b >= i ? 'on' : ''}"></i>`).join('')}</span>`
// Стан слова словами: ✓ пройдено, а поруч — коли воно повернеться.
function wordState(w) {
  const c = state.srs[w.key]
  if (!c) return '<small class="st">нове</small>'
  const days = Math.round((toDate(c.d) - toDate(ymd())) / 864e5)
  if (days <= 0) return '<small class="st now">повторити</small>'
  return `<small class="st ok">✓ ${days === 1 ? 'завтра' : 'за ' + num(days, ...DAY_F)}</small>`
}
const wordRow = w => `<li>${speaker(w.en)}<span><b>${esc(w.en)}</b> ${ipaHtml(w)}</span><span class="tr">${picHtml(w)} ${esc(w.uk)}</span><span class="mark">${dots(state.srs[w.key])}${wordState(w)}</span></li>`

// ---------- Сьогодні ----------

function stepText({ step }) {
  const n = k => step.filter(s => s.kind === k)
  const out = []
  if (n('rules').length) out.push(num(n('rules')[0].idx.length, ...RULE_F))
  if (n('group').length) out.push(n('group').map(s => groupName(s.group)).join(', '))
  if (n('practice').length) out.push(num(n('practice')[0].idx.length, ...SENT_F) + ' на переклад')
  if (n('summary').length) out.push('підсумкова перевірка')
  return out.join('; ')
}

export function today() {
  const d = day(), st = todayStep(), words = wordPlan(st.lesson), s = streak()
  // be і can мають власну схему, тому прикладом тут не бувають
  const verbs = LESSONS[st.lesson - 1].verbs.filter(v => v.en !== 'be' && v.en !== 'can'), date = new Date()
  const sample = verbs[Math.floor(date.getTime() / 864e5) % verbs.length], byExample = state.settings.schema === 'example'
  const parts = [
    ['Схема', d.part === 0 && d.sec ? `лишилося ${Math.ceil((300 - d.sec) / 60)} хв` : '5 хвилин дев\'яти форм'],
    ['Слова й правила', [dueRules().length && num(dueRules().length, ...RULE_F) + ' повторити', words.due.length && num(words.due.length, ...WORD_F) + ' повторити', words.fresh.length && num(words.fresh.length, 'нове', 'нові', 'нових')].filter(Boolean).join(', ') || 'на сьогодні все'],
    [`Урок ${st.lesson}. ${LESSONS[st.lesson - 1].title}`, stepText(st) || 'усі уроки пройдено']
  ]
  const started = !d.done && (d.part > 0 || d.sec > 0)
  app.innerHTML = `<div class="hero"><section>
      <p class="date">${cap1(date.toLocaleDateString('uk', { weekday: 'long', day: 'numeric', month: 'long' }))}</p>
      <h1>${d.done ? 'На сьогодні все' : started ? 'Продовжимо' : 'Сьогодні'}</h1>
      <p>${s ? `Серія: ${num(s, ...DAY_F)}${s > 1 ? ' поспіль' : ''}.` : 'Серія днів почнеться сьогодні.'} ${d.a ? `Відповідей сьогодні: ${d.a}.` : ''}</p>
      <div class="btns"><button type="button" class="main" id="start">${d.done ? 'Позайматися ще' : started ? 'Продовжити' : 'Почати'}</button><a class="btn" href="#/lessons">Усі уроки</a></div>
    </section><section class="scheme-box"><div class="sec"><h2>Схема дієслова</h2><div class="seg" role="group" aria-label="Що показувати в таблиці">${[['formula', 'Формула'], ['example', `Приклад: ${esc(sample.en)}`]].map(([k, t]) => `<button type="button" data-schema="${k}" aria-pressed="${(k === 'example') === byExample}">${t}</button>`).join('')}</div></div>
      <div class="scroll">${schema(byExample ? sample : null)}</div></section></div>
    <ol class="plan">${parts.map(([a, b], i) => `<li class="${d.done || d.part > i ? 'done' : ''}"><b>${esc(a)}</b><span>${d.done || d.part > i ? 'зроблено' : esc(b)}</span></li>`).join('')}</ol>
    <section class="band"><h2>Програма курсу</h2><ol>${LESSONS.slice(Math.min(st.lesson - 1, LESSONS.length - 4)).slice(0, 4).map(l => `<li><a href="#/lesson/${l.id}"><b>Урок ${l.id}</b><span><strong>${esc(l.title)}</strong><small>${esc(l.rules.map(r => r.title).join(', '))}</small></span></a></li>`).join('')}</ol></section>`
  $('.scheme-box .seg').onclick = e => { const k = e.target.dataset.schema; if (k) { state.settings.schema = k; save(); today() } }
  $('#start').onclick = () => { if (d.done) { d.part = 0; d.sec = 0; save() } go('today/go') }
}

// Заняття з трьох частин. Поступ лежить у day(), тому його можна перервати й продовжити.
export function todayGo() {
  const d = day(), exit = () => go('today')
  const nextPart = () => { d.part++; save(); part() }
  const between = (title, stats, next) => result({ title, stats, buttons: [{ text: next, go: part }, { text: 'Перерва', go: exit }] })
  function part() {
    if (d.part === 0) {
      // Схему тренуємо на дієсловах, які вже вчили як слова.
      const { lesson } = todayStep(), all = LESSONS.slice(0, lesson).flatMap(l => l.verbs), known = all.filter(v => state.srs[verbKey(v)])
      return run({
        make: n => makeForms(n, { pool: known.length > 3 ? known : all }),
        seconds: 300, spent: d.sec, exit, skip: { text: 'До слів', go: nextPart },
        onTick(sec) { if (Math.floor(sec / 5) !== Math.floor(d.sec / 5)) { d.sec = sec; save() } else d.sec = sec },
        onDone(stats) { d.part = 1; save(); between('Схему зроблено', stats, 'Далі: слова') }
      })
    }
    if (d.part === 1) {
      const w = wordPlan(todayStep().lesson), queue = [...shuffle(dueRules().flatMap(k => drills(k, 3))), ...cardQueue(w.due, w.fresh)]
      if (!queue.length) return nextPart()
      return run({ queue, exit, skip: { text: 'До уроку', go: nextPart }, onDone(stats) { d.part = 2; save(); between('Слова зроблено', stats, 'Далі: урок') } })
    }
    const { lesson, step } = todayStep()
    runSteps(step, exit, () => {
      d.done = true
      save()
      const pr = progress(lesson), rate = d.a ? Math.round(d.ok / d.a * 100) : 0
      result({
        title: 'Заняття зроблено',
        text: `${num(d.a, 'відповідь', 'відповіді', 'відповідей')} за день, правильних ${rate}%. Урок ${lesson} пройдено на ${pr.pct}%. Серія: ${num(streak(), ...DAY_F)}.`,
        buttons: [{ text: 'Готово', go: exit }, { text: `До уроку ${lesson}`, go: () => go('lesson/' + lesson) }]
      })
    })
  }
  part()
}

// Кроки уроку один за одним.
function runSteps(steps, exit, done) {
  const [s, ...rest] = steps
  if (!s) return done()
  const onDone = () => runSteps(rest, exit, done)
  if (s.kind === 'rules') {
    // правило, одразу вправа на нього, потім наступне
    const [i, ...more] = s.idx
    rules({ lesson: s.lesson, idx: [i], exit, onDone: () => run({ queue: drills(`${s.lesson}/${i}`), exit, onDone: () => runSteps([...more.length ? [{ ...s, idx: more }] : [], ...rest], exit, done) }) })
  }
  else if (s.kind === 'group') sheet({ group: s.group, exit, onDone })
  else if (s.kind === 'practice') run({ queue: s.idx.map(i => sentence(s.lesson, i)), exit, onDone })
  else run({
    queue: summaryQueue(s.lesson), exit,
    onDone(stats) {
      lessonState(s.lesson).s = { ok: stats.ok, total: stats.first, d: ymd() }
      save()
      onDone()
    }
  })
}

// ---------- Уроки ----------

export function lessons() {
  const cur = currentLesson()
  app.innerHTML = `<div class="wrap"><h1>Уроки</h1><p>Усі відкриті. «Сьогодні» веде по черзі, але можна зайти в будь-який.</p>
    <ol class="lessons">${LESSONS.map(l => {
      const p = progress(l.id)
      return `<li><a href="#/lesson/${l.id}"${l.id === cur ? ' aria-current="step"' : ''}><span class="n">${l.id}</span><span><b>${esc(l.title)}</b>
        <small>${[num(l.rules.length, ...RULE_F), p.words[1] && num(p.words[1], ...WORD_F), num(l.verbs.length, ...VERB_F)].filter(Boolean).join(', ')}</small>${bar(p.pct)}</span><span class="pct">${p.pct}%</span></a></li>`
    }).join('')}</ol></div>`
}

export function lesson(id) {
  const l = LESSONS[id - 1]
  if (!l) return go('lessons')
  const s = lessonState(id), p = progress(id), next = stepOf(id), of = a => `${a[0]} з ${a[1]}`
  const secs = [['rules', 'Правила'], ['words', 'Слова'], ['verbs', 'Дієслова'], ['practice', 'Речення'], ['summary', 'Підсумок']].filter(x => p[x[0]][1])
  app.innerHTML = `<div class="wrap lesson">
    <p class="date"><a href="#/lessons">Уроки</a>, ${id} з ${LESSONS.length}</p><h1>${esc(l.title)}</h1>
    <div class="lead">${bar(p.pct)}<span class="pct">${p.pct}%</span>${next.length ? '<button type="button" class="main" data-go="next">Продовжити урок</button>' : ''}</div>
    <div class="chips">${secs.map(([k, t]) => `<button type="button" data-to="${k}">${t} <small>${of(p[k])}</small></button>`).join('')}</div>

    <div class="fix" id="l-table">${mini({})}</div>
    <section id="s-rules"><div class="sec"><h2>Правила</h2><div class="row"><button type="button" class="link" id="tr" aria-pressed="false">Сховати переклад</button><button type="button" data-go="rules">Усі впереміш</button></div></div>
      <div class="rules">${l.rules.map((r, i) => `<article>${ruleHtml(r)}<div class="btns"><button type="button" class="${state.rules[`${id}/${i}`] ? '' : 'main'}" data-go="rule/${i}">${state.rules[`${id}/${i}`] ? 'Вправа ще раз' : 'Вправа'}</button>${s.r[i] ? '<span class="passed">✓ пройдено</span>' : ''}</div></article>`).join('')}</div></section>
    ${l.topics.length ? `<section id="s-words"><h2>Слова</h2><p>Малими порціями: картинки, потім три вправи на ці самі слова, потім наступна порція.</p>
      <div id="ports">${portionsHtml(id, `lesson/${id}/game`)}</div>
      <details class="wlist"><summary>Список слів (${p.words[1]})</summary><ul class="words">${l.topics.flatMap(t => t.words).map(wordRow).join('')}</ul></details></section>` : ''}
    <section id="s-verbs"><h2>Дієслова</h2><p>По чотири разом. За українським реченням згадайте, яке дієслово потрібне й у якій формі.</p>
      ${verbGroups(l.verbs).map((g, i) => `<div class="sec group"><h3>${esc(groupName(g))}</h3><button type="button" class="${g.every(v => s.v[v.en]) ? '' : 'main'}" data-go="group/${i}">${g.every(v => s.v[v.en]) ? 'Ще раз' : 'Тренувати'}</button></div>
      <ul class="verbs">${g.map(v => `<li class="${s.v[v.en] ? 'done' : ''}">${speaker(v.en)}<span><b><a href="#/verbs/${v.en}">${esc(v.en)}</a></b> <span class="ipa">/${esc(v.ipa)}/</span><span class="tr">${esc(v.uk)}</span></span></li>`).join('')}</ul>`).join('')}</section>
    <section id="s-practice"><h2>Переклад речень</h2><p>Перекладено ${of(p.practice)}. ${p.practice[0] === p.practice[1] ? 'Можна пройти всі ще раз.' : 'Скорочення приймаються, а якщо ваш варіант теж правильний, його можна зарахувати.'}</p>
      <button type="button" data-go="practice">${p.practice[0] === p.practice[1] ? 'Пройти ще раз' : 'Перекладати'}</button></section>
    <section id="s-summary"><h2>Підсумок</h2><p>${s.s ? `Останній результат: ${s.s.ok} з ${s.s.total} з першого разу, ${toDate(s.s.d).toLocaleDateString('uk')}.` : 'Форми, слова й речення уроку впереміш.'}</p>
      <button type="button" data-go="summary">${s.s ? 'Перевірити ще раз' : 'Перевірити себе'}</button></section></div>`

  // Таблиця весь час на екрані й показує місце правила, яке зараз читають.
  const cards = $$('.rules article'), table = $('#l-table')
  let shown = null
  const follow = () => {
    const top = table.getBoundingClientRect().bottom + 50
    const i = cards.findIndex(c => c.getBoundingClientRect().bottom > top)
    const now = i >= 0 && cards[i].getBoundingClientRect().top < innerHeight * .7 ? i : -1
    // біля слів таблиця не потрібна
    const ws = $('#s-words')?.getBoundingClientRect()
    table.classList.toggle('away', !!ws && ws.top < top && ws.bottom > top)
    if (now === shown) return
    shown = now
    cards.forEach((c, n) => c.classList.toggle('cur', n === now))
    table.innerHTML = mini(now < 0 ? {} : forRule(l.rules[now].title))
  }
  addEventListener('scroll', follow, { passive: true })
  onLeave(() => removeEventListener('scroll', follow))
  follow()

  app.firstChild.onclick = e => {
    const b = e.target.closest('button')
    if (b?.dataset.port) { openPortion[id] = Number(b.dataset.port); $('#ports').innerHTML = portionsHtml(id, `lesson/${id}/game`) }
    if (b?.dataset.game) go(b.dataset.game)
    if (b?.dataset.go) go(`lesson/${id}/${b.dataset.go}`)
    if (b?.dataset.to) $('#s-' + b.dataset.to).scrollIntoView({ block: 'start' })
    if (b?.id === 'tr') {
      const hide = $('.rules').classList.toggle('hide-tr')
      b.setAttribute('aria-pressed', hide)
      b.textContent = hide ? 'Показати переклад' : 'Сховати переклад'
    }
  }
}

export function lessonGo(id, what, arg) {
  const l = LESSONS[id - 1], exit = () => go('lesson/' + id)
  if (!l) return go('lessons')
  const end = (title, again) => stats => result({ title, stats, buttons: [{ text: 'До уроку', go: exit }, ...again ? [{ text: 'Ще раз', go: again }] : []] })
  if (what === 'next') return runSteps(stepOf(id), exit, () => result({ title: 'Крок зроблено', text: `Урок пройдено на ${progress(id).pct}%.`, buttons: [{ text: 'До уроку', go: exit }] }))
  if (what === 'rule' && l.rules[arg]) return run({ queue: drills(`${id}/${arg}`), exit, onDone: end(l.rules[arg].title, () => lessonGo(id, 'rule', arg)) })
  if (what === 'rules') return run({ queue: shuffle(l.rules.flatMap((_, i) => drills(`${id}/${i}`, 3))), exit, onDone: end('Правила уроку', () => lessonGo(id, 'rules')) })
  if (what === 'game') return playPortion(id, arg, exit, `lesson/${id}/game`)
  if (what === 'group' && verbGroups(l.verbs)[arg]) return groupSheet(verbGroups(l.verbs), Number(arg), exit)
  if (what === 'verb' && VERB[arg]) return verbSheet(VERB[arg], exit, l.verbs)
  if (what === 'practice') {
    const all = l.practice.map((_, i) => i), left = all.filter(i => !lessonState(id).p[i])
    return run({ queue: (left.length ? left : shuffle(all)).map(i => sentence(id, i)), exit, onDone: end('Речення перекладено', () => lessonGo(id, 'practice')) })
  }
  if (what === 'summary') return runSteps([{ kind: 'summary', lesson: id }], exit, () => {
    const r = lessonState(id).s
    result({ title: `Урок ${id}: ${r.ok} з ${r.total}`, text: r.ok >= r.total * 0.8 ? 'Схема й слова тримаються. Можна йти далі.' : 'Помилки повернуться в повтореннях. За день-два спробуйте ще раз.', buttons: [{ text: 'До уроку', go: exit }, { text: 'Ще раз', go: () => lessonGo(id, 'summary') }] })
  })
  exit()
}

function groupSheet(groups, i, exit) {
  sheet({
    group: groups[i], exit,
    onDone(stats) {
      const next = i + 1 < groups.length
      result({ title: groupName(groups[i]), stats, buttons: [...next ? [{ text: 'Наступні дієслова', go: () => groupSheet(groups, i + 1, exit) }] : [], { text: 'Ще раз', go: () => groupSheet(groups, i, exit) }, { text: 'Готово', go: exit }] })
    }
  })
}

function verbSheet(verb, exit, list) {
  const again = v => () => verbSheet(v, exit, list)
  sheet({
    verb, exit,
    onDone(stats) {
      const next = list[(list.indexOf(verb) + 1) % list.length]
      result({ title: verb.en, stats, buttons: [...next !== verb ? [{ text: `Далі: ${next.en}`, go: again(next) }] : [], { text: 'Ще раз', go: again(verb) }, { text: 'Готово', go: exit }] })
    }
  })
}

// Блок із чотирьох вправ на одні й ті самі слова. path — адреса, до якої додається назва вправи.
// Порції уроку: вибір порції, її слова й чотири вправи на них.
const openPortion = {} // яку порцію людина відкрила сама
function portionsHtml(id, path) {
  const all = portions(id), i = openPortion[id] ?? nextPortion(id), words = all[i], done = portionDone(words)
  return `<div class="ports" role="group" aria-label="Порції слів">${all.map((p, n) => `<button type="button" data-port="${n}" aria-pressed="${n === i}" aria-label="Порція ${n + 1}${portionDone(p) ? ', пройдено' : ''}">${n + 1}${portionDone(p) ? ' ✓' : ''}</button>`).join('')}</div>
    <p class="port-words"><b>Порція ${i + 1} з ${all.length}${done ? ', пройдено' : ''}:</b> ${words.map(w => esc(w.en)).join(', ')}</p>
    ${done ? '' : `<button type="button" class="main port-go" data-game="${path}/${firstGame(words)}-${i}">${words.some(w => state.srs[w.key]) ? 'Продовжити порцію' : 'Почати порцію'}</button>`}
    ${gamesHtml(words, path, '-' + i)}`
}
const firstGame = words => Object.keys(GAMES).find(g => gameWords(g, words).some(w => !gameDone(g, w))) ?? 'pics'
// arg — «quiz-2»: вправа й номер порції. Після четвертої вправи йдемо до наступної порції.
function playPortion(id, arg, exit, path) {
  const [game, n] = String(arg).split('-'), i = Number(n) || 0, all = portions(id)
  if (!all[i]) return exit()
  openPortion[id] = i
  playGame(game, all[i], () => { if (portionDone(all[i])) delete openPortion[id]; exit() }, g => go(`${path}/${g}-${i}`), () => {
    if (!portionDone(all[i])) return null
    const next = all.findIndex((p, k) => k > i && !portionDone(p)), to = next < 0 ? all.findIndex(p => !portionDone(p)) : next
    return to < 0 ? null : { text: `Далі: порція ${to + 1}`, go: () => go(`${path}/${firstGame(all[to])}-${to}`) }
  }, true) // порція мала, тому щоразу йде вся, навіть якщо частина слів уже знайома
}
function gamesHtml(words, path, tail = '') {
  return `<div class="games">${Object.entries(GAMES).map(([k, [icon, title, text]]) => {
    const list = gameWords(k, words), n = list.filter(w => gameDone(k, w)).length, all = list.length > 0 && n === list.length
    return `<button type="button" data-game="${path}/${k}${tail}" class="${all ? 'done' : ''}"${list.length ? '' : ' disabled'}><span class="pic" aria-hidden="true">${icon}</span><b>${title}</b><span class="tr">${text}</span>
      ${bar(list.length ? n / list.length * 100 : 0)}<small>${all ? '✓ пройдено, ще раз' : `${n} з ${list.length}`}</small></button>`
  }).join('')}</div>`
}
// Спершу слова, яких у цій вправі ще не було. Коли пройдено всі — усе коло знову.
function playGame(game, words, exit, open, after = () => null, whole = false) {
  const list = GAMES[game] ? gameWords(game, words) : []
  if (!list.length) return exit()
  const left = list.filter(w => !gameDone(game, w))
  run({
    queue: gameQueue(game, left.length && !whole ? left : list), exit,
    onDone(stats) {
      // наступна вправа, де ще є непройдені слова, а коли пройдено всі — наступна порція
      const names = Object.keys(GAMES), at = names.indexOf(game), onward = after()
      const next = onward ? null : [...names.slice(at + 1), ...names.slice(0, at)].find(g => gameWords(g, words).some(w => !gameDone(g, w)))
      result({
        title: GAMES[game][1], text: `Пройдено слів: ${list.filter(w => gameDone(game, w)).length} з ${list.length}.`, stats,
        buttons: [...onward ? [onward] : next ? [{ text: `Далі: ${GAMES[next][1]}`, go: () => open(next) }] : [], { text: 'Готово', go: exit }, { text: 'Ще раз', go: () => playGame(game, words, exit, open, after, whole) }]
      })
    }
  })
}

// ---------- Тренажер ----------

const MODES = [['scheme', 'Схема'], ['translate', 'Чотири дієслова'], ['table', 'Таблиця'], ['speed', 'На швидкість']]
const HINT = {
  scheme: 'Знак каже, що написати: ? питання, + ствердження, − заперечення. Колір знака означає час.',
  translate: 'Українські речення з чотирма дієсловами впереміш. Згадайте дієслово й виберіть форму.',
  table: 'Усі дев\'ять форм разом. Натисніть на форму, щоб її почути.',
  speed: 'Щоб відповідати не задумуючись. 60 секунд. Правильна відповідь одразу дає наступне завдання.'
}

export function trainer() {
  const c = state.trainer
  if (!VERB[c.verb]) c.verb = 'come'
  const redraw = () => { save(); trainer() }
  const pool = `<label for="t-verbs">Дієслова</label><select id="t-verbs">${opt('all', 'Усі', c.verbs)}${opt('irregular', 'Лише неправильні', c.verbs)}${weakVerbs(1).length ? opt('weak', 'Слабкі місця', c.verbs) : ''}${lessonOptions(c.verbs, 'l')}</select>`
  const chips = (name, list, label) => list.map(x => `<button type="button" class="chip ${name === 'tenses' ? x : ''}" data-${name}="${x}" aria-pressed="${c[name].includes(x)}">${label(x)}</button>`).join('')
  const input = `<span class="lab">Відповідь</span><div class="seg">${[['pick', 'Вибирати'], ['type', 'Вводити']].map(([k, t]) => `<button type="button" data-answer="${k}" aria-pressed="${state.settings.answer === k}">${t}</button>`).join('')}</div>`
  const cells = `<span class="lab">Часи</span><div class="row">${chips('tenses', TENSES, x => cap1(TENSE_UK[x]))}</div>
    <span class="lab">Речення</span><div class="row">${chips('types', COLS, x => `${SIGN[x]} ${TYPE_UK[x]}`)}</div>`
  const start = '<div class="btns"><button type="button" class="main" id="t-go">Почати</button></div>'
  const best = state.best[state.settings.answer]
  const body = {
    scheme: () => `<div class="set">${pool}${cells}<label for="t-count">Завдань</label><select id="t-count">${[10, 20, 40, 60].map(n => opt(n, n, c.count)).join('')}</select>${input}</div>${start}`,
    speed: () => `<p class="record">Рекорд: <b>${Number(best) || 0}</b> ${plural(Number(best) || 0, 'правильна відповідь', 'правильні відповіді', 'правильних відповідей')} за хвилину</p><div class="set">${pool}${cells}${input}</div>${start}`,
    translate: () => `<div class="set"><label for="t-group">Дієслова</label><select id="t-group">${opt('random', 'Випадкові чотири', c.group)}${LESSONS.map(l => `<optgroup label="Урок ${l.id}">${verbGroups(l.verbs).map((g, i) => opt(`${l.id}-${i}`, groupName(g), c.group)).join('')}</optgroup>`).join('')}</select>${input}</div>${start}`,
    table: () => `<div class="set"><label for="t-verb">Дієслово</label><div class="row"><select id="t-verb">${verbSelect(c.verb)}</select><button type="button" id="t-rnd">Випадкове</button></div><span class="lab">Займенник</span>${pronouns(c.pronoun)}</div>`
  }[c.mode]()
  app.innerHTML = `<div class="wrap trainer"><h1>Тренажер схеми</h1>
    <div class="tabs" role="group" aria-label="Режим">${MODES.map(([k, t]) => `<button type="button" data-mode="${k}" aria-pressed="${k === c.mode}">${t}</button>`).join('')}</div>
    <p>${HINT[c.mode]}</p>${body}</div>${c.mode === 'table' ? grid(VERB[c.verb], c.pronoun) : ''}`

  const wrap = $('.trainer')
  wrap.onclick = e => {
    const b = e.target.closest('button'), x = b?.dataset
    if (!b) return
    if (x.mode) { c.mode = x.mode; redraw() }
    if (x.answer) { state.settings.answer = x.answer; redraw() }
    if (x.p) { c.pronoun = x.p; redraw() }
    for (const name of ['tenses', 'types']) if (x[name]) {
      const on = c[name].includes(x[name])
      if (on && c[name].length === 1) return toast('Потрібен хоча б один варіант')
      const all = name === 'tenses' ? TENSES : TYPES
      c[name] = all.filter(k => k === x[name] ? !on : c[name].includes(k))
      redraw()
    }
    if (b.id === 't-rnd') { c.verb = pick(VERBS).en; redraw() }
    if (b.id === 't-go') go(c.mode === 'translate' ? `trainer/group/${c.group}` : `trainer/${c.mode}`)
  }
  wrap.onchange = e => {
    if (e.target.id === 't-verbs') c.verbs = e.target.value
    if (e.target.id === 't-group') c.group = e.target.value
    if (e.target.id === 't-verb') c.verb = e.target.value
    if (e.target.id === 't-count') c.count = Number(e.target.value)
    redraw()
  }
}

export function trainerGo(what, arg) {
  const c = state.trainer, exit = () => go('trainer')
  let pool = verbPool(c.verbs)
  if (!pool.length) pool = VERBS
  const conf = { pool, tenses: c.tenses, types: c.types }
  if (what === 'group') {
    const [l, i] = String(arg).split('-').map(Number), own = LESSONS[l - 1] && verbGroups(LESSONS[l - 1].verbs)
    return own?.[i] ? groupSheet(own, i, exit) : groupSheet(verbGroups(shuffle(VERBS)).slice(0, 1), 0, exit)
  }
  if (what === 'verb' && VERB[arg]) return verbSheet(VERB[arg], exit, LESSONS[VERB[arg].lesson - 1].verbs)
  if (what === 'scheme') return run({
    queue: makeForms(c.count, conf), exit,
    onDone: stats => result({ title: 'Схему зроблено', stats, buttons: [{ text: 'Ще раз', go: () => trainerGo(what) }, { text: 'Готово', go: exit }] })
  })
  if (what === 'speed') {
    const mode = state.settings.answer
    return run({
      make: n => makeForms(n, conf), seconds: 60, speed: true, exit,
      onDone(stats) {
        const old = Number(state.best[mode]) || 0, record = stats.right > old
        if (record) { state.best[mode] = stats.right; save() }
        result({
          title: `${num(stats.right, 'правильна', 'правильні', 'правильних')} за хвилину`, text: record ? `Новий рекорд, попередній був ${old}.` : `Рекорд: ${old}.`,
          stats: { wrong: stats.wrong }, buttons: [{ text: 'Ще раз', go: () => trainerGo(what) }, { text: 'Готово', go: exit }]
        })
      }
    })
  }
  if (what === 'weak') {
    const vs = weakVerbs(8).map(v => VERB[v]), fs = weakForms(9)
    const queue = makeForms(20, {
      pool: vs.length > 2 ? vs : [...vs, ...LESSONS[currentLesson() - 1].verbs],
      ...fs.length && { tenses: TENSES.filter(t => fs.some(f => f.startsWith(t))), types: TYPES.filter(y => fs.some(f => f.endsWith(y))) }
    })
    const back = () => go('progress')
    return run({ queue, exit: back, onDone: stats => result({ title: 'Слабкі місця', stats, buttons: [{ text: 'Готово', go: back }, { text: 'Ще раз', go: () => trainerGo(what) }] }) })
  }
  exit()
}

// ---------- Слова ----------

const wf = { q: '', lesson: null, status: '' }
// Порції показуємо для цілого уроку. Для пошуку чи фільтра вправи беруть саме знайдені слова.
const byPortion = () => wf.lesson && !wf.q.trim() && !wf.status
const STATUS = { '': 'Усі', new: 'Ще не вчили', due: 'Пора повторити', learning: 'У роботі', known: 'Вивчені' }
const statusOf = w => { const c = state.srs[w.key]; return !c ? 'new' : isDue(w.key) ? 'due' : c.b === 5 ? 'known' : 'learning' }
const found = () => {
  const q = wf.q.trim().toLowerCase()
  return WORDS.filter(w => (!wf.lesson || w.lesson === Number(wf.lesson)) && (!wf.status || statusOf(w) === wf.status) && (!q || w.en.toLowerCase().includes(q) || w.uk.toLowerCase().includes(q)))
}
export function words() {
  wf.lesson ??= String(currentLesson())
  const due = WORDS.filter(w => isDue(w.key)).length
  app.innerHTML = `<div class="wrap"><h1>Слова</h1>
    <div class="lead"><p>${due ? `На сьогодні ${num(due, ...WORD_F)} до повторення.` : 'Повторювати сьогодні нічого.'}</p>${due ? '<button type="button" class="main" id="w-due">Повторити</button>' : ''}</div>
    <div class="filters"><input type="search" id="w-q" placeholder="Пошук англійською чи українською" aria-label="Пошук слова" value="${esc(wf.q)}">
      <select id="w-lesson" aria-label="Урок">${opt('', 'Усі уроки', wf.lesson)}${LESSONS.filter(l => l.topics.length).map(l => opt(l.id, `Урок ${l.id}. ${l.title}`, wf.lesson)).join('')}</select>
      <select id="w-status" aria-label="Стан">${Object.entries(STATUS).map(([k, t]) => opt(k, t, wf.status)).join('')}</select></div>
    <div id="w-games"></div>
    <p class="legend"><b>✓ завтра</b> – слово пройдене, повторення завтра. Риски показують міцність: нова додається за правильну відповідь у день повторення.</p>
    <p id="w-n"></p><ul class="words" id="w-list"></ul></div>`
  const draw = () => {
    const f = found()
    $('#w-n').textContent = f.length ? `Показано ${num(f.length, ...WORD_F)}, пройдено ${f.filter(w => state.srs[w.key]).length}.` : 'Нічого не знайшлося. Спробуйте інше слово або зніміть фільтр.'
    $('#w-games').innerHTML = byPortion() ? portionsHtml(Number(wf.lesson), 'words') : f.length ? gamesHtml(f, 'words') : ''
    $('#w-list').innerHTML = f.map(wordRow).join('')
  }
  $('.filters').oninput = () => { wf.q = $('#w-q').value; wf.lesson = $('#w-lesson').value; wf.status = $('#w-status').value; draw() }
  if (due) $('#w-due').onclick = () => go('words/due')
  app.firstChild.onclick = e => { const b = e.target.closest('[data-game], [data-port]'); if (b?.dataset.port) { openPortion[wf.lesson] = Number(b.dataset.port); draw() } else if (b) go(b.dataset.game) }
  draw()
}
export function wordsGo(what) {
  wf.lesson ??= String(currentLesson())
  const exit = () => go('words')
  if (what === 'due') return run({ queue: cardQueue(wordPlan(0).due, []), exit, onDone: stats => result({ title: 'Повторення зроблено', stats, buttons: [{ text: 'Готово', go: exit }] }) })
  if (what.includes('-')) return playPortion(Number(wf.lesson) || currentLesson(), what, exit, 'words')
  playGame(what, wf.lesson ? found() : found().slice(0, 60), exit, g => go('words/' + g))
}
// ---------- Дієслова ----------

const vf = { q: '', lesson: '', irregular: false }
export function verbs() {
  app.innerHTML = `<div class="wrap"><h1>Дієслова</h1><p>Натисніть на дієслово, щоб побачити всі дев'ять форм.</p>
    <div class="filters"><input type="search" id="v-q" placeholder="Пошук" aria-label="Пошук дієслова" value="${esc(vf.q)}">
      <select id="v-lesson" aria-label="Урок">${opt('', 'Усі уроки', vf.lesson)}${lessonOptions(vf.lesson)}</select>
      <label class="check"><input type="checkbox" id="v-irr"${vf.irregular ? ' checked' : ''}> Лише неправильні</label></div>
    <p id="v-n"></p><table class="vt"><thead><tr><th>Дієслово</th><th>Минуле</th><th>Третя форма</th><th>Переклад</th></tr></thead><tbody></tbody></table></div>`
  const draw = () => {
    const q = vf.q.trim().toLowerCase()
    const f = VERBS.filter(v => (!vf.lesson || v.lesson === Number(vf.lesson)) && (!vf.irregular || !v.regular) && (!q || [v.en, v.past, v.participle, v.uk].some(x => x.toLowerCase().includes(q))))
    $('#v-n').textContent = f.length ? num(f.length, ...VERB_F) : 'Нічого не знайшлося.'
    $('.vt').hidden = !f.length
    $('.vt tbody').innerHTML = f.map(v => `<tr class="${v.regular ? '' : 'irr'}"><td>${speaker(v.en)}<a href="#/verbs/${v.en}">${esc(v.en)}</a><span class="ipa">/${esc(v.ipa)}/</span></td>
      <td>${esc(v.past)}${v.en === 'read' ? ' <span class="ipa">/red/</span>' : ''}</td><td>${esc(v.participle) || '–'}</td><td>${esc(v.uk)}</td></tr>`).join('')
  }
  $('.filters').oninput = () => { vf.q = $('#v-q').value; vf.lesson = $('#v-lesson').value; vf.irregular = $('#v-irr').checked; draw() }
  draw()
}

export function verb(en) {
  const v = VERB[en], c = state.trainer
  if (!v) return go('verbs')
  const bits = state.verbs[en]
  const forms = [[v.en, v.en], [v.past, pastSound(v)], [v.participle, v.en === 'read' ? 'red' : v.participle]].filter(f => f[0])
  app.innerHTML = `<div class="wrap"><p class="date"><a href="#/verbs">Дієслова</a>, <a href="#/lesson/${v.lesson}">урок ${v.lesson}</a></p>
    <h1>${esc(v.en)}</h1><p><span class="ipa">/${esc(v.ipa)}/</span> ${esc(v.uk)}. ${v.regular ? 'Правильне' : 'Неправильне'}.${bits ? ` Правильних відповідей: ${pctOk(bits)}%.` : ''}</p>
    <p class="forms">${forms.map(([t, s]) => `<span>${speaker(s, t)}<b>${esc(t)}</b></span>`).join('')}</p>
    ${v.en === 'read' ? '<p>Пишеться всюди однаково, але в минулому й третій формі читається /red/.</p>' : ''}
    <div class="lead">${pronouns(c.pronoun)}<button type="button" class="main" id="v-go">Тренувати</button></div></div>${grid(v, c.pronoun)}`
  $('.seg').onclick = e => { const p = e.target.dataset.p; if (p) { c.pronoun = p; save(); verb(en) } }
  $('#v-go').onclick = () => go(`verbs/${en}/go`)
}
export const verbGo = en => VERB[en] ? verbSheet(VERB[en], () => go('verbs/' + en), LESSONS[VERB[en].lesson - 1].verbs) : go('verbs')

// ---------- Прогрес ----------

export function progressPage() {
  const s = state.settings, now = ymd(), known = WORDS.filter(w => state.srs[w.key])
  const box = [0, 1, 2, 3, 4, 5].map(b => b ? known.filter(w => Math.max(1, state.srs[w.key].b) === b).length : WORDS.length - known.length)
  const done = LESSONS.filter(l => progress(l.id).pct === 100).length
  const wv = weakVerbs(6), wf = weakForms(4), ww = weakWords(8), max = Math.max(...box, 1)
  const from = addDays(now, -34 - (toDate(now).getDay() + 6) % 7 + 6)
  const days = Array.from({ length: 35 }, (_, i) => addDays(from, i))
  const v = voice()
  app.innerHTML = `<div class="wrap prog"><h1>Прогрес</h1>
    <dl class="facts"><div><dt>Серія</dt><dd>${num(streak(), ...DAY_F)}</dd></div><div><dt>Уроки</dt><dd>${done} з ${LESSONS.length}</dd></div>
      <div><dt>Слова в роботі</dt><dd>${known.length} з ${WORDS.length}</dd></div><div><dt>Вивчено слів</dt><dd>${box[5]}</dd></div></dl></div>
    <div class="wrap"><h2>Дев'ять форм</h2><p>Скільки правильних з останніх 20 відповідей і за скільки зазвичай відповідаєте. Мета: 100% і до ${secs(GOAL_MS)} у кожній клітинці. Слабкі й повільні трапляються частіше.</p></div>${grid(VERB.work, 'she', { uk: false, acc: true })}
    <div class="wrap prog"><div class="two"><section><h2>Слова за коробками</h2><ul class="boxes">${box.map((n, i) => `<li><span>${i ? `${i}. Повтор через ${num(INTERVALS[i - 1], ...DAY_F)}` : 'Ще не вчили'}</span><span class="bar"><i style="width:${n / max * 100}%"></i></span><b>${n}</b></li>`).join('')}</ul></section>
      <section><h2>Останні п'ять тижнів</h2><ol class="cal">${days.map(d => { const x = state.days[d]; return `<li class="${counted(x) ? 'on' : x?.a ? 'some' : ''}${d === now ? ' now' : ''}${d > now ? ' off' : ''}" title="${toDate(d).toLocaleDateString('uk')}: ${num(x?.a ?? 0, 'відповідь', 'відповіді', 'відповідей')}"><span>${toDate(d).getDate()}</span></li>` }).join('')}</ol><p>День зараховано до серії, коли є хоча б 10 відповідей або завершене заняття.</p></section></div>
    <section><h2>Слабкі місця</h2>${wv.length + wf.length + ww.length ? `${wf.length ? `<p>Форми: ${wf.map(f => { const y = f.slice(-1), t = f.slice(0, -1); return `<b class="tag ${t}">${TENSE_UK[t]}, ${TYPE_UK[y]} ${pctOk(state.forms[f])}%</b>` }).join(' ')}</p>` : ''}
      ${wv.length ? `<p>Дієслова: ${wv.map(x => `<a href="#/verbs/${x}">${x}</a> ${pctOk(state.verbs[x])}%`).join(', ')}</p>` : ''}
      ${ww.length ? `<p>Слова: ${ww.map(w => `<b>${esc(w.en)}</b> ${esc(w.uk)}`).join(', ')}</p>` : ''}
      <div class="btns">${wv.length + wf.length ? '<a class="btn main" href="#/trainer/weak">Потренувати слабкі форми</a>' : ''}</div>` : '<p>Поки що їх не видно: потрібно трохи відповідей у тренажері та словах.</p>'}</section>
    <section><h2>Налаштування</h2><div class="set">
      <label for="p-new">Нових слів на день</label><input type="number" id="p-new" min="0" max="100" inputmode="numeric" value="${Number(s.newPerDay)}">
      <label for="p-words">Повторення слів</label><select id="p-words">${Object.entries(WORD_MODES).map(([k, t]) => opt(k, t, s.words)).join('')}</select>
      <label for="p-dir">Картки</label><select id="p-dir">${opt('mix', 'По черзі', s.dir)}${opt('en', 'Англійська → українська', s.dir)}${opt('uk', 'Українська → англійська', s.dir)}</select>
      <label for="p-sound">Озвучувати слова й речення</label><select id="p-sound">${opt('1', 'Автоматично', s.sound ? '1' : '')}${opt('', 'Лише за кнопкою', s.sound ? '1' : '')}</select>
      <label for="p-theme">Тема</label><select id="p-theme">${opt('auto', 'Як у системі', s.theme)}${opt('light', 'Світла', s.theme)}${opt('dark', 'Темна', s.theme)}</select>
      <span class="lab">Голос</span><p>${v ? `${esc(v.name)}${v.lang.replace('_', '-') === 'en-GB' ? '' : `. Британського на цьому пристрої немає, тому звучить ${esc(v.lang)}`}` : 'Англійського голосу на цьому пристрої не знайдено. Його можна додати в налаштуваннях мови системи.'}</p></div></section>
    <section><h2>Резервна копія</h2><p>Прогрес зберігається лише в цьому браузері. Щоб перенести його на телефон чи інший комп'ютер, збережіть файл тут і відкрийте його там.</p>
      <div class="btns"><button type="button" id="p-exp">Зберегти у файл</button><button type="button" id="p-imp">Відкрити файл</button><input type="file" id="p-file" accept=".json,application/json" hidden></div><div id="p-ask"></div></section></div>`

  $('#p-new').onchange = e => { s.newPerDay = Math.min(100, Math.max(0, Math.round(Number(e.target.value)) || 0)); e.target.value = s.newPerDay; save() }
  $('#p-words').onchange = e => { s.words = e.target.value; save() }
  $('#p-dir').onchange = e => { s.dir = e.target.value; save() }
  $('#p-sound').onchange = e => { s.sound = !!e.target.value; save() }
  $('#p-theme').onchange = e => { s.theme = e.target.value; save(); applyTheme() }
  $('#p-exp').onclick = () => {
    const a = document.createElement('a'), url = URL.createObjectURL(new Blob([exportText()], { type: 'application/json' }))
    a.href = url
    a.download = `english16-${ymd()}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  $('#p-imp').onclick = () => $('#p-file').click()
  $('#p-file').onchange = async e => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    let next
    try { next = parseImport(await file.text()) } catch { $('#p-ask').innerHTML = '<p class="warn">Це не файл прогресу з цього сайту. Поточний прогрес не змінився.</p>'; return }
    const size = x => `${num(Object.keys(x.srs).length, ...WORD_F)}, ${num(Object.keys(x.days).filter(d => counted(x.days[d])).length, ...DAY_F)} занять`
    $('#p-ask').innerHTML = `<p>У файлі: ${size(next)}. Зараз у браузері: ${size(state)}. Файл замінить поточний прогрес повністю.</p><div class="btns"><button type="button" class="main" id="p-yes">Замінити</button><button type="button" id="p-no">Скасувати</button></div>`
    $('#p-yes').onclick = () => { replaceState(next); applyTheme(); progressPage(); toast('Прогрес відновлено') }
    $('#p-no').onclick = () => { $('#p-ask').innerHTML = '' }
  }
}

const systemDark = matchMedia('(prefers-color-scheme: dark)')
const isDark = () => state.settings.theme === 'dark' || state.settings.theme !== 'light' && systemDark.matches
const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>'
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/></svg>'
export function applyTheme() {
  const t = state.settings.theme, dark = isDark(), b = $('#theme')
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t
  else delete document.documentElement.dataset.theme
  // на кнопці — тема, яка ввімкнеться
  b.innerHTML = dark ? SUN : MOON
  b.title = dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'
  b.setAttribute('aria-label', b.title)
  for (const m of $$('meta[name=theme-color]')) m.content = dark ? '#5e363b' : '#f3c6bd'
  if ($('#p-theme')) $('#p-theme').value = t
}
export function toggleTheme() {
  state.settings.theme = isDark() ? 'light' : 'dark'
  save()
  applyTheme()
}
systemDark.addEventListener('change', applyTheme)
