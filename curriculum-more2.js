// ChessLingo — второй большой блок курса: грамматика и диалоги (A0–B1).

export const GRAMMAR_2 = [
  // ===== A2 =====
  {
    id: "a2-g-present-cont", level: "A2", title: "Present Continuous: am / is / are + -ing",
    rule:
      "Present Continuous — действие идёт прямо сейчас, в момент речи: I am reading a book now. Схема: am / is / are + глагол с окончанием -ing.\n\n" +
      "Окончание -ing: read → reading, cook → cooking, make → making (конечная e уходит), sit → sitting (удваиваем согласную).\n\n" +
      "Отрицание: isn't / aren't + -ing. Вопрос: Are you listening? What is she doing? Слова-подсказки: now, at the moment, look!, listen!",
    examples: [
      ["I am reading a book now.", "Сейчас я читаю книгу.", "reading", "read", "reads"],
      ["She is cooking dinner at the moment.", "Сейчас она готовит ужин.", "cooking", "cooks", "cook"],
      ["We are going to the park.", "Мы идём в парк.", "going", "go", "goes"],
      ["Are you listening to me?", "Ты меня слушаешь?", "listening", "listen", "listened"],
      ["They aren't working today.", "Они сегодня не работают.", "working", "work", "worked"],
      ["What are you doing?", "Что ты делаешь?", "doing", "do", "does"],
      ["He is not sleeping.", "Он не спит.", "sleeping", "sleep", "sleeps"]
    ]
  },
  {
    id: "a2-g-quantifiers", level: "A2", title: "Many, much, a lot of, a few, a little",
    rule:
      "Much — с неисчисляемыми (время, вода, деньги): much time. Many — с исчисляемыми (книги, люди, друзья): many books.\n\n" +
      "A lot of подходит и к тем, и к другим: a lot of people, a lot of water. A few — «несколько» с исчисляемыми: a few friends. A little — «немного» с неисчисляемыми: a little water.\n\n" +
      "В вопросах и отрицаниях часто нужно any: Do you have any money? There isn't any milk.",
    examples: [
      ["How many books do you have?", "Сколько у тебя книг?", "many", "much", "a little"],
      ["I don't have much time.", "У меня мало времени.", "much", "many", "a few"],
      ["There are a lot of people here.", "Здесь много людей.", "a lot of", "much", "a little"],
      ["I have a few friends in London.", "У меня есть несколько друзей в Лондоне.", "a few", "a little", "much"],
      ["Could I have a little water?", "Можно мне немного воды?", "a little", "a few", "many"],
      ["How much does it cost?", "Сколько это стоит?", "much", "many", "few"],
      ["There isn't any milk in the fridge.", "В холодильнике нет молока.", "any", "some", "much"]
    ]
  },
  {
    id: "a2-g-preptime", level: "A2", title: "Предлоги времени: at, on, in",
    rule:
      "At — точное время и особые моменты: at seven o'clock, at midnight, at night, at the weekend.\n\n" +
      "On — дни и даты: on Monday, on Friday morning, on the fifth of May.\n\n" +
      "In — месяцы, годы, времена года и части дня: in July, in 2020, in winter, in the morning. Запомни: at night, но in the evening.",
    examples: [
      ["The film starts at seven o'clock.", "Фильм начинается в семь часов.", "at", "on", "in"],
      ["We have a lesson on Monday.", "У нас урок в понедельник.", "on", "at", "in"],
      ["It's very hot in July.", "В июле очень жарко.", "in", "on", "at"],
      ["I usually read in the evening.", "Обычно я читаю вечером.", "in", "on", "at"],
      ["My birthday is on the fifth of May.", "Мой день рождения пятого мая.", "on", "in", "at"],
      ["We arrived at midnight.", "Мы приехали в полночь.", "at", "on", "in"],
      ["She goes to the gym on Fridays.", "Она ходит в спортзал по пятницам.", "on", "at", "in"]
    ]
  },
  {
    id: "a2-g-adverbs", level: "A2", title: "Наречия частоты и образа действия",
    rule:
      "Always (всегда), usually (обычно), often (часто), sometimes (иногда), never (никогда). Они стоят перед обычным глаголом: I usually go to bed at ten. Но после глагола be: She is always late.\n\n" +
      "Наречия образа действия отвечают на вопрос «как?» и обычно получают -ly: slow → slowly, careful → carefully, beautiful → beautifully. Они стоят после глагола: He drives carefully.\n\n" +
      "Пиши accurately: true → truly, good → well (запомни: He speaks English well).",
    examples: [
      ["She always drinks tea in the morning.", "Она всегда пьёт чай утром.", "always", "never", "sometimes"],
      ["I usually go to bed at ten.", "Я обычно ложусь спать в десять.", "usually", "always", "never"],
      ["He never eats fish.", "Он никогда не ест рыбу.", "never", "always", "often"],
      ["They often play chess in the park.", "Они часто играют в шахматы в парке.", "often", "never", "rarely"],
      ["We sometimes walk to work.", "Мы иногда ходим на работу пешком.", "sometimes", "never", "always"],
      ["Please speak slowly.", "Говорите медленно, пожалуйста.", "slowly", "slow", "slowest"],
      ["He drives very carefully.", "Он водит машину очень осторожно.", "carefully", "careful", "care"],
      ["She sings beautifully.", "Она красиво поёт.", "beautifully", "beautiful", "beauty"]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-g-modals", level: "B1", title: "Модальные глаголы: can, must, should, have to",
    rule:
      "Can — умение и возможность: She can swim. Could — вежливая просьба: Could you open the window?\n\n" +
      "Must — сильная необходимость или правило: You must wear a seat belt. Mustn't — запрет: You mustn't smoke here. Have to — вынужденность из-за обстоятельств: I have to finish this today.\n\n" +
      "Should — совет: You should see a doctor. Might — слабая вероятность: We might go to Italy. После модальных глаголов частица to не ставится (кроме have to и ought to).",
    examples: [
      ["You must wear a seat belt.", "Нужно пристёгиваться ремнём.", "must", "can", "might"],
      ["I have to finish this today.", "Мне нужно закончить это сегодня.", "have to", "must to", "has to"],
      ["You should see a doctor.", "Тебе следует показаться врачу.", "should", "must", "might"],
      ["Could you open the window?", "Не могли бы вы открыть окно?", "Could", "Must", "Should"],
      ["We might go to Italy next summer.", "Возможно, мы поедем в Италию следующим летом.", "might", "must", "have to"],
      ["You mustn't smoke here.", "Здесь нельзя курить.", "mustn't", "don't have to", "needn't"],
      ["She can swim very fast.", "Она умеет очень быстро плавать.", "can", "must", "should"]
    ]
  },
  {
    id: "b1-g-usedto", level: "B1", title: "Used to: привычки прошлого",
    rule:
      "Used to + начальная форма глагола говорит о том, что было раньше, а теперь нет: I used to live in the country. Раньше жил, сейчас не живу.\n\n" +
      "Вопрос: Did you use to have a bike? Отрицание: I didn't use to like coffee. После did частица -d исчезает: use to.\n\n" +
      "Сравни: I used to play chess (раньше играл) и I played chess yesterday (просто факт в прошлом).",
    examples: [
      ["I used to live in the country.", "Раньше я жил в деревне.", "used to", "use to", "using to"],
      ["She used to play the piano.", "Раньше она играла на пианино.", "used to", "use to", "uses to"],
      ["Did you use to have a bike?", "У тебя раньше был велосипед?", "use to", "used to", "using to"],
      ["I didn't use to like coffee.", "Раньше я не любил кофе.", "use to", "used to", "used"],
      ["He used to work in a factory.", "Раньше он работал на фабрике.", "used to", "use to", "used"],
      ["There used to be a shop here.", "Раньше здесь был магазин.", "used to", "use to", "used"],
      ["We didn't use to have a car.", "Раньше у нас не было машины.", "use to", "used to", "used"]
    ]
  },
  {
    id: "b1-g-relative", level: "B1", title: "Относительные слова: who, which, that, whose, where",
    rule:
      "Who — о людях: the man who lives next door. Which — о вещах: the book which I bought. That — и о людях, и о вещах в разговорной речи: the film that we watched.\n\n" +
      "Whose — «чей»: a friend whose father is a pilot. Where — о месте: the house where I grew up.\n\n" +
      "Слово-связка ставится сразу после существительного, к которому оно относится, и не повторяет его: the book which I bought (а не the book which I bought it).",
    examples: [
      ["The man who lives next door is a doctor.", "Мужчина, который живёт по соседству, врач.", "who", "which", "where"],
      ["This is the book which I bought yesterday.", "Это книга, которую я купил вчера.", "which", "who", "whose"],
      ["She has a friend whose father is a pilot.", "У неё есть друг, чей отец — пилот.", "whose", "who", "which"],
      ["That's the house where I grew up.", "Это дом, где я вырос.", "where", "which", "who"],
      ["I didn't like the film that we watched.", "Мне не понравился фильм, который мы смотрели.", "that", "who", "whose"],
      ["Do you know the woman who works at the bank?", "Ты знаешь женщину, которая работает в банке?", "who", "which", "whose"],
      ["The keys which you lost are on the table.", "Ключи, которые ты потерял, на столе.", "which", "who", "where"]
    ]
  }
];

export const DIALOGUES_2 = [
  {
    id: "a0-s-cafe", level: "A0", title: "В кафе", 
    caption: "Утро. Посетитель заказывает чай и сэндвич.",
    lines: [
      ["Good morning! What would you like?", "Доброе утро! Что вы хотите?"],
      ["A cup of tea and a sandwich, please.", "Чашку чая и сэндвич, пожалуйста."],
      ["Anything else?", "Что-нибудь ещё?"],
      ["No, thank you. How much is it?", "Нет, спасибо. Сколько это стоит?"],
      ["That's four pounds fifty.", "С вас четыре фунта пятьдесят."],
      ["Here you are. Keep the change.", "Вот, пожалуйста. Сдачи не надо."]
    ],
    gaps: [[1, "cup", "cap", "cop"], [3, "much", "many", "more"], [5, "change", "charge", "chance"]],
    idioms: [
      {
        phrase: "Keep the change", literal: "оставьте сдачу", meaning: "Сдачи не надо. Так говорят, когда оставляют мелочь продавцу или официанту.",
        example: "Here is ten pounds. Keep the change.", exampleRu: "Вот десять фунтов. Сдачи не надо."
      }
    ],
    tip: "В кафе говори коротко: сначала блюдо, потом слово please. Цену слушай внимательно."
  },
  {
    id: "a1-s-bus", level: "A1", title: "Автобус до центра",
    caption: "Турист спрашивает водителя, как доехать до центра города.",
    lines: [
      ["Excuse me, does this bus go to the centre?", "Извините, этот автобус идёт в центр?"],
      ["Yes, it does. Get on at the front.", "Да, идёт. Заходите через переднюю дверь."],
      ["How much is the ticket?", "Сколько стоит билет?"],
      ["Two pounds. Do you need a day ticket?", "Два фунта. Вам нужен билет на весь день?"],
      ["No, just one way. How many stops is it?", "Нет, только в одну сторону. Сколько остановок?"],
      ["Five stops. I'll tell you when to get off.", "Пять остановок. Я скажу, когда выходить."],
      ["Thank you very much!", "Большое спасибо!"]
    ],
    gaps: [[1, "Get on", "Get off", "Get in"], [3, "day ticket", "one way", "return ticket"], [5, "get off", "get on", "get out"]],
    idioms: [
      {
        phrase: "one way", literal: "один путь", meaning: "В одну сторону — билет без обратной дороги.",
        example: "A ticket to Oxford, one way, please.", exampleRu: "Билет до Оксфорда в одну сторону, пожалуйста."
      }
    ],
    tip: "В транспорте запомни пары: get on — садиться, get off — выходить. Не путай их с get in (сесть в машину)."
  },
  {
    id: "a1-s-doctor", level: "A1", title: "На приёме у врача",
    caption: "Пациент рассказывает врачу о простуде.",
    lines: [
      ["Good morning, Doctor.", "Доброе утро, доктор."],
      ["Good morning. What's the problem?", "Доброе утро. Что вас беспокоит?"],
      ["I have a sore throat and a headache.", "У меня болит горло и голова."],
      ["How long have you had these symptoms?", "Как давно у вас эти симптомы?"],
      ["Since Monday. I also have a fever.", "С понедельника. У меня ещё температура."],
      ["It looks like a cold. Take this medicine three times a day.", "Похоже на простуду. Принимайте это лекарство три раза в день."],
      ["Thank you. Should I stay at home?", "Спасибо. Мне остаться дома?"]
    ],
    gaps: [[2, "sore", "sour", "saw"], [3, "symptoms", "systems", "syrups"], [5, "cold", "cool", "coat"]],
    idioms: [
      {
        phrase: "three times a day", literal: "три раза в день", meaning: "Так пишут в инструкции к лекарству: три приёма в день.",
        example: "Take one pill three times a day.", exampleRu: "Принимайте по одной таблетке три раза в день."
      }
    ],
    tip: "На приёме говори просто: I have a headache / a sore throat / a fever. Врач поймёт с первых слов."
  },
  {
    id: "a2-s-flat", level: "A2", title: "Просмотр квартиры",
    caption: "Звонок по объявлению: девушка хочет снять квартиру.",
    lines: [
      ["Hello, I'm calling about the flat for rent.", "Здравствуйте, я звоню по поводу квартиры в аренду."],
      ["Great. It's on the second floor, near the park.", "Отлично. Она на втором этаже, рядом с парком."],
      ["How many rooms does it have?", "Сколько в ней комнат?"],
      ["Two rooms and a small kitchen.", "Две комнаты и маленькая кухня."],
      ["Is the rent including bills?", "Аренда включает коммунальные услуги?"],
      ["No, but they are not expensive.", "Нет, но они недорогие."],
      ["Can I see it tomorrow evening?", "Можно посмотреть её завтра вечером?"]
    ],
    gaps: [[0, "rent", "rented", "renting"], [2, "rooms", "room", "room's"], [5, "expensive", "expensively", "expense"]],
    idioms: [
      {
        phrase: "for rent", literal: "для аренды", meaning: "Сдаётся в аренду. Так пишут в объявлениях о квартирах и домах.",
        example: "There is a flat for rent near the park.", exampleRu: "Рядом с парком сдаётся квартира."
      }
    ],
    tip: "Запомни три слова об аренде: rent (аренда), deposit (залог), bills (счета за услуги)."
  },
  {
    id: "a2-s-refund", level: "A2", title: "Возврат в магазине",
    caption: "Покупатель приносит наушники, которые работают плохо.",
    lines: [
      ["Excuse me, these headphones don't work.", "Извините, эти наушники не работают."],
      ["What's wrong with them?", "Что с ними не так?"],
      ["The sound is only in one ear.", "Звук идёт только в одно ухо."],
      ["Do you have the receipt?", "У вас есть чек?"],
      ["Yes, here it is. I bought them yesterday.", "Да, вот он. Я купил их вчера."],
      ["Would you like a refund or a new pair?", "Вы хотите вернуть деньги или получить новую пару?"],
      ["A refund, please. I need the money for a trip.", "Верните деньги, пожалуйста. Мне нужны деньги на поездку."]
    ],
    gaps: [[1, "wrong", "long", "worse"], [3, "receipt", "recipe", "repeat"], [5, "refund", "review", "return"]],
    idioms: [
      {
        phrase: "What's wrong with it?", literal: "что не так с этим?", meaning: "Спросите, если вещь не работает или человек выглядит плохо.",
        example: "What's wrong with your phone? — It's broken.", exampleRu: "Что не так с твоим телефоном? — Он сломан."
      }
    ],
    tip: "В магазине сохраняй чек. Слово refund значит «возврат денег», а receipt — «чек»."
  },
  {
    id: "b1-s-interview", level: "B1", title: "Собеседование",
    caption: "Кандидат пришёл на должность менеджера.",
    lines: [
      ["Good morning, please have a seat.", "Доброе утро, садитесь, пожалуйста."],
      ["Thank you. I'm here for the manager position.", "Спасибо. Я пришёл на должность менеджера."],
      ["Why did you leave your last job?", "Почему вы ушли с прошлой работы?"],
      ["I wanted a new challenge and more responsibility.", "Я хотел новых задач и большей ответственности."],
      ["What would you bring to our team?", "Что вы принесёте нашей команде?"],
      ["I work well under pressure and I learn quickly.", "Я хорошо работаю под давлением и быстро учусь."],
      ["Good. We'll call you by Friday.", "Хорошо. Мы позвоним вам не позже пятницы."]
    ],
    gaps: [[2, "leave", "left", "leaving"], [3, "challenge", "chance", "change"], [5, "pressure", "pleasure", "treasure"]],
    idioms: [
      {
        phrase: "work under pressure", literal: "работать под давлением", meaning: "Работать в спешке, когда сроки поджимают.",
        example: "I work well under pressure and I learn quickly.", exampleRu: "Я хорошо работаю под давлением и быстро учусь."
      }
    ],
    tip: "На собеседовании отвечай коротко и с примером: сначала ответ, потом одна деталь из опыта."
  }
];
