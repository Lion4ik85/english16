import { MORE, SETS, GENERATED } from './drills-more.js'
// Вправи до правил. Рядок: речення з пропуском ___ | переклад або підказка | правильно / хибно / хибно.
// Без пропуску варіанти — цілі речення. Перший варіант завжди правильний, на екрані вони перемішані.
const TEXT = `
# Дев'ять форм
She ___ tomorrow.|Вона працюватиме завтра.|will work/works/worked
___ they work yesterday?|Вони вчора працювали?|Did/Do/Will
He ___ work here.|Він тут не працює.|doesn't/didn't/won't
We ___ work yesterday.|Ми вчора не працювали.|didn't/don't/won't
___ you help me tomorrow?|Ти допоможеш мені завтра?|Will/Did/Do
They ___ in Kyiv now.|Вони зараз живуть у Києві.|live/lived/will live
# Закінчення -s
She ___ English.|Вона вивчає англійську.|studies/studys/study
He ___ coffee.|Він хоче кави.|wants/want/wantes
Does she ___ here?|Вона тут працює?|work/works/working
He ___ to school.|Він ходить до школи.|goes/gos/go
They ___ music.|Вони люблять музику.|love/loves/lovies
She doesn't ___ tea.|Вона не любить чаю.|like/likes/liked
# Правильні й неправильні дієслова
I ___ home.|Я пішов додому.|went/goed/go
We ___ at six.|Ми закінчили о шостій.|finished/finish/finishes
I didn't ___ home.|Я не пішов додому.|go/went/goes
She ___ yesterday.|Вона прийшла вчора.|came/comed/come
Did you ___ him?|Ти допоміг йому?|help/helped/helps
He ___ me a book.|Він дав мені книжку.|gave/gived/gives
# Дія саме зараз
I ___ now.|Я зараз працюю.|am working/work/am work
She ___ now.|Вона зараз спить.|is sleeping/sleeps/is sleep
___ you listening?|Ти слухаєш зараз?|Are/Do/Is
They ___ dinner now.|Вони зараз готують вечерю.|are cooking/cook/is cooking
Look! He is ___.|Дивись! Він біжить.|running/runs/run
We ___ working now.|Ми зараз не працюємо.|aren't/don't/isn't
# Хто і кого
She knows ___.|Вона його знає.|him/he/his
They help ___.|Вони нам допомагають.|us/we/our
___ love music.|Вони люблять музику.|They/Them/Their
Do you know ___?|Ти її знаєш?|her/she/hers
Give ___ this book.|Дай мені цю книжку.|me/I/my
We work with ___.|Ми працюємо з ними.|them/they/their
# It: усе, що не людина
Where is my phone? ___ is on the table.|Де мій телефон? Він на столі.|It/He/She
I love this city. ___ is beautiful.|Люблю це місто. Воно гарне.|It/He/They
This is my book. I read ___ yesterday.|Це моя книжка. Я читав її вчора.|it/her/him
This is my sister. ___ is a doctor.|Це моя сестра. Вона лікарка.|She/It/He
The door is open. Close ___, please.|Двері відчинені. Зачини їх, будь ласка.|it/her/him
My car is new. ___ is red.|Моя машина нова. Вона червона.|It/She/Her
# Порядок слів у запитанні
|Де ти працюєш?|Where do you work?/Where you work?/Where you do work?
|Чому він прийшов?|Why did he come?/Why he came?/Why did he came?
|Хто тобі допомагає?|Who helps you?/Who does help you?/Who you helps?
|Коли вона приїде?|When will she come?/When she will come?/When will come she?
|Що вони хочуть?|What do they want?/What they want?/What want they?
|Де вона живе?|Where does she live?/Where does she lives?/Where she lives?
# Скільки
How ___ time do we have?|Скільки в нас часу?|much/many/old
How ___ books do you have?|Скільки в тебе книжок?|many/much/long
How ___ water do you want?|Скільки води ти хочеш?|much/many/any
How ___ people work here?|Скільки людей тут працює?|many/much/far
How ___ money do you need?|Скільки грошей тобі треба?|much/many/some
How ___ days did you wait?|Скільки днів ти чекав?|many/much/little
# This, that, these, those
___ book is new.|Ця книжка нова.|This/These/Those
___ people are waiting.|Ті люди чекають.|Those/That/This
___ letters are for you.|Ці листи для тебе.|These/This/That
___ house over there is old.|Той будинок старий.|That/Those/These
Do you like ___ shoes?|Тобі подобаються ці туфлі?|these/this/that
Who is ___ man over there?|Хто той чоловік?|that/those/these
# To be: бути
She ___ at home.|Вона вдома.|is/are/be
___ you busy yesterday?|Ви були зайняті вчора?|Were/Was/Did
I ___ an engineer.|Я інженер.|am/is/be
They ___ at work yesterday.|Вони вчора були на роботі.|were/was/are
It ___ difficult.|Це не буде важко.|won't be/isn't/won't
___ he at home now?|Він зараз удома?|Is/Does/Are
# Скорочення
They ___ ready.|Вони не готові.|aren't/isn't/don't
___ my brother.|Він мій брат.|He's/His/Hes
___ at work.|Ми на роботі.|We're/Were/Wer
She ___ at home yesterday.|Вона вчора не була вдома.|wasn't/weren't/isn't
___ tired.|Я втомився.|I'm/I/I's
It ___ cold today.|Сьогодні не холодно.|isn't/aren't/doesn't
# To do: робити і допомагати
What do you ___?|Чим ви займаєтесь?|do/are/does
She doesn't ___ it alone.|Вона не робить це сама.|do/does/did
What did he ___ yesterday?|Що він робив учора?|do/did/does
___ she busy now?|Вона зараз зайнята?|Is/Does/Do
I ___ my work every day.|Я роблю свою роботу щодня.|do/does/am
___ he do sport?|Він займається спортом?|Does/Do/Is
# To have: мати
He ___ two children.|У нього двоє дітей.|has/have/is
We ___ time.|У нас не було часу.|didn't have/hadn't/didn't had
Do you ___ a car?|У тебе є машина?|have/has/had
I ___ a brother.|У мене є брат.|have/has/am
Let's ___ a rest.|Відпочиньмо.|have/be/has
She ___ a dog last year.|Торік у неї був собака.|had/has/haved
# Have to: доводиться
I ___ get up early.|Мені доводиться рано вставати.|have to/have/has to
She ___ work today.|Їй доводиться сьогодні працювати.|has to/have to/has
___ you have to go?|Тобі треба йти?|Do/Have/Are
We ___ wait yesterday.|Нам довелося вчора чекати.|had to/must/have to
He doesn't ___ pay.|Йому не треба платити.|have to/has to/had to
You ___ come tomorrow.|Тобі доведеться прийти завтра.|will have to/had to/will must
# Have + третя форма
I ___ finished.|Я вже закінчив.|have/am/did
She ___ lost her keys.|Вона загубила ключі.|has/have/is
They have ___ home.|Вони вже пішли додому.|gone/went/go
I have ___ this film.|Я бачив цей фільм.|seen/saw/see
He has ___ a letter.|Він написав листа.|written/wrote/write
We have ___ the tickets.|Ми вже купили квитки.|bought/buyed/buy
# Модальні: три правила
He can ___.|Він уміє водити.|drive/drives/to drive
She ___ go now.|Їй уже треба йти.|must/musts/must to
___ we call her?|Нам варто їй подзвонити?|Should/Do should/Should to
He ___ help you.|Він може тобі допомогти.|can/cans/can to
You ___ smoke here.|Тут не варто курити.|should not/don't should/should not to
She may ___ late.|Вона може запізнитися.|be/is/to be
# Can, could, be able to
You ___ park here.|Тут не можна паркуватися.|can't/don't can/not can
I ___ sleep last night.|Я не міг заснути минулої ночі.|couldn't/can't/didn't can
We ___ help you tomorrow.|Ми зможемо допомогти тобі завтра.|will be able to/will can/could
___ you repeat that, please?|Чи не могли б ви повторити?|Could/Do/Are
He ___ swim very well now.|Він зараз дуже добре плаває.|can/could/cans
She ___ read when she was five.|Вона вміла читати у п'ять років.|could/can/coulds
# Must, mustn't, needn't
You ___ tell him. It's a secret.|Не можна йому казати. Це таємниця.|mustn't/needn't/don't have to
You ___ wait. We have time.|Можеш не чекати. Час є.|needn't/mustn't/can't
You ___ see this film!|Ти мусиш побачити цей фільм!|must/needn't/mustn't
He ___ be tired.|Він, мабуть, утомився.|must/mustn't/needn't
You ___ have to pay. It's free.|Платити не обов'язково. Це безкоштовно.|don't/mustn't/needn't
Children ___ play on the road.|Дітям заборонено гратися на дорозі.|mustn't/needn't/don't have to
# May, might, should
You look tired. You ___ rest.|Маєш утомлений вигляд. Тобі варто відпочити.|should/might/may
Take an umbrella. It ___ rain.|Візьми парасолю. Може піти дощ.|may/should/must
___ I come in?|Можна ввійти?|May/Might be/Should to
She ___ be at work, I'm not sure.|Можливо, вона на роботі, я не певен.|might/should/must
You ___ call your mother.|Тобі варто подзвонити мамі.|should/may to/might
They ___ late.|Можливо, вони запізняться.|may be/may are/should
# Like і need: хто підмет
___ this city.|Мені подобається це місто.|I like/Me like/It likes me
___ a new laptop.|Їй потрібен новий ноутбук.|She needs/Her needs/She need
I need ___ a ticket.|Мені треба купити квиток.|to buy/buy/bought
___ music?|Йому подобається музика?|Does he like/Does him like/Is he like
We like ___.|Нам подобається подорожувати.|to travel/travel/travels
___ help.|Їм потрібна допомога.|They need/Them need/They needs
# Короткі відповіді
Do you like coffee? – Yes, I ___.|Любите каву? – Так.|do/like/am
Can he swim? – No, he ___.|Він уміє плавати? – Ні.|can't/doesn't/isn't
Who wants tea? – I ___.|Хто хоче чаю? – Я.|do/am/want
Was she at home? – Yes, she ___.|Вона була вдома? – Так.|was/did/is
Did they come? – No, they ___.|Вони прийшли? – Ні.|didn't/don't/weren't
Are you ready? – Yes, I ___.|Ви готові? – Так.|am/do/are
# A, an, the
I bought ___ phone yesterday.|Я купив телефон (якийсь).|a/an/the
It took ___ hour.|Це зайняло годину.|an/a/the
I bought a phone. ___ phone is good.|Я купив телефон. Телефон хороший.|The/A/An
I like ___.|Я люблю музику.|music/the music/a music
She is ___ engineer.|Вона інженерка.|an/a/the
Close ___ door, please.|Зачини двері, будь ласка.|the/a/an
# Множина
These ___ are big.|Ці міста великі.|cities/citys/city
We have two ___ today.|Сьогодні в нас два уроки.|classes/class/classs
I bought three ___.|Я купив три книжки.|books/bookes/book
There are five ___ here.|Тут п'ять коробок.|boxes/boxs/box
Two ___ stop here.|Тут зупиняються два автобуси.|buses/bus/busies
My favourite ___ are Saturday and Sunday.|Мої улюблені дні – субота й неділя.|days/daies/day
# Особлива множина
The ___ are sleeping.|Діти сплять.|children/childs/childrens
Many ___ work here.|Тут працює багато людей.|people/persons/peoples
Two ___ are waiting.|Двоє чоловіків чекають.|men/mans/man
My ___ are cold.|У мене замерзли ноги.|feet/foots/foot
My glasses ___ on the table.|Мої окуляри на столі.|are/is/be
Those ___ are doctors.|Ті жінки – лікарки.|women/womans/woman
# Де
The keys are ___ the book.|Ключі під книжкою.|under/over/on
The car is ___ the house.|Машина перед будинком.|in front of/behind/between
The phone is ___ the table.|Телефон на столі.|on/in/under
The hotel is ___ the bank and the park.|Готель між банком і парком.|between/by/over
The passport is ___ the backpack.|Паспорт у рюкзаку.|in/on/under
The garden is ___ the house.|Сад за будинком.|behind/in front of/on
# Куди і звідки
We're going ___ the airport.|Ми їдемо в аеропорт.|to/in/at
I'm ___ Ukraine.|Я з України.|from/with/of
She went ___.|Вона пішла додому.|home/to home/at home
They came ___ London yesterday.|Вони вчора приїхали з Лондона.|from/to/with
He goes ___ work by bus.|Він їздить на роботу автобусом.|to/on/in
Come ___ me, please.|Підійди до мене, будь ласка.|to/in/from
# З ким, для кого, про що
Come ___ me.|Ходімо зі мною.|with/for/about
He told us ___ it.|Він розповів нам про це.|about/for/with
This letter is ___ you.|Цей лист для тебе.|for/with/without
She went ___ me.|Вона поїхала без мене.|without/with/about
I work with ___.|Я працюю з ним.|him/he/his
We talked about ___.|Ми говорили про неї.|her/she/hers
# Дієслова зі своїм прийменником
I'm waiting ___ you.|Я чекаю на тебе.|for/on/to
What are you looking ___?|Що ти шукаєш?|for/at/to
Look ___ me!|Подивись на мене!|at/on/for
She listens ___ music.|Вона слухає музику.|to/at/for
We waited ___ the bus.|Ми чекали на автобус.|for/on/at
Look ___ this picture.|Подивися на цю картину.|at/for/to
# Чий
I lost ___ phone.|Я загубив свій телефон.|my/me/mine
She is with ___ brother.|Вона зі своїм братом.|her/his/she
They sold ___ car.|Вони продали свою машину.|their/them/they
We love ___ city.|Ми любимо своє місто.|our/us/we
He called ___ mother.|Він подзвонив своїй мамі.|his/her/him
What is ___ name?|Як тебе звати?|your/you/yours
# Сам
He did it ___.|Він зробив це сам.|himself/hisself/myself
I live by ___.|Я живу сам.|myself/me/mine
She made it ___.|Вона зробила це сама.|herself/himself/her
We cooked dinner ___.|Ми самі приготували вечерю.|ourselves/ourself/us
They will do it ___.|Вони зроблять це самі.|themselves/theirselves/them
Do it ___, Tom.|Зроби це сам, Томе.|yourself/yourselves/himself
# Там є
There ___ a café near the office.|Біля офісу є кафе.|is/are/be
There ___ many people there.|Там було багато людей.|were/was/is
___ a problem?|Є проблема?|Is there/There is/Is it
There ___ a meeting tomorrow.|Завтра буде зустріч.|will be/is be/was
There ___ any shops here.|Тут немає магазинів.|aren't/isn't/don't
There ___ two books on the table.|На столі дві книжки.|are/is/be
# There is чи The … is
|На стільці є сумка (нова згадка).|There is a bag on the chair./The bag is on the chair./A bag there is on the chair.
|Сумка (та сама) на стільці.|The bag is on the chair./There is a bag on the chair./There is the bag on the chair.
|Біля парку є банк.|There is a bank near the park./The bank is near the park./Is a bank near the park.
|Банк, про який ти питав, біля парку.|The bank is near the park./There is a bank near the park./It is bank near the park.
|У місті є університет.|There is a university in the city./The university is in the city./In the city university.
|Ключі (твої) на столі.|The keys are on the table./There are keys on the table./There is the keys on the table.
# Прикметник не змінюється
These are ___ books.|Це цікаві книжки.|interesting/interestings/interest
I have two ___.|У мене дві нові машини.|new cars/news cars/cars new
She bought ___.|Вона купила червону сукню.|a red dress/a dress red/red a dress
They are ___ people.|Вони щасливі люди.|happy/happys/happies
It was ___.|Це був довгий день.|a long day/a day long/long a day
These tasks are ___.|Ці завдання різні.|different/differents/differently
# Короткі слова
This road is ___.|Ця дорога коротша.|shorter/more short/shortest
He is taller ___ me.|Він вищий за мене.|than/that/then
It was ___ day.|Це був найспекотніший день.|the hottest/the hotter/the most hot
My bag is ___ than yours.|Моя сумка більша за твою.|bigger/biger/more big
Today I am ___ than yesterday.|Сьогодні я зайнятіший, ніж учора.|busier/busyer/more busier
This is ___ house in the street.|Це найстаріший будинок на вулиці.|the oldest/older/oldest than
# Довгі слова
This task is ___.|Це завдання складніше.|more difficult/difficulter/most difficult
It's ___ part.|Це найцікавіша частина.|the most interesting/the interestingest/more interesting
This film is ___ than that one.|Цей фільм цікавіший за той.|more interesting/interestinger/the most interesting
It is ___ hotel in the city.|Це найдорожчий готель у місті.|the most expensive/the more expensive/expensivest
Today's lesson is more ___.|Сьогоднішній урок нудніший.|boring/boringer/bored
She is ___ woman here.|Вона тут найгарніша жінка.|the most beautiful/the beautifulest/more beautiful
# Винятки
This version is ___.|Ця версія краща.|better/gooder/more good
The weather is ___ today.|Сьогодні погода гірша.|worse/badder/worst
He is ___ player in the team.|Він найкращий гравець у команді.|the best/the better/the goodest
It was ___ day of my life.|Це був найгірший день у моєму житті.|the worst/the worse/the baddest
My house is ___ than yours.|Мій будинок далі, ніж твій.|further/farer/more far
My new phone is ___ than the old one.|Мій новий телефон кращий за старий.|better/best/good
# Кількісні
We have ___ users.|У нас 42 користувачі.|forty-two/fourty-two/fourteen-two
The book has one hundred ___ five pages.|У книжці 105 сторінок.|and/with/of
She has ___ cats.|У неї дванадцять котів.|twelve/twenty/two
It costs ___ dollars.|Це коштує 15 доларів.|fifteen/fiveteen/fifty
There are ___ people here.|Тут 200 людей.|two hundred/two hundreds/two hundred of
He is ___ years old.|Йому 21 рік.|twenty-one/twelve-one/twenty-first
# Thirteen чи thirty
She is ___, not thirty.|Їй тринадцять, а не тридцять.|thirteen/thirty/three
The bus leaves in ___ minutes.|Автобус за 40 хвилин.|forty/fourteen/fourty
I live at number ___.|Я живу в будинку 16.|sixteen/sixty/sixth
My father is ___.|Моєму батькові 70.|seventy/seventeen/seven
Lunch costs ___ dollars.|Обід коштує 18 доларів.|eighteen/eighty/eighth
We need ___ chairs.|Нам треба 50 стільців.|fifty/fifteen/fivety
# Вік
How old ___ you?|Скільки вам років?|are/have/do
I ___ forty.|Мені сорок.|am/have/has
She ___ ten years old.|Їй десять років.|is/has/have
How old ___ your son?|Скільки років вашому синові?|is/has/does
He ___ eighteen last year.|Торік йому було вісімнадцять.|was/had/is
They ___ thirty next month.|Наступного місяця їм буде тридцять.|will be/will have/are have
# Порядкові
It's on the ___ floor.|Це на третьому поверсі.|third/three/threeth
We live on the ___ floor.|Ми живемо на п'ятому поверсі.|fifth/fiveth/five
It's ___ day of the week.|Це перший день тижня.|the first/the one/first
Today is the ___ of May.|Сьогодні дев'яте травня.|ninth/nineth/nine
This is my ___ lesson.|Це мій другий урок.|second/twoth/two
He finished in ___ place.|Він фінішував на дванадцятому місці.|twelfth/twelveth/twelve
# Котра година
It's ten ___ six.|Десять по шостій (6:10).|past/to/after the
It's a quarter ___ nine.|За чверть дев'ята (8:45).|to/past/in
It's ___ six.|Пів на сьому (6:30).|half past/half to/half
It's half past ___.|Пів на восьму (7:30).|seven/eight/half eight
What time ___?|Котра година?|is it/it is/does it
It's five ___ three.|За п'ять третя (2:55).|to/past/at
# At, on, in
The meeting is ___ ten.|Зустріч о десятій.|at/on/in
I'm free ___ Friday.|Я вільний у п'ятницю.|on/in/at
We work ___ the morning.|Ми працюємо вранці.|in/at/on
I sleep badly ___ night.|Я погано сплю вночі.|at/in/on
She was born ___ 1990.|Вона народилася 1990 року.|in/on/at
The party is ___ 5 May.|Вечірка 5 травня.|on/in/at
# Без прийменника
We met ___.|Ми зустрілися минулого тижня.|last week/in last week/on last week
She is coming ___.|Вона приїде наступного місяця.|next month/in next month/at next month
I'm busy ___.|Я зайнятий цього ранку.|this morning/in this morning/on this morning
See you ___!|Побачимося наступної п'ятниці!|next Friday/on next Friday/in next Friday
He moved here ___.|Він переїхав сюди торік.|last year/in last year/at last year
We will travel ___.|Ми подорожуватимемо цього літа.|this summer/in this summer/at this summer
# Місяці й роки
I was born ___ July.|Я народився в липні.|in/on/at
It snows ___ winter.|Узимку йде сніг.|in/on/at
My birthday is ___ 5 May.|Мій день народження 5 травня.|on/in/at
He will call in ___.|Він подзвонить у березні.|March/march/the march
We met ___ 2015.|Ми познайомилися 2015 року.|in/on/at
It is beautiful here ___ autumn.|Восени тут гарно.|in/at/on
# Як читати рік
1991 – nineteen ___|Як прочитати 1991?|ninety-one/ninety and one/nineteen-one
2005 – two thousand ___|Як прочитати 2005?|and five/five hundred/fifty
2026 – twenty ___|Як прочитати 2026?|twenty-six/hundred six/sixty-two
1985 – ___ eighty-five|Як прочитати 1985?|nineteen/ninety/nine thousand
2019 – ___ nineteen|Як прочитати 2019?|twenty/two hundred/twelve
We moved ___ 2019.|Ми переїхали 2019 року.|in/on/at
# Їсти по-англійськи
We ___ lunch at one.|Ми обідаємо о першій.|have/are/do
She has ___ at eight.|Вона снідає о восьмій.|breakfast/a breakfast/the breakfasts
Did you ___ dinner?|Ти вечеряв?|have/had/has
I eat a lot of ___.|Я їм багато фруктів.|fruit/fruits a/fruites
We had ___ at home yesterday.|Учора ми вечеряли вдома.|dinner/a dinner/dinners
He ___ breakfast at home.|Він снідає вдома.|has/is/have
# З'єднуємо речення
It's small ___ fast.|Воно мале, але швидке.|but/or/because
I think ___ he's right.|Я думаю, що він має рацію.|that/than/what
Tea ___ coffee?|Чай чи кава?|or/and/but
I stayed at home ___ it was cold.|Я лишився вдома, бо було холодно.|because/but/that
She is taller ___ me.|Вона вища, ніж я.|than/that/then
I bought milk ___ bread.|Я купив молоко й хліб.|and/but/than
# If і when про майбутнє
If you ___, I'll cook dinner.|Якщо ти прийдеш, я приготую вечерю.|come/will come/came
I'll call when I ___.|Я подзвоню, коли закінчу.|finish/will finish/finished
If it rains, we ___ at home.|Якщо піде дощ, ми лишимося вдома.|will stay/stayed/staying
If she ___ time, she will help.|Якщо в неї буде час, вона допоможе.|has/will have/have
When he ___, we will start.|Коли він приїде, ми почнемо.|comes/will come/come
I ___ you if I find it.|Я скажу тобі, якщо знайду це.|will tell/told/telling
# Some, any, no
There is ___ milk.|Є трохи молока.|some/any/many
Do you have ___ questions?|У вас є запитання?|any/no/much
There is ___ time.|Часу немає.|no/any/not
There aren't ___ shops here.|Тут немає магазинів.|any/some/no
I bought ___ books.|Я купив кілька книжок.|some/any/much
We don't have ___ money.|У нас немає грошей.|any/no/some
# Багато і мало
I have ___ ideas.|У мене є кілька ідей.|a few/a little/much
We have ___ time.|У нас замало часу.|little/few/many
There are ___ people here.|Тут багато людей.|a lot of/much/a little
How ___ sugar do you want?|Скільки цукру ти хочеш?|much/many/few
Give me ___ water, please.|Дай мені трохи води, будь ласка.|a little/a few/many
Very ___ people know this.|Дуже мало людей це знають.|few/little/much
# Роби, не роби
___ the window, please.|Відчини вікно, будь ласка.|Open/Opens/To open
___ worry.|Не хвилюйся.|Don't/Not/Doesn't
___ do that again.|Ніколи більше так не роби.|Never/Don't never/Not
___ quiet, please.|Тихіше, будь ласка.|Be/Are/Do
Don't ___ the door.|Не відчиняй двері.|open/opens/opening
___ me your ticket.|Покажіть мені свій квиток.|Show/Showing/Shows
# Давайте
___ begin.|Почнімо.|Let's/Lets/Let
Let's ___ home.|Ходімо додому.|go/going/to go
Let's ___ hurry.|Давайте не поспішати.|not/don't/no
Let's ___ a rest.|Відпочиньмо.|have/having/has
___ talk about it.|Давай не будемо про це говорити.|Let's not/Not let's/Let's don't to
Let's ___ here.|Зупинімося тут.|stop/stops/stopping
# Every, some, any, no
___ knows.|Ніхто не знає.|Nobody/Anybody/Somebody
I don't see ___.|Я нічого не бачу.|anything/nothing/something
I see ___.|Я нічого не бачу.|nothing/anything/everything
There is ___ at the door.|Хтось біля дверей.|somebody/nobody/everybody
I looked ___.|Я шукав усюди.|everywhere/nowhere/anything
Is there ___ at home?|Удома хтось є?|anybody/nobody/anywhere
# Дієслово після everybody
Everybody ___ to help.|Усі хочуть допомогти.|wants/want/wanting
Nobody ___ this.|Ніхто цього не знає.|knows/know/doesn't know
Everybody ___ here.|Усі тут.|is/are/be
Somebody ___ my help.|Комусь потрібна моя допомога.|needs/need/needing
Does everybody ___ it?|Усі це розуміють?|understand/understands/understood
Everybody ___ music.|Усі люблять музику.|loves/love/loving
# Як утворити
She speaks ___.|Вона говорить чітко.|clearly/clear/clearness
He works ___.|Він добре працює.|well/good/goodly
They run ___.|Вони швидко бігають.|fast/fastly/quick
She did it ___.|Вона зробила це легко.|easily/easy/easyly
He spoke ___.|Він говорив тихо.|quietly/quiet/quietily
We came ___.|Ми прийшли пізно.|late/lately/latest
# Hard і hardly
She works ___.|Вона старанно працює.|hard/hardly/harding
I can ___ hear you.|Я ледве тебе чую.|hardly/hard/harder
He came home ___.|Він прийшов додому пізно.|late/lately/later than
I haven't seen him ___.|Я не бачив його останнім часом.|lately/late/hard
We ___ know them.|Ми їх майже не знаємо.|hardly/hard/late
Study ___!|Учися старанно!|hard/hardly/lately
# Порівняння
Speak more ___, please.|Говоріть повільніше, будь ласка.|slowly/slow/slower
He sleeps ___ now.|Тепер він спить менше.|less/least/littler
She runs ___ than me.|Вона бігає швидше за мене.|faster/more fast/fastlier
He sings ___ than you.|Він співає краще за тебе.|better/more well/best
Today I slept ___ than yesterday.|Сьогодні я спав гірше, ніж учора.|worse/more badly than/worst
Speak ___ quietly.|Говори тихіше.|more/most than/much of
# Місце в реченні
|Я зазвичай встаю о сьомій.|I usually get up at seven./I get up usually at seven./I get usually up at seven.
|Вона часто запізнюється.|She is often late./She often is late./Often late she is.
|Він ніколи не їсть м'яса.|He never eats meat./He eats never meat./He doesn't never eat meat.
|Ми завжди вдома ввечері.|We are always at home in the evening./We always are at home in the evening./Always we are at home in the evening.
|Вони часто грають у футбол.|They often play football./They play often football./They are often play football.
|Я завжди п'ю каву.|I always drink coffee./I drink always coffee./I am always drink coffee.
# Too, enough, very
I can't drink it. It's ___ hot.|Я не можу це пити. Воно занадто гаряче.|too/enough/very much
He is ___.|Він достатньо дорослий.|old enough/enough old/too enough
We have ___.|У нас достатньо часу.|enough time/time enough of/too time
Thank you! It's ___ good.|Дякую! Це дуже добре.|very/too/enough
This bag isn't ___.|Ця сумка недостатньо велика.|big enough/enough big/too enough
We are late. It's ___ late to call.|Ми спізнилися. Уже занадто пізно дзвонити.|too/enough/very much
# Також
I ___ live here.|Я теж тут живу.|also/too/either
I like it ___.|Мені це теж подобається.|too/also/either
I don't know ___.|Я теж не знаю.|either/too/also
She speaks Polish ___.|Вона теж говорить польською.|too/also/either
He doesn't smoke ___.|Він теж не курить.|either/too/also
We ___ want to go.|Ми теж хочемо піти.|also/either/too
# As і like
He runs ___ a professional.|Він бігає, як професіонал.|like/as/than
She is as tall ___ me.|Вона така сама на зріст, як я.|as/like/than
You look ___ your brother.|Ти схожий на свого брата.|like/as/than
This bag is ___ heavy as that one.|Ця сумка така ж важка, як та.|as/like/so than
It looks ___ rain clouds.|Це схоже на дощові хмари.|like/as/than
He is as busy ___ you.|Він такий самий зайнятий, як ти.|as/like/that
# Що це
Don't give ___!|Не здавайся!|up/back/on
I ___ at six.|Я встаю о шостій.|get up/get off/get in
When will you ___?|Коли ти повернешся?|come back/come in/come off
___, please.|Заходьте, будь ласка.|Come in/Come off/Come up
They ___ the meeting.|Вони скасували зустріч.|called off/called back/called up
She ___ the bus.|Вона вийшла з автобуса.|got off/got up/got back
# Куди ставити займенник
|Поверни це, будь ласка.|Please give it back./Please give back it./Please it give back.
|Я тобі передзвоню.|I'll call you back./I'll call back you./I'll you call back.
|Я шукаю це.|I'm looking for it./I'm looking it for./I'm it looking for.
|Не відкладай це.|Don't put it off./Don't put off it./Don't it put off.
|Подивись на неї.|Look at her./Look her at./Look at she.
|Віддай їх назад.|Give them back./Give back them./Them give back.
# Сторони світу
Lviv is ___ the west of Ukraine.|Львів на заході України.|in/to/on
They went ___ the south.|Вони поїхали на південь.|to/in/at
Birds fly ___ the south in autumn.|Восени птахи летять на південь.|to/in/on
She lives ___ the north.|Вона живе на півночі.|in/to/at
He is from North ___.|Він із Північної Америки.|America/america/the America
The sun rises in the ___.|Сонце сходить на сході.|east/west/north
# Яка погода
___ cold today.|Сьогодні холодно.|It's/Is/There
It ___ cloudy yesterday.|Учора було хмарно.|was/did/were
What's the weather ___?|Яка погода?|like/is/how
It ___ sunny tomorrow.|Завтра буде сонячно.|will be/will/is be
___ it windy now?|Зараз вітряно?|Is/Does/Has
It ___ warm yesterday.|Учора не було тепло.|wasn't/didn't/isn't
# Rain, raining, rainy
Look! It's ___.|Дивись! Іде сніг.|snowing/snow/snows
It often ___ in November.|У листопаді часто йде дощ.|rains/raining/rainy
It's a ___ day.|Сьогодні дощовий день.|rainy/rains/rained
Is it ___ now?|Зараз іде дощ?|raining/rain/rains
It ___ yesterday.|Учора йшов сніг.|snowed/snowy/snows
Take an umbrella, it's ___ now.|Візьми парасолю, зараз іде дощ.|raining/rains/rain
`
const byTitle = {}
for (const block of `\n${(TEXT + MORE).trim()}`.split('\n# ').slice(1)) {
  const [title, ...lines] = block.trim().split('\n')
  ;(byTitle[title] ??= []).push(...lines.flatMap(expand))
}
function parse(s) { return s.split(';').map(x => x.split('=')) }
// Посеред речення «Мій брат», «He» пишемо з малої, імена лишаються.
function low(s) { return s.replace(/^(Він|Вона|Вони|Мій|Моя|Мої|Наш|Наші|Діти|Її|Його|Водій|He|She|They|My|Our|The|Her|His)(?= |$)/, w => w.toLowerCase()) }
function up(s) { return s.replace(/^\p{Ll}/u, c => c.toUpperCase()) }
// Рядок-шаблон → кілька завдань: у кожному всі підстановки з тим самим номером.
function expand(line) {
  const own = line.match(/<[^<>|]+=[^<>|]*>|\{[A-Za-z]\}/g) ?? []
  const lists = Object.fromEntries(own.map(t => [t, t[0] === '{' ? parse(SETS[t[1]]) : parse(t.slice(1, -1))]))
  const size = own.length ? Math.max(...Object.values(lists).map(l => l.length)) : 1
  // у реченні список записано «англійська=українська», у перекладі навпаки
  const main = own.find(t => t[0] === '<'), inUk = main && line.split('|')[1].includes(main) && !line.split('|')[0].includes(main)
  return Array.from({ length: size }, (_, i) => {
    const [gap, uk, opts] = line.split('|').map((part, n) => {
      const col = n === 1 ? 1 : 0
      let s = part
      for (const t in lists) {
        const p = lists[t][i % lists[t].length]
        s = t[0] === '{' ? s.replaceAll(t, (_, at) => at && !/[.?!\/] ?$/.test(s.slice(0, at)) ? low(p[col]) : p[col]) : s.replaceAll(t, n === 1 && inUk ? p[0] : p[col])
      }
      if (main) { const p = lists[main][i % lists[main].length]; s = s.replaceAll('<>', inUk ? p[n === 1 ? 0 : 1] : p[col]) }
      return s
    })
    return { gap, uk: up(uk), options: opts.split('/') }
  })
}
for (const [title, list] of Object.entries(GENERATED)) byTitle[title].push(...list)

export const DRILLS = {}
for (const [title, list] of Object.entries(byTitle)) {
  const seen = new Set()
  DRILLS[title] = list.map((d, i) => ({ ...d, uk: up(d.uk), right: d.options[0], full: d.gap ? d.gap.replace('___', d.options[0]) : d.options[0] }))
    .filter(d => { const k = d.gap ? d.full : d.full + d.uk; return !seen.has(k) && seen.add(k) })
}
