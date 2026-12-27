// Шаблони вправ: кожен рядок розгортається в кілька різних речень.
// {S} підставляє підмет і його переклад, <en=uk;en=uk> — власні пари рядка, у перекладі й варіантах це <> і <en>.
export const SETS = {
  S: 'He=Він;She=Вона;My brother=Мій брат;Anna=Анна;Our teacher=Наш учитель',
  M: 'He=Він;Tom=Том;My father=Мій батько;Her brother=Її брат;The driver=Водій',
  F: 'She=Вона;Anna=Анна;My sister=Моя сестра;His wife=Його дружина;My mother=Моя мама',
  P: 'They=Вони;My parents=Мої батьки;The children=Діти;Our friends=Наші друзі;Tom and Anna=Том і Анна',
  q: 'he=він;she=вона;your brother=твій брат;Anna=Анна;your teacher=ваш учитель',
  m: 'he=він;Tom=Том;your father=твій батько;her brother=її брат;the driver=водій',
  f: 'she=вона;Anna=Анна;your sister=твоя сестра;his wife=його дружина;your mother=твоя мама',
  p: 'they=вони;your parents=твої батьки;the children=діти;your friends=твої друзі;Tom and Anna=Том і Анна',
  W: 'tomorrow=завтра;next week=наступного тижня;on Sunday=у неділю;in the evening=увечері;soon=скоро',
  Y: 'yesterday=учора;last week=минулого тижня;two days ago=два дні тому;last month=минулого місяця;last Friday=минулої п\'ятниці'
}
export const MORE = `
# Дев'ять форм
{S} ___ {W}.|{S} працюватиме {W}.|will work/works/worked
___ {q} live here?|{q} тут живе?|Does/Do/Did he
{P} ___ in Lviv now.|{P} зараз живуть у Львові.|live/lives/lived
___ {p} help you yesterday?|{p} допомогли тобі вчора?|Did/Do/Will
# Закінчення -s
{S} ___ tea every day.|{S} щодня п'є чай.|drinks/drink/drinkes
{S} ___ TV in the evening.|{S} увечері дивиться телевізор.|watches/watchs/watch
{S} ___ his keys everywhere.|{S} усюди шукає його ключі.|looks for/look for/lookes for
{P} ___ in a big house.|{P} живуть у великому будинку.|live/lives/liveses
{S} ___ very hard.|{S} дуже старається.|tries/trys/try
{S} doesn't ___ meat.|{S} не їсть м'яса.|eat/eats/ate
Does {q} ___ English?|{q} розмовляє англійською?|speak/speaks/speakes
{S} ___ the dishes.|{S} миє посуд.|washes/washs/wash
# Правильні й неправильні дієслова
{M} ___ a new car {Y}.|{M} купив нову машину {Y}.|bought/buyed/buys
{F} ___ to Kyiv last year.|{F} їздила до Києва торік.|went/goed/goes
{P} ___ the film yesterday.|{P} подивилися фільм учора.|watched/watch/watches
Did {p} ___ the letter?|{p} отримали лист?|get/got/gets
# Дія саме зараз
{S} ___ a book now.|{S} зараз читає книжку.|is reading/reads/is read
{P} ___ football now.|{P} зараз грають у футбол.|are playing/play/is playing
___ {q} sleeping?|{q} зараз спить?|Is/Does/Are
___ {p} working now?|{p} зараз працюють?|Are/Do/Is
{S} isn't ___ to us.|{S} зараз нас не слухає.|listening/listens/listen
Look! {S} is ___.|Дивись! {S} танцює.|dancing/dance/dances
{P} aren't ___ now.|{P} зараз не вчаться.|studying/study/studies
I'm ___ <a letter=листа;an email=електронного листа;a book=книжку;a report=звіт;a message=повідомлення> now.|Я зараз пишу <>.|writing/write/writes
# Хто і кого
{S} knows ___.|{S} нас знає.|us/we/our
{P} love ___.|{P} її люблять.|her/she/hers
Did {p} see ___?|{p} мене бачили?|me/I/my
___ <live here=живуть тут;work hard=старанно працюють;speak English=розмовляють англійською;have a dog=мають собаку;like tea=люблять чай>.|Вони <>.|They/Them/Their
Can you help ___ <today=сьогодні;now=зараз;tomorrow=завтра;with this=із цим;in the evening=увечері>?|Можеш йому допомогти <>?|him/he/his
{S} is waiting for ___.|{S} чекає на них.|them/they/their
I <called=подзвонив;helped=допоміг;wrote to=написав;told=сказав;answered=відповів> ___ yesterday.|Я <> їй учора.|her/she/hers
{S} and ___ are friends.|{S} і я – друзі.|I/me/my
# It: усе, що не людина
I like this <film=фільм;park=парк;hotel=готель;town=місто;song=пісня>. ___ is great.|Мені подобається <>. Чудово!|It/He/She
Where is the <key=ключ;ticket=квиток;bag=сумка;book=книжка;letter=лист>? I can't find ___.|Де <>? Не можу знайти.|it/him/her
{F} is here. ___ is waiting for you.|{F} тут і чекає на тебе.|She/It/He
{M} is here. ___ is waiting for you.|{M} тут і чекає на тебе.|He/It/She
This is a <table=стіл;chair=стілець;lamp=лампа;bed=ліжко;window=вікно>. ___ is old.|Це <>. Річ стара.|It/He/She
Take the <money=гроші;coffee=каву;water=воду;umbrella=парасолю;map=карту> and give ___ to me.|Візьми <> і дай мені.|it/him/her
Our <city=місто;school=школа;office=офіс;street=вулиця;house=будинок> is small, but I like ___.|Наше: <>. Невелике, але мені подобається.|it/him/her
The <train=поїзд;bus=автобус;plane=літак;ship=корабель;tram=трамвай> is late. ___ comes at ten.|Запізнюється <>. Прибуде о десятій.|It/He/They
# Порядок слів у запитанні
|Де {q} працює?|Where does {q} work?/Where {q} works?/Where does {q} works?
|Коли {p} приїхали?|When did {p} come?/When {p} came?/When did {p} came?
|Що {p} хочуть?|What do {p} want?/What {p} want?/What want {p}?
|Чому {q} учить англійську?|Why does {q} study English?/Why {q} studies English?/Why do {q} study English?
|Коли {q} приїде?|When will {q} come?/When {q} will come?/When will come {q}?
|Де {p} живуть?|Where do {p} live?/Where {p} live?/Where does {p} live?
|Хто <тут живе=lives here;любить чай=likes tea;знає це=knows this;працює сьогодні=works today;говорить англійською=speaks English>?|Who <>?/Who does <>?/Who do <>?
|Що {p} робитимуть завтра?|What will {p} do tomorrow?/What {p} will do tomorrow?/What do {p} will tomorrow?
# Скільки
How ___ <books=книжок;friends=друзів;brothers=братів;tickets=квитків;questions=запитань> do you have?|Скільки в тебе <>?|many/much/long
How ___ <water=води;tea=чаю;coffee=кави;milk=молока;juice=соку> do you drink?|Скільки <> ти п'єш?|much/many/few
How ___ <time=часу;money=грошей;help=допомоги;sugar=цукру;food=їжі> does {q} need?|Скільки <> потребує {q}?|much/many/old
How ___ <cars=машин;hotels=готелів;shops=магазинів;parks=парків;schools=шкіл> are there?|Скільки там <>?|many/much/far
# This, that, these, those
___ <car=машина;street=вулиця;school=школа;bag=сумка;room=кімната> is new.|Ця <> нова.|This/These/Those
___ <books=книжки;tickets=квитки;chairs=стільці;keys=ключі;boxes=коробки> are mine.|Ці <> мої.|These/This/That
___ <houses=будинки;people=люди;trees=дерева;shops=магазини;cars=машини> over there are nice.|Ті <> гарні.|Those/That/These
___ <man=чоловік;park=парк;bank=банк;hotel=готель;bridge=міст> over there is old.|Той <> старий.|That/Those/These
I like ___ <flowers=квіти;shoes=туфлі;pictures=картини;words=слова;songs=пісні>.|Мені подобаються ці <>.|these/this/that
Who are ___ <people=люди;men=чоловіки;women=жінки;children=діти;boys=хлопці> over there?|Хто ті <>?|those/that/this
Is ___ your <phone=телефон;brother=брат;suitcase=чемодан;son=син;house=будинок>?|Це твій <>?|this/these/those
___ are my <parents=батьки;friends=друзі;children=діти;glasses=окуляри;tickets=квитки>.|Це мої <>.|These/This/That
# To be: бути
{S} ___ busy now.|{S} зараз не має часу.|is/are/be
{P} ___ at home yesterday.|{P} вчора були вдома.|were/was/are
{M} ___ tired yesterday.|{M} був учора втомлений.|was/were/is
___ {q} at work now?|{q} зараз на роботі?|Is/Does/Are
___ {p} ready?|{p} готові?|Are/Do/Is
{S} ___ at home tomorrow.|{S} буде вдома завтра.|will be/will/is be
{P} ___ in the park now.|{P} зараз у парку.|are/is/be
___ {f} at school yesterday?|{f} була вчора у школі?|Was/Were/Did
# Скорочення
{S} ___ at home.|{S} не вдома.|isn't/aren't/doesn't
{P} ___ ready.|{P} не готові.|aren't/isn't/don't
{F} ___ at work yesterday.|{F} не була вчора на роботі.|wasn't/weren't/isn't
{P} ___ at school yesterday.|{P} не були вчора у школі.|weren't/wasn't/aren't
___ <a doctor=лікар;a teacher=учитель;an engineer=інженер;a driver=водій;a writer=письменник>.|Він <>.|He's/His/He
___ <ready=готові;late=спізнилися;at home=удома;tired=утомлені;happy=щасливі>.|Ми <>.|We're/Were/Our
___ <busy=зайнята;tired=утомлена;at work=на роботі;a doctor=лікарка;ten=десятирічна>.|Вона <>.|She's/Shes/She
___ <late=пізно;cold=холодно;early=рано;easy=легко;ten o'clock=десята година>.|Зараз (або це) <>.|It's/Its/It
# To do: робити і допомагати
What does {q} ___?|Чим займається {q}?|do/does/did
{S} doesn't ___ sport.|{S} не займається спортом.|do/does/is
What did {p} ___ yesterday?|Що {p} робили вчора?|do/did/done
___ {p} do sport?|{p} займаються спортом?|Do/Are/Does
{S} ___ the work alone.|{S} робить цю роботу без допомоги.|does/do/is
{P} ___ it every day.|{P} роблять це щодня.|do/does/are
___ {q} tired now?|{q} не має сил?|Is/Does/Do
{P} ___ it <yesterday=учора;last week=минулого тижня;last year=торік;last month=минулого місяця;on Monday=у понеділок>.|{P} зробили це <>.|did/do/does
# To have: мати
{S} ___ a big house.|{S} має великий будинок.|has/have/is
{P} ___ two dogs.|{P} мають двох собак.|have/has/are
{S} doesn't ___ time.|{S} не має часу.|have/has/had
Does {q} ___ children?|{q} має дітей?|have/has/having
{M} ___ a car last year.|{M} мав машину торік.|had/has/haved
Do {p} ___ a garden?|{p} мають сад?|have/has/had
{P} didn't ___ tickets.|{P} не мали квитків.|have/had/has
I ___ <a dog=собака;a question=запитання;an idea=ідея;a plan=план;a sister=сестра>.|У мене є <>.|have/am/has
# Have to: доводиться
{S} ___ work on Saturday.|{S} мусить працювати в суботу.|has to/have to/has
{P} ___ get up early.|{P} мусять рано вставати.|have to/has to/have
Does {q} have to ___?|{q} мусить чекати?|wait/waits/waiting
{P} ___ wait yesterday.|{P} мусили вчора чекати.|had to/have to/must to
___ {p} have to pay?|{p} мусять платити?|Do/Have/Are
{S} doesn't ___ go there.|{S} не мусить туди йти.|have to/has to/must
{S} will ___ come {W}.|{S} муситиме прийти {W}.|have to/has to/must
# Have + третя форма
{M} has ___ his keys.|{M} загубив свої ключі.|lost/lose/losed
{F} has ___ home.|{F} уже пішла додому.|gone/went/go
{P} have ___ this film.|{P} вже бачили цей фільм.|seen/saw/see
{M} ___ finished.|{M} уже закінчив.|has/have/is
{P} ___ bought the tickets.|{P} уже купили квитки.|have/has/are
{F} has ___ a letter.|{F} написала листа.|written/wrote/write
{P} have ___ dinner.|{P} вже з'їли вечерю.|eaten/ate/eat
I have ___ <the door=двері;the window=вікно;the box=коробку;the letter=лист;the shop=магазин>.|Я вже відчинив (відкрив) <>.|opened/open/opens
# Модальні: три правила
{S} can ___ well.|{S} уміє добре плавати.|swim/swims/to swim
{S} ___ go now.|{S} мусить уже йти.|must/musts/must to
{S} should ___ more.|{S} має більше спати (порада).|sleep/sleeps/to sleep
___ {q} drive?|{q} вміє водити машину?|Can/Does can/Cans
{P} may ___ late.|{P} можуть спізнитися.|be/are/to be
{S} ___ speak English.|{S} не вміє говорити англійською.|can't/doesn't can/cans not
Should {p} ___?|{p} мають зачекати (порада)?|wait/to wait/waiting
You must ___ <the doctor=лікареві;your mother=мамі;your boss=керівникові;the bank=у банк;the hotel=у готель>.|Ти мусиш подзвонити <>.|call/to call/calling
# Can, could, be able to
{S} ___ come {W}.|{S} зможе прийти {W}.|will be able to/will can/could
{S} ___ play the guitar.|{S} уміє грати на гітарі.|can/cans/is can
{M} ___ sleep yesterday.|{M} не міг учора заснути.|couldn't/can't/didn't can
___ {p} swim?|{p} вміють плавати?|Can/Do can/Are can
Could you ___, please?|Чи не могли б ви допомогти?|help/to help/helped
# Must, mustn't, needn't
You ___ <smoke=курити;park=паркуватися;eat=їсти;swim=плавати;run=бігати> here. It's forbidden.|Тут заборонено <>.|mustn't/needn't/don't have to
You ___ <hurry=поспішати;wait=чекати;call=дзвонити;come early=приходити рано;cook=готувати>. It isn't necessary.|Не обов'язково <>.|needn't/mustn't/can't
{S} ___ be at home. The light is on.|{S}, мабуть, удома. Світло горить.|must/mustn't/needn't
You ___ see this <film=фільм;city=місто;museum=музей;park=парк;bridge=міст>. It's great!|Ти мусиш це побачити: <>!|must/needn't/mustn't
{P} ___ have to come. It's not necessary.|{P} не мусять приходити.|don't/mustn't/needn't
You ___ tell <him=йому;her=їй;them=їм;Tom=Томові;the children=дітям>. It's a secret.|Не можна казати <>. Це таємниця.|mustn't/needn't/don't have to
{S} doesn't ___ pay. It's free.|{S} не мусить платити. Це безкоштовно.|have to/must/needn't
You ___ <stop=зупинитися;wait=чекати;pay=заплатити;show your ticket=показати квиток;answer=відповісти>. It's the rule.|Ти мусиш <>. Таке правило.|must/needn't/mustn't
# May, might, should
You're ill. You ___ <rest=відпочити;stay at home=лишитися вдома;see a doctor=піти до лікаря;sleep=поспати;drink tea=випити чаю>.|Ти хворий. Тобі варто <>.|should/may to/might to
{S} ___ be at work. I'm not sure.|Можливо, {S} на роботі. Я не певен.|might/must/should
___ I <come in=увійти;sit here=сісти тут;ask a question=поставити запитання;open the window=відчинити вікно;use your phone=скористатися вашим телефоном>?|Можна мені <>?|May/Should to/May to
It ___ <rain=піти дощ;snow=піти сніг;be cold=бути холодно;be windy=бути вітряно;be hot=бути спекотно> tomorrow. I don't know.|Завтра може <>. Не знаю.|may/must/should
{P} may ___ late.|{P} можуть спізнитися.|be/are/to be
{S} should ___ English every day.|{S}: порада вчити англійську щодня.|study/studies/to study
You ___ <smoke=курити;eat so much=стільки їсти;drive so fast=так швидко їхати;work at night=працювати вночі;worry=хвилюватися>. It's bad for you.|Тобі не варто <>. Це шкідливо.|shouldn't/may/don't should
{P} might ___ tomorrow.|{P}, можливо, приїдуть завтра.|come/comes/to come
# Like і need: хто підмет
{S} ___ this city.|{S} любить це місто.|likes/like/is like
{P} ___ help.|{P} потребують допомоги.|need/needs/are need
{S} needs ___ now.|{S} потребує йти вже зараз.|to go/go/going to
Does {q} ___ music?|{q} любить музику?|like/likes/liking
___ this <film=фільм;park=парк;hotel=готель;song=пісня;book=книжка>.|Мені це подобається: <>.|I like/Me likes/It likes me
___ a new <phone=телефон;coat=пальто;bag=сумка;car=машина;job=робота>.|Мені потрібна нова річ: <>.|I need/Me need/I needs
Do {p} ___ to travel?|{p} люблять подорожувати?|like/likes/liked
{S} doesn't ___ a ticket.|{S} не потребує квитка.|need/needs/needed
# Короткі відповіді
Does {q} work? – Yes, <he=він;she=вона;he=він;she=вона;he=він> ___.|{q} працює? – Так.|does/works/is
Do {p} live here? – No, they ___.|{p} тут живуть? – Ні.|don't/aren't/doesn't
Did {p} come? – Yes, they ___.|{p} прийшли? – Так.|did/do/came
Are {p} ready? – Yes, they ___.|{p} готові? – Так.|are/do/is
Were {p} at home? – No, they ___.|{p} були вдома? – Ні.|weren't/didn't/wasn't
Can {p} swim? – Yes, they ___.|{p} вміють плавати? – Так.|can/do/swim
Will {p} come? – No, they ___.|{p} прийдуть? – Ні.|won't/don't/aren't
Who <likes tea=любить чай;works here=тут працює;lives here=тут живе;speaks English=говорить англійською;knows this=це знає>? – I ___.|Хто <>? – Я.|do/am/does
# A, an, the
I have ___ <apple=яблуко;umbrella=парасоля;idea=ідея;old car=стара машина;uncle=дядько>.|У мене є <>.|an/a/the a
{S} has ___ dog.|{S} має собаку (якогось).|a/an/the a
I bought a <coat=пальто;bag=сумку;book=книжку;chair=стілець;lamp=лампу>. ___ <> is nice.|Я купив <>. Мені подобається покупка.|The/A/An
Close ___ <window=вікно;box=коробку;book=книжку;shop=магазин;bag=сумку>, please.|Закрий <>, будь ласка (ти знаєш, про що я).|the/an/a the
{S} is ___ engineer.|{S} працює інженером.|an/a/the an
I like ___.|Я люблю <воду=water;спорт=sport;сніг=snow;дощ=rain;чай=tea>.|<>/a <>/an <>
It's ___ <new=новий;big=великий;small=маленький;good=хороший;long=довгий> film.|Це <> фільм (один із багатьох).|a/an/some a
{P} live in ___ old house.|{P} живуть у старому будинку.|an/a/some an
# Де
The <phone=телефон;book=книжка;key=ключ;cup=чашка;letter=лист> is ___ the table.|На столі лежить <>.|on/in/under
The <cat=кіт;dog=собака;ball=м'яч;bag=сумка;box=коробка> is ___ the table.|Під столом <>.|under/on/over
The <money=гроші;passport=паспорт;phone=телефон;ticket=квиток;key=ключ> is ___ the bag.|Усередині сумки <>.|in/on/under
The <park=парк;shop=магазин;garden=сад;car=машина;school=школа> is ___ the house.|Позаду будинку <>.|behind/in front of/over
The <bus=автобус;car=машина;taxi=таксі;tree=дерево;man=чоловік> is ___ the hotel.|Перед готелем <>.|in front of/behind/between
The <café=кафе;bank=банк;park=парк;shop=магазин;school=школа> is ___ the hotel and the river.|Між готелем і річкою <>.|between/over/under
{S} is ___ the room.|{S} у кімнаті.|in/on/over
The <lamp=лампа;picture=картина;clock=годинник;shelf=полиця;plane=літачок> is ___ the bed.|Над ліжком <>.|over/under/in
# Куди і звідки
{S} is going ___ the <bank=банку;park=парку;airport=аеропорту;shop=магазину;hotel=готелю>.|{S} іде до <>.|to/in/at
{S} is ___ <Lviv=Львова;Kyiv=Києва;London=Лондона;Odesa=Одеси;Poltava=Полтави>.|{S} родом з <>.|from/to/with
{P} went ___ yesterday.|{P} пішли вчора додому.|home/to home/in home
{S} comes ___ work at six.|{S} приходить з роботи о шостій.|from/of/with
# З ким, для кого, про що
{S} lives ___ <me=мною;us=нами;them=ними;him=ним;her=нею>.|{S} живе разом із <>.|with/for/about
This <book=книжка;cup=чашка;letter=записка;bag=сумка;room=кімната> is ___ you.|Ця <> для тебе.|for/with/without
I can't live ___ <coffee=кави;music=музики;you=тебе;books=книжок;water=води>.|Я не можу жити без <>.|without/with/for
{S} often talks ___ work.|{S} часто говорить про роботу.|about/for/with
Come with ___ <now=зараз;tomorrow=завтра;today=сьогодні;tonight=увечері;soon=скоро>, please.|Ходімо з нами <>, будь ласка.|us/we/our
{P} are talking about ___.|{P} говорять про нього.|him/he/his
This <letter=лист;book=книжка;ticket=квиток;cup=чашка;room=кімната> is for ___.|Для мене <>.|me/I/my
{F} went to the park ___ them.|{F} пішла до парку без них.|without/about/for
# Дієслова зі своїм прийменником
{S} is waiting ___ the bus.|{S} чекає на автобус.|for/on/at
{S} is looking ___ the keys.|{S} шукає ключі.|for/at/to
{S} is looking ___ the picture.|{S} дивиться на картину.|at/for/on
{S} listens ___ music.|{S} слухає музику.|to/at/for
Listen ___ <me=мене;him=його;her=її;them=їх;the teacher=учителя>!|Послухай <>!|to/on/for
Are {p} waiting ___ us?|{p} чекають на нас?|for/on/to
Look ___ <me=мене;him=нього;her=неї;them=них;this=це>!|Подивись на <>!|at/on/for
I'm looking ___ <a hotel=готель;my bag=свою сумку;a job=роботу;the bank=банк;my phone=свій телефон>.|Я шукаю <>.|for/at/to
# Чий
I love ___ <city=місто;work=роботу;family=сім'ю;house=дім;country=країну>.|Я люблю <> (своє, свою, свій).|my/me/mine
{M} lost ___ phone.|{M} загубив свій телефон.|his/him/her
{F} found ___ keys.|{F} знайшла свої ключі.|her/his/she
{P} sold ___ house.|{P} продали свій будинок.|their/them/they
We know ___ <teacher=учителя;doctor=лікаря;neighbour=сусіда;manager=менеджера;driver=водія>.|Ми знаємо свого <>.|our/us/we
Where is ___ <brother=брат;phone=телефон;ticket=квиток;son=син;suitcase=чемодан>?|Де твій <>?|your/you/yours
{F} called ___ brother.|{F} подзвонила своєму братові.|her/she/his
{M} is with ___ son.|{M} зі своїм сином.|his/he/him
# Сам
{M} did it ___.|{M} зробив це сам.|himself/hisself/myself
{F} cooked dinner ___.|{F} приготувала вечерю сама.|herself/himself/her
{P} made it ___.|{P} зробили це самі.|themselves/theirselves/them
I <did=зробив;wrote=написав;cooked=приготував;found=знайшов;bought=купив> it ___.|Я сам це <>.|myself/me/himself
We <did=зробили;wrote=написали;cooked=приготували;found=знайшли;bought=купили> it ___.|Ми самі це <>.|ourselves/ourself/us
{F} lives by ___.|{F} живе сама.|herself/her/himself
{M} works by ___.|{M} працює сам.|himself/him/herself
Can you <do=зробити;open=відкрити;find=знайти;close=закрити;cook=приготувати> it ___, Anna?|Анно, ти можеш сама це <>?|yourself/yourselves/herself
# Там є
There ___ a <bank=банк;park=парк;hotel=готель;café=кафе;shop=магазин> here.|Тут є <>.|is/are/be
There ___ two <chairs=стільці;hotels=готелі;letters=листи;parks=парки;tables=столи> there.|Там є два <>.|are/is/be
There ___ a <party=вечірка;storm=буря;meeting=зустріч;problem=проблема;fire=пожежа> yesterday.|Учора була <>.|was/were/is
There ___ many <people=людей;cars=машин;questions=запитань;trees=дерев;children=дітей> there yesterday.|Учора там було багато <>.|were/was/are
___ a <hospital=лікарня;school=школа;river=річка;beach=пляж;pharmacy=аптека> near here?|Поруч є <>?|Is there/There is/Is it
There ___ a <concert=концерт;film=фільм;lesson=урок;match=матч;test=іспит> tomorrow.|Завтра буде <>.|will be/will/is be
There ___ any <shops=магазинів;hotels=готелів;trees=дерев;tickets=квитків;cars=машин>.|Немає <>.|aren't/isn't/don't
___ any <questions=запитання;tickets=квитки;problems=проблеми;hotels=готелі;letters=листи>?|Є <>?|Are there/There are/Is there
# There is чи The … is
|У місті є <банк=bank;парк=park;готель=hotel;театр=theatre;ринок=market> (уперше кажемо).|There is a <> in the city./The <> is in the city./A <> there is in the city.
|Той самий <банк=bank;парк=park;готель=hotel;театр=theatre;ринок=market> у центрі.|The <> is in the centre./There is a <> in the centre./There is <> in the centre.
|На столі <лист=letter;ключ=key;квиток=ticket;телефон=phone;ніж=knife> (якийсь, уперше).|There is a <> on the table./The <> is on the table./It is a <> on the table.
|Твій <лист=letter;ключ=key;квиток=ticket;телефон=phone;рюкзак=backpack> на столі.|Your <> is on the table./There is your <> on the table./There is on the table your <>.
|Біля будинку є <дерево=tree;сад=garden;кафе=café;магазин=shop;озеро=lake> (уперше).|There is a <> near the house./The <> is near the house./Is a <> near the house.
|Те саме <дерево=tree;кафе=café;озеро=lake;місце=place;вікно=window> дуже гарне.|The <> is very nice./There is a <> very nice./There is very nice <>.
|У кімнаті є <стілець=chair;стіл=table;телевізор=TV;диван=sofa;собака=dog> (уперше).|There is a <> in the room./The <> is in the room./In the room a <>.
|Де <стілець=chair;стіл=table;кіт=cat;ключ=key;квиток=ticket>? Він у кімнаті.|The <> is in the room./There is a <> in the room./There is the <> in the room.
# Прикметник не змінюється
{S} has two ___.|{S} має два великі столи.|big tables/bigs tables/tables big
These <films=фільми;books=книжки;places=місця;stories=історії;people=люди> are ___.|Ці <> цікаві.|interesting/interestings/interestingly
I bought ___.|Я купив новий <телефон=phone;стіл=table;костюм=suit;ремінь=belt;квиток=ticket>.|a new <>/a <> new/new a <>
{P} are ___.|{P} щасливі.|happy/happys/happies
We saw two ___ <houses=будинки;films=фільми;hotels=готелі;cars=автомобілі;chairs=стільці>.|Ми бачили два старі <>.|old/olds/older than
{P} are very ___ people.|{P} – дуже хороші люди.|good/goods/well
My <shoes=туфлі;boots=чоботи;trousers=штани;socks=шкарпетки;eyes=очі> are ___.|Мої <> зелені.|green/greens/greenes
{S} needs ___ words.|{S} потребує простих слів.|simple/simples/simply
# If і when про майбутнє
If {q} ___, we will start.|Якщо прийде {q}, ми почнемо.|comes/will come/come
If {p} ___, I'll cook dinner.|Якщо прийдуть {p}, я приготую вечерю.|come/will come/comes
I'll call when {q} ___.|Я подзвоню, коли закінчить {q}.|finishes/will finish/finish
If it <rains=піде дощ;snows=піде сніг;is cold=буде холодно;is hot=буде спекотно;is late=буде пізно>, we ___ at home.|Якщо <>, ми лишимося вдома.|will stay/stayed/stay will
If you ___, I'll <help=допоможу;wait=почекаю;come=прийду;call=подзвоню;pay=заплачу>.|Якщо ти попросиш, я <>.|ask/will ask/asks
When {q} ___ home, we'll have dinner.|Коли прийде додому {q}, ми повечеряємо.|gets/will get/get
{S} ___ if you ask.|{S} допоможе, якщо попросиш.|will help/helped/helping
We'll go when {p} ___ ready.|Ми підемо, коли будуть готові {p}.|are/will be/is
# Some, any, no
There is ___ <milk=молока;water=води;sugar=цукру;juice=соку;tea=чаю>.|Є трохи <>.|some/any/many
Is there any <milk=молоко;water=вода;coffee=кава;sugar=цукор;fruit=фрукти>? – No, there isn't ___.|Є <>? – Ні, немає.|any/some/no
Do you have ___ <friends=друзі;ideas=ідеї;questions=запитання;tickets=квитки;books=книжки> here?|У тебе тут є <>?|any/no some/much
There is ___ <time=часу;milk=молока;water=води;money=грошей;sugar=цукру>.|Немає <>.|no/any/not
{M} bought ___ books.|{M} купив кілька книжок.|some/any/much
{S} doesn't have ___ money.|{S} не має грошей.|any/no/some
{P} don't have ___ questions.|{P} не мають запитань.|any/no/some
{P} have ___ ideas.|{P} мають кілька ідей.|some/any/much
# Багато і мало
{S} has ___ friends.|{S} має кілька друзів.|a few/a little/much
{S} has ___ time.|{S} має трохи часу.|a little/a few/many
How ___ <days=днів;weeks=тижнів;hours=годин;people=людей;words=слів>?|Скільки <>?|many/much/little
How ___ <time=часу;water=води;milk=молока;money=грошей;salt=солі>?|Скільки <>?|much/many/few
There are ___ <cars=машин;shops=магазинів;trees=дерев;hotels=готелів;birds=птахів> here.|Тут багато <>.|a lot of/much/a little
There is ___ <water=води;milk=молока;sugar=цукру;time=часу;food=їжі>.|Замало <>.|little/few/many
Very ___ <people=людей;friends=друзів;shops=магазинів;hotels=готелів;cars=машин> are here.|Тут дуже мало <>.|few/little/much
{P} don't have ___ money.|{P} не мають багато грошей.|much/many/few
# Роби, не роби
___ the <door=двері;window=вікно;box=коробку;book=книжку;letter=лист>, please.|Відкрий <>, будь ласка.|Open/Opens/Opening
Don't ___ the <door=двері;window=вікно;box=коробку;book=книжку;shop=магазин>.|Не закривай <>.|close/closes/to close
___ <run=бігай;cry=плач;hurry=поспішай;worry=хвилюйся;stop=зупиняйся>!|Не <>!|Don't/Doesn't/Not
___ <quiet=тихим;careful=обережним;ready=готовим;patient=терплячим;kind=добрим>!|Будь <>!|Be/Are/Is
Don't ___ <late=спізнюйся;sad=сумуй;afraid=бійся;angry=сердься;so loud=шуми>!|Не <>!|be/are/is
Never ___ <this=цього;it again=цього знову;that here=того тут;it at night=цього вночі;it alone=цього сам>!|Ніколи не роби <>!|do/does/to do
___ me your <ticket=квиток;passport=паспорт;phone=телефон;room=кімнату;house=будинок>, please.|Покажіть мені свій (свою) <>, будь ласка.|Show/Shows/To show
___ to <me=мене;the teacher=учителя;your mother=маму;this song=цю пісню;the doctor=лікаря>!|Послухай <>!|Listen/Listens/Listening
# Давайте
Let's ___ <home=додому;to the park=до парку;to the cinema=у кіно;to the beach=на пляж;to bed=спати>.|Ходімо <>.|go/going/to go
___ <start=почнемо;wait=почекаємо;stop=зупинимося;eat=поїмо;dance=потанцюємо>!|Давай <>!|Let's/Lets/Let
Let's ___ <go=йти;wait=чекати;hurry=поспішати;talk=говорити;stop=зупинятися>.|Давайте не <>.|not/don't/doesn't
Let's ___ <tea=чаю;coffee=кави;water=води;juice=соку;milk=молока>.|Випиймо <>.|drink/drinking/drinks
Let's ___ a <film=фільм;match=матч;show=шоу;play=виставу;video=відео>.|Подивімося <>.|watch/watches/to watch
___ meet <tomorrow=завтра;on Monday=у понеділок;at ten=о десятій;here=тут;in the park=у парку>.|Зустріньмося <>.|Let's/Let/Lets to
Let's ___ <dinner=вечерю;lunch=обід;soup=суп;fish=рибу;pasta=пасту>.|Приготуймо <>.|cook/cooking/cooks
Let's ___ about <work=роботу;it=це;money=гроші;the plan=план;the trip=поїздку>.|Поговорімо про <>.|talk/talking/talks
# Every, some, any, no
___ <came=прийшов;called=подзвонив;helped=допоміг;answered=відповів;knew=знав>.|Ніхто не <>.|Nobody/Anybody/Everybody
{S} doesn't know ___.|{S} нічого не знає.|anything/nothing/something
{S} knows ___.|{S} знає все.|everything/anything/nothing
{F} said ___.|{F} нічого не сказала.|nothing/anything/everybody
Do {p} need ___?|{p} чогось потребують?|anything/nothing/nobody
___ is <calling=дзвонить;waiting=чекає;singing=співає;crying=плаче;sleeping=спить>.|Хтось <>.|Somebody/Anybody/Something
I didn't see ___ <there=там;here=тут;today=сьогодні;yesterday=учора;in the park=у парку>.|Я нікого не бачив <>.|anybody/nobody/somebody
{P} want to go ___.|{P} хочуть кудись поїхати.|somewhere/something/somebody
# Дієслово після everybody
Everybody ___ <tea=чай;music=музику;this film=цей фільм;summer=літо;him=його>.|Усі люблять <>.|likes/like/liking
Nobody ___ <tea=чаю;work=роботи;this=цього;rain=дощу;war=війни>.|Ніхто не хоче <>.|wants/want/doesn't want
Everybody ___ <happy=щасливі;ready=готові;tired=утомлені;busy=зайняті;at home=удома>.|Усі <>.|is/are/be
Somebody ___ <here=тут;in this house=у цьому будинку;there=там;in the forest=у лісі;by the river=біля річки>.|Хтось живе <>.|lives/live/living
Nobody ___ <the answer=відповіді;him=його;her=її;this word=цього слова;the way=дороги>.|Ніхто не знає <>.|knows/know/doesn't know
Does everybody ___ <English=англійську;this song=цю пісню;the rule=правило;him=його;the way=дорогу>?|Усі знають <>?|know/knows/knowing
Everybody ___ <today=сьогодні;on Monday=у понеділок;here=тут;at home=удома;in the office=в офісі>.|Усі працюють <>.|works/work/working
Everybody ___ <a phone=телефон;a name=ім'я;a dream=мрію;a job=роботу;a friend=друга>.|Усі мають <>.|has/have/having
# Hard і hardly
{S} works ___.|{S} старанно працює.|hard/hardly/hardest than
{S} can ___ walk.|{S} ледве може йти.|hardly/hard/lately
{S} comes home ___.|{S} приходить додому пізно.|late/lately/latest
I ___ know <him=його;her=її;them=їх;you=тебе;this city=це місто>.|Я ледве знаю <>.|hardly/hard/harder
{P} study ___.|{P} старанно вчаться.|hard/hardly/lately
{P} have been busy ___.|{P} останнім часом зайняті.|lately/late/hard
{P} came ___ yesterday.|{P} прийшли вчора пізно.|late/lately/hardly
I could ___ <see=бачив;hear=чув;speak=говорив;walk=ішов;breathe=дихав>.|Я ледве <>.|hardly/hard/late
# Місце в реченні
|{S} завжди снідає вдома.|{S} always has breakfast at home./{S} has always breakfast at home./{S} is always have breakfast at home.
|{S} часто спізнюється (з be).|{S} is often late./{S} often is late./Often {S} late is.
|{P} ніколи не п'ють каву.|{P} never drink coffee./{P} drink never coffee./{P} don't never drink coffee.
|{P} зазвичай удома ввечері.|{P} are usually at home in the evening./{P} usually are at home in the evening./{P} are at home in the evening usually are.
|{S} зазвичай їздить автобусом.|{S} usually goes by bus./{S} goes usually by bus./{S} is usually go by bus.
|{P} часто грають у шахи.|{P} often play chess./{P} play often chess./{P} are often play chess.
|{S} ніколи не хворіє (be ill).|{S} is never ill./{S} never is ill./{S} doesn't never ill.
|{P} завжди готові.|{P} are always ready./{P} always are ready./{P} always be ready.
# Too, enough, very
The <tea=чай;soup=суп;coffee=напій;sand=пісок;oven=піч> is ___ hot. Don't touch it!|Увага: <>. Занадто гаряче, не чіпай!|too/enough/too enough
{S} is ___ to drive.|{S} за віком уже може водити.|old enough/enough old/very enough
We have ___ <time=часу;money=грошей;food=їжі;water=води;chairs=стільців>.|У нас достатньо <>.|enough/very/too
{S} is ___ kind. Thank you!|{S}: дуже добра людина. Дякую!|very/too/enough
{P} are ___ tired to work.|{P} занадто втомлені, щоб працювати.|too/very/enough
This <room=кімната;car=машина;box=коробка;bag=сумка;lamp=лампа> isn't ___ for us.|Ця <> недостатньо велика для нас.|big enough/enough big/too enough
It's ___ late to <go=йти;call=дзвонити;eat=їсти;start=починати;walk=гуляти>. Let's sleep.|Занадто пізно <>. Спімо.|too/enough/very much
{P} aren't ___.|{P} недостатньо швидкі.|fast enough/enough fast/too enough
# Також
{S} ___ speaks English.|{S} теж говорить англійською (перед дією).|also/too/either
{S} likes it ___.|{S} теж це любить (у кінці).|too/also/either
{S} doesn't know ___.|{S} теж не знає.|either/too/also
{P} ___ live here.|{P} теж тут живуть (перед дією).|also/too/either
{P} work here ___.|{P} теж тут працюють (у кінці).|too/also/either
{P} don't smoke ___.|{P} теж не курять.|either/also/too
I can't <swim=плавати;dance=танцювати;sing=співати;drive=водити;cook=готувати> ___.|Я теж не вмію <>.|either/too/also
I want <tea=чаю;coffee=кави;juice=соку;water=води;soup=супу> ___.|Я теж хочу <>.|too/also/either
# As і like
{S} looks ___ a doctor.|{S} має вигляд, як у лікаря.|like/as/than
{S} is as tall ___ me.|{S} такий самий зріст має, як я.|as/like/than
{S} is ___ busy as you.|{S} має стільки ж справ, як ти.|as/like/than
{S} swims ___ a fish.|{S} плаває як риба.|like/as/than
It smells ___ <coffee=кавою;fish=рибою;flowers=квітами;summer=літом;soup=супом>.|Пахне <>.|like/as/than
This bag is as <heavy=важка;big=велика;old=стара;new=нова;good=хороша> ___ that one.|Ця сумка така ж <>, як та.|as/like/than
{P} are ___ happy as we are.|{P} такі ж щасливі, як ми.|as/like/than
{P} sing ___ birds.|{P} співають, як птахи.|like/as/than
# Що це
{S} ___ at seven.|{S} встає о сьомій.|gets up/gets off/gets back
Don't ___, {p} will help!|Не здавайся, {p} допоможуть!|give up/give back/give off
{S} will ___ soon.|{S} скоро повернеться.|come back/come off/come up with
{P} ___ the <meeting=зустріч;party=вечірку;trip=поїздку;concert=концерт;match=матч>.|{P} скасували <>.|called off/called back/called in
{S} is ___ a job.|{S} шукає роботу.|looking for/looking at/looking up to
Please ___ <here=тут;now=зараз;together=разом;near me=поруч зі мною;there=там>.|Сядьте <>, будь ласка.|sit down/sit off/sit back up
{P} ___ the bus.|{P} вийшли з автобуса.|got off/got up/got back up
# Куди ставити займенник
|Я передзвоню <йому=him;їй=her;їм=them;Томові=Tom;Анні=Anna>.|I'll call <> back./I'll <> call back./I'll back call <>.
|{q} може повернути це?|Can {q} give it back?/Can {q} give back it?/Can {q} it give back?
|{S} шукає це.|{S} is looking for it./{S} is looking it for./{S} is it looking for.
|{P} відклали це.|{P} put it off./{P} put off it./{P} it put off.
|{S} дивиться на <нас=us;мене=me;них=them;нього=him;неї=her>.|{S} is looking at <>./{S} is looking <> at./{S} is <> looking at.
|{P} скасували це.|{P} called it off./{P} called off it./{P} it called off.
|{S} поверне їх завтра.|{S} will give them back tomorrow./{S} will give back them tomorrow./{S} will them give back tomorrow.
|{P} шукають <нас=us;мене=me;тебе=you;його=him;її=her>.|{P} are looking for <>./{P} are looking <> for./{P} are <> looking for.
# Сторони світу
{S} lives ___ the <north=півночі;south=півдні;west=заході;east=сході;northwest=північному заході>.|{S} живе на <>.|in/to/on
{P} went ___ the <north=північ;south=південь;west=захід;east=схід;southeast=південний схід>.|{P} поїхали на <>.|to/in/at
<Lviv=Львів;Uzhhorod=Ужгород;Lutsk=Луцьк;Ternopil=Тернопіль;Rivne=Рівне> is ___ the west of Ukraine.|<> на заході України.|in/to/from
<Odesa=Одеса;Kherson=Херсон;Mykolaiv=Миколаїв;Izmail=Ізмаїл;Yalta=Ялта> is ___ the south of Ukraine.|<> на півдні України.|in/to/at
# Яка погода
___ <cold=холодно;hot=спекотно;warm=тепло;sunny=сонячно;windy=вітряно> today.|Сьогодні <>.|It's/Is/There
It ___ <cold=холодно;hot=спекотно;warm=тепло;foggy=туманно;windy=вітряно> yesterday.|Учора було <>.|was/did/were
It ___ <cold=холодно;hot=спекотно;warm=тепло;cloudy=хмарно;windy=вітряно> tomorrow.|Завтра буде <>.|will be/will/is be
___ it <cold=холодно;hot=спекотно;warm=тепло;foggy=туманно;sunny=сонячно> now?|Зараз <>?|Is/Does/Do
___ it <cold=холодно;hot=спекотно;warm=тепло;cloudy=хмарно;sunny=сонячно> yesterday?|Учора було <>?|Was/Did/Were
It ___ <cold=холодно;hot=спекотно;warm=тепло;foggy=туманно;windy=вітряно> now.|Зараз не <>.|isn't/doesn't/aren't
It ___ <cold=холодно;hot=спекотно;foggy=туманно;cloudy=хмарно;windy=вітряно> tomorrow.|Завтра не буде <>.|won't be/won't/isn't be
What was the weather like in <Lviv=Львові;London=Лондоні;Kyiv=Києві;Paris=Парижі;Rome=Римі>? – ___ sunny.|Яка була погода в <>? – Було сонячно.|It was/Was/There
# Rain, raining, rainy
Look! It's ___ <in Lviv=у Львові;in the park=у парку;outside=надворі;in the garden=у саду;here=тут>.|Дивись! Зараз <> іде дощ.|raining/rains/rain
It often ___ in <January=січні;February=лютому;December=грудні;the north=північних краях;the mountains=горах>.|У <> часто йде сніг.|snows/snowing/snowy
It ___ <yesterday=учора;last week=минулого тижня;last night=минулої ночі;last Monday=минулого понеділка;two days ago=два дні тому>.|Дощ ішов <>.|rained/rains/rainy
It's a ___ <day=день;morning=ранок;evening=вечір;month=місяць;season=сезон>.|Це дощовий <>.|rainy/rains/rain is
Is it ___ in <Kyiv=Києві;London=Лондоні;Lviv=Львові;the park=парку;the mountains=горах> now?|Зараз у <> іде сніг?|snowing/snows/snow
Does it often ___ in <Rome=Римі;Paris=Парижі;London=Лондоні;March=березні;April=квітні>?|У <> часто йде дощ?|rain/rains/raining
It doesn't ___ in <July=липні;August=серпні;June=червні;Africa=Африці;the desert=пустелі>.|У <> не йде сніг.|snow/snows/snowing
It isn't ___ <now=зараз;today=сьогодні;here=тут;there=там;any more=більше>.|Дощ не йде <>.|raining/rain/rains
# Дев'ять форм
{S} ___ work on Sunday.|{S} не працює в неділю.|doesn't/don't/didn't go
{P} ___ come yesterday.|{P} не прийшли вчора.|didn't/don't/won't
___ {p} come tomorrow?|{p} прийдуть завтра?|Will/Do/Did
{S} ___ call you {W}.|{S} не дзвонитиме тобі {W}.|won't/didn't/don't
# Правильні й неправильні дієслова
{F} ___ him <a letter=листа;a book=книжку;a ticket=квиток;money=гроші;a coat=пальто>.|{F} дала йому <>.|gave/gived/give
{P} ___ tired after work.|{P} почувалися втомленими після роботи.|felt/feeled/feel
{M} didn't ___ <the door=двері;the window=вікно;the box=коробку;the letter=лист;the shop=магазин>.|{M} не відчинив (не відкрив) <>.|open/opened/opens
{P} ___ dinner {Y}.|{P} приготували вечерю {Y}.|cooked/cook/cooks
# Скільки
How ___ <people=людей;children=дітей;women=жінок;men=чоловіків;students=студентів> live here?|Скільки <> тут живе?|many/much/old
How ___ <hours=годин;days=днів;weeks=тижнів;minutes=хвилин;months=місяців> did {p} wait?|Скільки <> чекали {p}?|many/much/long
How ___ <salt=солі;rice=рису;meat=м'яса;bread=хліба;snow=снігу> is there?|Скільки там <>?|much/many/few
How ___ <words=слів;rules=правил;songs=пісень;languages=мов;people=людей> does {q} know?|Скільки <> знає {q}?|many/much/far
# Can, could, be able to
{P} ___ speak English.|{P} вміють говорити англійською.|can/cans/are can
Will {p} be able to ___?|{p} зможуть прийти?|come/to come/coming
# Що це
{P} ___ early.|{P} встають рано.|get up/get off/get back to
{M} gave ___ <smoking=палити;the game=гру;sport=спорт;music=музику;work=роботу>.|{M} кинув <>.|up/back/in
# Have to: доводиться
Will {q} have to ___?|{q} муситиме піти?|leave/leaves/to leave
# Can, could, be able to
{F} ___ read at five.|{F} вміла читати у п'ять років.|could/can/coulds
{P} ___ help us {W}.|{P} не зможуть допомогти нам {W}.|won't be able to/can't will/won't can
You ___ <park=паркуватися;smoke=курити;swim=плавати;sit=сидіти;eat=їсти> here.|Тут не можна <>.|can't/don't can/not can
# Куди і звідки
{P} flew ___ <London=Лондона;Rome=Рима;Paris=Парижа;Lviv=Львова;Warsaw=Варшави> yesterday.|{P} полетіли вчора до <>.|to/in/at
This <letter=лист;ticket=квиток;train=поїзд;bus=автобус;tea=чай> is ___ London.|Цей <> з Лондона.|from/to/at
{S} goes ___ at six.|{S} іде додому о шостій.|home/to home/at the home to
How do {p} get ___ work?|Як {p} дістаються до роботи?|to/in/on
# Сторони світу
Birds are flying ___ the <north=північ;south=південь;west=захід;east=схід;northeast=північний схід>.|Птахи летять на <>.|to/in/on
It's cold ___ the <north=півночі;west=заході;east=сході;northeast=північному сході;northwest=північному заході>.|На <> холодно.|in/to/from
{S} is from ___.|{S} родом з Північної Ірландії.|Northern Ireland/north Ireland/the north of the Ireland
The <hotel=готель;park=парк;river=річка;airport=аеропорт;school=школа> is ___ the north of the city.|На півночі міста <>.|in/to/from
# Вік
How old ___ {q}?|Скільки років має {q}?|is/has/does
How old ___ {p}?|Скільки років мають {p}?|are/have/do
{S} ___ <twenty=20 років;thirty=30 років;forty=40 років;fifty=50 років;sixty=60 років>.|{S} має <>.|is/has/have
I ___ <twenty=20 років;thirty-five=35 років;fifty=50 років;sixty-two=62 роки;eighteen=18 років>.|Мені <>.|am/have/has
<Max=Макс;Olia=Оля;Ivan=Іван;Nina=Ніна;Denys=Денис> ___ ten last year.|<>: торік було 10 років.|was/had/has
<The boys=Хлопці;The girls=Дівчата;The twins=Близнюки;My sons=Мої сини;My friends=Мої друзі> ___ twelve.|<> мають по 12 років.|are/have/has
{S} ___ <thirty=30;forty=40;fifty=50;twenty=20;sixty=60> next year.|{S}: наступного року буде <>.|will be/will have/is have
___ {q} <ten=10 років;twenty=20 років;thirty=30 років;forty=40 років;fifty=50 років> years old?|{q} має <>?|Is/Has/Does
# At, on, in
The film starts ___ <seven=сьомій;eight=восьмій;nine=дев'ятій;six=шостій;five=п'ятій>.|Фільм починається о <>.|at/on/in
{S} is free ___ <Monday=понеділок;Tuesday=вівторок;Wednesday=середу;Friday=п'ятницю;Sunday=неділю>.|{S} має вільний час у <>.|on/in/at
{F} was born ___ <March=березні;May=травні;July=липні;October=жовтні;June=червні>.|{F} народилася в <>.|in/on/at
{S} works ___ the <morning=уранці;evening=увечері;afternoon=удень;summer=улітку;winter=узимку>.|{S} працює <>.|in/on/at
{P} sleep ___ night.|{P} сплять уночі.|at/in/on
{P} met ___ <2010=2010;2015=2015;2020=2020;1999=1999;2005=2005>.|{P} познайомилися <> року.|in/on/at
The party is ___ <1 May=1 травня;5 June=5 червня;10 July=10 липня;3 March=3 березня;8 August=8 серпня>.|Вечірка <>.|on/in/at
Call me ___ <six=шостій;seven=сьомій;eight=восьмій;nine=дев'ятій;ten=десятій>.|Подзвони мені о <>.|at/on/in
# Без прийменника
{P} came ___.|{P} приїхали минулого тижня.|last week/in last week/on last week
{S} is leaving ___.|{S} їде наступного місяця.|next month/in next month/at next month
{S} works ___.|{S} працює цієї суботи.|this Saturday/on this Saturday/in this Saturday
{M} called me ___.|{M} дзвонив мені минулої п'ятниці.|last Friday/on last Friday/in last Friday
{P} will come ___.|{P} приїдуть наступного літа.|next summer/in next summer/at next summer
{F} was ill ___.|{F} хворіла минулої зими.|last winter/in last winter/on last winter
Are {p} busy ___?|{p} зайняті цього вечора?|this evening/in this evening/on this evening
{M} bought a house ___.|{M} купив будинок торік.|last year/in last year/at last year
# Місяці й роки
{S} comes ___ <January=січні;March=березні;May=травні;July=липні;October=жовтні>.|{S} приїжджає в <>.|in/on/at
The meeting is ___ <2 May=2 травня;4 June=4 червня;6 July=6 липня;9 March=9 березня;7 April=7 квітня>.|Зустріч <>.|on/in/at
It is cold here ___ <winter=узимку;autumn=восени;spring=навесні;December=у грудні;February=у лютому>.|Тут холодно <>.|in/on/at
{P} moved ___ <2001=2001;2008=2008;2012=2012;2018=2018;2022=2022>.|{P} переїхали <> року.|in/on/at
My birthday is in ___.|Мій день народження в <січні=January;березні=March;травні=May;липні=July;жовтні=October>.|<>/the <>/a <>
{P} got married ___ <3 May=3 травня;1 June=1 червня;9 July=9 липня;5 April=5 квітня;8 March=8 березня>.|{P} одружилися <>.|on/in/at
We travel ___ <summer=улітку;winter=узимку;spring=навесні;autumn=восени;August=у серпні>.|Ми подорожуємо <>.|in/on/at
School starts ___ <September=вересні;January=січні;October=жовтні;August=серпні;February=лютому>.|Навчання починається у <>.|in/on/at
# Їсти по-англійськи
{S} ___ breakfast at seven.|{S} снідає о сьомій.|has/have/is
{P} ___ lunch at one.|{P} обідають о першій.|have/has/are
{S} has ___ at home.|{S} вечеряє вдома.|dinner/a dinner/dinners
Did {p} have ___?|{p} обідали?|lunch/a lunch/the lunches
{P} ___ dinner together {Y}.|{P} вечеряли разом {Y}.|had/have/haved
Does {q} ___ breakfast?|{q} снідає?|have/has/having
{S} doesn't ___ lunch at work.|{S} не обідає на роботі.|have/has/had
{S} eats a lot of ___.|{S} їсть багато фруктів.|fruit/a fruit/the fruites
# З'єднуємо речення
{S} is small ___ strong.|{S} має малий зріст, але багато сили.|but/or/because
{S} says ___ it's true.|{S} каже, що це правда.|that/than/but
{S} is at home ___ it's cold.|{S} вдома, бо холодно.|because/but/that
{S} is taller ___ me.|{S} вищий чи вища, ніж я.|than/that/then
{S} has a cat ___ a dog.|{S} має кота й собаку.|and/but/that
Do {p} want tea ___ coffee?|{p} хочуть чаю чи кави?|or/but/than
{P} came, ___ <you=ти;he=він;she=вона;Tom=Том;Anna=Анна> didn't.|{P} прийшли, але <> – ні.|but/or/because
{P} think ___ he's right.|{P} думають, що він має рацію.|that/than/because
# Порівняння
{S} runs ___ than me.|{S} бігає швидше за мене.|faster/more fast/fastest
{S} sings ___ than me.|{S} співає краще за мене.|better/more well/best
{S} speaks more ___ than you.|{S} говорить тихіше за тебе.|quietly/quiet/quieter
{S} drives ___ than me.|{S} їздить гірше за мене.|worse/badder/worst
{S} works ___ now.|{S} працює тепер менше.|less/least/littler
{P} speak more ___ now.|{P} говорять тепер повільніше.|slowly/slow/slower
{P} live ___ than we do.|{P} живуть далі, ніж ми.|further/farer/more far
{P} work ___ than before.|{P} працюють старанніше, ніж раніше.|harder/hardlier/more hardly
`

// Числа, множина, ступені порівняння й прислівники збираємо зі списків.
const ones = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
const tens = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')
const num = n => n < 20 ? ones[n] : tens[n / 10 | 0] + (n % 10 ? '-' + ones[n % 10] : '')
const ORD = { 1: 'first', 2: 'second', 3: 'third', 5: 'fifth', 8: 'eighth', 9: 'ninth', 12: 'twelfth', 20: 'twentieth', 30: 'thirtieth' }
const ord = n => ORD[n] ?? (n > 20 ? tens[n / 10 | 0] + '-' + ord(n % 10) : ones[n] + 'th')
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
const row = (gap, uk, ...options) => ({ gap, uk, options })
const pairs = s => s.trim().split(/\s*;\s*/).map(x => x.split(','))

const NOUNS = pairs('city,cities,citys,місто; box,boxes,boxs,коробка; bus,buses,buss,автобус; class,classes,class,клас; day,days,daies,день; key,keys,keies,ключ; baby,babies,babys,немовля; country,countries,countrys,країна; party,parties,partys,вечірка; watch,watches,watchs,годинник; dish,dishes,dishs,страва; book,books,bookes,книжка; car,cars,cares,машина; story,stories,storys,історія; boy,boys,boies,хлопець; family,families,familys,сім\'я; glass,glasses,glass,склянка; brush,brushes,brushs,щітка; bank,banks,bankes,банк; shop,shops,shopes,магазин')
const ODD = pairs('man,men,mans,чоловік; woman,women,womans,жінка; child,children,childs,дитина; foot,feet,foots,ступня; tooth,teeth,tooths,зуб; mouse,mice,mouses,миша; person,people,peoples,людина; sheep,sheep,sheeps,вівця; deer,deer,deers,олень; policeman,policemen,policemans,поліцейський')
const SHORT = pairs('old,older,oldest,старіший; new,newer,newest,новіший; big,bigger,biggest,більший; small,smaller,smallest,менший; long,longer,longest,довший; short,shorter,shortest,коротший; hot,hotter,hottest,гарячіший; cold,colder,coldest,холодніший; easy,easier,easiest,легший; busy,busier,busiest,більш зайнятий; fast,faster,fastest,швидший; heavy,heavier,heaviest,важчий')
const LONG = pairs('interesting,цікавий; difficult,складний; expensive,дорогий; beautiful,гарний; important,важливий; popular,популярний; boring,нудний; dangerous,небезпечний; comfortable,зручний; famous,відомий; useful,корисний; modern,сучасний')
const ADV = pairs('quiet,quietly,тихо; clear,clearly,чітко; easy,easily,легко; slow,slowly,повільно; good,well,добре; bad,badly,погано; loud,loudly,голосно; happy,happily,щасливо; sad,sadly,сумно; patient,patiently,терпляче; correct,correctly,правильно; perfect,perfectly,ідеально; careful,carefully,обережно; quick,quickly,швидко; fast,fast,прудко; hard,hard,старанно; late,late,пізно; angry,angrily,сердито')
const wrongAdv = ([a, b]) => [a === b ? a + 'ly' : a, a.endsWith('y') ? a + 'ly' : a === b ? 'more ' + a + 'ly' : a === 'good' ? 'goodly' : 'in ' + a]
const HOURS = range(1, 12), next = h => h % 12 + 1

export const GENERATED = {
  'Множина': [
    ...NOUNS.map(([a, b, c, uk]) => row(`one ${a} – two ___`, `${uk}: один (одна, одне) – два (дві)`, b, a === c ? a + 'en' : a, c)),
    ...NOUNS.map(([a, b, c, uk]) => row(`There are many ___ here.`, `Тут багато: ${uk} у множині`, b, a === c ? a + 'en' : a, c))
  ],
  'Особлива множина': ODD.flatMap(([a, b, c, uk]) => [
    row(`one ${a} – two ___`, `${uk}: один (одна) – двоє`, b, c, b + 'es'),
    row(`Look at those ___!`, `Подивись на них: ${uk} у множині`, b, c, b + 'es'),
    row(`I see many ___.`, `Я бачу багато: ${uk} у множині`, b, c, b + 'es'),
    row(`Those ${b} ___ very big.`, `Вони дуже великі: ${uk} у множині`, 'are', 'is', 'be')
  ]),
  'Короткі слова': SHORT.flatMap(([a, b, c, uk]) => [
    row(`This one is ___ than that one.`, `Цей ${uk} за той.`, b, 'more ' + a, c),
    row(`It is the ___ in the world.`, `Він най${uk.startsWith('більш ') ? uk : uk} у світі.`, c, b, 'most ' + a),
    row(`${a} – ___ – the ${c}`, `Середній ступінь: ${uk}`, b, a + 'er than', 'more ' + a)
  ]),
  'Довгі слова': LONG.flatMap(([a, uk]) => [
    row(`This one is ___ than that one.`, `Цей більш ${uk}, ніж той.`, 'more ' + a, a + 'er', 'most ' + a),
    row(`It is ___ of all.`, `Він найбільш ${uk} з усіх.`, 'the most ' + a, 'the more ' + a, 'the ' + a + 'est'),
    row(`${a} – ___ – the most ${a}`, `Середній ступінь: більш ${uk}`, 'more ' + a, 'much ' + a, a + 'er')
  ]),
  'Винятки': [
    ...pairs('phone,телефон; plan,план; film,фільм; car,автомобіль; hotel,готель; job,заробіток; answer,варіант').flatMap(([a, uk]) => [
      row(`My ${a} is ___ than yours.`, `Мій ${uk} кращий за твій.`, 'better', 'gooder', 'best'),
      row(`My ${a} is ___ than yours.`, `Мій ${uk} гірший за твій.`, 'worse', 'badder', 'worst'),
      row(`This is ___ ${a} here.`, `Це найкращий тут ${uk}.`, 'the best', 'the better', 'the goodest'),
      row(`This is ___ ${a} here.`, `Це найгірший тут ${uk}.`, 'the worst', 'the worse', 'the baddest')
    ]),
    ...pairs('park,парк; bank,банк; shop,магазин; hotel,готель; station,вокзал; airport,аеропорт').map(([a, uk]) => row(`The ${a} is ___ than the school.`, `${uk} далі, ніж школа.`, 'further', 'farer', 'more far')),
    ...pairs('good,better,best,добрий; bad,worse,worst,поганий; far,further,furthest,далекий').map(([a, b, c, uk]) => row(`${a} – ___ – the ${c}`, `Три ступені: ${uk}`, b, a + 'er', 'more ' + a))
  ],
  'Кількісні': [
    ...range(21, 98).filter(n => n % 10 > 1 && n % 11 && n % 3 === 0).map(n => row(`${n} – ___`, `Як сказати ${n}?`, num(n), num(+[...String(n)].reverse().join('')), `${ones[(n / 10 | 0) + 10]}-${ones[n % 10]}`)),
    ...range(1, 9).map(n => row(`${n}00 – ___`, `Як сказати ${n}00?`, `${ones[n]} hundred`, `${ones[n]} hundreds`, `${ones[n]} thousand`)),
    ...range(2, 9).map(n => row(`10${n} – one hundred ___`, `Як сказати 10${n}?`, `and ${ones[n]}`, `with ${ones[n]}`, `and ${ones[n + 10]}`)),
    ...[11, 12, 13, 15, 14].map(n => row(`${n} – ___`, `Як сказати ${n}?`, num(n), `ten-${ones[n - 10]}`, `${ones[n - 10]}teen${n > 12 && n !== 14 ? '' : 's'}`))
  ],
  'Thirteen чи thirty': range(3, 9).flatMap(d => [[d + 10, d * 10], [d * 10, d + 10]].flatMap(([n, other]) => [
    row(`I have ___ books.`, `У мене ${n} книжок.`, num(n), num(other), num(d)),
    row(`Wait ___ minutes, please.`, `Почекай ${n} хвилин, будь ласка.`, num(n), num(other), num(d)),
    row(`It costs ___ dollars.`, `Це коштує ${n} доларів.`, num(n), num(other), num(d))
  ])),
  'Порядкові': [
    ...range(4, 31).filter(n => n % 10 !== 1).map(n => row(`It's the ___ of June.`, `Сьогодні ${n} червня.`, ord(n), num(n), ORD[n] || n > 20 && ORD[n % 10] ? num(n) + 'th' : num(n) + 'st')),
    ...range(2, 20).map(n => row(`We live on the ___ floor.`, `Ми живемо на ${n}-му поверсі.`, ord(n), num(n), ORD[n] ? num(n) + 'th' : num(n) + 'st'))
  ],
  'Котра година': HOURS.flatMap(h => [
    row(`It's half past ___.`, `${h}:30`, num(h), num(next(h)), `half ${num(h)}`),
    row(`It's a quarter ___ ${num(next(h))}.`, `${h}:45`, 'to', 'past', 'on'),
    row(`It's a quarter ___ ${num(h)}.`, `${h}:15`, 'past', 'to', 'on'),
    row(`It's ten ___ ${num(h % 2 ? h : next(h))}.`, h % 2 ? `${h}:10` : `${h}:50`, h % 2 ? 'past' : 'to', h % 2 ? 'to' : 'past', 'at')
  ]),
  'Як читати рік': [
    ...range(41, 98).filter(n => n % 10 > 1 && n % 11 && n % 2).map(n => row(`19${n} – nineteen ___`, `Як прочитати 19${n}?`, num(n), num(+[...String(n)].reverse().join('')), `hundred ${num(n)}`)),
    ...range(2, 9).map(n => row(`200${n} – two thousand ___`, `Як прочитати 200${n}?`, `and ${ones[n]}`, `${ones[n]} hundred`, `and ${ones[n + 10]}`)),
    ...range(10, 26).map(n => row(`20${n} – ___ ${num(n)}`, `Як прочитати 20${n}?`, 'twenty', 'two hundred', 'twelve'))
  ],
  'Як утворити': ADV.flatMap(v => [
    row(`She did it ___.`, `Вона зробила це ${v[2]}.`, v[1], ...wrongAdv(v)),
    row(`They work ___.`, `Вони працюють ${v[2]}.`, v[1], ...wrongAdv(v)),
    row(`${v[0]} – ___`, `Як? ${v[2]}`, v[1], ...wrongAdv(v))
  ])
}
