# Redux Saga Example Project

## Описание
Учебный проект, созданный для демонстрации работы **Redux Saga**.  
Приложение реализует простой поиск по списку навыков через тестовый backend API.  

---

## Структура проекта

```

project/
├── server/              # тестовый сервер на Koa
│   ├── server.js         # API поиска
│   └── package.json
├── src/
│   ├── actions/      # action creators (классический Redux)
│   ├── reducers/     # reducers
│   ├── sagas/        # sagas (watchers / workers)
│   ├── features/     # Redux Toolkit slice (альтернативный вариант)
│   ├── components/   # React-компоненты
│   └── store.js      # конфигурация Redux store
└── package.json

````

---

## Установка и запуск

### 1. Backend (сервер API)
```bash
cd backend
npm install
npm start
````

Сервер поднимется на [http://localhost:7080](http://localhost:7080).
Эндпоинт: `/api/search?q=React`.

---

### 2. Frontend (React-приложение)

```bash
cd frontend
npm install
npm start
```

Приложение откроется на [http://localhost:5173](http://localhost:5173).

---

## Функционал

* Ввод строки поиска в поле ввода.
* Debounce (задержка 300 мс перед запросом).
* HTTP-запрос на сервер.
* Игнорирование устаревших запросов (`takeLatest`).
* Повтор при ошибках (`retry`).
* Обработка ошибок и отображение пользователю.

---

## Учебные материалы

* Подробный конспект с кодом: [Конспект.md](../Конспект.md)
* [Документация Redux-Saga](https://redux-saga.js.org/)
* [Документация Redux Toolkit](https://redux-toolkit.js.org/)

---

