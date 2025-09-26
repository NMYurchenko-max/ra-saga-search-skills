# RA-Saga-Search-Skills: Поиск навыков с Redux Saga

![CI](https://github.com/NMYurchenko-max/ra-saga-search-skills/actions/workflows/web.yml/badge.svg)

[🚀 deployment application](https://nmyurchenko-max.github.io/ra-saga-search-skills/)

## Описание проекта

Это React-приложение для поиска навыков (skills) через тестовый backend API. Реализовано с использованием Redux Saga для асинхронной обработки запросов, TypeScript для типизации и Vite для сборки. Приложение демонстрирует:

- Поиск по списку навыков (React, Redux, Redux Thunk, RxJS, Redux Observable, Redux Saga) с фильтрацией по началу строки (startsWith).
- Условный рендеринг: при пустом поле ввода показывается сообщение "Введите что-нибудь для поиска...", список не отображается.
- Асинхронная обработка: debounce (300ms) на ввод, retry (3 раза с задержкой 1s) на ошибки API (симуляция 25% 500 ошибок).
- Поддержка локального (localhost:7070) и удаленного (Render) backend.
- Центрированный UI с стилями (flexbox, тени, фокус на input).

Backend симулирует задержки (1-5s) и ошибки для демонстрации Saga.

## 📁 Структура проекта
```
ra-saga-search-skills/
├── .appveyor.yml
├── .editorconfig
├── .gitignore
├── .prettierignore
├── .prettierrc
├── eslint.config.js
├── index.html
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── .github/
├── public/
└── src/
    ├── App.css
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── actions/
    │   ├── actionCreators.ts
    │   └── actionTypes.ts
    ├── api/
    │   └── index.ts
    ├── components/
    │   └── Skills.tsx
    ├── reducers/
    │   └── skills.ts
    ├── sagas/
    │   └── index.ts
    └── store/
        └── index.ts
```
## Установка и запуск

### Клонирование и установка
1. Клонируйте репозиторий:
   ```
   git clone https://github.com/NMYurchenko-max/ra-saga-search-skills.git
   cd ra-saga-search-skills
   ```

2. Установите зависимости:
   ```
   yarn install
   ```

###  backend 
Приложение реализует простой поиск по списку навыков через тестовый backend API: 
сервер API поиска доступен по адресу [http://localhost:7070](http://localhost:7070).

Опубликован для работы с GitHub Actions:

Service ID: srv-d3apiqqli9vc73dtgl50
render link: https://ra-saga-search-skills-backend.onrender.com

### Запуск frontend
1. Запустите dev-сервер:
   ```
   yarn dev
   ```
   Откройте http://localhost:5173/ra-saga-search-skills/.

2. Проверка:
   ```
   yarn lint  # ESLint (0 warnings)
   yarn typecheck  # TypeScript (0 ошибок)
   ```

### Сборка и деплой
1. Сборка для production:
   ```
   yarn build
   ```
   (Выход: dist/, base '/ra-saga-search-skills/' для GitHub Pages).

2. Деплой на GitHub Pages:
   ```
   yarn deploy
   ```
   (Использует gh-pages, Actions настроено).

## Использование / тестирование

1. Откройте приложение (localhost:5173/ra-saga-search-skillsx/).
2. Введите запрос в поле поиска (например, "Re").
3. Debounce 300ms → "searching..." (задержка 1-5s) → список навыков (React, Redux).
4. Пустой ввод/пробелы → "Введите что-нибудь для поиска..." (без списка).
5. Ошибки API → retry 3x → "Error occured".

**API**
- GET /api/search?q=Re → JSON [{id:1, name:"React"}, {id:2, name:"Redux"}].
- Локальный: localhost:7070 (proxy в dev).
- Prod: https://ra-saga-search-skills-backend.onrender.com (env.PROD).

Тестирование API для production (curl):
```bash
//успешный поиск
curl "https://ra-saga-search-skills-backend.onrender.com/api/search?q=Re" -H "Accept: application/json"
[{"id":1,"name":"React"},{"id":2,"name":"Redux"},{"id":3,"name":"Redux Thunk"},{"id":5,"name":"Redux Observable"},{"id":6,"name":"Redux Saga"}]
//Ошибка (повторите несколько раз для триггера 500):
curl "https://ra-saga-search-skills-backend.onrender.com/api/search?q=React" -H "Accept: application/json" -v
* Request completely sent off
< HTTP/1.1 500 Internal Server Error
< Date: Fri, 26 Sep 2025 15:19:52 GMT
< Content-Type: application/json
< Transfer-Encoding: chunked
< Connection: keep-alive
< access-control-allow-origin: *
< rndr-id: accee1c9-2228-4bfe
< vary: Accept-Encoding
< x-powered-by: Express
< x-render-origin-server: Render
< cf-cache-status: DYNAMIC
< Server: cloudflare
< CF-RAY: 9853bdfb6a4fe924-DME
<
* Connection #0 to host ra-saga-search-skills-backend.onrender.com left in
* Re-using existing https: connection with host ra-saga-search-skills-back
//Пустой query
curl "https://ra-saga-search-skills-backend.onrender.com/api/search?q=" -H "Accept: application/json"
[{"id":1,"name":"React"},{"id":2,"name":"Redux"},{"id":3,"name":"Redux Thunk"},{"id":4,"name":"RxJS"},{"id":5,"name":"Redux Observable"},{"id":6,"name":"Redux Saga"}]

```

## 📚 Дополнительная информация

- [Netologe.Task](https://github.com/netology-code/ra16-homeworks/blob/ra-51/saga/search/README.md)
- [Документация React](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Redux Saga](https://redux-saga.js.org/)
- [React Router](https://reactrouter.com/)

## Author

ISC License. См. LICENSE.

© 2025 N.Yurchenko  
[GitHub](https://github.com/NMYurchenko-max)  
[ISC License](LICENSE)
