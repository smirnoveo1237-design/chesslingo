// ChessLingo — курс английского языка.
// Уровни A1 → A2 → B1 → B2. В каждом уроке: сцена (кадр или видео),
// задания на слух, чтение и перевод, идиомы и совет.

export const LEVELS = [
  {
    id: "A1",
    name: "A1 · Первые шаги",
    desc: "Простые фразы, медленная речь. Учимся различать слова на слух.",
    rate: 0.8
  },
  {
    id: "A2",
    name: "A2 · Каждый день",
    desc: "Бытовые диалоги: аэропорт, такси, работа. Речь быстрее, появляются идиомы.",
    rate: 0.9
  },
  {
    id: "B1",
    name: "B1 · Кино без субтитров",
    desc: "Настоящие фрагменты фильма, быстрые диалоги, переносный смысл.",
    rate: 1.0
  },
  {
    id: "B2",
    name: "B2 · Свободное понимание",
    desc: "Быстрая речь, формальный стиль, новости и сложные идиомы.",
    rate: 1.1
  }
];

export const LESSONS = [
  {
    id: "a1-1",
    level: "A1",
    title: "Знакомство",
    tagline: "Поздороваться, представиться и спросить имя.",
    scene: {
      kind: "image",
      src: "scenes/a1-1.jpg",
      caption: "Марк переехал в новый дом, и соседка Анна пришла познакомиться.",
      lines: [
        { en: "Hi! I'm Anna. I live next door.", ru: "Привет! Я Анна. Я живу по соседству." },
        { en: "Nice to meet you, Anna. I'm Mark.", ru: "Приятно познакомиться, Анна. Я Марк." },
        { en: "Are you new here?", ru: "Ты здесь новенький?" },
        { en: "Yes, I moved in today.", ru: "Да, я переехал сегодня." },
        { en: "Welcome to the building!", ru: "Добро пожаловать в дом!" },
        { en: "Thank you! Come in for a cup of tea.", ru: "Спасибо! Заходи на чашку чая." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "Hi! I'm Anna. I live next door.",
        prompt: "Что сказала Анна?",
        options: ["Она живёт по соседству.", "Она ищет работу.", "Она не знает Марка."],
        answer: 0,
        note: "I live next door — «я живу по соседству»."
      },
      {
        kind: "listen",
        say: "Nice to meet you.",
        prompt: "Что говорят при знакомстве?",
        options: ["Приятно познакомиться.", "До свидания.", "Спасибо за чай."],
        answer: 0,
        note: "Nice to meet you — стандартная фраза при знакомстве."
      },
      {
        kind: "gap",
        show: "Are you ___ here?",
        say: "Are you new here?",
        prompt: "Вставьте пропущенное слово.",
        options: ["new", "nice", "now"],
        answer: 0,
        note: "new — новый. Слово nice звучит похоже, но это «приятный»."
      },
      {
        kind: "gap",
        show: "I ___ in today.",
        say: "I moved in today.",
        prompt: "Вставьте пропущенное слово.",
        options: ["moved", "lived", "looked"],
        answer: 0,
        note: "move in — въезжать в новое жильё."
      },
      {
        kind: "read",
        show: "Thank you! Come in for a cup of tea.",
        prompt: "Выберите перевод.",
        options: ["Спасибо! Заходи на чашку чая.", "Спасибо! Я уже выпил чай.", "Извини, я тороплюсь."],
        answer: 0,
        note: "a cup of tea — чашка чая; come in — заходи."
      },
      {
        kind: "listen",
        say: "Welcome to the building!",
        prompt: "Что значит эта фраза?",
        options: ["Добро пожаловать в дом!", "Где здесь вход?", "Осторожно, ремонт!"],
        answer: 0,
        note: "building — дом, здание."
      }
    ],
    idioms: [
      {
        phrase: "make yourself at home",
        literal: "сделай себя как дома",
        meaning: "Чувствуй себя как дома.",
        example: "Come in and make yourself at home.",
        exampleRu: "Заходи и чувствуй себя как дома."
      }
    ],
    tip: "Слушай фразу целиком. Сначала пойми общий смысл, потом разбирай слова."
  },
  {
    id: "a1-2",
    level: "A1",
    title: "В кафе",
    tagline: "Сделать заказ, спросить цену и поблагодарить.",
    scene: {
      kind: "image",
      src: "scenes/a1-2.jpg",
      caption: "Утро в кофейне: клиент делает заказ, бариста улыбается.",
      lines: [
        { en: "Hi! What can I get you?", ru: "Здравствуйте! Что вам принести?" },
        { en: "Can I have a latte, please?", ru: "Можно мне латте, пожалуйста?" },
        { en: "Sure. Anything to eat?", ru: "Конечно. Что-нибудь поесть?" },
        { en: "Yes, a croissant, please.", ru: "Да, круассан, пожалуйста." },
        { en: "That's six fifty.", ru: "С вас шесть пятьдесят." },
        { en: "Here you are. Keep the change.", ru: "Вот, возьмите. Сдачи не надо." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "What can I get you?",
        prompt: "Что спросил бариста?",
        options: ["Что вам принести?", "Где вы живёте?", "Сколько вам лет?"],
        answer: 0,
        note: "What can I get you? — «Что вам принести?» Так спрашивают заказ."
      },
      {
        kind: "gap",
        show: "Can I ___ a latte, please?",
        say: "Can I have a latte, please?",
        prompt: "Вставьте пропущенное слово.",
        options: ["have", "eat", "pay"],
        answer: 0,
        note: "Can I have…? — вежливая просьба."
      },
      {
        kind: "gap",
        show: "Anything to ___?",
        say: "Anything to eat?",
        prompt: "Вставьте пропущенное слово.",
        options: ["eat", "drink", "buy"],
        answer: 0,
        note: "В беглой речи to eat звучит почти как «тудит»."
      },
      {
        kind: "listen",
        say: "That's six fifty.",
        prompt: "Сколько стоит заказ?",
        options: ["6,50", "6,15", "60,50"],
        answer: 0,
        note: "six fifty = шесть с половиной. Числа в кафе всегда проверяй на слух."
      },
      {
        kind: "listen",
        say: "Keep the change.",
        prompt: "Что сказал клиент?",
        options: ["Сдачи не надо.", "Дайте сдачу.", "Посчитайте снова."],
        answer: 0,
        note: "change — сдача; keep — оставить себе."
      },
      {
        kind: "read",
        show: "Yes, a croissant, please.",
        prompt: "Выберите перевод.",
        options: ["Да, круассан, пожалуйста.", "Нет, я уже сыт.", "Да, счёт, пожалуйста."],
        answer: 0,
        note: "Croissant — круассан. Ударение на второй слог."
      }
    ],
    idioms: [
      {
        phrase: "for here or to go?",
        literal: "для здесь или чтобы уйти?",
        meaning: "Здесь или с собой?",
        example: "For here or to go? — To go, please.",
        exampleRu: "Здесь или с собой? — С собой, пожалуйста."
      }
    ],
    tip: "Числа и цены — самое трудное на слух. Тренируй их отдельно от слов."
  },
  {
    id: "a1-3",
    level: "A1",
    title: "Мой день",
    tagline: "Рассказать о своём дне и понять распорядок на слух.",
    scene: {
      kind: "image",
      src: "scenes/a1-3.jpg",
      caption: "Семь утра. Кофе, тосты и начало дня.",
      lines: [
        { en: "I get up at seven every morning.", ru: "Я встаю в семь каждое утро." },
        { en: "First, I make coffee and toast.", ru: "Сначала я варю кофе и делаю тосты." },
        { en: "Then I check my phone and read the news.", ru: "Потом я смотрю телефон и читаю новости." },
        { en: "I leave home at eight.", ru: "Я выхожу из дома в восемь." },
        { en: "Work starts at nine.", ru: "Работа начинается в девять." },
        { en: "I come home at six and cook dinner.", ru: "Я прихожу домой в шесть и готовлю ужин." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "I get up at seven every morning.",
        prompt: "Во сколько он встаёт?",
        options: ["В 7:00", "В 9:00", "В 6:00"],
        answer: 0,
        note: "get up — вставать с постели."
      },
      {
        kind: "gap",
        show: "First, I make coffee and ___.",
        say: "First, I make coffee and toast.",
        prompt: "Вставьте пропущенное слово.",
        options: ["toast", "tests", "to sell"],
        answer: 0,
        note: "toast — тост; tests — тесты. Слушай согласные в конце слова."
      },
      {
        kind: "listen",
        say: "I leave home at eight.",
        prompt: "Что происходит в восемь?",
        options: ["Он выходит из дома.", "Он приходит на работу.", "Он ужинает."],
        answer: 0,
        note: "leave — уходить, покидать."
      },
      {
        kind: "gap",
        show: "I come home at six and ___ dinner.",
        say: "I come home at six and cook dinner.",
        prompt: "Вставьте пропущенное слово.",
        options: ["cook", "look", "clean"],
        answer: 0,
        note: "cook dinner — готовить ужин; cook и look различаются первым звуком."
      },
      {
        kind: "read",
        show: "Then I check my phone and read the news.",
        prompt: "Выберите перевод.",
        options: [
          "Потом я смотрю телефон и читаю новости.",
          "Потом я звоню маме и читаю книгу.",
          "Иногда я проверяю почту и пишу новости."
        ],
        answer: 0,
        note: "check my phone — проверять телефон; read the news — читать новости."
      },
      {
        kind: "listen",
        say: "Work starts at nine.",
        prompt: "Когда начинается работа?",
        options: ["В 9:00", "В 8:00", "В 10:00"],
        answer: 0,
        note: "starts at — начинается в."
      }
    ],
    idioms: [
      {
        phrase: "early bird",
        literal: "ранняя птица",
        meaning: "Тот, кто рано встаёт; «жаворонок».",
        example: "I'm an early bird: I get up at six.",
        exampleRu: "Я «жаворонок»: встаю в шесть."
      }
    ],
    tip: "Повторяй вслух за диктором. Рот помогает уху запоминать ритм фразы."
  }
];

LESSONS.push(
  {
    id: "a2-1",
    level: "A2",
    title: "В аэропорту",
    tagline: "Пройти регистрацию на рейс и задать вопросы на стойке.",
    scene: {
      kind: "image",
      src: "scenes/a2-1.jpg",
      caption: "Стойка регистрации: паспорт, чемодан и вопросы о рейсе.",
      lines: [
        { en: "Good morning. May I see your passport, please?", ru: "Доброе утро. Покажите, пожалуйста, ваш паспорт." },
        { en: "Here it is. I'm flying to London.", ru: "Вот, пожалуйста. Я лечу в Лондон." },
        { en: "Do you have any bags to check?", ru: "У вас есть багаж для сдачи?" },
        { en: "Just this suitcase. Can I take my backpack on board?", ru: "Только этот чемодан. Можно взять рюкзак в салон?" },
        { en: "Yes. Your gate is B12. Boarding starts at ten forty.", ru: "Да. Ваш выход B12. Посадка начинается в 10:40." },
        { en: "Thank you. Is the flight on time?", ru: "Спасибо. Рейс по расписанию?" }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "Do you have any bags to check?",
        prompt: "Что спросила сотрудница?",
        options: ["Есть ли у вас багаж для сдачи?", "Вы уже прошли досмотр?", "Вам нужна помощь с рюкзаком?"],
        answer: 0,
        note: "to check a bag — сдать багаж."
      },
      {
        kind: "gap",
        show: "Your gate is B12. ___ starts at ten forty.",
        say: "Your gate is B12. Boarding starts at ten forty.",
        prompt: "Вставьте пропущенное слово.",
        options: ["Boarding", "Boring", "Border"],
        answer: 0,
        note: "boarding — посадка; boring — скучный; border — граница."
      },
      {
        kind: "listen",
        say: "Is the flight on time?",
        prompt: "О чём спросил пассажир?",
        options: ["Рейс по расписанию?", "Сколько стоит билет?", "Где выход?"],
        answer: 0,
        note: "on time — вовремя; in time — успеть к моменту."
      },
      {
        kind: "read",
        show: "Can I take my backpack on board?",
        prompt: "Выберите перевод.",
        options: ["Можно взять рюкзак в салон?", "Можно сдать рюкзак в багаж?", "Можно купить рюкзак в самолёте?"],
        answer: 0,
        note: "on board — на борту, в салоне самолёта."
      },
      {
        kind: "listen",
        say: "May I see your passport, please?",
        prompt: "Что попросила сотрудница?",
        options: ["Показать паспорт", "Показать билет", "Открыть чемодан"],
        answer: 0,
        note: "May I…? — вежливая форма просьбы."
      },
      {
        kind: "gap",
        show: "Do you have any bags to ___?",
        say: "Do you have any bags to check?",
        prompt: "Вставьте пропущенное слово.",
        options: ["check", "take", "make"],
        answer: 0,
        note: "check — здесь «сдать»; проверять — тоже check."
      }
    ],
    idioms: [
      {
        phrase: "hit the road",
        literal: "ударить дорогу",
        meaning: "Отправиться в путь, выехать.",
        example: "It's late — we should hit the road.",
        exampleRu: "Уже поздно — нам пора в путь."
      }
    ],
    tip: "В аэропорту много объявлений. Слушай их без текста перед вылетом — мозг быстро привыкает к чужой речи."
  },
  {
    id: "a2-2",
    level: "A2",
    title: "В такси",
    tagline: "Объяснить водителю маршрут и понять ответ.",
    scene: {
      kind: "image",
      src: "scenes/a2-2.jpg",
      caption: "Ночь, дождь и разговор в такси.",
      lines: [
        { en: "Where to?", ru: "Куда едем?" },
        { en: "The station, please. How long does it take?", ru: "На вокзал, пожалуйста. Сколько времени займёт?" },
        { en: "About twenty minutes if the traffic is good.", ru: "Минут двадцать, если не будет пробок." },
        { en: "Could you turn off the radio, please?", ru: "Не могли бы вы выключить радио?" },
        { en: "Sure. Are you in a hurry?", ru: "Конечно. Вы торопитесь?" },
        { en: "A little. My train leaves at nine.", ru: "Немного. Мой поезд уходит в девять." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "Where to?",
        prompt: "Что спросил водитель?",
        options: ["Куда едем?", "Откуда вы?", "Сколько вам лет?"],
        answer: 0,
        note: "Where to? — короткое «Куда?» Так спрашивает таксист."
      },
      {
        kind: "listen",
        say: "How long does it take?",
        prompt: "Что спросила пассажирка?",
        options: ["Сколько времени займёт дорога?", "Сколько это стоит?", "Как далеко вокзал?"],
        answer: 0,
        note: "How long does it take? — вопрос о времени, а не о цене."
      },
      {
        kind: "gap",
        show: "About twenty minutes if the ___ is good.",
        say: "About twenty minutes if the traffic is good.",
        prompt: "Вставьте пропущенное слово.",
        options: ["traffic", "travel", "track"],
        answer: 0,
        note: "traffic — дорожное движение, пробки."
      },
      {
        kind: "listen",
        say: "Could you turn off the radio, please?",
        prompt: "О чём попросила пассажирка?",
        options: ["Выключить радио", "Включить музыку", "Сделать громче"],
        answer: 0,
        note: "turn off — выключить; turn on — включить; turn up — сделать громче."
      },
      {
        kind: "gap",
        show: "Are you in a ___?",
        say: "Are you in a hurry?",
        prompt: "Вставьте пропущенное слово.",
        options: ["hurry", "worry", "carry"],
        answer: 0,
        note: "in a hurry — торопиться; hurry и worry легко спутать."
      },
      {
        kind: "read",
        show: "My train leaves at nine.",
        prompt: "Выберите перевод.",
        options: ["Мой поезд уходит в девять.", "Мой поезд прибывает в девять.", "Я уезжаю на девять дней."],
        answer: 0,
        note: "leave — уходить, отправляться."
      }
    ],
    idioms: [
      {
        phrase: "take your time",
        literal: "возьми своё время",
        meaning: "Не торопись, времени достаточно.",
        example: "Take your time — the train is late.",
        exampleRu: "Не торопись — поезд задерживается."
      }
    ],
    tip: "Вопрос «How long does it take?» встречается каждый день. Выучи его как готовый блок."
  },
  {
    id: "a2-3",
    level: "A2",
    title: "Small talk на работе",
    tagline: "Поддержать лёгкий разговор и понять быстрые ответы.",
    scene: {
      kind: "image",
      src: "scenes/a2-3.jpg",
      caption: "Кухня в офисе: кофе, шутки и короткий разговор перед работой.",
      lines: [
        { en: "Morning! How's it going?", ru: "Доброе утро! Как дела?" },
        { en: "Not bad, thanks. Busy day?", ru: "Неплохо, спасибо. Загруженный день?" },
        { en: "Crazy! I've got three meetings before lunch.", ru: "Очень! У меня три встречи до обеда." },
        { en: "Good luck. By the way, nice jacket!", ru: "Удачи. Кстати, классная куртка!" },
        { en: "Thanks! It was a present from my sister.", ru: "Спасибо! Это подарок от сестры." },
        { en: "Lucky you! I'm still waiting for my coffee.", ru: "Везёт тебе! А я всё ещё жду свой кофе." }
      ]
    },
    tasks: [
      {
        kind: "gap",
        show: "Morning! How's it ___?",
        say: "Morning! How's it going?",
        prompt: "Вставьте пропущенное слово.",
        options: ["going", "growing", "coming"],
        answer: 0,
        note: "How's it going? — «Как оно?» Неформальное приветствие."
      },
      {
        kind: "listen",
        say: "Not bad, thanks. Busy day?",
        prompt: "Как ответил коллега?",
        options: ["Неплохо, спасибо. День загруженный?", "Отлично, я в отпуске!", "Плохо, я заболел."],
        answer: 0,
        note: "Not bad — «неплохо»; так говорят гораздо чаще, чем «I'm fine»."
      },
      {
        kind: "listen",
        say: "I've got three meetings before lunch.",
        prompt: "Сколько встреч до обеда?",
        options: ["Три", "Две", "Четыре"],
        answer: 0,
        note: "I've got = I have. В беглой речи звучит как «айв гот»."
      },
      {
        kind: "gap",
        show: "By the way, nice ___!",
        say: "By the way, nice jacket!",
        prompt: "Вставьте пропущенное слово.",
        options: ["jacket", "jack", "jacked"],
        answer: 0,
        note: "jacket — куртка; by the way — кстати."
      },
      {
        kind: "listen",
        say: "It was a present from my sister.",
        prompt: "От кого подарок?",
        options: ["От сестры", "От мамы", "От коллеги"],
        answer: 0,
        note: "present — подарок. Ударение на первый слог."
      },
      {
        kind: "read",
        show: "Lucky you! I'm still waiting for my coffee.",
        prompt: "Выберите перевод.",
        options: [
          "Везёт тебе! А я всё ещё жду свой кофе.",
          "Удачи тебе! Я уже выпил кофе.",
          "Счастливчик! Я сам сварил кофе."
        ],
        answer: 0,
        note: "Lucky you! — «Везёт тебе!» still — всё ещё."
      }
    ],
    idioms: [
      {
        phrase: "How's it going?",
        literal: "как это идёт?",
        meaning: "Как дела? (неформальное приветствие)",
        example: "Hey Tom, how's it going?",
        exampleRu: "Привет, Том, как дела?"
      },
      {
        phrase: "piece of cake",
        literal: "кусок торта",
        meaning: "Очень легко, проще простого.",
        example: "The test was a piece of cake.",
        exampleRu: "Тест был проще простого."
      },
      {
        phrase: "break a leg",
        literal: "сломай ногу",
        meaning: "Ни пуха ни пера!",
        example: "Break a leg at the interview!",
        exampleRu: "Ни пуха ни пера на собеседовании!"
      }
    ],
    tip: "В беглой речи слова слипаются: I've got → «айв гот», going to → «gonna». Слушай ритм фразы, а не отдельные слова."
  }
);

LESSONS.push(
  {
    id: "b1-1",
    level: "B1",
    title: "Кино без субтитров: кладбище",
    tagline: "Настоящий фрагмент фильма. Слушай, смотри и понимай без перевода.",
    scene: {
      kind: "image",
      src: "art/scene-graveyard.svg",
      credit: "Фрагмент фильма «Ночь живых мертвецов» (Night of the Living Dead, 1968). Общественное достояние.",
      caption: "Джонни и Барбара на кладбище. Брат пугает сестру до того, как появляется настоящая опасность.",
      lines: [
        {
          start: 0.0,
          end: 7.6,
          en: "Right over there. I jumped out at you from behind the tree, and Grandpa got all excited, and he shook his fist at me, and he said: 'Boy, you're damned to hell!'",
          ru: "Вон там. Я выпрыгнул на тебя из-за дерева, дедушка разволновался, погрозил мне кулаком и сказал: «Парень, ты попадёшь в ад!»"
        },
        {
          start: 8.5,
          end: 13.6,
          en: "Remember that, right over there? Well, you used to really be scared here.",
          ru: "Помнишь, вон там? А ведь раньше ты здесь по-настоящему боялась."
        },
        {
          start: 14.5,
          end: 19.6,
          en: "Johnny... You're still afraid. Stop it now, I mean it.",
          ru: "Джонни... Ты всё ещё боишься. Прекрати, я не шучу."
        },
        {
          start: 23.4,
          end: 25.9,
          en: "They're coming to get you, Barbara!",
          ru: "Они идут за тобой, Барбара!"
        },
        {
          start: 27.0,
          end: 29.4,
          en: "Stop it! You're ignorant.",
          ru: "Прекрати! Ты ведёшь себя грубо."
        },
        {
          start: 29.8,
          end: 31.6,
          en: "They're coming for you, Barbara.",
          ru: "Они пришли за тобой, Барбара."
        },
        {
          start: 32.4,
          end: 35.0,
          en: "Stop it! You're acting like a child.",
          ru: "Перестань! Ты ведёшь себя как ребёнок."
        },
        {
          start: 35.2,
          end: 36.6,
          en: "They're coming for you.",
          ru: "Они идут за тобой."
        },
        {
          start: 37.2,
          end: 39.5,
          en: "Look, there comes one of them now.",
          ru: "Смотри, вон один из них идёт."
        },
        {
          start: 40.6,
          end: 41.9,
          en: "He'll hear you.",
          ru: "Он тебя услышит."
        },
        {
          start: 42.0,
          end: 42.9,
          en: "Here he comes now.",
          ru: "Вот он идёт."
        },
        {
          start: 43.4,
          end: 44.2,
          en: "I'm getting out of here.",
          ru: "Я ухожу отсюда."
        },
        {
          start: 44.3,
          end: 45.2,
          en: "Johnny!",
          ru: "Джонни!"
        }
      ]
    },
    tasks: [
      {
        kind: "listen",
        clip: [22.8, 26.2],
        say: "They're coming to get you, Barbara!",
        prompt: "Что Джонни говорит Барбаре?",
        options: ["Что «они» идут за ней", "Что он забыл ключи", "Что пора идти домой"],
        answer: 0,
        note: "They're coming to get you — они придут за тобой. to get somebody — добраться до кого-то."
      },
      {
        kind: "listen",
        clip: [8.4, 13.8],
        say: "Well, you used to really be scared here.",
        prompt: "О чём вспоминает Джонни?",
        options: ["Как Барбара боялась здесь в детстве", "Как они играли в шахматы", "Как дедушка потерял очки"],
        answer: 0,
        note: "used to — раньше, бывало. scared — испуганный."
      },
      {
        kind: "listen",
        clip: [32.2, 35.2],
        say: "Stop it! You're acting like a child.",
        prompt: "Как Барбара реагирует?",
        options: [
          "Просит прекратить и говорит, что он ведёт себя как ребёнок",
          "Смеётся над ним",
          "Соглашается идти домой"
        ],
        answer: 0,
        note: "act like a child — вести себя как ребёнок."
      },
      {
        kind: "listen",
        clip: [37.0, 39.8],
        say: "Look, there comes one of them now.",
        prompt: "Что замечает Джонни?",
        options: ["Что к ним идёт один из «них»", "Что пошёл дождь", "Что приехала машина"],
        answer: 0,
        note: "there comes… — разговорный порядок слов: «вон идёт…»"
      },
      {
        kind: "listen",
        clip: [40.4, 45.2],
        say: "He'll hear you. Here he comes now. I'm getting out of here.",
        prompt: "Что говорит Джонни в конце?",
        options: [
          "«Он тебя услышит. Вот он идёт. Я ухожу отсюда»",
          "«Пойдём в дом, тут холодно»",
          "«Позвони в полицию»"
        ],
        answer: 0,
        note: "I'm getting out of here — я убираюсь отсюда."
      },
      {
        kind: "listen",
        say: "He'll hear you.",
        prompt: "Что значит hear?",
        options: ["Слышать", "Здесь (here)", "Волосы (hair)"],
        answer: 0,
        note: "hear / here / hair — три разных слова с близким звучанием. В фильме их легко спутать."
      },
      {
        kind: "gap",
        show: "Stop it now, I ___ it.",
        say: "Stop it now, I mean it.",
        prompt: "Вставьте пропущенное слово.",
        options: ["mean", "meet", "need"],
        answer: 0,
        note: "I mean it — я говорю серьёзно, я не шучу."
      }
    ],
    idioms: [
      {
        phrase: "coming to get you",
        literal: "идёт, чтобы взять тебя",
        meaning: "Идут за тобой (чтобы поймать или напугать).",
        example: "They're coming to get you, Barbara!",
        exampleRu: "Они идут за тобой, Барбара!"
      },
      {
        phrase: "I mean it",
        literal: "я это имею в виду",
        meaning: "Я серьёзно, я не шучу.",
        example: "Stop it now, I mean it!",
        exampleRu: "Прекрати сейчас же, я серьёзно!"
      },
      {
        phrase: "get out of here",
        literal: "выбраться отсюда",
        meaning: "Уйти отсюда. В разговорной речи ещё и «да ладно!»",
        example: "I'm getting out of here — this place is creepy.",
        exampleRu: "Я ухожу отсюда — здесь жутко."
      }
    ],
    tip: "Смотри эпизод три раза: без субтитров, потом с английскими, потом с переводом. Так ухо учится догадываться о смысле."
  }
);

LESSONS.push(
  {
    id: "b1-2",
    level: "B1",
    title: "В кинотеатре",
    tagline: "Обсудить фильм, выбрать сеанс и высказать мнение.",
    scene: {
      kind: "image",
      src: "scenes/b1-2.jpg",
      caption: "Вечер в кинотеатре: билеты, попкорн и спор о выборе фильма.",
      lines: [
        { en: "What are we watching tonight?", ru: "Что мы смотрим сегодня?" },
        { en: "There's a new thriller at eight. It's supposed to be great.", ru: "В восемь идёт новый триллер. Говорят, он отличный." },
        { en: "I'm not really into horror. Is there anything lighter?", ru: "Я не очень люблю ужасы. Есть что-нибудь полегче?" },
        { en: "How about the comedy at eight thirty?", ru: "Как насчёт комедии в восемь тридцать?" },
        { en: "Sounds good. Grab some popcorn while I get the tickets.", ru: "Звучит хорошо. Возьми попкорн, пока я куплю билеты." },
        { en: "Deal. I'll meet you at the entrance.", ru: "Договорились. Встретимся у входа." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "It's supposed to be great.",
        prompt: "Что значит be supposed to?",
        options: ["Говорят / предполагается, что он отличный", "Он обязательно должен быть отличным", "Он был отличным раньше"],
        answer: 0,
        note: "be supposed to — «предполагается», часто о чужих словах или ожиданиях."
      },
      {
        kind: "gap",
        show: "I'm not really ___ horror.",
        say: "I'm not really into horror.",
        prompt: "Вставьте пропущенное слово.",
        options: ["into", "onto", "among"],
        answer: 0,
        note: "be into something — увлекаться, любить что-то."
      },
      {
        kind: "listen",
        say: "Is there anything lighter?",
        prompt: "Что просит девушка?",
        options: ["Фильм полегче, без ужасов", "Фильм подлиннее", "Места поближе к экрану"],
        answer: 0,
        note: "lighter — легче, мягче по содержанию."
      },
      {
        kind: "listen",
        say: "How about the comedy at eight thirty?",
        prompt: "На какой сеанс предлагают пойти?",
        options: ["Комедия в 8:30", "Триллер в 8:00", "Комедия в 8:00"],
        answer: 0,
        note: "at eight thirty — в восемь тридцать. Время и число слышатся слитно."
      },
      {
        kind: "gap",
        show: "Grab some popcorn ___ I get the tickets.",
        say: "Grab some popcorn while I get the tickets.",
        prompt: "Вставьте пропущенное слово.",
        options: ["while", "until", "since"],
        answer: 0,
        note: "while — пока (два действия идут одновременно)."
      },
      {
        kind: "read",
        show: "Deal. I'll meet you at the entrance.",
        prompt: "Выберите перевод.",
        options: ["Договорились. Встретимся у входа.", "Сделка. Я куплю тебе вход.", "Хорошо. Я зайду за тобой."],
        answer: 0,
        note: "Deal! — «Договорились!» entrance — вход."
      },
      {
        kind: "listen",
        say: "What are we watching tonight?",
        prompt: "О чём спрашивают?",
        options: ["Какой фильм мы смотрим сегодня", "Кто идёт в кино", "Где находится кинотеатр"],
        answer: 0,
        note: "watch — смотреть (фильм, матч); see — видеть."
      }
    ],
    idioms: [
      {
        phrase: "be into something",
        literal: "быть внутри чего-то",
        meaning: "Увлекаться, любить что-то.",
        example: "I'm really into old black-and-white films.",
        exampleRu: "Я очень люблю старые чёрно-белые фильмы."
      },
      {
        phrase: "Sounds good",
        literal: "звучит хорошо",
        meaning: "Звучит хорошо, давай.",
        example: "Dinner at seven? Sounds good.",
        exampleRu: "Ужин в семь? Звучит хорошо."
      },
      {
        phrase: "How about…?",
        literal: "как около…?",
        meaning: "Как насчёт…? (предложение)",
        example: "How about a walk after lunch?",
        exampleRu: "Как насчёт прогулки после обеда?"
      }
    ],
    tip: "Смотри трейлеры фильмов на английском без субтитров. Трейлеры короткие и громкие — голос в них хорошо слышен."
  },
  {
    id: "b1-3",
    level: "B1",
    title: "Трудный разговор",
    tagline: "Понять разговор на повышенных тонах и фразы с переносным смыслом.",
    scene: {
      kind: "image",
      src: "scenes/b1-3.jpg",
      caption: "Ночная кухня: серьёзный разговор, который заканчивается примирением.",
      lines: [
        { en: "We need to talk. You've been distant all week.", ru: "Нам надо поговорить. Ты всю неделю отдаляешься." },
        { en: "I've just been swamped at work. I'm not ignoring you.", ru: "У меня просто завал на работе. Я не игнорирую тебя." },
        { en: "It's not just work. You didn't even call yesterday.", ru: "Дело не только в работе. Ты вчера даже не позвонил." },
        { en: "You're right. I messed up. I'm sorry.", ru: "Ты права. Я напортачил. Прости." },
        { en: "I just want to know that I can count on you.", ru: "Я просто хочу знать, что могу на тебя рассчитывать." },
        { en: "You can. Let's start again — dinner tomorrow, my treat.", ru: "Можешь. Давай начнём заново — ужин завтра, я угощаю." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "I've just been swamped at work.",
        prompt: "Что значит swamped?",
        options: ["Завален делами по горло", "Уволен с работы", "Переведён в другой офис"],
        answer: 0,
        note: "swamp — болото; be swamped — утонуть в делах. В беглой речи звучит как «свопт»."
      },
      {
        kind: "gap",
        show: "I'm not ___ you.",
        say: "I'm not ignoring you.",
        prompt: "Вставьте пропущенное слово.",
        options: ["ignoring", "ignorant", "igniting"],
        answer: 0,
        note: "ignore — игнорировать; ignorant — невежественный."
      },
      {
        kind: "listen",
        say: "You're right. I messed up. I'm sorry.",
        prompt: "Что признаёт собеседник?",
        options: ["Что он ошибся и просит прощения", "Что она сама виновата", "Что он не помнит, о чём речь"],
        answer: 0,
        note: "mess up — напортачить, испортить."
      },
      {
        kind: "listen",
        say: "I just want to know that I can count on you.",
        prompt: "Что значит count on someone?",
        options: ["Рассчитывать на кого-то", "Считать кого-то", "Учитывать кого-то"],
        answer: 0,
        note: "count on — полагаться, рассчитывать. Есть ещё rely on и depend on."
      },
      {
        kind: "listen",
        say: "Dinner tomorrow, my treat.",
        prompt: "Что значит my treat?",
        options: ["Я угощаю, я плачу", "Моё любимое блюдо", "Мой подарок тебе"],
        answer: 0,
        note: "treat — угощение; my treat = я плачу."
      },
      {
        kind: "read",
        show: "You didn't even call yesterday.",
        prompt: "Выберите перевод.",
        options: ["Ты вчера даже не позвонил.", "Ты вчера не хотел звонить.", "Ты ведь позвонил вчера?"],
        answer: 0,
        note: "even — даже. Слово усиливает упрёк."
      },
      {
        kind: "gap",
        show: "You've been ___ all week.",
        say: "You've been distant all week.",
        prompt: "Вставьте пропущенное слово.",
        options: ["distant", "distance", "distanced"],
        answer: 0,
        note: "distant — отдалённый, холодный; звучит как «дистант»."
      }
    ],
    idioms: [
      {
        phrase: "be swamped",
        literal: "быть в болоте",
        meaning: "Быть заваленным делами.",
        example: "I can't go out tonight — I'm swamped.",
        exampleRu: "Я не могу пойти вечером — я завален делами."
      },
      {
        phrase: "mess up",
        literal: "испортить",
        meaning: "Напортачить, ошибиться.",
        example: "I messed up the report, but I'll fix it.",
        exampleRu: "Я напортачил с отчётом, но исправлю."
      },
      {
        phrase: "my treat",
        literal: "моё угощение",
        meaning: "Я угощаю, я плачу.",
        example: "Lunch is my treat today.",
        exampleRu: "Сегодня обед за мой счёт."
      }
    ],
    tip: "В ссорах и спорах речь быстрее, а эмоции громче. Слушай интонацию: она подсказывает смысл даже незнакомых слов."
  }
);

LESSONS.push(
  {
    id: "b2-1",
    level: "B2",
    title: "Собеседование",
    tagline: "Формальный разговор о работе: вопросы, примеры и вежливые обороты.",
    scene: {
      kind: "image",
      src: "scenes/b2-1.jpg",
      caption: "Собеседование: кандидат, два интервьюера и стеклянная переговорка.",
      lines: [
        { en: "Thanks for coming in. Did you find our office easily?", ru: "Спасибо, что пришли. Вы легко нашли наш офис?" },
        { en: "Yes, no trouble at all. The directions were very clear.", ru: "Да, без проблем. Объяснения были очень понятными." },
        { en: "So, what made you apply for this position?", ru: "Итак, почему вы решили подать заявку на эту должность?" },
        { en: "I've always been drawn to this field, and your company has a strong reputation.", ru: "Меня всегда тянуло в эту сферу, а у вашей компании сильная репутация." },
        { en: "Fair enough. Could you give me an example of a time you handled pressure?", ru: "Справедливо. Приведите пример, когда вам приходилось работать под давлением?" },
        { en: "Last month we had a deadline moved up. I reorganised the team's tasks and we delivered on time.", ru: "В прошлом месяце срок сдачи перенесли на более ранний. Я перестроил задачи команды, и мы сдали всё в срок." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "What made you apply for this position?",
        prompt: "Какой вопрос задал интервьюер?",
        options: ["Почему вы подали заявку на эту должность?", "Кем вы работали раньше?", "Сколько вы ожидаете получать?"],
        answer: 0,
        note: "apply for a position — подаваться на должность."
      },
      {
        kind: "listen",
        say: "I've always been drawn to this field.",
        prompt: "Что значит drawn to?",
        options: ["Меня всегда тянуло к этому", "Меня всегда рисовали в этой сфере", "Меня всегда просили вернуться"],
        answer: 0,
        note: "be drawn to — испытывать тягу; draw — притягивать, рисовать."
      },
      {
        kind: "gap",
        show: "Your company has a strong ___.",
        say: "Your company has a strong reputation.",
        prompt: "Вставьте пропущенное слово.",
        options: ["reputation", "repetition", "revelation"],
        answer: 0,
        note: "reputation — репутация; repetition — повторение; revelation — откровение."
      },
      {
        kind: "listen",
        say: "Could you give me an example of a time you handled pressure?",
        prompt: "О чём просит интервьюер?",
        options: ["Привести пример работы под давлением", "Рассказать, как вы ошиблись", "Назвать три ваших недостатка"],
        answer: 0,
        note: "handle pressure — справляться с давлением."
      },
      {
        kind: "gap",
        show: "We had a deadline moved ___.",
        say: "We had a deadline moved up.",
        prompt: "Вставьте пропущенное слово.",
        options: ["up", "in", "over"],
        answer: 0,
        note: "move up a deadline — сделать срок раньше; push back — перенести позже."
      },
      {
        kind: "listen",
        say: "No trouble at all. The directions were very clear.",
        prompt: "Что ответил кандидат?",
        options: ["Он легко нашёл офис", "Он опоздал на встречу", "Он не понял объяснений"],
        answer: 0,
        note: "directions — объяснение дороги; clear — понятный."
      },
      {
        kind: "listen",
        say: "I reorganised the team's tasks and we delivered on time.",
        prompt: "Что сделал кандидат?",
        options: ["Перестроил задачи команды и сдал всё в срок", "Нанял новых сотрудников", "Попросил перенести срок"],
        answer: 0,
        note: "deliver — сдать, выполнить работу."
      }
    ],
    idioms: [
      {
        phrase: "fair enough",
        literal: "достаточно справедливо",
        meaning: "Справедливо, ладно, принимается.",
        example: "Fair enough, let's try your way.",
        exampleRu: "Справедливо, попробуем по-твоему."
      },
      {
        phrase: "no trouble at all",
        literal: "совсем не беда",
        meaning: "Нисколько не трудно, без проблем.",
        example: "Thanks for the lift! — No trouble at all.",
        exampleRu: "Спасибо, что подвезли! — Без проблем."
      },
      {
        phrase: "deliver on time",
        literal: "доставить вовремя",
        meaning: "Сдать в срок.",
        example: "The team delivered on time.",
        exampleRu: "Команда сдала работу в срок."
      }
    ],
    tip: "В формальной речи паузы заменяют слова-связки. Не теряйся, если не понял одно слово — держись за смысл предложения."
  },
  {
    id: "b2-2",
    level: "B2",
    title: "Детектив",
    tagline: "Уловить детали в быстром диалоге и понять косвенную речь.",
    scene: {
      kind: "image",
      src: "scenes/b2-2.jpg",
      caption: "Нуар: детектив и свидетельница. Дождь стучит в окно.",
      lines: [
        { en: "You said the window was open when you got home. Was the door locked?", ru: "Вы сказали, что окно было открыто, когда вы вернулись. Дверь была заперта?" },
        { en: "As far as I remember, yes. I had to turn my key twice.", ru: "Насколько я помню, да. Мне пришлось повернуть ключ дважды." },
        { en: "And you didn't notice anything missing?", ru: "И вы не заметили ничего пропавшего?" },
        { en: "Not at first. But this morning I realised the painting was gone.", ru: "Сначала нет. Но этим утром я поняла, что картины нет." },
        { en: "Who else had a key?", ru: "У кого ещё был ключ?" },
        { en: "My neighbour had a spare one. He's been acting strange lately.", ru: "У соседа был запасной. В последнее время он ведёт себя странно." }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "As far as I remember, yes.",
        prompt: "Что значит as far as I remember?",
        options: ["Насколько я помню", "Давным-давно", "Пока я не забыла"],
        answer: 0,
        note: "as far as I know / remember — насколько я знаю / помню."
      },
      {
        kind: "listen",
        say: "I had to turn my key twice.",
        prompt: "Что это значит?",
        options: ["Пришлось повернуть ключ два раза", "Она потеряла два ключа", "Замок сломался в прошлом году"],
        answer: 0,
        note: "had to — пришлось (вынужденность в прошлом)."
      },
      {
        kind: "gap",
        show: "And you didn't notice anything ___?",
        say: "And you didn't notice anything missing?",
        prompt: "Вставьте пропущенное слово.",
        options: ["missing", "missed", "miss"],
        answer: 0,
        note: "missing — пропавший, отсутствующий; missed — упущенный."
      },
      {
        kind: "listen",
        say: "You said the window was open when you got home.",
        prompt: "Что сказал детектив?",
        options: ["Окно было открыто, когда она вернулась", "Окно разбили ночью", "Она забыла закрыть дверь"],
        answer: 0,
        note: "You said… — «вы сказали…»; в английском после said время часто не меняется."
      },
      {
        kind: "listen",
        say: "He's been acting strange lately.",
        prompt: "Что говорит женщина о соседе?",
        options: ["В последнее время он ведёт себя странно", "Он недавно уехал", "Он всегда был странным"],
        answer: 0,
        note: "lately — в последнее время; has been acting — Present Perfect Continuous."
      },
      {
        kind: "gap",
        show: "My neighbour had a ___ one.",
        say: "My neighbour had a spare one.",
        prompt: "Вставьте пропущенное слово.",
        options: ["spare", "space", "sphere"],
        answer: 0,
        note: "spare key — запасной ключ."
      },
      {
        kind: "listen",
        say: "Not at first. But this morning I realised the painting was gone.",
        prompt: "Когда она поняла, что картины нет?",
        options: ["Этим утром", "Сразу при возвращении", "Неделю назад"],
        answer: 0,
        note: "at first — сначала; was gone — исчезла."
      }
    ],
    idioms: [
      {
        phrase: "at first",
        literal: "при первом",
        meaning: "Сначала, поначалу.",
        example: "At first I didn't believe him.",
        exampleRu: "Сначала я ему не поверил."
      },
      {
        phrase: "out of the blue",
        literal: "из синевы",
        meaning: "Внезапно, как снег на голову.",
        example: "She called me out of the blue.",
        exampleRu: "Она позвонила мне как снег на голову."
      },
      {
        phrase: "in the middle of nowhere",
        literal: "посередине нигде",
        meaning: "В глуши, у чёрта на куличках.",
        example: "The house is in the middle of nowhere.",
        exampleRu: "Дом стоит в глуши."
      }
    ],
    tip: "В детективах важно каждое слово. Если фраза слишком быстрая, включи скорость 0,8× в настройках диктора и послушай ещё раз."
  }
);

LESSONS.push(
  {
    id: "b2-3",
    level: "B2",
    title: "Новости и мнения: экстренный выпуск",
    tagline: "Быстрая речь диктора, официальные слова и устойчивые выражения новостей.",
    scene: {
      kind: "image",
      src: "art/scene-news.svg",
      credit: "Фрагмент фильма «Ночь живых мертвецов» (Night of the Living Dead, 1968). Общественное достояние.",
      caption: "Диктор читает экстренное сообщение в прямом эфире.",
      lines: [
        {
          start: 0.0,
          end: 3.6,
          en: "This is the latest dispatch just received in our newsroom.",
          ru: "Это последнее сообщение, только что полученное в нашей редакции."
        },
        {
          start: 4.1,
          end: 11.5,
          en: "Latest word also from National Press Services in Washington, D.C., now tells us that the emergency presidential conference, which we've just mentioned,",
          ru: "Последние сведения из Национальной пресс-службы в Вашингтоне: чрезвычайная президентская конференция, о которой мы только что упомянули,"
        },
        {
          start: 11.6,
          end: 16.4,
          en: "will include high-ranking scientists from the National Aeronautics and Space Administration.",
          ru: "включит в себя учёных высокого ранга из Национального управления по аэронавтике и исследованию космического пространства (NASA)."
        },
        {
          start: 18.0,
          end: 25.8,
          en: "…join their facilities in an emergency network to bring you this news as it develops.",
          ru: "…объединят свои структуры в аварийную сеть, чтобы сообщать вам новости по мере их поступления."
        },
        {
          start: 25.9,
          end: 31.8,
          en: "We urge you to stay tuned to radio and TV, and to stay indoors at all costs.",
          ru: "Мы настоятельно просим вас не отключать радио и телевизор и оставаться дома любой ценой."
        },
        {
          start: 32.3,
          end: 43.5,
          en: "Late reports reaching this newsroom tell of frightened people seeking refuge in churches, schools and government buildings, demanding shelter and protection from the wholesale murder which apparently is engulfing much of the nation.",
          ru: "Последние сообщения, доходящие до редакции, рассказывают об испуганных людях, которые ищут убежища в церквях, школах и государственных зданиях и требуют крова и защиты от массовых убийств, которые, судя по всему, охватывают большую часть страны."
        }
      ]
    },
    tasks: [
      {
        kind: "listen",
        say: "We urge you to stay tuned to radio and TV.",
        prompt: "Что значит urge?",
        options: ["Настоятельно призывать", "Запрещать", "Сомневаться"],
        answer: 0,
        note: "urge — настоятельно призывать; stay tuned — оставаться на волне."
      },
      {
        kind: "gap",
        show: "stay indoors at all ___.",
        say: "and to stay indoors at all costs.",
        prompt: "Вставьте пропущенное слово.",
        options: ["costs", "cases", "cast"],
        answer: 0,
        note: "at all costs — любой ценой; indoors — в помещении."
      },
      {
        kind: "listen",
        clip: [32.0, 43.6],
        say: "frightened people seeking refuge in churches, schools and government buildings",
        prompt: "Что делают люди, о которых говорит диктор?",
        options: [
          "Ищут убежища в церквях, школах и госзданиях",
          "Строят новые школы и церкви",
          "Покидают страну на поездах"
        ],
        answer: 0,
        note: "seek refuge — искать убежища; seeking — причастие от seek."
      },
      {
        kind: "gap",
        show: "the wholesale murder which is ___ much of the nation.",
        say: "the wholesale murder which apparently is engulfing much of the nation.",
        prompt: "Вставьте пропущенное слово.",
        options: ["engulfing", "engaging", "enlarging"],
        answer: 0,
        note: "engulf — поглощать, охватывать; wholesale — массовый; apparently — судя по всему."
      },
      {
        kind: "listen",
        clip: [0.0, 16.6],
        say: "The emergency presidential conference will include high-ranking scientists from NASA.",
        prompt: "Кто войдёт в президентскую конференцию?",
        options: ["Учёные NASA", "Журналисты Вашингтона", "Военные советники"],
        answer: 0,
        note: "high-ranking — высокопоставленный; include — включать."
      },
      {
        kind: "gap",
        show: "will include ___ scientists from NASA.",
        say: "will include high-ranking scientists from NASA.",
        prompt: "Вставьте пропущенное слово.",
        options: ["high-ranking", "high-rising", "high-reaching"],
        answer: 0,
        note: "high-ranking — высокопоставленный, высокого ранга."
      },
      {
        kind: "listen",
        say: "This is the latest dispatch just received in our newsroom.",
        prompt: "Что значит dispatch?",
        options: ["Срочное сообщение, донесение", "Отправление поезда", "Газетный киоск"],
        answer: 0,
        note: "newsroom — редакция; dispatch — донесение, срочная новость."
      }
    ],
    idioms: [
      {
        phrase: "stay tuned",
        literal: "оставайтесь настроенными",
        meaning: "Не переключайтесь, оставайтесь на связи.",
        example: "Stay tuned — we'll be back after the break.",
        exampleRu: "Не переключайтесь — скоро вернёмся после рекламы."
      },
      {
        phrase: "at all costs",
        literal: "при всех издержках",
        meaning: "Любой ценой.",
        example: "We must finish the project at all costs.",
        exampleRu: "Мы должны закончить проект любой ценой."
      },
      {
        phrase: "as it develops",
        literal: "как это развивается",
        meaning: "По мере развития событий.",
        example: "We'll keep you updated as the story develops.",
        exampleRu: "Мы будем держать вас в курсе по мере развития событий."
      }
    ],
    tip: "Новости читают быстро и без пауз между фразами. Слушай сначала с текстом, потом без текста — и сравни, сколько слов ты уже понимаешь."
  }
);

// Идиомы, которые не попали в уроки, но полезны в фильмах и сериалах.
export const EXTRA_IDIOMS = [
  {
    phrase: "long time no see",
    literal: "долгое время не виделись",
    meaning: "Давно не виделись!",
    example: "Hey, long time no see!",
    exampleRu: "Привет, давно не виделись!",
    level: "A1"
  },
  {
    phrase: "no pain, no gain",
    literal: "нет боли — нет результата",
    meaning: "Без труда не вытащишь и рыбку из пруда.",
    example: "No pain, no gain — keep practising!",
    exampleRu: "Без труда не вытащишь и рыбку из пруда — продолжай тренироваться!",
    level: "A2"
  },
  {
    phrase: "break the ice",
    literal: "разбить лёд",
    meaning: "Растопить лёд, начать разговор.",
    example: "He told a joke to break the ice.",
    exampleRu: "Он рассказал шутку, чтобы растопить лёд.",
    level: "A2"
  },
  {
    phrase: "hit the sack",
    literal: "ударить мешок",
    meaning: "Пойти спать.",
    example: "I'm exhausted — I'm going to hit the sack.",
    exampleRu: "Я вымотан — иду спать.",
    level: "A2"
  },
  {
    phrase: "under the weather",
    literal: "под погодой",
    meaning: "Нездоровится, плохо себя чувствовать.",
    example: "I'm feeling a bit under the weather today.",
    exampleRu: "Мне сегодня немного нездоровится.",
    level: "A2"
  },
  {
    phrase: "call it a day",
    literal: "назвать это днём",
    meaning: "Закончить на сегодня.",
    example: "It's late, let's call it a day.",
    exampleRu: "Уже поздно, давай на сегодня закончим.",
    level: "B1"
  },
  {
    phrase: "cost an arm and a leg",
    literal: "стоить руку и ногу",
    meaning: "Стоить очень дорого.",
    example: "That car cost an arm and a leg.",
    exampleRu: "Эта машина стоила бешеных денег.",
    level: "B1"
  },
  {
    phrase: "once in a blue moon",
    literal: "один раз в голубую луну",
    meaning: "Очень редко, раз в сто лет.",
    example: "We meet once in a blue moon.",
    exampleRu: "Мы видимся раз в сто лет.",
    level: "B1"
  },
  {
    phrase: "let the cat out of the bag",
    literal: "выпустить кота из мешка",
    meaning: "Проболтаться, выдать секрет.",
    example: "He let the cat out of the bag about the surprise party.",
    exampleRu: "Он проболтался про вечеринку-сюрприз.",
    level: "B1"
  },
  {
    phrase: "pull someone's leg",
    literal: "тянуть кого-то за ногу",
    meaning: "Подшучивать, разыгрывать.",
    example: "Relax, I'm just pulling your leg.",
    exampleRu: "Расслабься, я просто тебя разыгрываю.",
    level: "B1"
  },
  {
    phrase: "on the same page",
    literal: "на одной странице",
    meaning: "Понимать друг друга одинаково.",
    example: "Let's make sure we're on the same page.",
    exampleRu: "Давай убедимся, что мы понимаем друг друга одинаково.",
    level: "B1"
  },
  {
    phrase: "in hot water",
    literal: "в горячей воде",
    meaning: "В неприятностях, в беде.",
    example: "He's in hot water with his boss.",
    exampleRu: "У него неприятности с начальником.",
    level: "B1"
  },
  {
    phrase: "hit the nail on the head",
    literal: "ударить молотком по гвоздю",
    meaning: "Попасть в точку, точно сказать.",
    example: "You hit the nail on the head.",
    exampleRu: "Ты попал в точку.",
    level: "B2"
  },
  {
    phrase: "bite the bullet",
    literal: "укусить пулю",
    meaning: "Стиснуть зубы и решиться на трудное.",
    example: "I had to bite the bullet and apologise.",
    exampleRu: "Мне пришлось стиснуть зубы и извиниться.",
    level: "B2"
  },
  {
    phrase: "cut to the chase",
    literal: "перейти к погоне",
    meaning: "Перейти к сути дела.",
    example: "Let's cut to the chase — what do you want?",
    exampleRu: "Давайте к сути — что вам нужно?",
    level: "B2"
  },
  {
    phrase: "the ball is in your court",
    literal: "мяч на твоём корте",
    meaning: "Теперь твой ход, решение за тобой.",
    example: "I've made an offer — the ball is in your court.",
    exampleRu: "Я сделал предложение — теперь ход за тобой.",
    level: "B2"
  },
  {
    phrase: "barking up the wrong tree",
    literal: "лаять не на то дерево",
    meaning: "Ошибаться в адресате, искать не там.",
    example: "If you think I did it, you're barking up the wrong tree.",
    exampleRu: "Если ты думаешь, что это я, ты не по адресу.",
    level: "B2"
  },
  {
    phrase: "spill the tea",
    literal: "пролить чай",
    meaning: "Разг. выкладывай, что случилось; поделиться сплетнями.",
    example: "Come on, spill the tea!",
    exampleRu: "Давай, выкладывай, что там случилось!",
    level: "B2"
  }
];

// Все идиомы вместе: из уроков и из списка выше.
export const IDIOM_LIBRARY = [
  ...LESSONS.flatMap(lesson =>
    lesson.idioms.map(item => ({
      ...item,
      level: lesson.level,
      source: lesson.title
    }))
  ),
  ...EXTRA_IDIOMS
];

// ===== Большой курс: уровни A0–B1, слова, фразы, диалоги, грамматика =====

import { buildExtraLessons } from "./curriculum.js";

LEVELS.unshift({
  id: "A0",
  name: "A0 · С нуля",
  desc: "Алфавит, числа, первые слова и фразы. Самая медленная речь.",
  rate: 0.7
});

LESSONS.push(...buildExtraLessons());

const LEVEL_ORDER = ["A0", "A1", "A2", "B1", "B2"];
LESSONS.sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));

// Идиомы из новых диалогов тоже попадают в общую библиотеку.
for (const lesson of LESSONS) {
  for (const item of lesson.idioms || []) {
    if (!IDIOM_LIBRARY.some(existing => existing.phrase === item.phrase)) {
      IDIOM_LIBRARY.push({ ...item, level: lesson.level, source: lesson.title });
    }
  }
}
