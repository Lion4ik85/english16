// Запуск і навігація за адресою після #.
import { $, loadData, leave, say, toast } from './core.js'
import { state, save, whenSaveFails } from './store.js'
import * as v from './views.js'

const NAV = [
  ['today', 'Сьогодні', '<path d="M5 6h14v13H5zM5 10h14M9 3.500v4M15 3.500v4"/>'],
  ['lessons', 'Уроки', '<path d="M12 6.500C10 5 7 5 4 5.500v12.500c3-.5 6-.5 8 1 2-1.500 5-1.500 8-1V5.500c-3-.5-6-.5-8 1zM12 6.500V19"/>'],
  ['trainer', 'Тренажер', '<path d="M4 4h16v16H4zM9.300 4v16M14.700 4v16M4 9.300h16M4 14.700h16"/>'],
  ['words', 'Слова', '<path d="M8 4.500h11.500V16M4.500 8H16v11.500H4.500z"/>'],
  ['verbs', 'Дієслова', '<path d="M4 6h16M4 12h16M4 18h10"/>'],
  ['progress', 'Прогрес', '<path d="M5 20v-7M12 20V5M19 20v-11"/>']
]
$('#nav').innerHTML = NAV.map(([k, t, d]) => `<a href="#/${k}" data-nav="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${t}</span></a>`).join('')

function route() {
  leave()
  const [a = 'today', b, c, d] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  const pages = {
    today: () => b === 'go' ? v.todayGo() : v.today(),
    lessons: v.lessons,
    lesson: () => c ? v.lessonGo(Number(b), c, d) : v.lesson(Number(b)),
    trainer: () => b ? v.trainerGo(b, c) : v.trainer(),
    words: () => b ? v.wordsGo(b) : v.words(),
    verbs: () => c === 'go' ? v.verbGo(b) : b ? v.verb(b) : v.verbs(),
    progress: v.progressPage
  }
  const page = pages[a] ? a : 'today'
  for (const el of document.querySelectorAll('[data-nav]')) {
    if (el.dataset.nav === (page === 'lesson' ? 'lessons' : page)) el.setAttribute('aria-current', 'page')
    else el.removeAttribute('aria-current')
  }
  pages[page]()
  if (document.body.classList.contains('session')) document.title = 'Заняття · Англійська за 16 уроків'
  else if (!$('.end')) {
    scrollTo(0, 0)
    document.title = `${$('#app h1')?.textContent ?? ''} · Англійська за 16 уроків`
  }
}

const drawRate = () => {
  const r = state.settings.rate
  $('#rate').textContent = `Звук ${r}×`
  $('#rate').setAttribute('aria-label', `Швидкість озвучення ${r}. Перемкнути`)
}
$('#theme').onclick = v.toggleTheme
$('#rate').onclick = () => { state.settings.rate = state.settings.rate === 1 ? 0.8 : 1; save(); drawRate() }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]')
  if (b) say(b.dataset.say)
})
whenSaveFails(() => toast('Прогрес не зберігся: браузер не дає місця. Збережіть копію у файл.'))

try {
  await loadData()
  v.applyTheme()
  drawRate()
  addEventListener('hashchange', route)
  route()
} catch (e) {
  console.error(e)
  $('#app').innerHTML = '<div class="wrap"><h1>Не вдалося відкрити уроки</h1><p>Оновіть сторінку. Якщо не допоможе, перевірте, що поруч є файл data/english16-data.json.</p></div>'
}

if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Офлайн-режим не ввімкнувся:', e))
