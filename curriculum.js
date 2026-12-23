// ChessLingo — большие дополнительные блоки курса.
// Словарные тренировки, фразы, диалоги и грамматика для пути от нуля до B1.
// Из компактных списков строятся полноценные уроки с заданиями на слух,
// чтением и переводом.

import { VOCAB_2, PHRASES_2 } from "./curriculum-more.js";
import { GRAMMAR_2, DIALOGUES_2 } from "./curriculum-more2.js";
import { VOCAB_3, PHRASES_3 } from "./curriculum-more3.js";
import { GRAMMAR_3, DIALOGUES_3 } from "./curriculum-more4.js";
import { VOCAB_4, PHRASES_4 } from "./curriculum-more5.js";
import { GRAMMAR_4, DIALOGUES_4 } from "./curriculum-more6.js";

function hashSeed(text) {
  let seed = 0;
  for (const ch of String(text)) {
    seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return seed;
}

function otherIndices(count, correctIndex, need, seedText) {
  const rest = [];
  for (let i = 0; i < count; i++) {
    if (i !== correctIndex) rest.push(i);
  }

  let seed = hashSeed(seedText);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  return rest.slice(0, need);
}

function listenTask(pairs, index, seedText) {
  const [en, ru] = pairs[index];
  const others = otherIndices(pairs.length, index, 2, seedText);
  return {
    kind: "listen",
    say: en,
    prompt: "Что это значит по-русски?",
    options: [ru, ...others.map(j => pairs[j][1])],
    answer: 0,
    note: `${en} — ${ru}`
  };
}

function readTask(pairs, index, seedText) {
  const [en, ru] = pairs[index];
  const others = otherIndices(pairs.length, index, 2, seedText);
  return {
    kind: "read",
    show: en,
    prompt: "Выберите перевод.",
    options: [ru, ...others.map(j => pairs[j][1])],
    answer: 0,
    note: `${en} — ${ru}`
  };
}

function gapTask(text, ru, gapWord, wrong1, wrong2) {
  const show = text.split(gapWord).join("___");
  return {
    kind: "gap",
    show,
    say: text,
    prompt: "Вставьте пропущенное слово.",
    options: [gapWord, wrong1, wrong2],
    answer: 0,
    note: `${text} — ${ru}`
  };
}

function pairTasks(pairs, prefix) {
  const tasks = [];
  pairs.forEach((_, i) => {
    tasks.push(listenTask(pairs, i, prefix + "-l" + i));
    tasks.push(readTask(pairs, i, prefix + "-r" + i));
  });
  return tasks;
}

function vocabLesson(unit) {
  return {
    id: unit.id,
    level: unit.level,
    title: unit.title,
    tagline: unit.tagline || "Словарная тренировка: слушай слово, читай перевод, запоминай.",
    minutes: 25,
    scene: {
      kind: "words",
      caption: "Нажми на слово, чтобы услышать его. Повторяй вслух за диктором.",
      words: unit.words
    },
    tasks: pairTasks(unit.words, unit.id),
    idioms: [],
    tip: "Учи по 8–10 слов за подход. Повтори слова на следующий день — так они остаются в памяти."
  };
}

function phraseLesson(unit) {
  return {
    id: unit.id,
    level: unit.level,
    title: unit.title,
    tagline: unit.tagline || "Полезные фразы: слушай, читай, переводи.",
    minutes: 30,
    scene: {
      kind: "phrases",
      caption: unit.caption || "Нажми на фразу, чтобы услышать её. Потом послушай все фразы подряд.",
      phrases: unit.items
    },
    tasks: pairTasks(unit.items, unit.id),
    idioms: [],
    tip: "Учи фразы целиком, а не отдельные слова. Так речь звучит естественно."
  };
}

function dialogueLesson(unit) {
  const lines = unit.lines;
  const tasks = pairTasks(lines, unit.id);

  for (const [index, word, wrong1, wrong2] of unit.gaps || []) {
    const [en, ru] = lines[index];
    tasks.splice(index * 2 + 1, 0, gapTask(en, ru, word, wrong1, wrong2));
  }

  return {
    id: unit.id,
    level: unit.level,
    title: unit.title,
    tagline: unit.tagline || "Диалог: слушай реплики, следи за переводом и отвечай на вопросы.",
    minutes: 45,
    scene: {
      kind: "phrases",
      cast: true,
      caption: unit.caption || "Ситуация: послушай диалог целиком, затем разбери каждую реплику.",
      phrases: lines
    },
    tasks,
    idioms: unit.idioms || [],
    tip: unit.tip || "Сначала послушай диалог без перевода, потом включи перевод и проверь себя."
  };
}

function grammarLesson(unit) {
  const pairs = unit.examples.map(row => [row[0], row[1]]);
  const tasks = [];

  unit.examples.forEach(([en, ru, gapWord, wrong1, wrong2], index) => {
    tasks.push(gapTask(en, ru, gapWord, wrong1, wrong2));
    tasks.push(listenTask(pairs, index, unit.id + "-l" + index));
    tasks.push(readTask(pairs, index, unit.id + "-r" + index));
  });

  return {
    id: unit.id,
    level: unit.level,
    title: unit.title,
    tagline: unit.tagline || "Правило простыми словами и тренировка на живых примерах.",
    minutes: 35,
    scene: {
      kind: "text",
      rule: unit.rule,
      caption: "Примеры к правилу. Нажми на пример, чтобы услышать его.",
      examples: pairs
    },
    tasks,
    idioms: [],
    tip: unit.tip || "Сначала прочитай правило вслух, потом сделай задания. Возвращайся к правилу, если ошибся."
  };
}

const VOCAB = [
  // ===== A0 =====
  {
    id: "a0-v-numbers", level: "A0", title: "Числа",
    words: [
      ["zero", "ноль"], ["one", "один"], ["two", "два"], ["three", "три"], ["four", "четыре"], ["five", "пять"],
      ["six", "шесть"], ["seven", "семь"], ["eight", "восемь"], ["nine", "девять"], ["ten", "десять"],
      ["twenty", "двадцать"], ["a hundred", "сто"]
    ]
  },
  {
    id: "a0-v-colors", level: "A0", title: "Цвета",
    words: [
      ["red", "красный"], ["blue", "синий"], ["green", "зелёный"], ["yellow", "жёлтый"], ["black", "чёрный"],
      ["white", "белый"], ["orange", "оранжевый"], ["brown", "коричневый"], ["pink", "розовый"],
      ["grey", "серый"], ["purple", "фиолетовый"]
    ]
  },
  {
    id: "a0-v-family", level: "A0", title: "Семья",
    words: [
      ["mother", "мама"], ["father", "папа"], ["sister", "сестра"], ["brother", "брат"], ["son", "сын"],
      ["daughter", "дочь"], ["grandmother", "бабушка"], ["grandfather", "дедушка"], ["friend", "друг"],
      ["child", "ребёнок"], ["parents", "родители"], ["family", "семья"]
    ]
  },
  {
    id: "a0-v-food", level: "A0", title: "Еда и напитки",
    words: [
      ["bread", "хлеб"], ["water", "вода"], ["milk", "молоко"], ["tea", "чай"], ["coffee", "кофе"],
      ["egg", "яйцо"], ["cheese", "сыр"], ["apple", "яблоко"], ["soup", "суп"], ["meat", "мясо"],
      ["juice", "сок"], ["sugar", "сахар"]
    ]
  },
  {
    id: "a0-v-home", level: "A0", title: "Дом и вещи",
    words: [
      ["house", "дом"], ["door", "дверь"], ["window", "окно"], ["table", "стол"], ["chair", "стул"],
      ["bed", "кровать"], ["kitchen", "кухня"], ["room", "комната"], ["key", "ключ"], ["book", "книга"],
      ["phone", "телефон"], ["bag", "сумка"]
    ]
  },
  // ===== A1 =====
  {
    id: "a1-v-animals", level: "A1", title: "Животные",
    words: [
      ["dog", "собака"], ["cat", "кошка"], ["horse", "лошадь"], ["cow", "корова"], ["bird", "птица"],
      ["fish", "рыба"], ["bear", "медведь"], ["wolf", "волк"], ["rabbit", "кролик"], ["mouse", "мышь"],
      ["lion", "лев"], ["elephant", "слон"]
    ]
  },
  {
    id: "a1-v-city", level: "A1", title: "Город",
    words: [
      ["street", "улица"], ["square", "площадь"], ["shop", "магазин"], ["bank", "банк"], ["park", "парк"],
      ["bridge", "мост"], ["hospital", "больница"], ["school", "школа"], ["station", "вокзал"],
      ["museum", "музей"], ["market", "рынок"], ["church", "церковь"]
    ]
  },
  {
    id: "a1-v-body", level: "A1", title: "Тело и здоровье",
    words: [
      ["head", "голова"], ["hand", "рука (кисть)"], ["eye", "глаз"], ["ear", "ухо"], ["nose", "нос"],
      ["mouth", "рот"], ["leg", "нога"], ["back", "спина"], ["tooth", "зуб"], ["hair", "волосы"],
      ["doctor", "врач"], ["medicine", "лекарство"]
    ]
  },
  {
    id: "a1-v-clothes", level: "A1", title: "Одежда",
    words: [
      ["shirt", "рубашка"], ["trousers", "брюки"], ["dress", "платье"], ["shoes", "туфли"], ["jacket", "куртка"],
      ["coat", "пальто"], ["hat", "шапка"], ["scarf", "шарф"], ["socks", "носки"], ["gloves", "перчатки"],
      ["T-shirt", "футболка"], ["jeans", "джинсы"]
    ]
  },
  {
    id: "a1-v-weather", level: "A1", title: "Погода",
    words: [
      ["weather", "погода"], ["rain", "дождь"], ["snow", "снег"], ["wind", "ветер"], ["sun", "солнце"],
      ["cloud", "облако"], ["hot", "жарко"], ["cold", "холодно"], ["warm", "тепло"], ["storm", "гроза"],
      ["sky", "небо"], ["temperature", "температура"]
    ]
  },
  {
    id: "a1-v-work", level: "A1", title: "Работа и учёба",
    words: [
      ["job", "работа"], ["office", "офис"], ["teacher", "учитель"], ["student", "студент"], ["lesson", "урок"],
      ["homework", "домашнее задание"], ["meeting", "встреча"], ["salary", "зарплата"], ["holiday", "отпуск"],
      ["boss", "начальник"], ["team", "команда"], ["exam", "экзамен"]
    ]
  },
  // ===== A2 =====
  {
    id: "a2-v-travel", level: "A2", title: "Путешествия",
    words: [
      ["flight", "рейс"], ["luggage", "багаж"], ["passport", "паспорт"], ["ticket", "билет"], ["hotel", "отель"],
      ["beach", "пляж"], ["journey", "путешествие"], ["customs", "таможня"], ["delay", "задержка"],
      ["abroad", "за границей"], ["guide", "гид"], ["souvenir", "сувенир"]
    ]
  },
  {
    id: "a2-v-cooking", level: "A2", title: "Еда и готовка",
    words: [
      ["recipe", "рецепт"], ["pan", "сковорода"], ["boil", "варить"], ["fry", "жарить"], ["bake", "печь"],
      ["cut", "резать"], ["mix", "смешивать"], ["salt", "соль"], ["pepper", "перец"], ["fresh", "свежий"],
      ["delicious", "вкусный"], ["hungry", "голодный"]
    ]
  },
  {
    id: "a2-v-feelings", level: "A2", title: "Чувства и характер",
    words: [
      ["happy", "счастливый"], ["angry", "злой"], ["worried", "обеспокоенный"], ["proud", "гордый"],
      ["shy", "застенчивый"], ["brave", "смелый"], ["lazy", "ленивый"], ["polite", "вежливый"], ["honest", "честный"],
      ["patient", "терпеливый"], ["nervous", "нервный"], ["confident", "уверенный"]
    ]
  },
  {
    id: "a2-v-hobby", level: "A2", title: "Хобби и спорт",
    words: [
      ["swimming", "плавание"], ["cycling", "велоспорт"], ["drawing", "рисование"], ["cooking", "готовка"],
      ["chess", "шахматы"], ["match", "матч"], ["coach", "тренер"], ["exercise", "упражнение"],
      ["competition", "соревнование"], ["hiking", "поход"], ["photography", "фотография"]
    ]
  },
  {
    id: "a2-v-tech", level: "A2", title: "Технологии",
    words: [
      ["screen", "экран"], ["keyboard", "клавиатура"], ["charger", "зарядка"], ["password", "пароль"],
      ["download", "скачивать"], ["upload", "загружать"], ["message", "сообщение"], ["device", "устройство"],
      ["battery", "батарея"], ["file", "файл"], ["app", "приложение"], ["network", "сеть"]
    ]
  },
  {
    id: "a2-v-nature", level: "A2", title: "Природа",
    words: [
      ["forest", "лес"], ["river", "река"], ["mountain", "гора"], ["lake", "озеро"], ["island", "остров"],
      ["field", "поле"], ["coast", "побережье"], ["valley", "долина"], ["desert", "пустыня"],
      ["sunrise", "рассвет"], ["sunset", "закат"], ["wildlife", "дикая природа"]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-v-career", level: "B1", title: "Работа и карьера",
    words: [
      ["interview", "собеседование"], ["experience", "опыт"], ["skill", "навык"], ["deadline", "срок сдачи"],
      ["colleague", "коллега"], ["promotion", "повышение"], ["contract", "контракт"], ["apply", "подавать заявку"],
      ["achieve", "достигать"], ["responsibility", "ответственность"], ["task", "задача"], ["effort", "усилие"]
    ]
  },
  {
    id: "b1-v-news", level: "B1", title: "Новости и общество",
    words: [
      ["headline", "заголовок"], ["report", "репортаж"], ["government", "правительство"], ["election", "выборы"],
      ["protest", "протест"], ["scientist", "учёный"], ["research", "исследование"], ["economy", "экономика"],
      ["environment", "окружающая среда"], ["crisis", "кризис"], ["announce", "объявлять"], ["witness", "свидетель"]
    ]
  },
  {
    id: "b1-v-cinema", level: "B1", title: "Кино и сериалы",
    words: [
      ["plot", "сюжет"], ["character", "персонаж"], ["scene", "сцена"], ["director", "режиссёр"],
      ["soundtrack", "саундтрек"], ["subtitles", "субтитры"], ["trailer", "трейлер"], ["episode", "серия"],
      ["ending", "концовка"], ["review", "отзыв"], ["acting", "игра актёров"], ["suspense", "напряжение"]
    ]
  },
  {
    id: "b1-v-relationships", level: "B1", title: "Чувства и отношения",
    words: [
      ["trust", "доверие"], ["argue", "спорить"], ["forgive", "прощать"], ["support", "поддержка"],
      ["jealous", "ревнивый"], ["promise", "обещание"], ["break up", "расставаться"], ["get along", "ладить"],
      ["admire", "восхищаться"], ["misunderstanding", "недопонимание"], ["rely on", "полагаться на"], ["care", "заботиться"]
    ]
  }
];

const PHRASES = [
  // ===== A0 =====
  {
    id: "a0-p-hello", level: "A0", title: "Приветствия",
    items: [
      ["Hello!", "Привет!"], ["Good morning!", "Доброе утро!"], ["Good evening!", "Добрый вечер!"],
      ["How are you?", "Как дела?"], ["I'm fine, thanks.", "У меня всё хорошо, спасибо."],
      ["What's your name?", "Как тебя зовут?"], ["My name is...", "Меня зовут..."],
      ["Nice to meet you.", "Приятно познакомиться."], ["Goodbye!", "До свидания!"], ["See you later!", "До встречи!"]
    ]
  },
  {
    id: "a0-p-polite", level: "A0", title: "Вежливые слова",
    items: [
      ["Please, help me.", "Пожалуйста, помогите мне."], ["Thank you very much.", "Большое спасибо."],
      ["You're welcome.", "Пожалуйста (в ответ на спасибо)."],
      ["Sorry, I don't understand.", "Извините, я не понимаю."],
      ["Excuse me.", "Извините (чтобы обратиться)."], ["Yes, of course.", "Да, конечно."],
      ["No, thank you.", "Нет, спасибо."], ["I'm sorry.", "Мне жаль. Простите."], ["That's OK.", "Всё в порядке."],
      ["Could you repeat that?", "Повторите, пожалуйста."]
    ]
  },
  // ===== A1 =====
  {
    id: "a1-p-shop", level: "A1", title: "В магазине",
    items: [
      ["How much is it?", "Сколько это стоит?"], ["I'd like this one.", "Мне бы вот этот."],
      ["Do you have a bigger size?", "У вас есть размер побольше?"], ["Can I try it on?", "Можно примерить?"],
      ["It's too expensive.", "Это слишком дорого."], ["I'll take it.", "Я беру это."],
      ["Where is the fitting room?", "Где примерочная?"], ["Can I pay by card?", "Можно заплатить картой?"],
      ["Here is your receipt.", "Вот ваш чек."], ["Thank you for your help.", "Спасибо за помощь."]
    ]
  },
  {
    id: "a1-p-restaurant", level: "A1", title: "В ресторане",
    items: [
      ["A table for two, please.", "Столик на двоих, пожалуйста."], ["Can I see the menu?", "Можно посмотреть меню?"],
      ["What do you recommend?", "Что вы посоветуете?"], ["I'll have the soup.", "Я возьму суп."],
      ["Could I have some water?", "Можно мне воды?"], ["Is this dish spicy?", "Это блюдо острое?"],
      ["The bill, please.", "Счёт, пожалуйста."], ["Everything was delicious.", "Всё было очень вкусно."],
      ["I'm allergic to nuts.", "У меня аллергия на орехи."], ["Can I have it without onions?", "Можно без лука?"]
    ]
  },
  {
    id: "a1-p-road", level: "A1", title: "Дорога и транспорт",
    items: [
      ["Where is the bus stop?", "Где автобусная остановка?"], ["How do I get to the centre?", "Как добраться до центра?"],
      ["Is it far from here?", "Это далеко отсюда?"], ["Turn left at the lights.", "Поверните налево на светофоре."],
      ["Go straight on.", "Идите прямо."], ["Which line goes to the airport?", "Какая линия идёт в аэропорт?"],
      ["How many stops?", "Сколько остановок?"], ["I'd like a ticket to Oxford.", "Мне билет до Оксфорда."],
      ["What time does it leave?", "Во сколько отправляется?"], ["I'm lost. Can you help me?", "Я заблудился. Вы можете помочь?"]
    ]
  },
  {
    id: "a1-p-talk", level: "A1", title: "Small talk",
    items: [
      ["How's your day going?", "Как проходит день?"], ["Long time no see!", "Давно не виделись!"],
      ["What do you do?", "Кем вы работаете?"], ["I work as a nurse.", "Я работаю медсестрой."],
      ["Where are you from?", "Откуда вы?"], ["Have a nice weekend!", "Хороших выходных!"],
      ["Say hello to your family.", "Привет семье."], ["That's a good idea.", "Хорошая идея."],
      ["I totally agree.", "Полностью согласен."], ["Catch you later!", "До скорого!"]
    ]
  },
  // ===== A2 =====
  {
    id: "a2-p-hotel", level: "A2", title: "В отеле",
    items: [
      ["I have a reservation.", "У меня есть бронь."], ["Is breakfast included?", "Завтрак включён?"],
      ["Could I have a wake-up call at seven?", "Можно разбудить меня в семь?"],
      ["The key card doesn't work.", "Карта-ключ не работает."], ["Could you keep my luggage?", "Можно оставить у вас багаж?"],
      ["Is there Wi-Fi in the room?", "В номере есть Wi-Fi?"], ["What time is check-out?", "Во сколько выселение?"],
      ["The room is too noisy.", "В комнате слишком шумно."], ["Could I get a different room?", "Можно другой номер?"],
      ["Thanks for a lovely stay.", "Спасибо за прекрасное проживание."]
    ]
  },
  {
    id: "a2-p-doctor", level: "A2", title: "У врача",
    items: [
      ["I don't feel well.", "Я плохо себя чувствую."], ["I have a headache.", "У меня болит голова."],
      ["I have a sore throat.", "У меня болит горло."], ["It hurts here.", "Здесь болит."],
      ["I've had a fever since yesterday.", "У меня температура со вчерашнего дня."],
      ["I'm allergic to penicillin.", "У меня аллергия на пенициллин."],
      ["How long will it take to recover?", "Сколько времени займёт выздоровление?"],
      ["Should I take this medicine with food?", "Принимать лекарство с едой?"],
      ["I need a sick note.", "Мне нужна справка."], ["Call an ambulance!", "Вызовите скорую!"]
    ]
  },
  {
    id: "a2-p-workcalls", level: "A2", title: "Звонки и письма",
    items: [
      ["Could I speak to Anna, please?", "Можно поговорить с Анной?"], ["Hold on a moment, please.", "Минуту, пожалуйста."],
      ["I'm calling about the order.", "Я звоню по поводу заказа."],
      ["Sorry, you have the wrong number.", "Извините, вы ошиблись номером."],
      ["Could you send me the details by email?", "Можете прислать детали на почту?"],
      ["I'll get back to you soon.", "Я скоро вам отвечу."], ["Thanks for your email.", "Спасибо за ваше письмо."],
      ["Please find the file attached.", "Файл прикреплён к письму."],
      ["Let me check and call you back.", "Я проверю и перезвоню."], ["Best regards.", "С уважением."]
    ]
  },
  {
    id: "a2-p-cinema", level: "A2", title: "В кино и кафе",
    items: [
      ["Two tickets for the 8 pm show, please.", "Два билета на сеанс в восемь вечера, пожалуйста."],
      ["What's the film about?", "О чём этот фильм?"], ["It's based on a true story.", "Он основан на реальных событиях."],
      ["The acting was amazing.", "Игра актёров была потрясающей."], ["I didn't like the ending.", "Мне не понравился финал."],
      ["It was a bit boring.", "Было немного скучно."], ["Can I have a large popcorn?", "Можно большой попкорн?"],
      ["Is this seat taken?", "Это место занято?"], ["The film starts in ten minutes.", "Фильм начинается через десять минут."],
      ["I'd recommend it to everyone.", "Я бы всем его порекомендовал."]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-p-phrasal-get", level: "B1", title: "Фразовые глаголы: get и take",
    items: [
      ["get up", "вставать с постели"], ["get on", "сесть в транспорт"], ["get over", "пережить, оправиться"],
      ["get along", "ладить с кем-то"], ["get back", "вернуться"], ["take off", "взлететь; снять одежду"],
      ["take up", "заняться чем-то"], ["take care of", "заботиться о"], ["take part", "участвовать"],
      ["take away", "забрать, унести"]
    ]
  },
  {
    id: "b1-p-phrasal-look", level: "B1", title: "Фразовые глаголы: look и turn",
    items: [
      ["look for", "искать"], ["look after", "присматривать за"], ["look forward to", "ждать с нетерпением"],
      ["look up", "искать в словаре"], ["look out", "осторожно!"], ["turn on", "включить"],
      ["turn off", "выключить"], ["turn up", "сделать громче"], ["turn down", "сделать тише; отказать"],
      ["turn into", "превратиться в"]
    ]
  },
  {
    id: "b1-p-debate", level: "B1", title: "В споре и обсуждении",
    items: [
      ["In my opinion...", "По моему мнению..."], ["I see your point, but...", "Я понимаю вашу мысль, но..."],
      ["That's a fair point.", "Справедливое замечание."], ["I'm not sure about that.", "Я не уверен в этом."],
      ["Let's agree to disagree.", "Давайте останемся при своих мнениях."],
      ["On the one hand...", "С одной стороны..."], ["On the other hand...", "С другой стороны..."],
      ["To sum up...", "Подводя итог..."], ["It depends on...", "Это зависит от..."], ["That makes sense.", "Это логично."]
    ]
  },
  {
    id: "b1-p-interview", level: "B1", title: "На собеседовании",
    items: [
      ["Tell me about yourself.", "Расскажите о себе."], ["What are your strengths?", "Каковы ваши сильные стороны?"],
      ["I'm good at solving problems.", "Я хорошо решаю проблемы."], ["Why do you want this job?", "Почему вы хотите эту работу?"],
      ["I'm a quick learner.", "Я быстро учусь."],
      ["Where do you see yourself in five years?", "Где вы видите себя через пять лет?"],
      ["I work well in a team.", "Я хорошо работаю в команде."],
      ["Could you tell me more about the role?", "Расскажите подробнее о должности."],
      ["When can you start?", "Когда вы можете начать?"], ["Thank you for your time.", "Спасибо за уделенное время."]
    ]
  }
];

const GRAMMAR = [
  // ===== A0 =====
  {
    id: "a0-g-alphabet", level: "A0", title: "Буквы и звуки",
    rule:
      "В английском 26 букв, но читаются они не так, как называются. Гласные a, e, i, o, u в открытом слоге звучат как в алфавите (name, he, time), а в закрытом — коротко (cat, pen, sit).\n\n" +
      "Буквосочетания th, sh, ch, ph читаются как один звук. А буква h после согласной часто не читается: what, where, hour.\n\n" +
      "Совет: слушай слово целиком и повторяй вслух. Так чтение запоминается быстрее, чем по правилам.",
    examples: [
      ["A cat is an animal.", "Кошка — это животное.", "cat", "bat", "car"],
      ["The sun is yellow.", "Солнце жёлтое.", "sun", "son", "fun"],
      ["I see a big red bus.", "Я вижу большой красный автобус.", "bus", "box", "boss"],
      ["My name is Anna.", "Меня зовут Анна.", "name", "nine", "game"],
      ["This is my pen.", "Это моя ручка.", "pen", "pin", "pan"],
      ["He is a good boy.", "Он хороший мальчик.", "boy", "buy", "toy"]
    ]
  },
  {
    id: "a0-g-be", level: "A0", title: "Глагол be: am / is / are",
    rule:
      "В английском говорят не «я студент», а «я есть студент»: I am a student. Глагол be ставится после подлежащего.\n\n" +
      "I → am. He, she, it → is. You, we, they → are. В разговоре am и are часто сливаются: I'm, you're, we're, they're.\n\n" +
      "Отрицание: is not / are not / am not (he isn't, they aren't). Вопрос: Are you tired? Is she at home?",
    examples: [
      ["I am a student.", "Я студент.", "am", "is", "are"],
      ["She is my sister.", "Она моя сестра.", "is", "am", "are"],
      ["We are from Russia.", "Мы из России.", "are", "is", "am"],
      ["My brother is ten.", "Моему брату десять.", "is", "am", "are"],
      ["They are at home.", "Они дома.", "are", "is", "am"],
      ["Are you tired?", "Ты устал?", "Are", "Is", "Am"],
      ["He is not here.", "Его здесь нет.", "not", "no", "now"]
    ]
  },
  // ===== A1 =====
  {
    id: "a1-g-present1", level: "A1", title: "Present Simple: I, you, we, they",
    rule:
      "Present Simple — время для привычек и фактов: I live here. We go to school. Глагол не меняется после I, you, we, they.\n\n" +
      "Отрицание: don't + глагол. I don't like coffee. Вопрос: Do + подлежащее + глагол? Do you live here?\n\n" +
      "Слова-подсказки: every day, usually, often, always, sometimes, never.",
    examples: [
      ["I live in a small town.", "Я живу в маленьком городке.", "live", "lives", "living"],
      ["We go to school by bus.", "Мы ездим в школу на автобусе.", "go", "goes", "going"],
      ["They play football every Saturday.", "Они играют в футбол каждую субботу.", "play", "plays", "playing"],
      ["You speak English very well.", "Ты очень хорошо говоришь по-английски.", "speak", "speaks", "speaking"],
      ["I don't like coffee.", "Я не люблю кофе.", "don't", "doesn't", "isn't"],
      ["Do you live here?", "Ты здесь живёшь?", "Do", "Does", "Are"],
      ["We have two cats.", "У нас две кошки.", "have", "has", "having"]
    ]
  },
  {
    id: "a1-g-present3", level: "A1", title: "Present Simple: he, she, it",
    rule:
      "Если речь о he, she, it, к глаголу добавляется -s: He works. She reads. Если глагол кончается на -s, -sh, -ch, -o, добавляется -es: watches, goes. Если на согласную + y, то -y меняется на -ies: study → studies.\n\n" +
      "Отрицание: doesn't + глагол без -s: He doesn't eat meat. Вопрос: Does she speak Spanish?",
    examples: [
      ["She works in a bank.", "Она работает в банке.", "works", "work", "working"],
      ["He studies at university.", "Он учится в университете.", "studies", "study", "studying"],
      ["My sister watches TV in the evening.", "Моя сестра смотрит телевизор вечером.", "watches", "watch", "watching"],
      ["It rains a lot in autumn.", "Осенью часто идёт дождь.", "rains", "rain", "raining"],
      ["He doesn't eat meat.", "Он не ест мясо.", "doesn't", "don't", "isn't"],
      ["Does she speak Spanish?", "Она говорит по-испански?", "Does", "Do", "Is"]
    ]
  },
  {
    id: "a1-g-articles", level: "A1", title: "Артикли a / an / the",
    rule:
      "A / an — один любой предмет, о котором говорим впервые: a dog, an artist. An ставится перед гласным звуком: an hour, an apple.\n\n" +
      "The — конкретный предмет, о котором уже говорили или который один на свете: the sun, the book on the table.\n\n" +
      "Если перед существительным стоит притяжательное слово (my, your, this) или число, артикль не нужен: my book, two cats.",
    examples: [
      ["I have a dog.", "У меня есть собака.", "a", "an", "the"],
      ["She is an artist.", "Она художница.", "an", "a", "the"],
      ["The sun is very bright today.", "Солнце сегодня очень яркое.", "The", "A", "An"],
      ["We bought a new car.", "Мы купили новую машину.", "a", "an", "the"],
      ["It took me an hour.", "Это заняло у меня час.", "an", "a", "the"],
      ["The book on the table is mine.", "Книга на столе — моя.", "The", "A", "An"]
    ]
  },
  {
    id: "a1-g-questions", level: "A1", title: "Вопросы: do / does / did",
    rule:
      "В вопросах нужен помощник: do (I, you, we, they), does (he, she, it), did (прошлое для всех). После помощника глагол стоит в начальной форме: What does she want? — а не wants.\n\n" +
      "Вопрос начинается с вопросительного слова (where, what, when, why, how) или сразу с помощника: Do you like tea?\n\n" +
      "После does и did окончание -s и -ed у глагола исчезает: Does she speak? Did you see?",
    examples: [
      ["Where do you work?", "Где ты работаешь?", "do", "does", "are"],
      ["What does she want?", "Что она хочет?", "does", "do", "is"],
      ["Did you see the film?", "Ты видел фильм?", "Did", "Do", "Does"],
      ["When does the shop open?", "Когда открывается магазин?", "does", "do", "is"],
      ["Why did they leave?", "Почему они ушли?", "did", "do", "does"],
      ["How much does it cost?", "Сколько это стоит?", "does", "do", "did"]
    ]
  },
  // ===== A2 =====
  {
    id: "a2-g-past", level: "A2", title: "Past Simple: правильные и неправильные глаголы",
    rule:
      "Past Simple — всё, что было и закончилось. К правильным глаголам добавляется -ed: visit → visited, play → played. Неправильные глаголы меняются целиком: go → went, see → saw, buy → bought.\n\n" +
      "Отрицание: didn't + начальная форма: He didn't come. Вопрос: Did + подлежащее + начальная форма: Did you like it?\n\n" +
      "Слова-подсказки: yesterday, last week, last year, two days ago, in 2020.",
    examples: [
      ["We visited London last year.", "Мы посетили Лондон в прошлом году.", "visited", "visit", "visiting"],
      ["She went to bed early.", "Она легла спать рано.", "went", "goed", "goes"],
      ["They saw a great film yesterday.", "Вчера они посмотрели отличный фильм.", "saw", "seen", "sees"],
      ["I bought some bread this morning.", "Я купил хлеб этим утром.", "bought", "buyed", "buys"],
      ["He didn't come to the party.", "Он не пришёл на вечеринку.", "didn't", "don't", "doesn't"],
      ["Did you like the concert?", "Тебе понравился концерт?", "Did", "Do", "Were"]
    ]
  },
  {
    id: "a2-g-pastq", level: "A2", title: "Past Simple: вопросы и отрицания",
    rule:
      "В вопросах и отрицаниях в прошлом помогает did. Перед did подлежащее не меняется, а после него глагол теряет -ed: When did the film start?\n\n" +
      "Глагол be ведёт себя иначе: он сам становится вспомогательным. Was — для I, he, she, it. Were — для you, we, they. Was she at home? They weren't ready.\n\n" +
      "Сравни: Did you go? (действие) и Were you tired? (состояние).",
    examples: [
      ["Where did you go on holiday?", "Куда ты ездил в отпуск?", "did", "do", "was"],
      ["I didn't see him at school.", "Я не видел его в школе.", "didn't", "don't", "wasn't"],
      ["Was she at home last night?", "Она была дома прошлой ночью?", "Was", "Did", "Were"],
      ["They weren't ready.", "Они не были готовы.", "weren't", "wasn't", "didn't"],
      ["When did the film start?", "Когда начался фильм?", "did", "does", "was"],
      ["How did you get there?", "Как ты туда добрался?", "did", "do", "are"]
    ]
  },
  {
    id: "a2-g-future", level: "A2", title: "Будущее: will и going to",
    rule:
      "Will — для решения в момент разговора, обещаний и прогнозов: I'll call you. It will rain tonight. Сокращение: I'll, you'll, she'll; отрицание: won't.\n\n" +
      "Going to — для планов и намерений, которые уже решены: I'm going to visit my aunt tomorrow. Для явных признаков тоже going to: Look at the clouds — it's going to rain.\n\n" +
      "После will и going to глагол стоит в начальной форме.",
    examples: [
      ["I'm going to visit my aunt tomorrow.", "Я собираюсь навестить тётю завтра.", "going", "go", "gone"],
      ["It will rain tonight.", "Сегодня вечером будет дождь.", "will", "would", "shall"],
      ["We're going to buy a car next year.", "Мы собираемся купить машину в следующем году.", "going", "go", "goes"],
      ["She won't be late, I promise.", "Она не опоздает, обещаю.", "won't", "doesn't", "isn't"],
      ["What are you going to do after lunch?", "Что ты будешь делать после обеда?", "going", "go", "gone"],
      ["I think it will be a good trip.", "Думаю, поездка будет хорошей.", "will", "going", "would"]
    ]
  },
  {
    id: "a2-g-compare", level: "A2", title: "Сравнения: -er и more",
    rule:
      "Короткие слова получают -er: big → bigger, cold → colder, tall → taller. Длинные (три слога и больше) и большинство на -ing, -ed, -ous берут more: more interesting, more expensive.\n\n" +
      "Самая высокая степень: the + -est или the most: the best, the most beautiful. Некоторые слова исключения: good → better → the best, bad → worse → the worst.\n\n" +
      "Перед объектом сравнения ставится than: taller than me, more interesting than the book.",
    examples: [
      ["My room is bigger than yours.", "Моя комната больше твоей.", "bigger", "big", "more big"],
      ["This film is more interesting than the book.", "Этот фильм интереснее книги.", "more", "most", "much"],
      ["Today is colder than yesterday.", "Сегодня холоднее, чем вчера.", "colder", "cold", "more cold"],
      ["She is the best student in the class.", "Она лучшая ученица в классе.", "best", "better", "goodest"],
      ["This is the most beautiful park in the city.", "Это самый красивый парк в городе.", "most", "more", "much"],
      ["My brother is taller than me.", "Мой брат выше меня.", "taller", "tall", "more tall"]
    ]
  },
  // ===== B1 =====
  {
    id: "b1-g-perfect", level: "B1", title: "Present Perfect: have/has + V3",
    rule:
      "Present Perfect соединяет прошлое с настоящим: результат важен сейчас. Образуется have / has + третья форма глагола: I have finished. She has gone.\n\n" +
      "Когда используем: опыт (Have you ever tried sushi?), результат (They have just arrived.), незаконченный период (I have lived here since 2019.).\n\n" +
      "Слова-маркеры: already, yet, just, ever, never, since, for. Yet обычно в конце отрицаний и вопросов.",
    examples: [
      ["I have never been to Japan.", "Я никогда не был в Японии.", "been", "went", "go"],
      ["She has already finished her homework.", "Она уже закончила домашнее задание.", "finished", "finish", "finishing"],
      ["We have lived here since 2019.", "Мы живём здесь с 2019 года.", "since", "for", "from"],
      ["Have you ever tried sushi?", "Ты когда-нибудь пробовал суши?", "tried", "try", "trying"],
      ["He hasn't called me yet.", "Он мне ещё не позвонил.", "yet", "already", "since"],
      ["They have just arrived.", "Они только что приехали.", "just", "yet", "since"]
    ]
  },
  {
    id: "b1-g-conditional", level: "B1", title: "Условия: if + present, will",
    rule:
      "Условные предложения первого типа — реальные ситуации в будущем. В части с if — настоящее время (Present Simple), в главной части — will: If it rains, we will stay at home.\n\n" +
      "В части с if не ставится will. Нельзя сказать «if it will rain». Отрицание: if she doesn't hurry…\n\n" +
      "Части можно менять местами: I will call you if I need help.",
    examples: [
      ["If it rains, we will stay at home.", "Если пойдёт дождь, мы останемся дома.", "rains", "will rain", "rained"],
      ["If you study hard, you will pass the exam.", "Если будешь усердно учиться, сдашь экзамен.", "study", "will study", "studied"],
      ["I will call you if I need help.", "Я позвоню тебе, если мне понадобится помощь.", "need", "will need", "needed"],
      ["If she doesn't hurry, she will miss the bus.", "Если она не поторопится, то опоздает на автобус.", "doesn't", "won't", "isn't"],
      ["We won't go out if it is cold.", "Мы не пойдём гулять, если будет холодно.", "is", "will be", "was"],
      ["Will you help me if I ask?", "Ты поможешь мне, если я попрошу?", "ask", "will ask", "asked"]
    ]
  },
  {
    id: "b1-g-passive", level: "B1", title: "Пассивный залог",
    rule:
      "В пассивном залоге действие делают с предметом, а не предмет делает действие. Схема: be в нужном времени + третья форма глагола: The letter was sent.\n\n" +
      "Present: is spoken, are sold. Past: was built, were invited. Future: will be solved.\n\n" +
      "Важно: кто делает — не главное или неизвестно. Поэтому пассив часто встречается в новостях и инструкциях.",
    examples: [
      ["The letter was sent yesterday.", "Письмо было отправлено вчера.", "sent", "send", "sending"],
      ["English is spoken all over the world.", "На английском говорят по всему миру.", "spoken", "spoke", "speaking"],
      ["The house was built in 1990.", "Дом был построен в 1990 году.", "built", "build", "building"],
      ["This film is watched by millions.", "Этот фильм смотрят миллионы.", "watched", "watching", "watches"],
      ["The problem will be solved soon.", "Проблема скоро будет решена.", "solved", "solve", "solving"],
      ["The tickets are sold online.", "Билеты продаются онлайн.", "sold", "sell", "selling"]
    ]
  },
  {
    id: "b1-g-reported", level: "B1", title: "Косвенная речь",
    rule:
      "Когда пересказываем чужие слова, время обычно сдвигается на шаг назад: «I am tired» → She said she was tired. Will → would, can → could, have → had.\n\n" +
      "Вопрос в косвенной речи теряет вопросительный порядок слов: She asked where I lived. Вопрос без вопросительного слова присоединяется через if: They asked if I liked coffee.\n\n" +
      "Просьбу передают через to: I told her not to worry.",
    examples: [
      ["She said she was tired.", "Она сказала, что устала.", "was", "is", "were"],
      ["He told me he would call later.", "Он сказал мне, что позвонит позже.", "would", "will", "wants"],
      ["They asked if I liked coffee.", "Они спросили, люблю ли я кофе.", "liked", "like", "likes"],
      ["She asked where I lived.", "Она спросила, где я живу.", "lived", "live", "living"],
      ["He said he had finished the work.", "Он сказал, что закончил работу.", "had", "has", "have"],
      ["I told her not to worry.", "Я сказал ей не волноваться.", "not", "don't", "no"]
    ]
  }
];

const DIALOGUES = [
  {
    id: "a0-s-hello", level: "A0", title: "Первый день в классе",
    caption: "Том и Кейт знакомятся перед первым уроком английского.",
    lines: [
      ["Hi! I'm Tom. I'm a student.", "Привет! Я Том. Я студент."],
      ["Hello, Tom! My name is Kate.", "Привет, Том! Меня зовут Кейт."],
      ["Nice to meet you, Kate.", "Приятно познакомиться, Кейт."],
      ["Are you from London?", "Ты из Лондона?"],
      ["No, I'm from Leeds. And you?", "Нет, я из Лидса. А ты?"],
      ["I'm from Manchester. English is fun!", "Я из Манчестера. Английский — это здорово!"]
    ],
    gaps: [[0, "student", "teacher", "school"], [3, "from", "for", "of"], [4, "Leeds", "London", "Limerick"]],
    idioms: [],
    tip: "Представься вслух по-английски: имя, город, профессия. Это первое, что нужно уметь в разговоре."
  },
  {
    id: "a1-s-weekend", level: "A1", title: "Выходной день",
    caption: "Два друга обсуждают, что делали на выходных.",
    lines: [
      ["What did you do at the weekend?", "Что ты делал на выходных?"],
      ["I went to the park with my dog.", "Я ходил в парк с собакой."],
      ["Was it busy?", "Там было многолюдно?"],
      ["Yes, lots of families and children.", "Да, много семей и детей."],
      ["We walked for an hour and then had lunch.", "Мы гуляли час, а потом пообедали."],
      ["Sounds nice! I stayed at home and watched a film.", "Здорово! А я остался дома и смотрел фильм."],
      ["Maybe next weekend we can go together.", "Может, на следующих выходных пойдём вместе."]
    ],
    gaps: [[1, "went", "goed", "goes"], [2, "busy", "basic", "business"], [5, "stayed", "staid", "staying"]],
    idioms: [
      {
        phrase: "Sounds nice!", literal: "звучит мило", meaning: "Звучит здорово! Так реагируют на хорошую идею или новость.",
        example: "Sounds nice! Let's do it.", exampleRu: "Здорово! Давай так и сделаем."
      }
    ],
    tip: "Расскажи о своих выходных по-английски: два предложения в Past Simple."
  },
  {
    id: "a1-s-clothes", level: "A1", title: "В магазине одежды",
    caption: "Покупатель просит куртку побольше и идёт в примерочную.",
    lines: [
      ["Excuse me, do you have this jacket in a bigger size?", "Извините, у вас есть такая куртка размером побольше?"],
      ["Let me check. Yes, here is a large one.", "Сейчас посмотрю. Да, вот большая."],
      ["Can I try it on?", "Можно её примерить?"],
      ["Of course. The fitting room is over there.", "Конечно. Примерочная вон там."],
      ["It fits well. How much is it?", "Она хорошо сидит. Сколько она стоит?"],
      ["It's forty pounds.", "Сорок фунтов."],
      ["I'll take it. Can I pay by card?", "Я её беру. Можно заплатить картой?"]
    ],
    gaps: [[2, "try", "tie", "cry"], [4, "fits", "fixes", "feels"], [5, "pounds", "points", "pencils"]],
    idioms: [
      {
        phrase: "I'll take it.", literal: "я возьму это", meaning: "Я беру это. Так говорят о покупке, когда всё подошло.",
        example: "It fits well. I'll take it.", exampleRu: "Хорошо сидит. Я беру."
      }
    ],
    tip: "В магазине говори короткими фразами. Главное — вежливое «Excuse me» в начале."
  },
  {
    id: "a2-s-suitcase", level: "A2", title: "Потерянный чемодан",
    caption: "В аэропорту пассажирка сообщает, что чемодан не прилетел.",
    lines: [
      ["Excuse me, my suitcase didn't arrive.", "Извините, мой чемодан не приехал."],
      ["I'm sorry to hear that. What does it look like?", "Сожалею. Как он выглядит?"],
      ["It's a large blue case with a red sticker on it.", "Это большой синий чемодан с красной наклейкой."],
      ["Could you fill in this form, please?", "Заполните, пожалуйста, эту форму."],
      ["Will I get it today?", "Я получу его сегодня?"],
      ["We'll call you as soon as we find it.", "Мы позвоним вам, как только найдём его."],
      ["And here is thirty pounds for your trouble.", "И вот тридцать фунтов в качестве компенсации."]
    ],
    gaps: [[1, "look", "see", "watch"], [3, "fill", "feel", "fall"], [5, "as soon as", "as long as", "as far as"]],
    idioms: [
      {
        phrase: "What does it look like?", literal: "на что это похоже?", meaning: "Как это выглядит? Просьба описать вещь или человека.",
        example: "My bag is missing. — What does it look like?", exampleRu: "Моя сумка пропала. — Как она выглядит?"
      }
    ],
    tip: "Описывая вещь, называй размер, цвет и особые приметы. Это помогает в любой стране."
  },
  {
    id: "a2-s-call", level: "A2", title: "Звонок другу",
    caption: "Утром машина не завелась, и нужна помощь друга.",
    lines: [
      ["Hello?", "Алло?"],
      ["Hi, Mark, it's me. I've got a problem with my car.", "Привет, Марк, это я. У меня проблема с машиной."],
      ["Oh no. What's wrong?", "О нет. Что случилось?"],
      ["It won't start, and I'm already late for work.", "Она не заводится, а я уже опаздываю на работу."],
      ["Don't worry. I'll come and pick you up in ten minutes.", "Не переживай. Я приеду за тобой через десять минут."],
      ["You're a lifesaver! I owe you one.", "Ты меня спас! Я твой должник."],
      ["No problem. Wait near the entrance.", "Без проблем. Жди у входа."]
    ],
    gaps: [[3, "start", "stay", "stand"], [4, "pick", "take", "bring"], [5, "owe", "own", "open"]],
    idioms: [
      {
        phrase: "You're a lifesaver!", literal: "ты спасатель жизни", meaning: "Ты меня спас! Спасибо за помощь в трудную минуту.",
        example: "You're a lifesaver! I owe you one.", exampleRu: "Ты меня спас! Я твой должник."
      },
      {
        phrase: "I owe you one", literal: "я должен тебе одну", meaning: "Я твой должник. Так говорят, когда хотят вернуть услугу.",
        example: "Thanks for the lift — I owe you one.", exampleRu: "Спасибо, что подвёз — я твой должник."
      }
    ],
    tip: "В телефонном разговоре не видно лица, поэтому говори чуть медленнее и чётче."
  },
  {
    id: "b1-s-neighbour", level: "B1", title: "Секрет соседа",
    caption: "Соседи обсуждают странного человека из дома рядом.",
    lines: [
      ["Have you noticed anything strange about the man next door?", "Ты заметил что-нибудь странное в соседе?"],
      ["Now that you mention it, he leaves every night at midnight.", "Если ты об этом заговорил — он уходит каждую ночь в полночь."],
      ["And he always carries a big black bag.", "И всегда несёт большой чёрный пакет."],
      ["Maybe he works at night. Some people do.", "Может, он работает ночью. Некоторые так и делают."],
      ["I followed him once. He went to the old theatre.", "Однажды я пошёл за ним. Он направился к старому театру."],
      ["That's odd. The theatre has been closed for years.", "Это странно. Театр закрыт уже много лет."],
      ["I think it's time we asked him.", "Думаю, нам пора спросить его."]
    ],
    gaps: [[1, "mention", "mentioning", "mentioned"], [5, "been", "being", "be"], [6, "time", "turn", "thing"]],
    idioms: [
      {
        phrase: "Now that you mention it", literal: "теперь, когда ты это упомянул", meaning: "Если ты об этом заговорил… Так начинают фразу, когда вспоминают деталь.",
        example: "Now that you mention it, he does look tired.", exampleRu: "Если ты об этом, он и правда выглядит уставшим."
      }
    ],
    tip: "В диалогах слушай не только слова, но и реакцию: «That's odd» — это оценка, «I think…» — мнение. Они подсказывают смысл."
  },
  {
    id: "b1-s-project", level: "B1", title: "Новый проект",
    caption: "Руководитель спрашивает, как идёт работа над новым проектом.",
    lines: [
      ["How's the new project going?", "Как продвигается новый проект?"],
      ["We're a bit behind schedule, to be honest.", "Честно говоря, мы немного отстаём от графика."],
      ["What's the main problem?", "В чём главная проблема?"],
      ["The client keeps changing the requirements.", "Клиент постоянно меняет требования."],
      ["Have you talked to them about it?", "Ты с ними это обсуждал?"],
      ["Not yet, but I'm going to call them today.", "Ещё нет, но сегодня собираюсь позвонить."],
      ["Good luck. Keep me posted.", "Удачи. Держи меня в курсе."]
    ],
    gaps: [[1, "behind", "before", "below"], [3, "keeps", "keep", "kept"], [6, "posted", "posting", "post"]],
    idioms: [
      {
        phrase: "Keep me posted", literal: "держи меня в курсе", meaning: "Сообщай мне новости, не забывай рассказывать, как идут дела.",
        example: "Keep me posted about the interview.", exampleRu: "Держи меня в курсе насчёт собеседования."
      }
    ],
    tip: "На работе ценится честность: «to be honest», «a bit behind schedule» звучат мягче, чем «we are late»."
  }
];

export function buildExtraLessons() {
  const lessons = [];

  for (const unit of [...VOCAB, ...VOCAB_2, ...VOCAB_3, ...VOCAB_4]) lessons.push(vocabLesson(unit));
  for (const unit of [...PHRASES, ...PHRASES_2, ...PHRASES_3, ...PHRASES_4]) lessons.push(phraseLesson(unit));
  for (const unit of [...DIALOGUES, ...DIALOGUES_2, ...DIALOGUES_3, ...DIALOGUES_4]) lessons.push(dialogueLesson(unit));
  for (const unit of [...GRAMMAR, ...GRAMMAR_2, ...GRAMMAR_3, ...GRAMMAR_4]) lessons.push(grammarLesson(unit));

  return lessons;
}

