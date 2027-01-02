// Слова, які легко сплутати. Рядок — група; слово: чим відрізняється | приклад.
import { esc } from './core.js'
const TEXT = `
learn: навчитися чогось, засвоїти, важливий результат | I learned to swim. ;; study: займатися, вивчати предмет, важливий процес | I study English every day. ;; teach: навчати когось іншого | She teaches me English.
say: сказати щось, після нього самі слова | He said "hello". ;; tell: сказати комусь, розповісти, після нього людина | Tell me the truth. ;; speak: розмовляти, говорити мовою | I speak English. ;; discuss: обговорювати щось разом, без about | We discussed the plan.
look: дивитися, спрямувати погляд навмисно | Look at me! ;; see: бачити, саме потрапляє в очі | I see a bird.
listen: слухати уважно, навмисно | I listen to music. ;; hear: чути, звук долинає сам | I hear a noise.
lend: позичити комусь, віддати на час | Can you lend me your pen? ;; borrow: позичити в когось, взяти на час | Can I borrow your pen?
love: дуже любити, кохати | I love my family. ;; like: подобатися, любити спокійніше | I like tea. ;; enjoy: насолоджуватися тим, що робиш | I enjoy cooking.
make: робити, щоб з'явилося щось нове | I made a cake. ;; do: виконувати дію або роботу | I do my homework.
come: рухатися сюди, до того, хто говорить | Come here! ;; go: рухатися звідси, в інше місце | Go home! ;; walk: іти пішки, гуляти | We walk in the park. ;; travel: подорожувати, далека дорога | We travel a lot.
bring: принести сюди | Bring me some water. ;; take: узяти, віднести звідси | Take an umbrella. ;; get: отримати | I got a letter. ;; give: дати іншому | Give me the book.
start: починати, розмовне, також про машину | Start the car. ;; begin: починати, те саме, трохи офіційніше, неправильне дієслово | The film began. ;; finish: закінчити до кінця | I finished the book. ;; stop: припинити, зупинитися | Stop here!
cook: готувати їжу на вогні | I cook dinner. ;; prepare: готувати, робити все потрібне заздалегідь | I prepared the documents.
know: знати факт або людину | I know him. ;; understand: розуміти зміст | I understand you. ;; remember: пам'ятати, не забути | I remember your name.
think: думати, мати думку | I think it's good. ;; believe: вірити, вважати правдою | I believe you. ;; hope: сподіватися на добре | I hope you're well. ;; dream: мріяти або бачити сон | I dream about the sea.
choose: вибрати один із варіантів | Choose a colour. ;; decide: вирішити, що робити | I decided to stay.
buy: купувати, віддаєте гроші й берете річ | I bought a car. ;; sell: продавати, віддаєте річ | He sold his car. ;; pay: платити, віддавати гроші за щось | I paid for dinner. ;; spend: витрачати гроші або час | I spent ten dollars. ;; order: замовити | We ordered pizza.
lose: загубити або програти | I lost my key. ;; find: знайти | I found my key. ;; win: виграти | We won! ;; forget: забути | I forgot my key at home.
stay: лишатися на місці | Stay here. ;; leave: піти або залишити щось | I left my bag at home. ;; wait: чекати на когось, з for | Wait for me.
wear: носити, бути вдягненим | She wears a red dress. ;; dress: одягатися, сама дія | He dressed quickly. ;; hold: тримати в руках | Hold my bag. ;; keep: зберігати в себе, не віддавати | Keep the change.
show: показати | Show me your ticket. ;; hide: сховати | Hide the money. ;; explain: пояснити словами | Explain the rule to me.
ask: питати або просити | Ask me a question. ;; answer: відповідати | Answer the question. ;; advise: радити, як краще | I advise you to rest. ;; propose: пропонувати план чи ідею | He proposed a new plan.
want: хотіти | I want tea. ;; need: потребувати, без цього ніяк | I need a doctor.
live: жити | I live in Kyiv. ;; stay: зупинитися на час | I stayed at a hotel.
meet: зустрітися, познайомитися | We met in May. ;; visit: відвідати когось або місце | I visited my uncle. ;; call: подзвонити | Call me tomorrow.
run: бігти | I run every morning. ;; hurry: поспішати | Hurry, we're late! ;; move: рухатися, переїжджати | Don't move! ;; turn: повертати | Turn left. ;; push: штовхати від себе | Push the door.
fly: летіти | Birds fly. ;; drive: вести машину | I drive to work. ;; swim: плавати на воді | I swim in the sea. ;; dive: пірнати вниз, під воду | He dived into the lake. ;; jump: стрибати | The cat jumped.
sit: сидіти | Sit on the chair. ;; stand: стояти | Stand up! ;; lie: лежати | Lie on the bed. ;; sleep: спати | I sleep eight hours. ;; fall: падати | He fell down.
laugh: сміятися | We laughed a lot. ;; cry: плакати | The baby is crying. ;; worry: хвилюватися | Don't worry. ;; feel: почуватися, відчувати | I feel good.
become: стати кимось | She became a doctor. ;; change: змінити | I changed my plan. ;; grow: рости | Trees grow slowly. ;; develop: розвивати, поступово покращувати | We develop software.
agree: погодитися | I agree with you. ;; promise: пообіцяти | I promise to help. ;; refuse: відмовитися | He refused to go. ;; apologize: перепросити самому | I apologized to her. ;; forgive: пробачити іншому | I forgave him.
let: дозволити | Let me go. ;; help: допомогти | Help me, please. ;; use: користуватися | I use this phone. ;; try: пробувати, намагатися | Try again. ;; check: перевірити | Check your answer.
open: відкрити | Open the door. ;; close: закрити | Close the window. ;; put: покласти | Put it on the table. ;; set: установити, налаштувати | I set the alarm.
many: багато, коли рахуємо | many books ;; much: багато, коли не рахуємо | much water ;; few: мало, коли рахуємо | few people ;; little: мало, коли не рахуємо | little time ;; a few: кілька, але є | a few friends ;; a little: трохи, але є | a little milk
some: трохи, у ствердженні | I have some milk. ;; any: у питанні й запереченні | Do you have any milk? ;; no: зовсім немає | There is no milk.
other: інші, решта | other people ;; another: ще один або інший один | another cup ;; different: не такий самий, різний | a different colour ;; the same: той самий | the same house
also: також, стоїть перед дією | I also work here. ;; too: теж, стоїть у кінці | I work here too.
very: дуже | very good ;; too: занадто, це вже погано | too hot ;; enough: достатньо | old enough ;; quite: досить, доволі | quite good ;; rather: доволі, часто про неприємне | rather cold ;; extremely: надзвичайно | extremely hard
hard: старанно, важко | I work hard. ;; hardly: ледве, майже не | I can hardly hear.
late: пізно | He came late. ;; lately: останнім часом | I'm tired lately. ;; recently: нещодавно | We moved recently. ;; soon: скоро | See you soon.
still: досі, дія триває | He is still sleeping. ;; already: вже, сталося | I have already finished. ;; just: щойно, просто | I have just come. ;; finally: нарешті | We finally won.
always: завжди | I always smile. ;; usually: зазвичай | I usually walk. ;; often: часто | I often read. ;; sometimes: іноді | I sometimes cook. ;; rarely: рідко | I rarely drive. ;; never: ніколи | I never smoke.
then: потім або тоді | Eat, then sleep. ;; than: ніж, у порівнянні | bigger than me ;; that: що, той | I know that he's here.
before: до, перед | before lunch ;; after: після | after work ;; when: коли | when I come ;; if: якщо | if it rains
here: тут, близько | Come here. ;; there: там, далі | Go there. ;; this: цей, близько | this book ;; that: той, далі | that house ;; these: ці | these books ;; those: ті | those houses
over: над, не торкаючись | a lamp over the table ;; on: на поверхні | a cup on the table ;; in: усередині | in the box ;; under: під | under the bed ;; behind: позаду | behind the house ;; in front of: попереду | in front of the house ;; by: поруч | by the river ;; between: між двома | between us
to: куди | to work ;; from: звідки | from work ;; with: разом з | with me ;; without: без | without sugar ;; for: для | for you ;; about: про | about love
above: вище, вгорі | the sky above ;; below: нижче, внизу | the street below ;; up: рух угору | Go up. ;; down: рух униз | Go down. ;; high: високо | fly high ;; low: низько | fly low
inside: усередині будівлі | It's warm inside. ;; outside: надворі | It's cold outside. ;; far: далеко | It's far. ;; close: близько | It's close.
arm: рука від плеча | a strong arm ;; hand: кисть з пальцями | Give me your hand. ;; leg: нога цілком | long legs ;; foot: ступня | My foot hurts.
food: їжа взагалі | I like this food. ;; meal: один прийом їжі | three meals a day ;; breakfast: зранку | breakfast at eight ;; lunch: удень | lunch at one ;; dinner: увечері | dinner at seven
road: дорога між місцями, для машин | the road to Lviv ;; street: вулиця в місті з будинками | I live in this street. ;; avenue: проспект, широка вулиця | a long avenue ;; square: площа | the main square
trip: поїздка туди й назад | a trip to Rome ;; flight: рейс літака | My flight is at ten. ;; ticket: квиток | I have a ticket. ;; boarding pass: талон для посадки | Show your boarding pass.
suitcase: валіза для речей | a heavy suitcase ;; backpack: рюкзак на спину | a school backpack ;; bag: сумка, пакет | a small bag
plant: завод, великий, ще й рослина | a power plant ;; factory: фабрика, де роблять товари | a shoe factory
shop: магазин | a small shop ;; supermarket: великий магазин їжі | I go to the supermarket. ;; market: ринок, базар | fresh food at the market ;; shopping centre: багато магазинів в одній будівлі | a new shopping centre
sale: розпродаж, подія | a winter sale ;; discount: знижка, на скільки дешевше | a ten percent discount ;; price: ціна | a good price ;; receipt: чек після оплати | Keep the receipt.
customer: покупець | a happy customer ;; shop assistant: продавець | Ask the shop assistant.
cinema: кіно | We saw a film at the cinema. ;; theatre: театр | a play at the theatre
skirt: спідниця | a short skirt ;; shirt: сорочка | a white shirt ;; blouse: блузка | a silk blouse ;; dress: сукня | a red dress
coat: довге тепле пальто | a winter coat ;; jacket: коротка куртка | a leather jacket ;; suit: костюм | a black suit
shoes: туфлі, будь-яке взуття | new shoes ;; boots: чоботи, черевики | winter boots ;; socks: шкарпетки | warm socks
ocean: океан | the Atlantic Ocean ;; sea: море | the Black Sea ;; lake: озеро | a small lake ;; river: річка | a long river ;; beach: пляж | We lie on the beach.
mountain: гора | a high mountain ;; hill: пагорб, нижчий за гору | a green hill ;; forest: ліс | a dark forest ;; tree: дерево | an old tree
house: окремий будинок | a house with a garden ;; flat: квартира | a flat on the third floor ;; room: кімната | a big room
rain: дощ | I like rain. ;; storm: буря, гроза | a strong storm ;; lightning: блискавка | I saw lightning. ;; fog: туман | thick fog ;; snow: сніг | white snow
father: батько | my father ;; mother: мати | my mother ;; parents: батьки, обоє | my parents ;; relatives: усі родичі | many relatives
difficult: складний для виконання | a difficult question ;; heavy: важкий на вагу | a heavy bag ;; boring: нудний | a boring film ;; easy: легкий | an easy question ;; simple: простий, без зайвого | a simple plan
everybody: усі | Everybody knows. ;; somebody: хтось | Somebody called. ;; nobody: ніхто | Nobody came. ;; anybody: хто-небудь, у питанні й запереченні | Is anybody here?
everything: усе | I know everything. ;; something: щось | I see something. ;; nothing: нічого | I see nothing. ;; anything: що-небудь, у питанні й запереченні | Do you need anything?
everywhere: усюди | I looked everywhere. ;; somewhere: десь | It's somewhere here. ;; nowhere: ніде | There is nowhere to sit. ;; anywhere: де-небудь, у питанні й запереченні | Is it anywhere here?
come in: зайти | Come in, please. ;; come back: повернутися самому | Come back soon. ;; call back: передзвонити | I'll call you back. ;; give back: віддати річ | Give it back. ;; pay back: повернути гроші | Pay me back. ;; call off: скасувати | They called off the trip.
get up: встати з ліжка | I get up at six. ;; stand up: підвестися зі стільця | Stand up, please. ;; sit down: сісти | Sit down, please. ;; sit up: сісти з лежачого | Sit up in bed. ;; get off: вийти з транспорту | Get off the bus. ;; give up: здатися | Don't give up.
look at: дивитися на | Look at this. ;; look for: шукати | I'm looking for my key.
check in: реєструватися на початку | We checked in at the hotel. ;; check out: виписатися наприкінці | We checked out at ten.
put off: відкласти на потім | Don't put it off. ;; put up with: терпіти | I can't put up with this. ;; pay off: виплатити все або окупитися | He paid off the loan.
`
const SETS = TEXT.trim().split('\n').map(l => new Map(l.split(' ;; ').map(x => {
  const i = x.indexOf(': '), [why, ex] = x.slice(i + 2).split(' | ')
  return [x.slice(0, i), { why, ex }]
})))
const line = (en, { why, ex }) => `<li><b>${esc(en)}</b> – ${esc(why)}. <i>${esc(ex)}</i></li>`

// Після помилки: чим потрібне слово відрізняється від вибраного. w — { en, uk, base }.
export function difference(right, given) {
  const a = right.base ?? right.en, b = given.base ?? given.en
  if (a === b) return ''
  const set = SETS.find(s => s.has(a) && s.has(b))
  return `<ul class="differ">${set ? line(a, set.get(a)) + line(b, set.get(b))
    : `<li>Потрібно <b>${esc(right.en)}</b> – ${esc(right.uk)}.</li><li>Ви вибрали <b>${esc(given.en)}</b> – ${esc(given.uk)}.</li>`}</ul>`
}
// На картці нового слова: з чим його не сплутати.
export function beware(w) {
  const en = w.base ?? w.en, set = SETS.find(s => s.has(en))
  if (!set) return ''
  const list = [...set.keys()], at = list.indexOf(en), near = [...list.slice(at + 1), ...list.slice(0, at)].slice(0, 2)
  return `<ul class="differ">${line(en, set.get(en))}${near.map(n => line(n, set.get(n))).join('')}</ul>`
}
export const CONFUSED = SETS
