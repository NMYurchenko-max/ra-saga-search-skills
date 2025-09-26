import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import skillsReducer from "../reducers/skills";
import saga from "../sagas/index";
import type { SkillsState } from "../types";

/**
 * Middleware для Redux Saga.
 * Создается отдельно для запуска корневой saga.
 */
const sagaMiddleware = createSagaMiddleware();

/**
 * Конфигурация Redux store с использованием @reduxjs/toolkit.
 * Включает reducer для навыков, saga middleware (thunk отключен), devTools в dev режиме.
 */
const store = configureStore({
  reducer: {
    skills: skillsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }).concat(sagaMiddleware),
  devTools: import.meta.env.DEV,
});

/**
 * Запуск корневой saga в middleware.
 */
sagaMiddleware.run(saga);

/**
 * Тип корневого состояния Redux store.
 * Содержит состояние навыков.
 */
export type RootState = {
  skills: SkillsState;
};

/**
 * Тип диспатча Redux store.
 * Используется для типизации dispatch в компонентах.
 */
export type AppDispatch = typeof store.dispatch;

/**
 * Экспорт store по умолчанию для использования в Provider.
 */
export default store;
