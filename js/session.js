// Екрани занять: черга завдань, аркуш «дев'ять речень», правила по одному, підсумки.
import { $, $$, esc, onKey, onLeave, leave, say, speaker, WORD, pastSound, LESSONS } from './core.js'
import { state, save, introduce, gradeCard, lessonState } from './store.js'
import { answersOf, isRight, record, accept, reason, options, promptHtml, signHtml, askFor, same, hasCyrillic, soundOf, nineForms, ukOf, gap, card, cardSide } from './tasks.js'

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
  app.innerHTML = `<div class="run">
    <div class="run-h"><button type="button" class="plain" id="run-exit">Вийти</button>
      <div class="bar" role="progressbar" aria-label="Поступ заняття" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <span id="run-n"></span>${skip ? `<button type="button" class="plain" id="run-skip">${esc(skip.text)}</button>` : ''}</div>
    <div id="run-b"></div></div>`
  $('#run-exit').onclick = exit
  if (skip) $('#run-skip').onclick = skip.go
  scrollTo(0, 0)
  return {
    body: $('#run-b'),
    bar(share, text) {
      const p = Math.round(Math.min(1, share) * 100)
      $('.run-h .bar i').style.width = p + '%'
      $('.run-h .bar').setAttribute('aria-valuenow', p)
      $('#run-n').textContent = text
    }
  }
}

// Поле відповіді. Один і той самий input живе все заняття, щоб телефон не ховав клавіатуру.
function answerBox({ onResult, onFlip, onNext, quick = false, instantOk = false }) {
  const el = document.createElement('div')
  el.className = 'ans'
  el.innerHTML = `<form autocomplete="off"><input id="answer" type="text" lang="en" aria-label="Відповідь англійською" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go">
      <button class="main">Перевірити</button></form>
    <div class="opts"></div><div class="fb" aria-live="polite"></div>
    <div class="tools"><button type="button" class="link" data-a="dunno">Не знаю</button><button type="button" class="link" data-a="mode"></button></div>`
  const input = $('input', el), go = $('form button', el), opts = $('.opts', el), fb = $('.fb', el), tools = $('.tools', el)
  let task, phase = 'ask', given = ''

  const byChoice = () => state.settings.input === 'choice' && task.kind === 'form'
  function draw() {
    const c = byChoice()
    $('form', el).hidden = c
    opts.hidden = !c
    $('[data-a=mode]', el).textContent = c ? 'Вводити з клавіатури' : 'Вибір із чотирьох'
    $('[data-a=mode]', el).hidden = task.kind !== 'form'
    if (c) opts.innerHTML = options(task).map((o, i) => `<button type="button" data-o="${esc(o)}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')
    else input.focus({ preventScroll: true })
  }
  function check(text) {
    given = text.trim()
    const ok = given !== '' && isRight(task, given)
    if (instantOk && ok || quick) { onResult(ok, given); return onNext(ok) }
    phase = 'done'
    tools.hidden = true
    go.textContent = 'Далі'
    const right = answersOf(task)
    const best = right.find(a => same(a, given)) ?? right[0]
    const t = task.kind === 'form' ? task.t : ''
    fb.className = 'fb ' + (ok ? 'ok' : 'no')
    fb.innerHTML = `<p class="verdict">${ok ? 'Правильно' : given ? 'Не так' : 'Запам\'ятайте'}</p>
      <p class="right ${t}"><span>${esc(best)}</span>${speaker(task.kind === 'form' ? soundOf(task) : best, best)}</p>
      ${!ok && right.length > 1 ? `<p>Або: ${right.filter(a => a !== best).map(esc).join(' / ')}</p>` : ''}
      ${!ok && task.kind === 'form' ? `<p>${esc(reason(task))}</p>` : ''}
      ${!ok && given ? `<p class="yours">Ваша відповідь: <s>${esc(given)}</s></p>` : ''}
      ${!ok && given && task.kind === 'sentence' ? '<button type="button" id="mine">Мій варіант теж правильний</button>' : ''}`
    if (byChoice()) {
      for (const b of $$('button', opts)) {
        b.disabled = true
        if (same(b.dataset.o, best)) b.classList.add('ok')
        else if (b.dataset.o === given) b.classList.add('no')
      }
      fb.insertAdjacentHTML('beforeend', '<button type="button" class="main" id="next">Далі</button>')
      $('#next', fb).onclick = next
      $('#next', fb).focus()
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
  opts.onclick = e => { const b = e.target.closest('[data-o]'); if (b && phase === 'ask') check(b.dataset.o) }
  tools.onclick = e => {
    const a = e.target.dataset.a
    if (a === 'dunno') check('')
    if (a === 'mode') { state.settings.input = state.settings.input === 'choice' ? 'type' : 'choice'; save(); draw() }
  }
  return {
    el,
    ask(k) {
      task = k; phase = 'ask'; given = ''
      input.value = ''
      input.placeholder = askFor(k)
      go.textContent = 'Перевірити'
      tools.hidden = false
      if (!quick) { fb.className = 'fb'; fb.innerHTML = '' }
      draw()
    },
    note(html) { fb.className = 'fb'; fb.innerHTML = html },
    key(e) {
      if (phase === 'ask' && byChoice() && /^[1-4]$/.test(e.key)) { const b = $$('button', opts)[e.key - 1]; if (b) { e.preventDefault(); check(b.dataset.o) } }
      else if (isEnter(e) && !onButton(e) && e.target !== input) { e.preventDefault(); phase === 'done' ? next() : input.focus() }
    }
  }
}

const cardHtml = (w, side) => side === 'en'
  ? `<p class="big">${esc(w.en)} ${speaker(w.en)}</p><p class="ipa">/${esc(w.ipa)}/</p>`
  : `<p class="big">${esc(w.uk)}</p>`

// Черга завдань. seconds + make — заняття на час, інакше йдемо до кінця черги.
export function run({ queue = [], make, seconds = 0, spent = 0, speed = false, exit, skip, onTick, onDone }) {
  const sh = shell({ exit, skip })
  const pend = [...queue], stats = { first: 0, ok: 0, all: 0, right: 0, done: 0, wrong: [] }
  let cur, el = spent, over = false, redo = null

  sh.body.innerHTML = '<div class="prompt"></div>'
  const box = answerBox({ onResult, onFlip, onNext: next, quick: speed })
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
  function onResult(ok, given) {
    record(cur, ok)
    count(ok, given)
    if (speed) box.note(ok ? '<p class="verdict ok">Правильно</p>' : `<p>Правильно було: <b>${esc(answersOf(cur)[0])}</b></p>`)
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
    const isCard = cur.kind === 'card' || cur.kind === 'new'
    box.el.hidden = isCard
    cardEl.hidden = !isCard
    prompt.innerHTML = isCard ? '' : promptHtml(cur)
    isCard ? showCard() : box.ask(cur)
    scrollTo(0, 0)
  }
  function finish() {
    if (over) return
    over = true
    leave()
    onDone(stats)
  }

  // Картки слів
  let onCardKey = () => {}
  function showCard() {
    const w = WORD[cur.key], where = `<p class="ask-top">${esc(w.topic)}${cur.kind === 'new' ? ', нове слово' : ''}</p>`
    if (cur.kind === 'new') {
      cardEl.innerHTML = `${where}${cardHtml(w, 'en')}<p class="big uk">${esc(w.uk)}</p>
        <div class="btns"><button type="button" class="main" data-g="seen">Далі</button></div>`
      const seen = () => { introduce(w.key); pend.splice(slot(pend), 0, { ...card(w.key), back: true }); next() }
      $('[data-g=seen]', cardEl).onclick = seen
      onCardKey = e => { if (isEnter(e)) { e.preventDefault(); seen() } }
    } else {
      const side = cur.again ? 'uk' : cardSide(w.key)
      cardEl.innerHTML = `${where}${cardHtml(w, side)}<div class="btns"><button type="button" class="main" data-g="show">Показати</button></div>`
      const show = () => {
        cardEl.innerHTML = `${where}${cardHtml(w, 'en')}<p class="big uk">${esc(w.uk)}</p>
          <div class="btns two"><button type="button" data-g="no">Не згадав<kbd>1</kbd></button><button type="button" class="main" data-g="yes">Згадав<kbd>2</kbd></button></div>`
        const grade = ok => { gradeCard(w.key, ok); count(ok, ''); next() }
        $('[data-g=no]', cardEl).onclick = () => grade(false)
        $('[data-g=yes]', cardEl).onclick = () => grade(true)
        onCardKey = e => {
          if (e.key === '1') grade(false)
          else if (e.key === '2') grade(true)
          else if (isEnter(e)) { e.preventDefault(); grade(true) }
        }
        $('[data-g=yes]', cardEl).focus({ preventScroll: true })
      }
      $('[data-g=show]', cardEl).onclick = show
      onCardKey = e => { if (isEnter(e)) { e.preventDefault(); show() } }
    }
    $('.main', cardEl).focus({ preventScroll: true })
  }

  onKey(e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Escape') return exit()
    if (e.target.closest?.('#run-exit, #run-skip')) return
    if (cardEl.hidden) return box.key(e)
    if (/^[sі]$/i.test(e.key) && $('.say', cardEl)) return say(WORD[cur.key].en)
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
export function sheet({ verb, exit, skip, onDone }) {
  const sh = shell({ exit, skip })
  const tasks = nineForms(verb), stats = { first: 0, ok: 0, all: 0, wrong: [] }
  let i = -1
  sh.body.innerHTML = `<div class="verb-h"><p class="big">${esc(verb.en)} ${speaker(verb.en)}</p><p><span class="ipa">/${esc(verb.ipa)}/</span> ${esc(verb.uk)}</p>
    <details><summary>Підглянути форми</summary><p>${[verb.en, verb.past, verb.participle].filter(Boolean).map(esc).join(' – ')} ${speaker(pastSound(verb), verb.past)}</p></details></div>
    <ol class="rows"></ol>`
  const list = $('.rows', sh.body)
  const row = k => { const li = document.createElement('li'); li.innerHTML = `<p class="uk">${signHtml(k)}<span>${esc(ukOf(k))}</span></p>`; k.li = li; return li }
  list.append(...tasks.map(row))

  const box = answerBox({
    instantOk: true,
    onResult(ok, given) {
      const k = tasks[i]
      record(k, ok)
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
      lessonState(verb.lesson).v[verb.en] = 1
      save()
      leave()
      return onDone(stats)
    }
    const { li } = tasks[i]
    li.classList.add('on')
    li.append(box.el)
    box.ask(tasks[i])
    li.scrollIntoView({ block: i ? 'center' : 'nearest' })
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
    sh.body.innerHTML = `<article class="rule"><p class="ask-top">Урок ${lesson}, правило</p>${ruleHtml(LESSONS[lesson - 1].rules[idx[i]])}<div class="btns"><button type="button" class="main">Зрозуміло</button></div></article>`
    $('.main', sh.body).onclick = go
    scrollTo(0, 0)
  }
  const go = () => {
    lessonState(lesson).r[idx[i]] = 1
    save()
    if (++i < idx.length) show()
    else { leave(); onDone() }
  }
  onKey(e => {
    if (e.key === 'Escape') exit()
    else if (isEnter(e) && !onButton(e)) { e.preventDefault(); go() }
  })
  show()
}

const taskName = k => k.kind === 'form' || k.kind === 'sentence' ? answersOf(k)[0] : `${WORD[k.key].en}: ${WORD[k.key].uk}`
// Підсумок заняття. Перша кнопка головна, на ній стоїть фокус.
export function result({ title, text = '', stats, buttons }) {
  leave()
  const wrong = stats?.wrong ?? []
  document.title = `${title} · Англійська за 16 уроків`
  $('#app').innerHTML = `<div class="wrap end"><h1>${esc(title)}</h1>${text ? `<p>${esc(text)}</p>` : ''}
    ${stats?.first ? `<p class="score"><b>${stats.ok}</b> з ${stats.first} з першого разу</p>` : ''}
    ${wrong.length ? `<h2>Варто повторити</h2><ul class="wrong">${wrong.slice(0, 12).map(w => `<li>${speaker(taskName(w.task).split(':')[0])}<span>${esc(taskName(w.task))}</span></li>`).join('')}</ul>` : ''}
    <div class="btns">${buttons.map((b, i) => `<button type="button" class="${i ? '' : 'main'}" data-i="${i}">${esc(b.text)}</button>`).join('')}</div></div>`
  for (const b of $$('.end [data-i]')) b.onclick = buttons[b.dataset.i].go
  $('.end .main').focus({ preventScroll: true })
  scrollTo(0, 0)
}
