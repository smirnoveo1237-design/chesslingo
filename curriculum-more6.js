// ChessLingo — четвёртый большой блок курса: грамматика и диалоги (A2–B1).

export const GRAMMAR_4 = [
  // ===== A2 =====
  {
    id: "a2-g-question-tags", level: "A2", title: "Разделительные вопросы: isn't it?, don't you?",
    rule:
      "Короткий хвостик в конце предложения помогает переспросить или найти согласие: You like coffee, don't you? — «Ты любишь кофе, правда?»\n\n" +
      "Если основное предложение положительное, хвостик отрицательный: She is a doctor, isn't she? Если предложение отрицательное, хвостик положительный: You haven't seen it, have you?\n\n" +
      "Хвостик повторяет вспомогательный глагол: do/does/did, is/are, can, have. Для I am хвостик — aren't I?",
    examples: [
      ["You like coffee, don't you?", "Ты любишь кофе, правда?", "don't", "do", "doesn't"],
      ["She is a doctor, isn't she?", "Она врач, не так ли?", "isn't", "is", "doesn't"],
      ["They went home, didn't they?", "Они пошли домой, да?", "didn't", "don't", "weren't"],
      ["He can swim, can't he?", "Он умеет плавать, правда?", "can't", "can", "doesn't"],
      ["It's cold today, isn't it?", "Сегодня холодно, да?", "isn't", "is", "doesn't"],
      ["You haven't seen this film, have you?", "Ты не видел этот фильм, правда?", "have", "haven't", "do"]
    ],
    tip: "Хвостик всегда состоит из вспомогательного глагола и местоимения. Прочитай пример вслух с вопросительной интонацией."
  },
  // ===== B1 =====
  {
    id: "b1-g-wish", level: "B1", title: "I wish: сожаление и мечты",
    rule:
      "Конструкция I wish говорит о том, чего нет в реальности. После неё время сдвигается в прошлое: I wish I had more time — «Жаль, что у меня нет больше времени». I wish I knew her number — «Жаль, что я не знаю её номера».\n\n" +
      "Сожаление о прошлом: I wish I had studied harder — «Жаль, что я не учился усерднее». С раздражением и просьбой о перемене: I wish it would stop raining.\n\n" +
      "Не путай: I wish — о несбыточном, I hope — о реальной надежде: I hope you pass the exam.",
    examples: [
      ["I wish I had more free time.", "Жаль, что у меня мало свободного времени.", "had", "have", "has"],
      ["She wishes she could speak French.", "Она хотела бы говорить по-французски.", "could", "can", "will"],
      ["I wish it would stop raining.", "Скорее бы дождь кончился.", "would", "will", "did"],
      ["He wishes he hadn't said that.", "Он жалеет, что сказал это.", "hadn't", "didn't", "hasn't"],
      ["We wish we lived near the sea.", "Жаль, что мы не живём у моря.", "lived", "live", "lives"],
      ["They wish they knew the answer.", "Жаль, что они не знают ответа.", "knew", "know", "known"]
    ],
    tip: "После I wish глагол стоит на шаг в прошлом: have → had, can → could, will → would."
  },
  {
    id: "b1-g-thirdcond", level: "B1", title: "Third Conditional: if + had, would have",
    rule:
      "Третий тип условных предложений — о прошлом, которое уже не изменить: If I had known, I would have called you. — «Если бы я знал, я бы позвонил».\n\n" +
      "В части с if — Past Perfect (had + третья форма глагола), в главной части — would have + третья форма: If she had studied, she would have passed the exam.\n\n" +
      "Сокращённая форма: I'd have called. Вопрос: Would you have come if I had invited you?",
    examples: [
      ["If I had known, I would have called you.", "Если бы я знал, я бы позвонил тебе.", "had", "have", "did"],
      ["She would have passed the exam if she had studied.", "Она бы сдала экзамен, если бы училась.", "studied", "study", "studies"],
      ["If we had left earlier, we wouldn't have missed the train.", "Если бы мы вышли раньше, то не опоздали бы на поезд.", "left", "leave", "leaving"],
      ["He would have come if you had invited him.", "Он бы пришёл, если бы ты его пригласил.", "invited", "invite", "inviting"],
      ["If they had booked earlier, the tickets would have been cheaper.", "Если бы они заказали билеты раньше, они были бы дешевле.", "been", "be", "being"],
      ["I wouldn't have bought the car if I had seen the price.", "Я бы не купил машину, если бы увидел цену.", "seen", "saw", "see"]
    ],
    tip: "Проверь себя: в обеих частях предложения должна быть третья форма глагола (или had + глагол)."
  }
];

export const DIALOGUES_4 = [
  {
    id: "a2-s-repair", level: "A2", title: "Кран течёт",
    caption: "Алекс звонит в службу ремонта: на кухне течёт кран.",
    lines: [
      ["Hello, it's Alex from Flat 12. The tap in my kitchen is leaking.", "Здравствуйте, это Алекс из 12-й квартиры. Кран на кухне течёт."],
      ["Good afternoon. How long has it been leaking?", "Добрый день. Как давно он течёт?"],
      ["Since yesterday evening. I can't use the sink.", "Со вчерашнего вечера. Я не могу пользоваться раковиной."],
      ["I see. I can send a plumber tomorrow between nine and eleven.", "Понятно. Я могу прислать сантехника завтра с девяти до одиннадцати."],
      ["That's fine. How much will it cost?", "Это подходит. Сколько это будет стоить?"],
      ["The visit is thirty pounds, and parts are extra.", "Выезд стоит тридцать фунтов, а запчасти оплачиваются отдельно."],
      ["Okay. Please call me when he is on the way.", "Хорошо. Пожалуйста, позвоните мне, когда он выедет."]
    ],
    gaps: [[1, "leaking", "leak", "leaked"], [3, "between", "among", "behind"], [5, "extra", "added", "open"]],
    idioms: [
      {
        phrase: "be on the blink",
        literal: "быть в мигании",
        meaning: "Барахлить, работать через раз. Так говорят о технике, которая плохо работает.",
        example: "The washing machine is on the blink again.",
        exampleRu: "Стиральная машина опять барахлит."
      }
    ],
    tip: "В разговоре с мастером назови адрес, проблему и удобное время. Коротко и по делу — так быстрее помогут."
  },
  {
    id: "b1-s-moving", level: "B1", title: "Переезд в другой город",
    caption: "Друзья обсуждают переезд: новую работу, поиск жилья и помощь.",
    lines: [
      ["I can't believe you're really moving to Manchester.", "Не верится, что ты правда переезжаешь в Манчестер."],
      ["Neither can I. I've been thinking about it for months.", "Я и сам не верю. Я думал об этом несколько месяцев."],
      ["What made you take the plunge?", "Что заставило тебя решиться?"],
      ["I got a job offer I couldn't refuse.", "Мне сделали предложение о работе, от которого я не мог отказаться."],
      ["Have you found a flat yet?", "Ты уже нашёл квартиру?"],
      ["Not yet, but I'm viewing two places on Saturday.", "Ещё нет, но в субботу я смотрю две квартиры."],
      ["Let me know if you need a hand with the boxes.", "Дай знать, если нужна помощь с коробками."]
    ],
    gaps: [[1, "thinking", "think", "thought"], [3, "refuse", "refused", "refusing"], [5, "viewing", "view", "viewed"]],
    idioms: [
      {
        phrase: "take the plunge",
        literal: "совершить прыжок",
        meaning: "Решиться на смелый шаг после долгих раздумий.",
        example: "What made you take the plunge?",
        exampleRu: "Что заставило тебя решиться?"
      },
      {
        phrase: "a hand with",
        literal: "рука с чем-то",
        meaning: "Помощь в деле: to need a hand with — нужна помощь с чем-то.",
        example: "Let me know if you need a hand with the boxes.",
        exampleRu: "Дай знать, если нужна помощь с коробками."
      }
    ],
    tip: "В неформальной беседе полезно смягчать удивление: Neither can I, I can't believe… Звучит живо и естественно."
  },
  {
    id: "b1-s-spoilers", level: "B1", title: "Разговор о фильме",
    caption: "Два друга обсуждают новый фантастический фильм и просят не портить концовку.",
    lines: [
      ["Have you seen the new science-fiction film yet?", "Ты уже видел новый фантастический фильм?"],
      ["Yes, I watched it last night. It blew my mind.", "Да, я смотрел его вчера вечером. Это меня потрясло."],
      ["Don't tell me anything! I don't want any spoilers.", "Ничего мне не рассказывай! Я не хочу никаких спойлеров."],
      ["Relax, I won't spoil it for you.", "Расслабься, я не испорчу тебе впечатление."],
      ["Is it as good as people say?", "Он так же хорош, как говорят?"],
      ["Honestly, the ending is worth the whole ticket.", "Честно говоря, концовка стоит всего билета."],
      ["Now I'm really curious. I'll go this weekend.", "Теперь мне очень интересно. Пойду в эти выходные."]
    ],
    gaps: [[1, "blew", "blow", "blown"], [3, "spoil", "spoils", "spoilt"], [5, "worth", "worthy", "worse"]],
    idioms: [
      {
        phrase: "It blew my mind",
        literal: "это взорвало мой разум",
        meaning: "Это меня потрясло, произвело огромное впечатление.",
        example: "The ending blew my mind.",
        exampleRu: "Концовка меня потрясла."
      }
    ],
    tip: "Когда не хочешь испортить впечатление, скажи: No spoilers! А восторг выражается коротко: It blew my mind."
  }
];
