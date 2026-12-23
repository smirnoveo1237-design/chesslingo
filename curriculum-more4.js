// ChessLingo — третий большой блок курса: грамматика и диалоги (A0–B1).

export const GRAMMAR_3 = [
  // ===== A2 =====
  {
    id: "a2-g-there", level: "A2", title: "There is / there are",
    rule:
      "Когда говорим, что где-то что-то есть, начинаем с there: There is a cat under the table. There are two shops in my street.\n\n" +
      "There is — для одного предмета, there are — для нескольких. Вопрос: Is there a bank near here? How many rooms are there?\n\n" +
      "С неисчисляемыми и во множественном числе в отрицаниях и вопросах помогает any: There aren't any chairs. Is there any milk?",
    examples: [
      ["There is a cat under the table.", "Под столом кошка.", "is", "are", "be"],
      ["There are two shops in my street.", "На моей улице два магазина.", "are", "is", "have"],
      ["Is there a bank near here?", "Здесь рядом есть банк?", "Is", "Are", "Have"],
      ["There aren't any chairs in the room.", "В комнате нет стульев.", "aren't", "isn't", "don't"],
      ["There is some milk in the fridge.", "В холодильнике есть молоко.", "some", "any", "many"],
      ["How many rooms are there?", "Сколько там комнат?", "are", "is", "do"]
    ]
  },
  {
    id: "a2-g-object", level: "A2", title: "Местоимения: me, him, hers, ours",
    rule:
      "Объектные местоимения ставятся после глагола или предлога: me, you, him, her, it, us, them. Please call me. I saw him at the station.\n\n" +
      "Притяжательные местоимения говорят, чья вещь: mine, yours, his, hers, ours, theirs. This book is hers. Those keys are ours.\n\n" +
      "Сравни: my book (my + существительное) и the book is mine (mine без существительного).",
    examples: [
      ["Please call me tomorrow.", "Позвони мне завтра.", "me", "my", "mine"],
      ["I saw him at the station.", "Я видел его на вокзале.", "him", "his", "he"],
      ["This book is hers.", "Эта книга — её.", "hers", "her", "she"],
      ["Those keys are ours.", "Те ключи — наши.", "ours", "our", "us"],
      ["Give them the map.", "Дай им карту.", "them", "they", "their"],
      ["Is this seat yours?", "Это место твоё?", "yours", "your", "you"]
    ]
  },
  {
    id: "a2-g-imperative", level: "A2", title: "Повелительное наклонение и let's",
    rule:
      "Приказ и просьба: глагол без частицы to и без подлежащего. Open the window, please. Turn off the light.\n\n" +
      "Запрет: Don't + глагол. Don't be late! Don't touch the pictures.\n\n" +
      "Предложение сделать что-то вместе: Let's + глагол. Let's go to the beach. Let me help you — «дай я тебе помогу».",
    examples: [
      ["Open the window, please.", "Открой окно, пожалуйста.", "Open", "Opens", "Opening"],
      ["Don't be late!", "Не опаздывай!", "Don't", "Not", "No"],
      ["Let's go to the beach.", "Пойдём на пляж.", "Let's", "Lets", "Let"],
      ["Turn off the light.", "Выключи свет.", "Turn", "Turns", "Turning"],
      ["Please don't touch the pictures.", "Пожалуйста, не трогай картины.", "don't", "not", "no"],
      ["Let me help you.", "Дай я тебе помогу.", "Let", "Lets", "Leave"]
    ]
  },
  {
    id: "a2-g-infinitive", level: "A2", title: "To + глагол: want to, need to, plan to",
    rule:
      "После want, need, like, plan, hope, decide, would like глагол ставится с частицей to: I want to learn English. She needs to buy a phone.\n\n" +
      "После to глагол не меняется: He wants to go (а не to goes). Частица to не переводится.\n\n" +
      "Запомни: I'd like to = I would like to — вежливое «я хотел бы».",
    examples: [
      ["I want to learn English.", "Я хочу выучить английский.", "learn", "learning", "learns"],
      ["She needs to buy a new phone.", "Ей нужно купить новый телефон.", "buy", "buying", "buys"],
      ["We plan to travel in June.", "Мы планируем поехать в июне.", "travel", "travelling", "travels"],
      ["He hopes to find a better job.", "Он надеется найти работу получше.", "find", "finding", "finds"],
      ["They decided to stay at home.", "Они решили остаться дома.", "stay", "staying", "stays"],
      ["I'd like to drink some tea.", "Я хотел бы выпить чаю.", "drink", "drinking", "drinks"],
      ["Don't forget to call me.", "Не забудь позвонить мне.", "call", "calling", "calls"]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-g-secondcond", level: "B1", title: "Second Conditional: if + past, would",
    rule:
      "Второй тип условий — воображаемые ситуации в настоящем или будущем. В части с if — Past Simple, в главной части — would + глагол: If I had more money, I would travel the world.\n\n" +
      "С глаголом be после if используем were для всех лиц: If I were you, I would apologise. If he were here, he would help.\n\n" +
      "Смысл: «если бы…, то…». В реальной жизни этого нет или это маловероятно.",
    examples: [
      ["If I had more money, I would travel the world.", "Если бы у меня было больше денег, я бы объездил мир.", "had", "have", "will have"],
      ["If I were you, I would apologise.", "На твоём месте я бы извинился.", "were", "am", "is"],
      ["She would call you if she had your number.", "Она позвонила бы тебе, если бы у неё был твой номер.", "had", "has", "will have"],
      ["What would you do if you won the lottery?", "Что бы ты сделал, если бы выиграл в лотерею?", "won", "win", "will win"],
      ["If we lived by the sea, we would swim every day.", "Если бы мы жили у моря, мы бы каждый день купались.", "lived", "live", "will live"],
      ["I wouldn't buy that car if I were you.", "Я бы не покупал ту машину на твоём месте.", "wouldn't", "don't", "won't"],
      ["If he studied harder, he would pass the exam.", "Если бы он учился усерднее, он бы сдал экзамен.", "studied", "studies", "will study"]
    ]
  },
  {
    id: "b1-g-perfect-cont", level: "B1", title: "Present Perfect Continuous: have been + -ing",
    rule:
      "Действие началось в прошлом и всё ещё идёт или только что закончилось: I have been learning English for two years. Схема: have / has been + глагол с -ing.\n\n" +
      "Вопрос: How long have you been living here? Отрицание: He hasn't been feeling well lately.\n\n" +
      "Сравни: I have been reading this book (ещё читаю) и I have read this book (уже прочитал).",
    examples: [
      ["I have been learning English for two years.", "Я учу английский уже два года.", "learning", "learn", "learns"],
      ["She has been working here since 2021.", "Она работает здесь с 2021 года.", "working", "work", "works"],
      ["They have been waiting for an hour.", "Они ждут уже час.", "waiting", "wait", "waited"],
      ["It has been raining all day.", "Дождь идёт весь день.", "raining", "rain", "rained"],
      ["How long have you been living here?", "Как давно ты здесь живёшь?", "living", "live", "lived"],
      ["He hasn't been feeling well lately.", "В последнее время он неважно себя чувствует.", "feeling", "feel", "felt"],
      ["I have been reading this book since Monday.", "Я читаю эту книгу с понедельника.", "reading", "read", "reads"]
    ]
  },
  {
    id: "b1-g-too-enough", level: "B1", title: "Too и enough",
    rule:
      "Too — «слишком», стоит перед прилагательным: The coffee is too hot. Too many / too much — «слишком много»: too many people, too much sugar.\n\n" +
      "Enough — «достаточно», стоит после прилагательного: He isn't old enough to drive. И перед существительным: I don't have enough time.\n\n" +
      "Конструкция с to: too heavy to carry — слишком тяжёлый, чтобы нести; old enough to drive — достаточно взрослый, чтобы водить.",
    examples: [
      ["The coffee is too hot to drink.", "Кофе слишком горячий, чтобы пить.", "too", "enough", "very"],
      ["He isn't old enough to drive.", "Он ещё слишком молод, чтобы водить.", "enough", "too", "much"],
      ["This bag is too heavy for me.", "Эта сумка для меня слишком тяжёлая.", "too", "enough", "so"],
      ["She speaks English well enough.", "Она говорит по-английски достаточно хорошо.", "enough", "too", "very"],
      ["There are too many people here.", "Здесь слишком много людей.", "too", "enough", "much"],
      ["I don't have enough time.", "У меня недостаточно времени.", "enough", "too", "many"],
      ["It's too late to call him.", "Уже слишком поздно ему звонить.", "too", "enough", "so"]
    ]
  }
];

export const DIALOGUES_3 = [
  {
    id: "a0-s-shop", level: "A0", title: "В магазине у дома",
    caption: "Покупатель пришёл за хлебом и молоком.",
    lines: [
      ["Good afternoon! Can I help you?", "Добрый день! Вам помочь?"],
      ["Yes, I need bread and milk, please.", "Да, мне нужны хлеб и молоко, пожалуйста."],
      ["The bread is on the shelf. How much milk?", "Хлеб на полке. Сколько молока?"],
      ["One bottle, please. How much is that?", "Одну бутылку, пожалуйста. Сколько это стоит?"],
      ["That's three pounds twenty.", "С вас три фунта двадцать."],
      ["Here you are. Thank you!", "Вот, пожалуйста. Спасибо!"]
    ],
    gaps: [[1, "bread", "breathe", "braid"], [2, "shelf", "shell", "chef"], [4, "pounds", "points", "pens"]],
    idioms: [
      {
        phrase: "Can I help you?", literal: "могу я вам помочь?", meaning: "Так вежливо спрашивает продавец, когда вы вошли в магазин или кафе.",
        example: "Good afternoon! Can I help you?", exampleRu: "Добрый день! Вам помочь?"
      }
    ],
    tip: "В магазине называй товар и добавляй please. Сумму слушай внимательно: three pounds twenty — три фунта двадцать."
  },
  {
    id: "a1-s-party", level: "A1", title: "Приглашение на день рождения",
    caption: "Друг приглашает Кейт на свой день рождения.",
    lines: [
      ["Hi, Kate! Are you free on Saturday?", "Привет, Кейт! Ты свободна в субботу?"],
      ["I think so. Why?", "Думаю, да. А что?"],
      ["It's my birthday, and I'm having a party.", "У меня день рождения, и я устраиваю вечеринку."],
      ["Great! What time does it start?", "Здорово! Во сколько начинается?"],
      ["At seven. Can you bring some music?", "В семь. Можешь принести музыку?"],
      ["Of course. Count me in!", "Конечно. Я в деле!"],
      ["Perfect. See you on Saturday!", "Отлично. Увидимся в субботу!"]
    ],
    gaps: [[0, "free", "busy", "late"], [3, "start", "started", "starting"], [5, "Count", "Counts", "Counting"]],
    idioms: [
      {
        phrase: "Count me in!", literal: "посчитай меня внутри", meaning: "Я в деле! Я согласен участвовать.",
        example: "We're going to the cinema. — Count me in!", exampleRu: "Мы идём в кино. — Я с вами!"
      }
    ],
    tip: "Приглашение и ответ звучат коротко: Are you free on Saturday? — I think so. Why? Повторяй эти фразы вслух."
  },
  {
    id: "a1-s-lost", level: "A1", title: "Заблудился в городе",
    caption: "Турист спрашивает прохожего, как найти музей.",
    lines: [
      ["Excuse me, I think I'm lost.", "Извините, кажется, я заблудился."],
      ["Where do you want to go?", "Куда вы хотите попасть?"],
      ["I'm looking for the museum.", "Я ищу музей."],
      ["Go straight on and turn left at the bank.", "Идите прямо и поверните налево у банка."],
      ["Is it far from here?", "Это далеко отсюда?"],
      ["No, it's about five minutes on foot. You can't miss it.", "Нет, минут пять пешком. Вы не пропустите."],
      ["Thank you very much!", "Большое спасибо!"]
    ],
    gaps: [[0, "lost", "lose", "loss"], [3, "turn", "turns", "turning"], [5, "miss", "missed", "meet"]],
    idioms: [
      {
        phrase: "You can't miss it.", literal: "ты не можешь это пропустить", meaning: "Это очень легко найти. Так говорят, когда объясняют дорогу.",
        example: "The museum is next to the park. You can't miss it.", exampleRu: "Музей рядом с парком. Вы его не пропустите."
      }
    ],
    tip: "В незнакомом городе начни с Excuse me, I'm lost. Потом называй место: I'm looking for the museum."
  },
  {
    id: "a2-s-train", level: "A2", title: "Опоздал на поезд",
    caption: "Пассажир прибежал на вокзал, но поезд уже ушёл.",
    lines: [
      ["Excuse me, has the train to York left?", "Извините, поезд на Йорк уже ушёл?"],
      ["I'm afraid it has. It left five minutes ago.", "Боюсь, что да. Он ушёл пять минут назад."],
      ["Oh no! I missed it.", "О нет! Я опоздал на него."],
      ["Don't worry. It's not the end of the world.", "Не переживайте. Это не конец света."],
      ["When is the next one?", "Когда следующий?"],
      ["In half an hour, from platform three.", "Через полчаса, с третьей платформы."],
      ["I'll take it. Can I use this ticket?", "Я поеду на нём. Можно использовать этот билет?"]
    ],
    gaps: [[0, "left", "leave", "leaving"], [4, "next", "last", "near"], [5, "platform", "plate", "place"]],
    idioms: [
      {
        phrase: "It's not the end of the world.", literal: "это не конец света", meaning: "Ничего страшного, не переживай из-за мелочей.",
        example: "I missed the bus. — Don't worry, it's not the end of the world.", exampleRu: "Я опоздал на автобус. — Не переживай, это не конец света."
      }
    ],
    tip: "На вокзале запомни слова left (ушёл), next (следующий) и platform (платформа). Они решают всё."
  },
  {
    id: "a2-s-neighbours", level: "A2", title: "Шумные соседи",
    caption: "Соседка вежливо просит сделать музыку потише.",
    lines: [
      ["Hello, could I have a word with you?", "Здравствуйте, можно с вами поговорить?"],
      ["Sure, what's the matter?", "Конечно, в чём дело?"],
      ["The music is very loud late at night.", "Музыка очень громкая поздно ночью."],
      ["Oh, I'm sorry. I didn't realise it was so late.", "О, извините. Я не понял, что уже так поздно."],
      ["Would you mind turning it down after ten?", "Вы не против сделать её потише после десяти?"],
      ["Not at all. I'll keep it quiet.", "Совсем нет. Я буду делать потише."],
      ["Thanks, I appreciate it.", "Спасибо, я ценю это."]
    ],
    gaps: [[2, "loud", "loudly", "loudest"], [4, "turning", "turn", "turned"], [5, "quiet", "quite", "quit"]],
    idioms: [
      {
        phrase: "Would you mind...?", literal: "вы бы не возражали…?", meaning: "Вежливая просьба. После would you mind глагол идёт с -ing: Would you mind opening the window?",
        example: "Would you mind turning it down after ten?", exampleRu: "Вы не против сделать её потише после десяти?"
      }
    ],
    tip: "В просьбе к соседу важна мягкость: could I have a word, would you mind, I appreciate it. Так тебя услышат без ссоры."
  },
  {
    id: "b1-s-holiday", level: "B1", title: "Куда поедем в отпуск?",
    caption: "Пара обсуждает, куда поехать в отпуск.",
    lines: [
      ["We need to decide where to go on holiday.", "Нам нужно решить, куда поехать в отпуск."],
      ["What about Portugal? The beaches there are amazing.", "Как насчёт Португалии? Там потрясающие пляжи."],
      ["It's expensive in August, isn't it?", "В августе там дорого, правда?"],
      ["A bit. But we could go in September instead.", "Немного. Но мы могли бы поехать в сентябре."],
      ["Good idea. I've always wanted to see Lisbon.", "Хорошая идея. Я всегда хотел увидеть Лиссабон."],
      ["Then it's up to you: the coast or the city?", "Тогда решай сам: побережье или город?"],
      ["Let's do both. I'll book the tickets tonight.", "Давай и то и другое. Я забронирую билеты сегодня вечером."]
    ],
    gaps: [[2, "expensive", "expensively", "expense"], [3, "instead", "instead of", "insist"], [5, "up", "on", "at"]],
    idioms: [
      {
        phrase: "It's up to you.", literal: "это на тебе", meaning: "Решай сам, выбор за тобой.",
        example: "Shall we eat at home or go out? — It's up to you.", exampleRu: "Поужинаем дома или пойдём в кафе? — Решай сам."
      }
    ],
    tip: "When you plan together, use soft phrases: What about…? We could… Good idea. They keep the talk friendly."
  }
];
