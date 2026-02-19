# L910-Framework

Минималистичный веб-фреймворк для Node.js (без Express/Koa/Nest). Реализован на встроенных модулях: HTTP, EventEmitter, Streams.

**Вариант: Лаборатория**

## Запуск

```bash
npm i
npm start
```

Сервер по умолчанию слушает порт 3000. Для проверки используйте Postman.

## Сущности данных

### 1. Эксперимент (Experiment)

| Поле         | Тип          | Описание                          |
|--------------|--------------|-----------------------------------|
| id           | string       | UUID                              |
| name         | string       | Название эксперимента             |
| duration     | number       | Длительность (минуты)             |
| isCompleted  | boolean      | Выполнен ли                       |
| equipment    | Array        | Оборудование (массив строк)       |
| datePerformed| Date string  | Дата и время проведения           |

Файл данных: `data/experiments.json`

### 2. Оборудование (Equipment)

| Поле            | Тип         | Описание                           |
|-----------------|-------------|------------------------------------|
| id              | string      | UUID                               |
| name            | string      | Название оборудования              |
| quantity        | number      | Количество единиц                  |
| isAvailable     | boolean     | Доступно ли                        |
| labRooms        | Array       | Лабораторные комнаты (массив строк)|
| lastCalibration | Date string | Дата последней поверки             |

Файл данных: `data/equipment.json`

## Роутинг

### Эксперименты (Experiments)

| Метод  | Путь               | Описание                                    |
|--------|--------------------|---------------------------------------------|
| GET    | /experiments       | Список всех экспериментов                   |
| GET    | /experiments/:id   | Эксперимент по id                           |
| POST   | /experiments       | Создать эксперимент (body или рандом)       |
| PUT    | /experiments/:id   | Полная замена эксперимента (body или рандом)|
| PATCH  | /experiments/:id   | Частичное обновление (требуется body)       |
| DELETE | /experiments/:id   | Удалить эксперимент                         |

### Оборудование (Equipment)

| Метод  | Путь             | Описание                                    |
|--------|------------------|---------------------------------------------|
| GET    | /equipment       | Список всего оборудования                   |
| GET    | /equipment/:id   | Оборудование по id                          |
| POST   | /equipment       | Создать запись (body или рандом)            |
| PUT    | /equipment/:id   | Полная замена (body или рандом)             |
| PATCH  | /equipment/:id   | Частичное обновление (требуется body)       |
| DELETE | /equipment/:id   | Удалить оборудование                        |

## Примеры запросов (Postman)

### POST /experiments с body
```
Body (raw JSON):
{
  "name": "Синтез эфира",
  "duration": 60,
  "isCompleted": false,
  "equipment": ["колба", "нагреватель", "термометр"],
  "datePerformed": "20/02/2024, 14:00:00"
}
```

### POST /experiments без body
Запрос без body создаст эксперимент с случайными данными (рандомайзер).

### PATCH /experiments/:id
```
Body (raw JSON) — только изменяемые поля:
{
  "duration": 90,
  "isCompleted": true
}
```

### POST /equipment с body
```
Body (raw JSON):
{
  "name": "Микроскоп",
  "quantity": 5,
  "isAvailable": true,
  "labRooms": ["Лаб-101", "Лаб-205"],
  "lastCalibration": "15/01/2024"
}
```

## Структура проекта

```
├── lib/
│   ├── app.js        # Основной класс приложения
│   ├── router.js     # Маршрутизатор
│   ├── request.js    # req (body, params, query)
│   ├── response.js   # res (send, json, status)
│   ├── bodyParser.js # Аналог body-parser (JSON)
│   ├── dataStore.js  # Чтение/запись JSON-файлов
│   └── randomData.js # Генератор случайных данных
├── data/
│   ├── experiments.json
│   └── equipment.json
├── index.js
├── package.json
└── README.md
```

## Особенности фреймворка

- **Сервер**: `http.createServer`, порт передаётся в `app.listen(PORT, handler)`
- **Роутер**: сопоставление path + method с обработчиками, поддержка `:id` и т.п.
- **Middleware**: цепочка через `app.use()`, вызов `next()` для продолжения
- **req**: `body`, `params`, `query`
- **res**: `send()`, `json()`, `status()`
- **Обработка ошибок**: `app.onError(handler)`, 404 для неизвестных путей, 500 при исключениях
