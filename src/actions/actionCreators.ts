import { createAction } from "@reduxjs/toolkit";
import type { Skill } from '../types';

/**
 * Создание действий (action creators) для Redux в приложении поиска навыков.
 * Использует createAction из @reduxjs/toolkit для типизированных действий.
 */

/**
 * Действие начала запроса поиска навыков.
 * @param payload - строка поиска
 */
export const searchSkillsRequest = createAction<string>('SEARCH_SKILLS_REQUEST');

/**
 * Действие успешного завершения поиска навыков.
 * @param payload - массив найденных навыков
 */
export const searchSkillsSuccess = createAction<Skill[]>('SEARCH_SKILLS_SUCCESS');

/**
 * Действие при ошибке поиска навыков.
 * @param payload - сообщение об ошибке
 */
export const searchSkillsFailure = createAction<string>('SEARCH_SKILLS_FAILURE');

/**
 * Действие изменения поля поиска.
 * @param payload - новое значение поля поиска
 */
export const changeSearchField = createAction<string>('CHANGE_SEARCH_FIELD');
