// ChessLingo — четвёртый большой блок курса: слова и фразы (A2–B1).

export const VOCAB_4 = [
  // ===== A2 =====
  {
    id: "a2-v-selfcare", level: "A2", title: "Красота и уход",
    words: [
      ["shampoo", "шампунь"], ["soap", "мыло"], ["towel", "полотенце"], ["mirror", "зеркало"],
      ["comb", "расчёска"], ["toothbrush", "зубная щётка"], ["toothpaste", "зубная паста"],
      ["cream", "крем"], ["razor", "бритва"], ["perfume", "духи"], ["brush", "кисточка"],
      ["scissors", "ножницы"]
    ]
  },
  {
    id: "a2-v-appliances", level: "A2", title: "Бытовая техника",
    words: [
      ["fridge", "холодильник"], ["oven", "духовка"], ["kettle", "чайник"], ["vacuum cleaner", "пылесос"],
      ["washing machine", "стиральная машина"], ["dishwasher", "посудомоечная машина"], ["iron", "утюг"],
      ["toaster", "тостер"], ["blender", "блендер"], ["microwave", "микроволновка"],
      ["mixer", "миксер"], ["hairdryer", "фен"]
    ]
  },
  {
    id: "a2-v-celebrations", level: "A2", title: "Праздники",
    words: [
      ["holiday", "праздник"], ["gift", "подарок"], ["balloon", "воздушный шарик"], ["candle", "свеча"],
      ["fireworks", "фейерверк"], ["invitation", "приглашение"], ["guest", "гость"], ["host", "хозяин"],
      ["cake", "торт"], ["card", "открытка"], ["party", "вечеринка"], ["tradition", "традиция"]
    ]
  },
  {
    id: "a2-v-vacation", level: "A2", title: "Каникулы и отдых",
    words: [
      ["beach", "пляж"], ["seaside", "побережье"], ["tent", "палатка"], ["camp", "лагерь"],
      ["journey", "путешествие"], ["souvenir", "сувенир"], ["sightseeing", "осмотр достопримечательностей"],
      ["guide", "гид"], ["resort", "курорт"], ["sunscreen", "солнцезащитный крем"],
      ["picnic", "пикник"], ["adventure", "приключение"]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-v-marketing", level: "B1", title: "Реклама и маркетинг",
    words: [
      ["brand", "бренд"], ["advertisement", "реклама"], ["discount", "скидка"], ["customer", "клиент"],
      ["product", "товар"], ["quality", "качество"], ["demand", "спрос"], ["profit", "прибыль"],
      ["launch", "запуск"], ["slogan", "слоган"], ["target audience", "целевая аудитория"], ["review", "отзыв"]
    ]
  },
  {
    id: "b1-v-psychology", level: "B1", title: "Психология и эмоции",
    words: [
      ["confidence", "уверенность"], ["anxiety", "тревога"], ["stress", "стресс"], ["motivation", "мотивация"],
      ["patience", "терпение"], ["habit", "привычка"], ["memory", "память"], ["attention", "внимание"],
      ["mood", "настроение"], ["fear", "страх"], ["anger", "гнев"], ["joy", "радость"]
    ]
  },
  {
    id: "b1-v-art", level: "B1", title: "Искусство и музеи",
    words: [
      ["painting", "картина"], ["sculpture", "скульптура"], ["exhibition", "выставка"], ["gallery", "галерея"],
      ["artist", "художник"], ["masterpiece", "шедевр"], ["canvas", "холст"], ["portrait", "портрет"],
      ["landscape", "пейзаж"], ["style", "стиль"], ["frame", "рама"], ["sketch", "набросок"]
    ]
  },
  {
    id: "b1-v-aviation", level: "B1", title: "Авиация и путешествия",
    words: [
      ["flight", "рейс"], ["runway", "взлётная полоса"], ["departure", "вылет"], ["arrival", "прибытие"],
      ["passenger", "пассажир"], ["crew", "экипаж"], ["luggage", "багаж"], ["customs", "таможня"],
      ["delay", "задержка"], ["boarding pass", "посадочный талон"], ["turbulence", "турбулентность"],
      ["destination", "пункт назначения"]
    ]
  },
  {
    id: "b1-v-sport", level: "B1", title: "Спорт и соревнования",
    words: [
      ["tournament", "турнир"], ["championship", "чемпионат"], ["referee", "судья"], ["score", "счёт"],
      ["opponent", "соперник"], ["defeat", "поражение"], ["victory", "победа"], ["coach", "тренер"],
      ["stadium", "стадион"], ["fan", "болельщик"], ["medal", "медаль"], ["record", "рекорд"]
    ]
  },
  {
    id: "b1-v-future", level: "B1", title: "Технологии будущего",
    words: [
      ["robot", "робот"], ["artificial intelligence", "искусственный интеллект"], ["device", "устройство"],
      ["battery", "батарея"], ["network", "сеть"], ["data", "данные"],
      ["software", "программное обеспечение"], ["invention", "изобретение"], ["engineer", "инженер"],
      ["sensor", "датчик"], ["wireless", "беспроводной"], ["virtual", "виртуальный"]
    ]
  }
];

export const PHRASES_4 = [
  {
    id: "a2-p-salon", level: "A2", title: "В салоне красоты",
    caption: "Парикмахерская и салон: как попросить стрижку, укладку и записаться.",
    items: [
      ["I'd like a haircut, please.", "Мне бы хотелось подстричься, пожалуйста."],
      ["Just a little shorter, please.", "Немного покороче, пожалуйста."],
      ["Could you wash my hair first?", "Можно сначала помыть голову?"],
      ["Not too short, please.", "Не слишком коротко, пожалуйста."],
      ["I have an appointment at three.", "У меня запись на три часа."],
      ["Can I book a manicure for Friday?", "Можно записаться на маникюр на пятницу?"],
      ["Do you have any free slots today?", "У вас есть свободное время сегодня?"],
      ["How much is a colouring?", "Сколько стоит окрашивание?"],
      ["That looks great, thank you!", "Выглядит отлично, спасибо!"],
      ["I'll come back next month.", "Я вернусь в следующем месяце."]
    ]
  },
  {
    id: "a2-p-repair", level: "A2", title: "Вызов мастера",
    caption: "Сломался кран или розетка: как вызвать мастера и объяснить проблему.",
    items: [
      ["Hello, is this a repair service?", "Здравствуйте, это служба ремонта?"],
      ["My kitchen tap is leaking.", "У меня течёт кухонный кран."],
      ["The bathroom light doesn't work.", "В ванной не работает свет."],
      ["Could you send a plumber, please?", "Можете прислать сантехника, пожалуйста?"],
      ["When can the master come?", "Когда может прийти мастер?"],
      ["How much will it cost?", "Сколько это будет стоить?"],
      ["Is the visit free?", "Выезд бесплатный?"],
      ["Please call me before you arrive.", "Пожалуйста, позвоните мне перед приездом."],
      ["The problem is in the kitchen.", "Проблема на кухне."],
      ["Thank you, that works now.", "Спасибо, теперь всё работает."]
    ]
  },
  {
    id: "a2-p-tickets", level: "A2", title: "Билеты в кино и театр",
    caption: "Касса кинотеатра: выбери фильм, ряд и места.",
    items: [
      ["Two tickets for the evening show, please.", "Два билета на вечерний сеанс, пожалуйста."],
      ["What time does the film start?", "Во сколько начинается фильм?"],
      ["Are there any seats in the middle row?", "Есть места в среднем ряду?"],
      ["I'd like seats near the aisle.", "Я хотел бы места возле прохода."],
      ["Is the film in English with subtitles?", "Фильм на английском с субтитрами?"],
      ["We'd like the front row, please.", "Нам бы первый ряд, пожалуйста."],
      ["Can I pay by card?", "Можно заплатить картой?"],
      ["Is there a student discount?", "Есть студенческая скидка?"],
      ["Where is screen number three?", "Где находится третий зал?"],
      ["Enjoy the show!", "Приятного просмотра!"]
    ]
  },
  {
    id: "b1-p-presentation", level: "B1", title: "Презентация и выступление",
    caption: "Фразы для доклада: начало, структура, выводы и ответы на вопросы.",
    items: [
      ["Good morning, everyone. Thank you for coming.", "Доброе утро всем. Спасибо, что пришли."],
      ["Today I'm going to talk about three main points.", "Сегодня я расскажу о трёх главных пунктах."],
      ["Let me start with the background.", "Позвольте начать с предыстории."],
      ["As you can see on the slide, sales are growing.", "Как видно на слайде, продажи растут."],
      ["Moving on to the second point, let's look at the costs.", "Перейдём ко второму пункту — посмотрим на расходы."],
      ["To put it simply, we need a new strategy.", "Проще говоря, нам нужна новая стратегия."],
      ["That brings me to my conclusion.", "Это подводит меня к выводу."],
      ["To sum up, the project is worth the investment.", "Подводя итог, проект стоит инвестиций."],
      ["I'm happy to answer any questions.", "Я с радостью отвечу на любые вопросы."],
      ["Thank you for your attention.", "Спасибо за внимание."]
    ]
  },
  {
    id: "b1-p-data", level: "B1", title: "Описание графиков и данных",
    caption: "Как описывать рост, падение, сравнения и прогнозы на английском.",
    items: [
      ["Sales rose sharply in the second quarter.", "Продажи резко выросли во втором квартале."],
      ["Profits fell slightly last year.", "Прибыль немного упала в прошлом году."],
      ["The number of users doubled in a year.", "Число пользователей удвоилось за год."],
      ["There was a steady increase in demand.", "Наблюдался устойчивый рост спроса."],
      ["The figure reached its highest point in May.", "Показатель достиг максимума в мае."],
      ["Prices remained stable throughout the period.", "Цены оставались стабильными весь период."],
      ["Compared to last year, costs are down by ten percent.", "По сравнению с прошлым годом расходы снизились на десять процентов."],
      ["Overall, the trend is positive.", "В целом тенденция положительная."],
      ["This chart shows the share of each region.", "Этот график показывает долю каждого региона."],
      ["We expect further growth next year.", "Мы ожидаем дальнейшего роста в следующем году."]
    ]
  }
];
