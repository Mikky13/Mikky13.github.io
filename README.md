# dima.dev — сайт, резюме и кейсы

Портфолио Димы (Дмитрий Гарифулин) — **Python-инженера автоматизации**.
Собираю пайплайны, ботов, парсеры и интеграции: Python, n8n, LLM API, Docker, Linux.
Открыт к удалённой работе: UTC+7, есть пересечение с МСК.

- **Живой сайт:** https://mikky13.github.io/
- **Кейсы:** https://mikky13.github.io/cases/
- **Резюме PDF:** https://mikky13.github.io/resume.pdf

> Код проектов здесь не публикуется. В кейсах — схема, цифры и короткие демо.
> Полный код показываю на созвоне или даю read-only доступ к приватному репозиторию.

## Где что искать

| Что | Где | Внутри |
|---|---|---|
| Главная | [`index.html`](index.html) | обо мне, проекты, скиллы, контакты |
| Витрина кейсов | [`cases/index.html`](cases/index.html) | два проекта: clipmaker и tender-parser |
| clipmaker | [`cases/clipmaker.html`](cases/clipmaker.html) | видео-пайплайн: VOD → хайлайты → Whisper → рендер 1080×1920 → публикация |
| tender-parser | [`cases/tender-parser.html`](cases/tender-parser.html) | 20 источников → фильтры → Excel без мусора и дублей |
| PDF-кейсы | [`cases/clipmaker-case.pdf`](cases/clipmaker-case.pdf), [`cases/tender-parser-case.pdf`](cases/tender-parser-case.pdf) | подробные версии для отправки работодателю |
| Демо и скриншоты | [`assets/cases/`](assets/cases/) | постеры, короткие видео без звука, панель отбора и Excel |
| Резюме | [`resume.pdf`](resume.pdf) | одна страница, PDF |

## Обо мне

Python-инженер автоматизации. Делаю внутренние инструменты и конвейеры:
видео-пайплайны, парсеры, Telegram-боты, интеграции, self-hosted n8n.
Разворачиваю сервисы в Docker на VPS, настраиваю базу, логи, бэкапы и мониторинг.
Не боюсь чужих API и грязных данных; довожу до состояния, когда этим реально пользуются.

**Стек:** Python, n8n, LLM API, Docker, Linux, Playwright, PostgreSQL/SQLite, REST/webhooks.
**Формат:** удалённо, полный день, UTC+7.
**Оплата:** готов обсуждать USDT / EasyStaff / Solar Staff / иностранное юрлицо.

## Проекты в кейсах

### clipmaker — фабрика вертикальных нарезок

Автоматический конвейер для Twitch-стримов: находит хайлайты по активности чата,
проверяет, что стример в кадре, распознаёт речь, собирает пословные субтитры,
рендерит 1080×1920 при 60 fps и публикует в YouTube Shorts и Instagram Reels.

- 70–90 кандидатов с 6-часового VOD
- 0 ₽ на платные API и облако
- всё локально, на CPU, без GPU
- панель отбора: публикация только после подтверждения

**Стек:** Python, ffmpeg, faster-whisper, YuNet, SQLite, Twitch GraphQL, YouTube/Instagram API.

### tender-parser — мониторинг тендеров

Собирает закупки с 20 площадок, фильтрует по 10 направлениям, проверяет сроки,
обеспечения и аванс, складывает в Excel с листами для работы и ручной проверки.
Если данных нет — не придумывает, а выносит в отдельный лист.

- 20 источников: ЕИС, РосТендер, Сбер А, Росэлторг, РТС + 15 агрегаторов
- фильтры: 3–25 млн ₽, дедлайн 3–7 дней, конкурентные процедуры
- 5 листов Excel + дедупликация через `seen.json`
- human mode на Playwright для сайтов, которые видят только реальный браузер

**Стек:** Python, requests/BeautifulSoup, Playwright, pandas, openpyxl.

## Почему кейсы без кода

В проектах есть токены, клиентские данные и логика, которую не стоит выкладывать
в открытый доступ. Поэтому на сайте только витрина: задача, схема, цифры, скриншоты
и короткие демо. Код — на созвоне или через read-only доступ к приватному репозиторию.

## Структура репозитория

```
.
├── index.html                 главная
├── resume.pdf                 резюме, одна страница
├── styles.css
├── script.js
├── cases/
│   ├── index.html             витрина кейсов
│   ├── clipmaker.html
│   ├── tender-parser.html
│   ├── clipmaker-case.pdf
│   ├── tender-parser-case.pdf
│   ├── case.css
│   └── case.js
└── assets/
    ├── photo.jpg
    ├── photo-alt.jpg
    └── cases/                 постеры, демо, скриншоты
```

Сайт статический: без сборки и фреймворков, открывается как обычный `index.html`.
Страницы закрыты от индексации (`noindex`), чтобы не попадать в поиск.

## Контакты

- **Telegram:** [@Dmitry_progg](https://t.me/Dmitry_progg)
- **Email:** d.garifulin30120@gmail.com
- **GitHub:** [Mikky13](https://github.com/Mikky13)
