// Екрани занять: черга завдань, аркуш «дев'ять речень», правила по одному, підсумки.
import { $, $$, VERB, ipaHtml, picHtml, esc, shuffle, onKey, onLeave, leave, say, autoSay, speaker, WORD, pastSound, LESSONS } from './core.js'
import { difference, beware } from './confuse.js'
import { mini, forRule } from './mini.js'
import { state, save, recordDrill, recordGame, gradeRule, secs, median, GOAL_MS, introduce, gradeCard, lessonState } from './store.js'
import { answersOf, isRight, record, accept, reason, choices, wordsOf, COLS, promptHtml, signHtml, askFor, same, hasCyrillic, soundOf, drillOf, ruleTitle, hintOf, nineForms, groupTasks, groupChoices, ukOf, gap, card, cardSide, wordMode, wordOptions } from './tasks.js'

const isEnter = e => e.key === 'Enter' && !e.isComposing && !e.repeat
// Місце для повтору: через 3–5 завдань і після попередніх повторів, щоб їх не відсунути далі.
const slot = (list, from = 0) => Math.min(list.length, Math.max(from + gap(), list.findLastIndex(k => k.back) + 1))
const onButton = e => e.target.closest?.('button, a, select, summary')

// Рамка заняття: вихід, смужка поступу, місце для завдання.
export function shell({ exit, skip }) {
  leave()
  document.body.classList.add('session')
  onLeave(() => document.body.classList.remove('session'))
  const app = $('#app')
  app.innerHTML = `<div class="run"><div class="fix">
    <div class="run-h"><button type="button" class="plain" id="run-exit">Вийти</button>
      <div class="bar" role="progressbar" aria-label="Поступ заняття" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <span id="run-n"></span>${skip ? `<button type="button" class="plain" id="run-skip">${esc(skip.text)}</button>` : ''}</div>
    <div id="run-t">${mini({})}</div></div>
    <div id="run-b"></div></div>`
  $('#run-exit').onclick = exit
  if (skip) $('#run-skip').onclick = skip.go
  scrollTo(0, 0)
  return {
    body: $('#run-b'),
    table(conf) { const t = $('#run-t'); if (t) t.innerHTML = mini(conf) },
    // У завданні: чиста схема. Після відповіді: це дієслово в ній і підсвічена клітинка.
    show(k, answered) {
      if (k.kind !== 'form') return this.table({})
      // у групі дієслово треба згадати самому, тому його таблицю наперед не показуємо
      const own = !k.group && ['be', 'can'].includes(k.verb.en)
      this.table(answered ? { verb: k.verb, x: k.x, marks: [{ t: [k.t], y: [k.y], p: [k.p] }] } : { verb: own ? k.verb : null })
    },
    bar(share, text) {
      const p = Math.round(Math.min(1, share) * 100)
      $('.run-h .bar i').style.width = p + '%'
      $('.run-h .bar').setAttribute('aria-valuenow', p)
      $('#run-n').textContent = text
    }
  }
}

// Відповідь. Зазвичай її вибирають: форму — у трьох колонках: питання, ствердження, заперечення, речення — складають зі слів.
// Хто хоче писати, перемикається на поле. Воно одне на все заняття, щоб телефон не ховав клавіатуру.
const FLASH = 500 // мс, поки видно зелену відповідь і її клітинку в таблиці
function answerBox({ onShow, onResult, onFlip, onNext, quick = false, instantOk = false }) {
  const el = document.createElement('div')
  el.className = 'ans'
  el.innerHTML = `<form autocomplete="off"><input id="answer" type="text" lang="en" aria-label="Відповідь англійською" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go">
      <button class="main">Перевірити</button></form>
    <div class="pick"></div><div class="fb" aria-live="polite"></div>
    <div class="tools"><button type="button" class="link" data-a="dunno">Не знаю</button><button type="button" class="link" data-a="mode"></button></div>`
  const input = $('input', el), go = $('form button', el), pick = $('.pick', el), fb = $('.fb', el), tools = $('.tools', el)
  let task, phase = 'ask', given = '', timer, built = [], bank = [], from = 0
  onLeave(() => clearTimeout(timer))

  const picking = () => state.settings.answer === 'pick'
  const isForm = () => task.kind === 'form'
  function draw() {
    const p = picking()
    $('form', el).hidden = p
    pick.hidden = !p
    $('[data-a=mode]', el).textContent = p ? 'Вводити з клавіатури' : 'Вибирати'
    if (!p) input.focus({ preventScroll: true })
    else if (isForm()) drawTable()
    else { built = []; bank = shuffle(wordsOf(task)); drawWords() }
  }
  // Колонки без підписів, у кожній порядок щоразу інший. Кольори часів з'являються лише після відповіді.
  function drawTable() {
    const rows = task.group ? null : choices(task)
    const cols = COLS.map(y => task.group ? groupChoices(task, y).map(o => ({ ...o, y })) : shuffle(rows).map(r => ({ t: r.t, y, text: r.cells[y] })))
    pick.className = 'pick table'
    pick.innerHTML = cols[0].map((_, i) => cols.map(c => c[i]).map(c => `<button type="button" class="${c.t}" data-y="${c.y}" data-o="${esc(c.text)}" data-v="${c.v ?? ''}"><kbd>${i + 1}</kbd><span>${esc(task.verb.en === 'be' && !task.group ? c.text.replace(' at home', '') : c.text)}</span></button>`).join('')).join('')
  }  function drawWords() {
    pick.className = 'pick words-pick'
    pick.innerHTML = `<p class="line">${built.map((b, n) => `<button type="button" data-back="${n}">${esc(bank[b])}</button>`).join('') || '<span>Натискайте слова по черзі</span>'}</p>
      <div class="bank">${bank.map((w, n) => `<button type="button" data-w="${n}"${built.includes(n) ? ' class="used" disabled' : ''}>${n < 9 ? `<kbd>${n + 1}</kbd>` : ''}${esc(w)}</button>`).join('')}</div>`
  }
  function addWord(n) {
    if (n >= bank.length || built.includes(n)) return
    built.push(n)
    drawWords()
    if (built.length === bank.length) check(built.map(b => bank[b]).join(' '))
  }
  // Зелена правильна клітинка, червона вибрана помилково.
  function mark(best) {
    for (const b of $$('button', pick)) {
      b.disabled = true
      if (!b.dataset.o) continue
      if (same(b.dataset.o, best)) b.classList.add('ok')
      else if (b.dataset.o === given) b.classList.add('no')
    }
  }
  const spoken = best => `<b>${esc(best)}</b>${speaker(isForm() ? soundOf(task) : best, best)}`
  function check(text) {
    given = text.trim()
    const ms = picking() && isForm() ? performance.now() - from : 0
    onShow(task, true)
    const ok = given !== '' && isRight(task, given)
    const right = answersOf(task), best = right.find(a => same(a, given)) ?? right[0]
    // Звучить вибране речення. Якщо воно хибне, то правильне, щоб на слух не закріпити помилку.
    autoSay(ok && picking() && !(isForm() && task.verb.en === 'read') ? given : isForm() ? soundOf(task) : best)
    if (quick || ok && (instantOk || picking())) {
      phase = 'wait'
      const note = ok ? `<p class="said ok">✓ ${spoken(best)}${isForm() ? ` <span class="tr">${esc(ukOf(task))}</span>` : ''}${ms ? ` <span class="${ms <= GOAL_MS ? 'fast' : 'slow'}">${secs(ms)}</span>` : ''}</p>` : `<p class="said no">✕ Правильно: ${spoken(best)}</p>`
      const move = () => { onNext(ok); if (!instantOk) fb.innerHTML = note }
      onResult(ok, given, ms)
      if (quick) return move()
      mark(best)
      timer = setTimeout(move, FLASH)
      return
    }
    phase = 'done'
    const chosen = given && task.group && VERB[$$('[data-v]', pick).find(b => b.dataset.o === given)?.dataset.v]
    tools.hidden = true
    go.textContent = 'Далі'
    fb.className = 'fb ' + (ok ? 'ok' : 'no')
    fb.innerHTML = `<p class="verdict">${ok ? 'Правильно' : given ? 'Не так' : 'Запам\'ятайте'}</p>
      <p class="right ${isForm() ? task.t : ''}"><span>${esc(best)}</span>${speaker(isForm() ? soundOf(task) : best, best)}</p>
      ${isForm() ? `<p class="tr">${esc(ukOf(task))}</p>` : ''}
      ${!ok && right.length > 1 ? `<p>Або: ${right.filter(a => a !== best).map(esc).join(' / ')}</p>` : ''}
      ${!ok && isForm() ? `${task.group ? (chosen && chosen !== task.verb ? difference(task.verb, chosen) : `<p><b>${esc(task.verb.en)}</b> – ${esc(task.verb.uk)}</p>`) : ''}<p>${esc(reason(task))}</p>` : ''}
      ${!ok && given && !(picking() && isForm()) ? `<p class="yours">Ваша відповідь: <s>${esc(given)}</s></p>` : ''}
      ${!ok && given && !isForm() ? '<button type="button" id="mine">Мій варіант теж правильний</button>' : ''}`
    if (picking()) {
      mark(best)
      fb.insertAdjacentHTML('beforeend', '<button type="button" class="main" id="next">Далі</button>')
      $('#next', fb).onclick = () => next()
      $('#next', fb).focus({ preventScroll: true })
    }
    const mine = $('#mine', fb)
    if (mine) mine.onclick = () => { onFlip(given); next(true) }
    onResult(ok, given)
    fb.scrollIntoView({ block: 'nearest' })
  }
  function next(ok) { onNext(ok === true) }

  $('form', el).onsubmit = e => {
    e.preventDefault()
    if (phase === 'done') return next()
    if (!input.value.trim()) return input.focus()
    if (hasCyrillic(input.value)) { fb.className = 'fb'; fb.innerHTML = '<p>Тут є українські літери. Перемкніть розкладку на англійську.</p>'; return input.focus() }
    check(input.value)
  }
  // Після перевірки текст не змінюється, але клавіатура лишається відкритою.
  input.addEventListener('beforeinput', e => { if (phase === 'done' && e.inputType !== 'insertLineBreak') e.preventDefault() })
  pick.onclick = e => {
    const b = e.target.closest('button')
    if (!b || phase !== 'ask') return
    if (b.dataset.o) check(b.dataset.o)
    else if (b.dataset.w) addWord(Number(b.dataset.w))
    else if (b.dataset.back) { built.splice(Number(b.dataset.back), 1); drawWords() }
  }
  tools.onclick = e => {
    const a = e.target.dataset.a
    if (phase !== 'ask') return
    if (a === 'dunno') check('')
    if (a === 'mode') { state.settings.answer = picking() ? 'type' : 'pick'; save(); draw() }
  }
  // Клавіатура: цифра — рядок у стовпці потрібного знака або слово, стрілки — рух таблицею, Enter — вибір.
  function pickKey(e) {
    if (/^[1-9]$/.test(e.key)) {
      if (!isForm()) return addWord(Number(e.key) - 1)
      const b = $$(`[data-y="${task.y}"]`, pick)[e.key - 1]
      return b && check(b.dataset.o)
    }
    if (!isForm()) { if (e.key === 'Backspace' && built.length) { built.pop(); drawWords() } return }
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key]
    if (!step) return
    e.preventDefault()
    const all = $$('button', pick), at = all.indexOf(document.activeElement)
    all[at < 0 ? 0 : Math.max(0, Math.min(all.length - 1, at + step))].focus()
  }
  return {
    el,
    ask(k) {
      task = k; phase = 'ask'; given = ''
      input.value = ''
      input.placeholder = askFor(k)
      go.textContent = 'Перевірити'
      tools.hidden = false
      fb.className = 'fb'
      fb.innerHTML = ''
      onShow(k, false)
      draw()
      from = performance.now()
    },
    key(e) {
      if (isEnter(e)) {
        if (onButton(e) || e.target === input) return
        e.preventDefault()
        if (phase === 'done') next()
        else if (!picking()) input.focus()
      } else if (phase === 'ask' && picking()) pickKey(e)
    }
  }
}
const cardHtml = (w, side) => side === 'en'
  ? `<p class="big">${esc(w.en)} ${speaker(w.en)}</p>${w.ipa ? `<p class="ipa">/${esc(w.ipa)}/</p>` : ''}`
  : `<p class="big">${picHtml(w)} ${esc(w.uk)}</p>`

// Черга завдань. seconds + make — заняття на час, інакше йдемо до кінця черги.
export function run({ queue = [], make, seconds = 0, spent = 0, speed = false, exit, skip, onTick, onDone }) {
  const sh = shell({ exit, skip })
  const pend = [...queue], stats = { first: 0, ok: 0, all: 0, right: 0, done: 0, wrong: [], times: [] }
  let cur, el = spent, over = false, redo = null
  const ruleOk = new Map()

  sh.body.innerHTML = '<div class="prompt"></div>'
  const box = answerBox({ onShow: (k, a) => sh.show(k, a), onResult, onFlip, onNext: next, quick: speed })
  const prompt = $('.prompt', sh.body), cardEl = document.createElement('div')
  cardEl.className = 'card'
  sh.body.append(cardEl, box.el)

  function later(k) { redo = { ...k, again: true, back: true }; pend.splice(slot(pend), 0, redo) }
  function count(ok, given) {
    stats.all++
    if (ok) stats.right++
    if (!cur.again) { stats.first++; if (ok) stats.ok++ }
    if (!ok) { if (!cur.again) stats.wrong.push({ task: cur, given }); later(cur) }
  }
  function onResult(ok, given, ms) {
    if (ok && ms) stats.times.push(ms)
    record(cur, ok, ms)
    count(ok, given)
    draw()
  }
  function onFlip(given) {
    accept(cur, given)
    pend.splice(pend.indexOf(redo), 1)
    if (!cur.again) { stats.ok++; stats.wrong.pop() }
  }
  function draw() {
    if (seconds) {
      const left = Math.max(0, Math.ceil(seconds - el))
      sh.bar(el / seconds, `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`)
    } else sh.bar(stats.done / (stats.done + pend.length + 1), `ще ${pend.length + 1}`)
  }
  function next() {
    if (cur) stats.done++
    if (seconds && el >= seconds) return finish()
    if (make) while (pend.length < 6) pend.push(...make(6))
    cur = pend.shift()
    if (!cur) return finish()
    draw()
    const isCard = ['card', 'new', 'pairs', 'drill'].includes(cur.kind)
    box.el.hidden = isCard
    cardEl.hidden = !isCard
    prompt.innerHTML = isCard ? '' : promptHtml(cur)
    // таблиця потрібна для форм і правил, а для слів лише займає місце
    $('#run-t').hidden = isCard && cur.kind !== 'drill'
    if (isCard) { sh.table({}); showCard() } else box.ask(cur)
    scrollTo(0, 0)
  }
  function finish() {
    if (over) return
    over = true
    leave()
    // правило зараховане, коли пройдено всю вправу; з помилкою воно повернеться завтра
    for (const [key, ok] of ruleOk) gradeRule(key, ok)
    onDone(stats)
  }

  // Слова: нове показуємо, далі картка, вікторина, пари або складання по літерах.
  let onCardKey = () => {}, wait
  onLeave(() => clearTimeout(wait))
  const button = (text, go) => {
    $('.btns', cardEl).innerHTML = `<button type="button" class="main">${text}</button>`
    $('.btns .main', cardEl).onclick = go
    $('.btns .main', cardEl).focus({ preventScroll: true })
    onCardKey = e => { if (isEnter(e)) { e.preventDefault(); go() } }
  }
  // Правильно: коротка пауза й далі. Помилка: чекаємо на «Далі».
  function graded(w, ok) {
    onCardKey = () => {}
    gradeCard(w.key, ok)
    if (ok && cur.game) recordGame(cur.game, w.key)
    const go = () => { count(ok, ''); next() }
    ok ? wait = setTimeout(go, 1000) : button('Далі', go)
  }
  const full = w => `<p class="answer">${picHtml(w)} <b>${esc(w.en)}</b> ${speaker(w.en)} ${ipaHtml(w)} <span>${esc(w.uk)}</span></p>${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}`
  function showCard() {
    if (cur.kind === 'pairs') return showPairs()
    if (cur.kind === 'drill') return showDrill()
    const w = WORD[cur.key], where = cur.kind === 'new' && !cur.game ? '<p class="ask-top">Нове слово</p>' : ''
    if (cur.kind === 'new') {
      const k = cur
      autoSay(w.en)
      cardEl.innerHTML = `${where}<div class="bigpic">${picHtml(w)}</div>${cardHtml(w, 'en')}<p class="big uk">${esc(w.uk)}</p>${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}${beware(w)}<div class="btns"></div>`
      return button('Далі', () => { introduce(w.key); if (k.game) recordGame(k.game, w.key); if (!k.solo) pend.splice(slot(pend), 0, { ...card(w.key), back: true }); next() })
    }
    ({ cards: showFlip, quiz: showQuiz, build: showBuild })[cur.mode ?? wordMode(w)](w, where)
  }
  // Завдання до правила. До відповіді таблиця чиста, після неї показує місце правила.
  function showDrill() {
    const k = cur, d = drillOf(k), title = ruleTitle(k.rule), opts = shuffle(d.options), long = opts.some(o => o.length > 15)
    const gap = fill => esc(d.gap).replace('___', fill)
    cardEl.innerHTML = `<p class="ask-top">${d.gap ? esc(d.uk) : 'Виберіть правильне речення'}</p><p class="ask">${d.gap ? gap('<span class="gap"></span>') : esc(d.uk)}</p>
      <div class="quiz ${long ? 'long' : 'three'}">${opts.map((o, i) => `<button type="button"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div><div class="btns"></div>`
    const bs = $$('.quiz button', cardEl)
    const choose = i => {
      const ok = opts[i] === d.right
      onCardKey = () => {}
      bs.forEach((b, n) => { b.disabled = true; if (opts[n] === d.right) b.classList.add('ok'); else if (n === i) b.classList.add('no') })
      if (d.gap) $('.ask', cardEl).innerHTML = gap(`<span class="filled">${esc(d.right)}</span>`)
      sh.table(forRule(title))
      autoSay(d.full)
      recordDrill(k.rule, k.n, ok)
      ruleOk.set(k.rule, (ruleOk.get(k.rule) ?? true) && ok)
      const go = () => { count(ok, opts[i]); next() }
      if (ok) { wait = setTimeout(go, 1100); return }
      const r = LESSONS.flatMap(l => l.rules).find(r => r.title === title)
      $('.fb', cardEl).innerHTML = `<p class="rule-why"><b>${esc(title)}.</b> ${esc(r.text)}</p>`
      button('Далі', go)
    }
    bs.forEach((b, i) => { b.onclick = () => choose(i) })
    onCardKey = e => { if (/^[1-3]$/.test(e.key) && bs[e.key - 1]) choose(e.key - 1) }
  }
  function showFlip(w, where) {
    const side = cur.again ? 'uk' : cardSide(w.key)
    cardEl.innerHTML = `${where}${cardHtml(w, side)}<div class="btns"></div>`
    if (side === 'en') autoSay(w.en)
    button('Показати переклад', () => {
      if (side === 'uk') autoSay(w.en)
      cardEl.innerHTML = `${where}<div class="bigpic">${picHtml(w)}</div>${cardHtml(w, 'en')}<p class="big uk">${esc(w.uk)}</p>
        <div class="btns two"><button type="button" data-g="no">Ще повторю<kbd>1</kbd></button><button type="button" class="main" data-g="yes">Знаю<kbd>2</kbd></button></div>`
      const grade = ok => { gradeCard(w.key, ok); count(ok, ''); next() }
      $('[data-g=no]', cardEl).onclick = () => grade(false)
      $('[data-g=yes]', cardEl).onclick = () => grade(true)
      onCardKey = e => {
        if (e.key === '1') grade(false)
        else if (e.key === '2') grade(true)
        else if (isEnter(e)) { e.preventDefault(); grade(true) }
      }
      $('[data-g=yes]', cardEl).focus({ preventScroll: true })
    })
  }
  function showQuiz(w, where) {
    const side = cardSide(w.key), other = side === 'en' ? 'uk' : 'en', opts = wordOptions(w)
    cardEl.innerHTML = `${where}${cardHtml(w, side)}<div class="quiz">${opts.map((o, i) => `<button type="button" data-n="${i}"><kbd>${i + 1}</kbd><span>${esc(o[other])}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div><div class="btns"></div>`
    const bs = $$('.quiz button', cardEl)
    if (side === 'en') autoSay(w.en)
    const choose = i => {
      const ok = opts[i] === w
      if (side === 'uk' || !ok) autoSay(w.en)
      bs.forEach((b, n) => { b.disabled = true; if (opts[n] === w) b.classList.add('ok'); else if (n === i) b.classList.add('no') })
      $('.fb', cardEl).innerHTML = full(w) + (ok ? '' : difference(w, opts[i]))
      graded(w, ok)
    }
    bs.forEach((b, i) => { b.onclick = () => choose(i) })
    onCardKey = e => { if (/^[1-4]$/.test(e.key) && bs[e.key - 1]) choose(e.key - 1) }
  }
  function showBuild(w, where) {
    const chars = [...w.en], isLetter = c => /[a-zé]/i.test(c), need = chars.filter(isLetter)
    let got = 0, miss = false
    cardEl.innerHTML = `${where}${cardHtml(w, 'uk')}<p class="slots" aria-live="polite"></p><div class="letters">${shuffle(need).map(c => `<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div><div class="btns"><button type="button" class="link">Показати слово</button></div>`
    const draw = () => { let k = 0; $('.slots', cardEl).innerHTML = chars.map(c => !isLetter(c) ? `<i>${c === ' ' ? '&nbsp;' : esc(c)}</i>` : `<span>${k++ < got ? esc(c) : '&nbsp;'}</span>`).join('') }
    const end = ok => { autoSay(w.en); got = need.length; draw(); $('.letters', cardEl).hidden = true; $('.fb', cardEl).innerHTML = full(w); $('.btns', cardEl).innerHTML = ''; graded(w, ok) }
    const put = b => {
      if (b.dataset.c.toLowerCase() !== need[got].toLowerCase()) {
        miss = true
        b.classList.add('no')
        setTimeout(() => b.classList.remove('no'), 400)
        return
      }
      got++
      b.classList.add('used')
      b.disabled = true
      draw()
      if (got === need.length) end(!miss)
    }
    draw()
    $('.letters', cardEl).onclick = e => { const b = e.target.closest('button'); if (b) put(b) }
    $('.btns button', cardEl).onclick = () => end(false)
    onCardKey = e => {
      if (!/^[a-zé]$/i.test(e.key)) return
      const b = $$('.letters button:not(.used)', cardEl).find(b => b.dataset.c.toLowerCase() === e.key.toLowerCase())
      if (b) put(b); else miss = true
    }
  }
  function showPairs() {
    const { game } = cur, ws = cur.keys.map(k => WORD[k]), missed = new Set(), en = shuffle(ws), uk = shuffle(ws)
    let sel = null, left = ws.length
    onCardKey = () => {}
    cardEl.innerHTML = `<p class="ask-top">З'єднайте слово з перекладом</p><div class="quiz pairs">${ws.map((_, i) => [[en[i], 'en'], [uk[i], 'uk']].map(([w, side]) => `<button type="button" data-k="${esc(w.key)}" data-side="${side}">${side === 'uk' ? picHtml(w) : ''}<span>${esc(w[side])}</span></button>`).join('')).join('')}</div><div class="fb" aria-live="polite"></div>`
    $('.pairs', cardEl).onclick = e => {
      const b = e.target.closest('button')
      if (!b) return
      if (b.dataset.side === 'en') autoSay(WORD[b.dataset.k].en)
      if (!sel || sel.dataset.side === b.dataset.side) {
        sel?.classList.remove('sel')
        sel = sel === b ? null : b
        sel?.classList.add('sel')
        return
      }
      const a = sel
      sel = null
      a.classList.remove('sel')
      if (a.dataset.k !== b.dataset.k) {
        missed.add(a.dataset.k)
        // слово, яке шукали, і слово, чий переклад натиснули
        const [e, u] = a.dataset.side === 'en' ? [a, b] : [b, a]
        $('.fb', cardEl).innerHTML = difference(WORD[e.dataset.k], WORD[u.dataset.k])
        for (const x of [a, b]) { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 500) }
        return
      }
      for (const x of [a, b]) { x.classList.add('used'); x.disabled = true }
      if (--left) return
      // кожне слово оцінюємо окремо, сплутані повернуться у вікторині
      for (const w of ws) {
        const ok = !missed.has(w.key)
        gradeCard(w.key, ok)
        if (ok && game) recordGame(game, w.key)
        cur = { ...card(w.key), ...game && { mode: 'quiz', game } }
        count(ok, '')
      }
      wait = setTimeout(next, 400)
    }
  }
  onKey(e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Escape') return exit()
    if (e.target.closest?.('#run-exit, #run-skip')) return
    if (cardEl.hidden) return box.key(e)
    if (/^[sі]$/i.test(e.key) && cur.key && $('.say', cardEl) && !$('.letters:not([hidden])', cardEl)) return say(WORD[cur.key].en)
    if (e.target.closest?.('.say, [data-g=no]') && isEnter(e)) return
    onCardKey(e)
  })
  if (seconds) {
    let last = performance.now()
    const timer = setInterval(() => {
      const now = performance.now()
      if (!document.hidden) el += Math.min(1, (now - last) / 1000)
      last = now
      onTick?.(el)
      draw()
      if (speed && el >= seconds) finish()
    }, 250)
    onLeave(() => clearInterval(timer))
  }
  next()
}

// Одне дієслово, дев'ять українських речень.
// Або group: чотири дієслова впереміш, і яке з них потрібне, видно лише з українського речення.
export function sheet({ verb, group, exit, skip, onDone }) {
  const sh = shell({ exit, skip })
  const tasks = group ? groupTasks(group) : nineForms(verb), stats = { first: 0, ok: 0, all: 0, wrong: [], times: [] }
  let i = -1
  sh.body.innerHTML = group ? `<details class="peek"><summary>Підглянути дієслова</summary><ul>${group.map(v => `<li>${speaker(v.en)}<b>${esc(v.en)}</b> <span class="tr">${esc(v.uk)}</span></li>`).join('')}</ul></details><ol class="rows"></ol>` : `<div class="verb-h"><p class="big">${esc(verb.en)} ${speaker(verb.en)}</p><p><span class="ipa">/${esc(verb.ipa)}/</span> ${esc(verb.uk)}</p>
    <details><summary>Підглянути форми</summary><p>${[verb.en, verb.past, verb.participle].filter(Boolean).map(esc).join(' – ')} ${speaker(pastSound(verb), verb.past)}</p></details></div>
    <ol class="rows"></ol>`
  const list = $('.rows', sh.body)
  const row = k => { const li = document.createElement('li'); li.innerHTML = `<p class="uk">${signHtml(k)}<span>${esc(ukOf(k))}${hintOf(k) ? ` <small>${esc(hintOf(k))}</small>` : ''}</span></p>`; k.li = li; return li }
  list.append(...tasks.map(row))

  const box = answerBox({
    instantOk: true,
    onShow: (k, a) => sh.show(k, a),
    onResult(ok, given, ms) {
      const k = tasks[i]
      if (ok && ms) stats.times.push(ms)
      record(k, ok, ms)
      stats.all++
      if (!k.again) { stats.first++; ok ? stats.ok++ : stats.wrong.push({ task: k, given }) }
      k.ok = ok
      if (!ok) {
        const copy = { ...k, again: true, back: true }, at = slot(tasks, i + 1)
        const before = tasks[at]?.li ?? null
        tasks.splice(at, 0, copy)
        list.insertBefore(row(copy), before)
        copy.li.classList.add('again')
      }
    },
    onNext() {
      const k = tasks[i], en = answersOf(k)[0]
      k.li.style.order = 1000 - i // останні відповіді одразу під завданням
      k.li.className = `done ${k.t} ${k.ok ? 'ok' : 'no'}`
      k.li.insertAdjacentHTML('beforeend', `<p class="en"><span>${esc(en)}</span>${speaker(soundOf(k), en)}</p>`)
      next()
    }
  })
  function next() {
    i++
    sh.bar(i / tasks.length, `${Math.min(i + 1, tasks.length)} з ${tasks.length}`)
    if (i >= tasks.length) {
      box.el.remove()
      for (const v of group ?? [verb]) lessonState(v.lesson).v[v.en] = 1
      save()
      leave()
      return onDone(stats)
    }
    const { li } = tasks[i]
    li.classList.add('on')
    li.style.order = 0
    li.append(box.el)
    box.ask(tasks[i])
    scrollTo(0, 0)
  }
  onKey(e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Escape') return exit()
    box.key(e)
  })
  next()
}

export const exampleHtml = e => `<div class="ex">${speaker(e.en)}<p><b>${esc(e.en)}</b><span class="tr">${esc(e.uk)}</span></p></div>`
export const ruleHtml = r => `<h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>${r.examples.map(exampleHtml).join('')}`

// Правила по одному на екран.
export function rules({ lesson, idx, exit, skip, onDone }) {
  const sh = shell({ exit, skip })
  let i = 0
  const show = () => {
    sh.bar(i / idx.length, `${i + 1} з ${idx.length}`)
    sh.table(forRule(LESSONS[lesson - 1].rules[idx[i]].title))
    sh.body.innerHTML = `<article class="rule"><p class="ask-top">Урок ${lesson}, правило</p>${ruleHtml(LESSONS[lesson - 1].rules[idx[i]])}<div class="btns"><button type="button" class="main">До вправи</button></div></article>`
    $('.main', sh.body).onclick = go
    scrollTo(0, 0)
  }
  const go = () => {
    if (++i < idx.length) show()
    else { leave(); onDone() }
  }
  onKey(e => {
    if (e.key === 'Escape') exit()
    else if (isEnter(e) && !onButton(e)) { e.preventDefault(); go() }
  })
  show()
}

const taskName = k => k.kind === 'drill' ? drillOf(k).full : k.kind === 'form' || k.kind === 'sentence' ? answersOf(k)[0] : `${WORD[k.key].en}: ${WORD[k.key].uk}`
// Підсумок заняття. Перша кнопка головна, на ній стоїть фокус.
export function result({ title, text = '', stats, buttons }) {
  leave()
  const wrong = stats?.wrong ?? []
  document.title = `${title} · Англійська за 16 уроків`
  $('#app').innerHTML = `<div class="wrap end"><h1>${esc(title)}</h1>${text ? `<p>${esc(text)}</p>` : ''}
    ${stats?.first ? `<p class="score"><b>${stats.ok}</b> з ${stats.first} з першого разу</p>` : ''}
    ${stats?.times?.length ? `<p class="score">Зазвичай <b>${secs(median(stats.times))}</b> на відповідь. ${median(stats.times) <= GOAL_MS ? 'Це вже без роздумів.' : `Мета: до ${secs(GOAL_MS)}`}</p>` : ''}
    ${wrong.length ? `<h2>Варто повторити</h2><ul class="wrong">${wrong.slice(0, 12).map(w => `<li>${speaker(taskName(w.task).split(':')[0])}<span>${esc(taskName(w.task))}</span></li>`).join('')}</ul>` : ''}
    <div class="btns">${buttons.map((b, i) => `<button type="button" class="${i ? '' : 'main'}" data-i="${i}">${esc(b.text)}</button>`).join('')}</div></div>`
  for (const b of $$('.end [data-i]')) b.onclick = buttons[b.dataset.i].go
  $('.end .main').focus({ preventScroll: true })
  scrollTo(0, 0)
}
