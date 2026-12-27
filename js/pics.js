// Малюнки до слів: емодзі, вбудовані в пристрій. Абстрактні слова (but, than, very) малюнка не мають.
// «15/bank» — лише для цього уроку, коли те саме слово означає інше.
const LIST = `
Hello! 👋|Good morning! 🌅|Good afternoon! 🌞|Good evening! 🌆|What is your name? 📛|My name is… 🙋|Thank you! 🙏|You are welcome! 🤗|How are you? 🙂|I'm fine. 👍|Nice to meet you. 🤝|Nice to see you. 😊|Goodbye! 🚪|Bye! 👋
live 🏡|work 💼|love ❤️|want 🤲|hope 🤞|help 🆘|start ▶️|finish 🏁
what ❓|where 🗺️|who 👤|when 📅|how 🛠️|why 🤔|here 📍|there 👉|this 👇|that 👉|the same 🟰|another ➕
teacher 👩‍🏫|doctor 👨‍⚕️|manager 👔|businessperson 💼|lawyer ⚖️|economist 📈|engineer 👷|writer ✍️|designer 🎨|musician 🎻|driver 🚕|editor 📝|worker 🧰|journalist 🎤
I 🙋|you 🫵|he 👨|she 👩|it 📦|we 👫|they 👥|me 🙋|him 👨|her 👩|us 👫|them 👥
come 🚶|go ➡️|give 🎁|get 📬|make 🔨|teach 🧑‍🏫|learn 🧠|study 📚
be 🧘|can 💪|do ✅|have 👜|like 👍|need 🧩
sport 🏅|dancing 💃|music 🎵|painting 🖼️|cinema 🎬|theatre 🎭|fishing 🎣|go hunting 🏹|pets 🐶|collect 🗃️|ski ⛷️|riding 🏇|play the guitar 🎸|cooking 🍳
know 💡|understand 😌|write ✍️|read 📖|take 🫴|put 📥|open 🔓|close 🔒
over ⬆️|on 🔛|in 📥|behind 🙈|by 🧍|between ↔️|under ⬇️|to ➡️|from ⬅️|with 🤝|without 🚫|about 💬|for 🎁
trip 🧭|flight 🛫|ticket 🎫|boarding pass 🎟️|railway station 🚉|train 🚆|airport 🛬|plane ✈️|port ⚓|ship 🚢|hotel 🏨|reception desk 🛎️|suitcase 🧳|backpack 🎒
travel 🌍|walk 🚶|wait ⏳|meet 🤝|see 👀|look 🔭|listen 🎧|hear 👂
office 🖇️|plant 🏭|school 🏫|university 🎓|bank 🏦|hospital 🏥|café ☕|restaurant 🍽️|shop 🏪|shopping centre 🛍️|police 🚓|studio 🎙️|factory 🏭|construction site 🏗️
advise 🦉|speak 🗣️|tell 📣|say 💬|ask ❓|answer 🙋|propose 💡|discuss 👥
good 👍|bad 👎|boring 🥱|interesting 🧐|simple 🔘|difficult 😖|easy 🪶|heavy 🏋️|long 🦒|short 🤏|happy 😀|tired 😫|different 🍎🍐|foreign 🌐|new ✨
black ⚫|white ⚪|red 🔴|green 🟢|blue 🔵|yellow 🟡|grey 🩶|brown 🟤|orange 🟠|pink 🩷
remember 🐘|forget 🫥|stay 🏠|leave 🚪|begin 🎬|stop 🛑|think 🤔|thank 🙏
first 🥇|second 🥈|third 🥉
receipt 🧾|price 🏷️|sale 💥|discount ✂️|shop assistant 🧑‍💼|customer 🙎|purchase 📦|bag 👜|supermarket 🛒|market 🧺|pharmacy ⚕️|medicine 💊|cash 💵|credit card 💳
buy 🛒|sell 🤑|pay 💳|spend 💸|choose 👈|order 🛎️|lose 🕳️|find 🔎
now ⏱️|earlier ⏪|later ⏩|in the morning 🌅|in the afternoon 🌞|in the evening 🌆|at night 🌃|yesterday ⬅️|today 📅|tomorrow ➡️
parents 👫|relatives 👪|father 👨|mother 👩|son 👦|daughter 👧|child 🧒|children 🧒👧|brother 👦|sister 👧|grandfather 👴|grandmother 👵|husband 🤵|wife 👰
decide ⚖️|explain 👩‍🏫|dance 💃|sing 🎤|stand 🧍|sit 🪑|lie 🛌|sleep 😴
January ❄️|February 💝|March 🌱|April 🌷|May 🌳|June 🍓|July 🏖️|August 🍉|September 🍎|October 🍂|November 🌧️|December 🎄
spring 🌷|summer ☀️|autumn 🍂|winter ⛄
food 🍱|meal 🍽️|breakfast 🥞|lunch 🍲|dinner 🍝|meat 🥩|fish 🐟|vegetables 🥕|fruit 🍎|tea 🍵|coffee ☕|juice 🧃|water 💧|sugar 🍬|salt 🧂
drink 🥤|eat 😋|cook 👨‍🍳|prepare 🔪|call 📞|visit 🏘️|continue ⏯️|follow 👣
all 💯|every 🔁|both ✌️|many 📚|much 🌊|few 🤏|little 💧|no 🚫
face 🙂|head 🗿|eye 👁️|ear 👂|mouth 👄|nose 👃|arm 💪|hand ✋|leg 🦵|foot 🦶|skin 🧴|hair 💇|height 📏|weight ⚖️|right 👉|left 👈
wash 🧼|shave 🪒|agree 👌|send 📤|change 🔄|become 🦋|promise 🤞|believe 🙏
everything 💯|nothing 🫙|everybody 👨‍👩‍👧‍👦|nobody 👻|everywhere 🌍|always ♾️|never 🚫|somebody 👤|something 📦|somewhere 📍
coat 🧥|jacket 🦺|shirt 👔|scarf 🧣|skirt 🩱|blouse 👚|suit 🤵|trousers 👖|belt 🥋|shoes 👞|boots 👢|socks 🧦|umbrella ☂️
dress 👗|wear 👕|show 👉|hide 🫣|lend 🫴|borrow 🤲|keep 🗄️|hold ✊
early 🐓|late 🌙|correctly ✅|exactly 🎯|clearly 🔍|perfectly 👌|successfully 🏆|fortunately 🍀|unfortunately 😞|loudly 📢|quietly 🤫|patiently 🧘|impatiently 😤|a long time ⌛|soon 🔜|long ago 🦕|once 1️⃣|often 🔁|finally 🏁
flat 🏢|corridor 🚶|room 🛋️|bedroom 🛏️|bathroom 🛁|kitchen 🍳|door 🚪|stairs 🪜|balcony 🪴|window 🪟|furniture 🛋️|bed 🛏️|table 🍽️|chair 🪑
push 🫸|move 🏃|try 🧗|turn ↩️|hurry 🏃‍♀️|refuse 🙅|apologize 🙇|forgive 🕊️
inside 📦|outside 🏞️|back 🔙|ahead ⏩|far 🔭|close 🔒|high 🦅|low 🐜|above ⬆️|below ⬇️|up 👆|down 👇
well 👍|badly 👎|cheerfully 😄|sadly 😢|passionately ❤️‍🔥|fast ⚡|slowly 🐢|easily 🪶|hard 🏋️|enough ✋
country 🗾|road 🛣️|street 🏘️|avenue 🌳|square ⛲|park 🏞️|skyscraper 🏙️|house 🏠|floor 🛗|bridge 🌉|tram 🚊|trolleybus 🚎|bus 🚌|car 🚗
feel 💓|dream 💭|laugh 😂|cry 😭|bring 📦|catch 🧤|spoil 🤢|fall 🍂
come in 🚪|come back 🔙|call back 📞|call off ❌|check in 🛎️|check out 🧳|get off 🚏|get up ⏰|give up 🏳️|give back ↩️|go ahead ▶️|go away 👋|look at 👀|look for 🔎|put up with 😮‍💨|put off 🗓️|pay back 💵|pay off 📈|sit down 🪑|sit up 🛌|stand by 🤝|stand up 🧍
ocean 🌊|sea 🏖️|river 🏞️|lake 🦆|15/bank 🏞️|beach 🏖️|mountain ⛰️|hill 🌄|tree 🌳|forest 🌲|grass 🌱|flowers 💐|animal 🦊|bird 🐦
check ✅|use 🔧|set ⚙️|let 🟢|enjoy 😎|worry 😟|develop 📈|grow 🌱
north ⬆️|south ⬇️|west ⬅️|east ➡️|northwest ↖️|northeast ↗️|southwest ↙️|southeast ↘️
cold 🥶|warm 🌤️|hot 🥵|sunny ☀️|raining 🌧️|foggy 🌫️|cloudy ☁️|snowing 🌨️|windy 💨
sky 🌌|earth 🌍|sun ☀️|moon 🌙|heat 🔥|wind 💨|cloud ☁️|rain 🌧️|snow ❄️|lightning ⚡|storm ⛈️|rainbow 🌈|fog 🌫️
run 🏃|jump 🤸|drive 🚗|fly 🦋|swim 🏊|dive 🤿|play 🎮|win 🏆
4/close 🔒|14/close 🤏|14/like 👯|14/back 🔙
`
const PICS = new Map(LIST.split(/[|\n]/).filter(Boolean).map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), x.slice(i + 1)] }))
export const picOf = (lesson, en) => PICS.get(`${lesson}/${en}`) ?? PICS.get(en) ?? ''
