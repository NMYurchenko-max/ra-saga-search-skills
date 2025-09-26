/**
 * Типы действий (action types) для Redux в приложении поиска навыков.
 * Используются для идентификации действий в reducers и sagas.
 */

/** Действие изменения поля поиска */
export const CHANGE_SEARCH_FIELD = "CHANGE_SEARCH_FIELD";

/** Действие начала запроса поиска навыков */
export const SEARCH_SKILLS_REQUEST = "SEARCH_SKILLS_REQUEST";

/** Действие при ошибке поиска навыков */
export const SEARCH_SKILLS_FAILURE = "SEARCH_SKILLS_FAILURE";

/** Действие при успешном завершении поиска навыков */
export const SEARCH_SKILLS_SUCCESS = "SEARCH_SKILLS_SUCCESS";
