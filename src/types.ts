/**
 * Интерфейс для объекта навыка (skill).
 * Используется в API ответах и состоянии Redux.
 */
export interface Skill {
  id: number;
  name: string;
}

/**
 * Интерфейс для состояния навыков в Redux store.
 * Содержит список навыков, флаги загрузки/ошибки и строку поиска.
 */
export interface SkillsState {
  items: Skill[];
  loading: boolean;
  error: string | null;
  search: string;
}

/**
 * Интерфейс действия изменения поля поиска.
 */
export interface ChangeSearchFieldAction {
  type: 'CHANGE_SEARCH_FIELD';
  payload: { search: string };
}

/**
 * Интерфейс действия начала запроса поиска навыков.
 */
export interface SearchSkillsRequestAction {
  type: 'SEARCH_SKILLS_REQUEST';
  payload: { search: string };
}

/**
 * Интерфейс действия успешного поиска навыков.
 */
export interface SearchSkillsSuccessAction {
  type: 'SEARCH_SKILLS_SUCCESS';
  payload: { items: Skill[] };
}

/**
 * Интерфейс действия ошибки поиска навыков.
 */
export interface SearchSkillsFailureAction {
  type: 'SEARCH_SKILLS_FAILURE';
  payload: { error: string };
}

/**
 * Union тип всех действий, связанных с поиском навыков.
 * Используется для типизации в reducers и sagas.
 */
export type SkillsAction =
  | ChangeSearchFieldAction
  | SearchSkillsRequestAction
  | SearchSkillsSuccessAction
  | SearchSkillsFailureAction;
