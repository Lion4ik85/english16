// Головна таблиця сайту. Її видно повністю під час усього навчання: у завданні без підказки,
// після відповіді й у правилі підсвічено саме ту клітинку, про яку йдеться.
import { esc } from './core.js'
import { TENSE_UK, TYPE_UK, SIGN, COLS } from './tasks.js'

const MANY = ['I', 'you', 'we', 'they'], ONE = ['he', 'she', 'it'], ALL = [...MANY, ...ONE]
// Рядок: час, кому підходить, питання, ствердження, заперечення.
const BE = [
  ['future', ALL, 'Will … be?', 'will be', 'will not be'],
  ['present', ['I'], 'Am …?', 'am', 'am not'],
  ['present', ['you', 'we', 'they'], 'Are …?', 'are', 'aren\'t'],
  ['present', ONE, 'Is …?', 'is', 'isn\'t'],
  ['past', ['I', ...ONE], 'Was …?', 'was', 'wasn\'t'],
  ['past', ['you', 'we', 'they'], 'Were …?', 'were', 'weren\'t']
]
function rowsOf(verb, x) {
  if (verb?.en === 'be') return BE
  if (verb?.en === 'can') {
    const o = x ? x[0] : 'дія'
    return [
      ['future', ALL, `Will … be able to ${o}?`, `will be able to ${o}`, `will not be able to ${o}`],
      ['present', ALL, `Can … ${o}?`, `can ${o}`, `can't ${o}`],
      ['past', ALL, `Could … ${o}?`, `could ${o}`, `couldn't ${o}`]
    ]
  }
  const v = verb?.en ?? 'дія'
  return [
    ['future', ALL, `Will … ${v}?`, `will ${v}`, `will not ${v}`],
    ['present', MANY, `Do … ${v}?`, v, `don't ${v}`],
    ['present', ONE, `Does … ${v}?`, verb ? addS(v) : `${v} + -s`, `doesn't ${v}`],
    ['past', ALL, `Did … ${v}?`, verb ? verb.past : `${v} + -ed`, `didn't ${v}`]
  ]
}
// marks: [{ t, y, p }] — час, види речення, займенники. Чого не вказано, підходить будь-що.
export function mini({ verb, x, marks = [] }) {
  const fits = (t, who, y) => marks.some(m => (!m.t || m.t.includes(t)) && (!m.y || m.y.includes(y)) && (!m.p || m.p.some(p => who.includes(p))))
  const one = marks.length === 1 && marks[0].p?.length === 1 ? marks[0].p[0] : null
  const rows = rowsOf(verb, x)
  return `<table class="mini${marks.length ? ' marked' : ''}"><thead><tr><td></td><td></td>${COLS.map(y => `<th scope="col" aria-label="${TYPE_UK[y]}">${SIGN[y]}</th>`).join('')}</tr></thead><tbody>${rows.map(([t, who, ...cells], i) => {
    const span = rows.filter(r => r[0] === t).length, first = rows[i - 1]?.[0] !== t
    const row = COLS.some(y => fits(t, who, y))
    return `<tr class="${t}${first ? ' first' : ''}">${first ? `<th scope="rowgroup" rowspan="${span}"><span>${TENSE_UK[t]}</span></th>` : ''}
      <td class="who${row ? ' on' : ''}">${who === ALL ? one && row ? `<b>${one}</b>, усі` : 'усі' : who.map(p => p === one && row ? `<b>${p}</b>` : p).join(', ')}</td>${COLS.map((y, n) => {
        const hit = fits(t, who, y)
        return `<td class="${hit ? 'hit' : ''}">${esc(hit && one ? cells[n].replace('…', one) : cells[n])}</td>`
      }).join('')}</tr>`
  }).join('')}</tbody></table>`
}

// Правила уроків, які видно в цій таблиці.
const BY_RULE = {
  'Дев\'ять форм': {},
  'Закінчення -s': { marks: [{ t: ['present'], p: ONE }] },
  'Правильні й неправильні дієслова': { marks: [{ t: ['past'], y: ['+'] }] },
  'Порядок слів у запитанні': { marks: [{ y: ['?'] }] },
  'To be: бути': { verb: { en: 'be' } },
  'To do: робити і допомагати': { marks: [{ t: ['present', 'past'], y: ['?', '-'] }] },
  'Can, could, be able to': { verb: { en: 'can' } }
}
export const forRule = title => BY_RULE[title] ?? {}
export const RULES_WITH_TABLE = Object.keys(BY_RULE)
