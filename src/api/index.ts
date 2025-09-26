import type { Skill } from '../types';

/**
 * Функция для поиска навыков через API.
 * Выполняет GET запрос к /api/search с параметром q (строка поиска).
 * В продакшене использует Render API, в dev - localhost:7070.
 *
 * @param search - строка поиска навыков
 * @returns Promise с массивом найденных навыков
 * @throws Error если запрос не удался (response.ok === false)
 */
export const searchSkills = async (search: string): Promise<Skill[]> => {
  const apiUrl = import.meta.env.PROD
    ? 'https://ra-saga-search-skills-backend.onrender.com'
    : 'http://localhost:7070';
  const params = new URLSearchParams({ q: search });

  const response = await fetch(`${apiUrl}/api/search?${params}`);
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
};
