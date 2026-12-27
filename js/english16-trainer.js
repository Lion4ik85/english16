// Тренажер дев'яти форм. Працює у браузері та в Node.
// verb: { en, past } з english16-data.json. Для be і can є окремі гілки.
const PRONOUNS = ['I', 'you', 'he', 'she', 'it', 'we', 'they'];
const TENSES = ['future', 'present', 'past'];
const TYPES = ['+', '-', '?'];
const third = p => ['he', 'she', 'it'].includes(p);

function addS(v) {
  if (v === 'have') return 'has';
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + 'es';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
  return v + 's';
}

function build(verb, pronoun, tense, type, object = '') {
  const o = object ? ' ' + object : '';
  const v = verb.en, p = pronoun;
  let a, rest;
  if (v === 'be') {
    a = tense === 'future' ? 'will'
      : tense === 'present' ? (p === 'I' ? 'am' : third(p) ? 'is' : 'are')
      : (p === 'I' || third(p)) ? 'was' : 'were';
    rest = tense === 'future' ? 'be' : '';
  } else if (v === 'can') {
    if (tense === 'future') { a = 'will'; rest = 'be able to'; }
    else { a = tense === 'present' ? 'can' : 'could'; rest = ''; }
  } else {
    if (type === '+' && tense === 'present') return cap(`${p} ${third(p) ? addS(v) : v}${o}.`);
    if (type === '+' && tense === 'past') return cap(`${p} ${verb.past}${o}.`);
    a = tense === 'future' ? 'will' : tense === 'past' ? 'did' : third(p) ? 'does' : 'do';
    rest = v;
  }
  const tail = (rest ? ' ' + rest : '') + o;
  if (type === '+') return cap(`${p} ${a}${tail}.`);
  if (type === '-') return cap(`${p} ${a === 'can' ? 'cannot' : a + ' not'}${tail}.`);
  return cap(`${a} ${p}${tail}?`);
}

function cap(s) { return s[0].toUpperCase() + s.slice(1); }

// Однаково приймає повні й скорочені форми, різні апострофи, регістр і крапку в кінці.
function normalize(s) {
  return s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?,…]/g, ' ')
    .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not')
    .replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will')
    .replace(/\blet's\b/g, 'let us').replace(/\b(he|she|it|what|where|who|there|that)'s\b/g, '$1 is')
    .replace(/\s+/g, ' ').trim();
}
const check = (answer, expected) => normalize(answer) === normalize(expected);

// Українське завдання для тих самих дев'яти форм: buildUk(verb, 'she', 'past', '-') дає «Вона не приходила.»
// verb.ukForms = { inf, ya, vin, vony, past: [він, вона, воно, вони] }
const UK = { I: 'я', you: 'ти', he: 'він', she: 'вона', it: 'воно', we: 'ми', they: 'вони' };
const BUDU = { I: 'буду', you: 'будеш', he: 'буде', she: 'буде', it: 'буде', we: 'будемо', they: 'будуть' };

function ukPresent(f, p) {
  if (p === 'I') return f.ya;
  if (p === 'they') return f.vony;
  if (p !== 'you' && p !== 'we') return f.vin;
  if (f.inf === 'їсти') return p === 'you' ? 'їси' : 'їмо';
  const refl = f.vin.endsWith('ться');
  const base = refl ? f.vin.slice(0, -4) : f.vin.replace(/ть$/, '');
  return base + (p === 'you' ? 'ш' : 'мо') + (refl ? 'ся' : '');
}

function buildUk(verb, pronoun, tense, type) {
  const f = verb.ukForms, p = pronoun;
  let v;
  if (verb.en === 'be') {
    const past = { he: 'був', she: 'була', it: 'було', I: 'був', you: 'був' }[p] || 'були';
    v = (tense === 'future' ? BUDU[p] + ' ' : tense === 'past' ? past + ' ' : '') + 'вдома';
  } else if (tense === 'future') v = `${BUDU[p]} ${f.inf}`;
  else if (tense === 'present') v = ukPresent(f, p);
  else v = f.past[{ she: 1, it: 2, we: 3, they: 3 }[p] || 0];
  return cap(`${UK[p]} ${type === '-' ? 'не ' : ''}${v}${type === '?' ? '?' : '.'}`);
}

if (typeof module !== 'undefined') module.exports = { buildUk, PRONOUNS, TENSES, TYPES, build, normalize, check, addS };
