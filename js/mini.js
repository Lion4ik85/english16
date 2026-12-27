// Головна таблиця сайту. Її видно повністю під час усього навчання: у завданні без підказки,
// після відповіді й у правилі підсвічено саме ту клітинку, про яку йдеться.
// Правило, яке додає в речення нові слова (him, often, at ten), ставить їх у таблицю на своє місце.
import { esc } from './core.js'
import { TENSE_UK, TYPE_UK, SIGN, COLS } from './tasks.js'

const MANY = ['I', 'you', 'we', 'they'], ONE = ['he', 'she', 'it'], ALL = [...MANY, ...ONE], YWT = ['you', 'we', 'they']
const ONLY = ['один'], PLURAL = ['багато'], ANY = ['будь-скільки']
// Рядок: час, кому підходить, питання, ствердження, заперечення. A — слова перед питанням, M — перед дією, E — після неї.
function rowsOf({ verb, x, there, ask, mid, end }) {
  const wrap = (s, t, y) => { s = typeof s === 'object' ? s[y] ?? s[t] : s; return s ? `\u0001${s}\u0002` : '' }
  const row = (t, who, q, plus, not) => [t, who, ...COLS.map(y => {
    const A = wrap(ask, t, y), M = wrap(mid, t, y), E = wrap(end, t, y)
    const s = { '?': q, '+': plus, '-': not }[y].replace('M', M).replace('E', E)
    return (y === '?' && A ? A + ' ' + s.toLowerCase() : s).replace(/ +/g, ' ').replace(/ \?/, '?').trim()
  })]
  if (there) return [
    row('future', ANY, 'Will there be E?', 'there will be E', 'there will not be E'),
    row('present', ONLY, 'Is there E?', 'there is E', 'there isn\'t E'),
    row('present', PLURAL, 'Are there E?', 'there are E', 'there aren\'t E'),
    row('past', ONLY, 'Was there E?', 'there was E', 'there wasn\'t E'),
    row('past', PLURAL, 'Were there E?', 'there were E', 'there weren\'t E')
  ]
  if (verb?.en === 'be') return [
    row('future', ALL, 'Will … be M E?', 'will be M E', 'will not be M E'),
    row('present', ['I'], 'Am … M E?', 'am M E', 'am not M E'),
    row('present', YWT, 'Are … M E?', 'are M E', 'aren\'t M E'),
    row('present', ONE, 'Is … M E?', 'is M E', 'isn\'t M E'),
    row('past', ['I', ...ONE], 'Was … M E?', 'was M E', 'wasn\'t M E'),
    row('past', YWT, 'Were … M E?', 'were M E', 'weren\'t M E')
  ]
  if (verb?.en === 'can') {
    const o = x ? x[0] : 'дія'
    return [
      row('future', ALL, `Will … be able to ${o}?`, `will be able to ${o}`, `will not be able to ${o}`),
      row('present', ALL, `Can … ${o}?`, `can ${o}`, `can't ${o}`),
      row('past', ALL, `Could … ${o}?`, `could ${o}`, `couldn't ${o}`)
    ]
  }
  const v = verb?.en ?? 'дія'
  return [
    row('future', ALL, `Will … M ${v} E?`, `will M ${v} E`, `will not M ${v} E`),
    row('present', MANY, `Do … M ${v} E?`, `M ${v} E`, `don't M ${v} E`),
    row('present', ONE, `Does … M ${v} E?`, `M ${verb ? addS(v) : `${v} + -s`} E`, `doesn't M ${v} E`),
    row('past', ALL, `Did … M ${v} E?`, `M ${verb ? verb.past : `${v} + -ed`} E`, `didn't M ${v} E`)
  ]
}
const html = s => esc(s).replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>')

// marks: [{ t, y, p }] — час, види речення, займенники. Чого не вказано, підходить будь-що.
// foot: пари «що → на що» під таблицею.
export function mini({ marks = [], foot, ...conf }) {
  const fits = (t, who, y) => marks.some(m => (!m.t || m.t.includes(t)) && (!m.y || m.y.includes(y)) && (!m.p || m.p.some(p => who.includes(p))))
  const one = marks.length === 1 && marks[0].p?.length === 1 ? marks[0].p[0] : null
  const rows = rowsOf(conf)
  return `<table class="mini${marks.length ? ' marked' : ''}"><thead><tr><td></td><td></td>${COLS.map(y => `<th scope="col" aria-label="${TYPE_UK[y]}">${SIGN[y]}</th>`).join('')}</tr></thead><tbody>${rows.map(([t, who, ...cells], i) => {
    const span = rows.filter(r => r[0] === t).length, first = rows[i - 1]?.[0] !== t
    const row = COLS.some(y => fits(t, who, y))
    return `<tr class="${t}${first ? ' first' : ''}">${first ? `<th scope="rowgroup" rowspan="${span}"><span>${TENSE_UK[t]}</span></th>` : ''}
      <td class="who${row ? ' on' : ''}">${who === ALL ? one && row ? `<b>${one}</b>, усі` : 'усі' : who.map(p => p === one && row ? `<b>${p}</b>` : p).join(', ')}</td>${COLS.map((y, n) => {
        const hit = fits(t, who, y)
        return `<td class="${hit ? 'hit' : ''}">${html(hit && one ? cells[n].replace('…', one) : cells[n])}</td>`
      }).join('')}</tr>`
  }).join('')}</tbody></table>${foot ? `<p class="foot">${foot.map(([a, b]) => `<span>${esc(a)} → <mark>${esc(b)}</mark></span>`).join('')}</p>` : ''}`
}

const BE = { en: 'be' }, V = (en, past) => ({ en, past })
const each = words => ALL.map((p, i) => [p, words[i]])
// Правила уроків, які мають у таблиці своє місце. Решта лишає її без змін.
const BY_RULE = {
  'Дев\'ять форм': {},
  'Закінчення -s': { marks: [{ t: ['present'], p: ONE }] },
  'Правильні й неправильні дієслова': { marks: [{ t: ['past'], y: ['+'] }] },
  'Дія саме зараз': { verb: BE, end: 'дія + -ing', marks: [{ t: ['present'] }] },
  'Хто і кого': { end: 'him', foot: each(['me', 'you', 'us', 'them', 'him', 'her', 'it']) },
  'It: усе, що не людина': { marks: [{ p: ['it'] }], foot: [['стіл, книжка, місто', 'it']] },
  'Порядок слів у запитанні': { ask: { '?': 'Where' }, marks: [{ y: ['?'] }] },
  'Скільки': { ask: { '?': 'How many books' }, marks: [{ y: ['?'] }], foot: [['рахуємо', 'how many'], ['не рахуємо', 'how much']] },
  'This, that, these, those': { foot: [['this, that', 'як it'], ['these, those', 'як they']] },
  'To be: бути': { verb: BE },
  'Скорочення': { verb: BE, foot: [['I am', 'I\'m'], ['he is', 'he\'s'], ['she is', 'she\'s'], ['it is', 'it\'s'], ['we are', 'we\'re'], ['you are', 'you\'re'], ['they are', 'they\'re']] },
  'To do: робити і допомагати': { marks: [{ t: ['present', 'past'], y: ['?', '-'] }] },
  'To have: мати': { verb: V('have', 'had') },
  'Have to: доводиться': { verb: V('have', 'had'), end: 'to дія' },
  'Модальні: три правила': { verb: { en: 'can' }, foot: [['must, may, should', 'так само, як can']] },
  'Can, could, be able to': { verb: { en: 'can' } },
  'Like і need: хто підмет': { verb: V('like', 'liked'), end: 'it' },
  'A, an, the': { end: { '?': 'the …', '+': 'a …', '-': 'the …' }, foot: [['один із багатьох', 'a, an'], ['той самий', 'the']] },
  'Де': { verb: BE, end: 'in …', foot: [['всередині', 'in'], ['на', 'on'], ['під', 'under'], ['над', 'over'], ['позаду', 'behind'], ['перед', 'in front of'], ['поруч', 'by, next to'], ['між', 'between']] },
  'Куди і звідки': { end: 'to …', foot: [['куди', 'to'], ['звідки', 'from'], ['додому', 'home, без to']] },
  'З ким, для кого, про що': { end: 'with me', foot: [['з', 'with'], ['без', 'without'], ['для', 'for'], ['про', 'about']] },
  'Дієслова зі своїм прийменником': { verb: V('look', 'looked'), end: 'at me', foot: [['дивитися на', 'look at'], ['шукати', 'look for'], ['слухати', 'listen to'], ['чекати на', 'wait for']] },
  'Чий': { end: 'my …', foot: each(['my', 'your', 'our', 'their', 'his', 'her', 'its']) },
  'Сам': { end: 'myself', foot: each(['myself', 'yourself', 'ourselves', 'themselves', 'himself', 'herself', 'itself']) },
  'Там є': { there: true, end: '…' },
  'There is чи The … is': { there: true, end: 'a …', foot: [['щось нове', 'there is a …'], ['вже відоме', 'the … is']] },
  'Прикметник не змінюється': { verb: BE, end: 'new' },
  'Короткі слова': { verb: BE, end: 'shorter', foot: [['short', 'shorter'], ['найкоротший', 'the shortest']] },
  'Довгі слова': { verb: BE, end: 'more …', foot: [['більш', 'more'], ['найбільш', 'the most']] },
  'Винятки': { verb: BE, end: 'better', foot: [['good', 'better, the best'], ['bad', 'worse, the worst'], ['far', 'further, the furthest']] },
  'Вік': { verb: BE, end: 'forty' },
  'At, on, in': { end: 'at ten', foot: [['точний час', 'at'], ['день, дата', 'on'], ['частина дня, місяць, рік', 'in']] },
  'Без прийменника': { end: { future: 'next week', present: 'this week', past: 'last week' } },
  'Місяці й роки': { end: 'in July', foot: [['місяць, рік', 'in July, in 2019'], ['дата', 'on 5 May']] },
  'Їсти по-англійськи': { verb: V('have', 'had'), end: 'lunch' },
  'If і when про майбутнє': { marks: [{ t: ['future'], y: ['+'] }, { t: ['present'], y: ['+'] }], foot: [['після if, when', 'теперішнє'], ['інша частина', 'will']] },
  'Some, any, no': { end: { '?': 'any …', '+': 'some …', '-': 'any …' } },
  'Багато і мало': { end: { '?': 'many …', '+': 'a lot of …', '-': 'many …' }, foot: [['рахуємо', 'many, few, a few'], ['не рахуємо', 'much, little, a little']] },
  'Роби, не роби': { marks: [{ t: ['present'], y: ['+', '-'], p: MANY }], foot: [['роби', 'дія!'], ['не роби', 'Don\'t дія!']] },
  'Давайте': { foot: [['давайте', 'Let\'s дія'], ['давайте не', 'Let\'s not дія']] },
  'Every, some, any, no': { end: { '?': 'anything', '+': 'something', '-': 'anything' } },
  'Дієслово після everybody': { marks: [{ t: ['present'], p: ONE }], foot: [['everybody, somebody, nobody', 'як he']] },
  'Як утворити': { end: 'quietly', foot: [['quiet', 'quietly'], ['easy', 'easily'], ['good', 'well'], ['fast', 'fast']] },
  'Hard і hardly': { end: 'hard', foot: [['старанно, після дії', 'hard'], ['ледве, перед дією', 'hardly']] },
  'Порівняння': { end: 'faster', foot: [['fast', 'faster'], ['quietly', 'more quietly'], ['well', 'better'], ['badly', 'worse']] },
  'Місце в реченні': { mid: 'often', foot: [['перед дією', 'often, usually, always, never'], ['з be після нього', 'is often']] },
  'Too, enough, very': { verb: BE, end: 'very …', foot: [['дуже', 'very …'], ['занадто', 'too …'], ['достатньо', '… enough']] },
  'Також': { end: { '?': 'too', '+': 'too', '-': 'either' }, foot: [['перед дією', 'also'], ['у кінці', 'too']] },
  'As і like': { end: 'like me' },
  'Що це': { verb: V('give', 'gave'), end: 'up' },
  'Куди ставити займенник': { verb: V('give', 'gave'), end: 'it back' },
  'Сторони світу': { verb: BE, end: 'in the north', foot: [['де', 'in the north'], ['куди', 'to the north']] },
  'Яка погода': { verb: BE, end: 'cold', marks: [{ p: ['it'] }] },
  'Rain, raining, rainy': { verb: V('rain', 'rained'), marks: [{ p: ['it'] }], foot: [['зараз', 'it\'s raining'], ['погода', 'it\'s rainy']] }
}
export const forRule = title => BY_RULE[title] ?? {}
export const RULES_WITH_TABLE = Object.keys(BY_RULE)
