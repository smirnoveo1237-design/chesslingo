# ChessLingo

Английский курс (A0–B2) + шахматные задачи с движком Stockfish 17.1 Lite.

* 187 уроков, 3800 заданий, 67 идиом
* 80 шахматных задач из реальных партий (база задач Lichess, CC0):
  * полная доска — 26–30 фигур, ход 15–30
  * 40 задач «Мат в 2 хода» и 40 задач «Выигрыш фигуры»
  * оценка ходов движком: бриллиант, лучший, отличный, хороший, неточность, ошибка, зевок, упущенная возможность
* Мужские и женские голоса TTS, векторные сцены вместо видео

## Запуск веб-версии

Откройте `index.html` в браузере или запустите локальный сервер:

```bash
python3 -m http.server 8080
```

## Скачать APK

Файл `ChessLingo-apk.zip` прикреплён к релизу [v1.1.0](https://github.com/smirnoveo1237-design/chesslingo/releases/tag/v1.1.0). Внутри — `ChessLingo.apk` (Android 7.0+). APK также лежит в корне репозитория.

MD5 zip: `599bdde1f957c2389e164da1de0b23f5`

APK подписан отладочным ключом. Если установлена старая версия, сначала удалите её.

## Сборка APK

```bash
bash android/build.sh
```

Нужны JDK 17 и Android SDK build-tools 34.0.0 + platform android-34 в `/tmp/cl`
(пути заданы в `android/build.sh`).

## Структура

* `index.html`, `chess-app.js`, `puzzles.js`, `curriculum*.js` — веб-приложение
* `engine/` — Stockfish 17.1 lite single (JS + WASM)
* `art/`, `scenes/`, `icons/`, `themes/` — графика
* `android/` — обёртка WebView и скрипт сборки APK
* `tools/build-puzzles.mjs` — проверка и сборка `puzzles.js` из кандидатов базы Lichess
* `tools/gen-art.mjs` — генератор векторной графики
