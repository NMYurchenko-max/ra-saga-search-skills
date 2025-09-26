import type { ChangeEvent } from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeSearchField, searchSkillsRequest } from "../actions/actionCreators";
import type { RootState, AppDispatch } from "../store";

/**
 * Компонент Skills - основной UI для поиска навыков.
 * Отображает поле ввода, состояния загрузки/ошибки и список результатов.
 * Использует Redux для управления состоянием (search, loading, error, items).
 *
 * @component
 * @returns {React.ReactElement} React элемент компонента Skills
 */
export default function Skills() {
  const { items, loading, error, search } = useSelector(
    (state: RootState) => state.skills
  );
  const dispatch = useDispatch<AppDispatch>();

  /**
   * Обработчик изменения текста в поле поиска.
   * Диспатчит action changeSearchField с новым значением.
   *
   * @param {ChangeEvent<HTMLInputElement>} evt - Событие изменения input
   */
  const handleSearch = (evt: ChangeEvent<HTMLInputElement>) => {
    const { value } = evt.target;
    dispatch(changeSearchField(value));
  };

  /**
   * Обработчик повторного поиска при ошибке.
   * Диспатчит action searchSkillsRequest с текущим значением поиска.
   */
  const handleRetry = () => {
    dispatch(searchSkillsRequest(search));
  };

  const hasQuery = search.trim() !== "";

  return (
    <main>
      <div>
        <input type="search" value={search} onChange={handleSearch} placeholder="Search skills" />
      </div>
      {!hasQuery && <div className="empty-message">Введите что-нибудь для поиска...</div>}
      {hasQuery && (
        <>
          {loading && <div className="loading">Идет поиск навыков (задержка 1-5 сек)...</div>}
          {error && (
            <div className="error">
              <p>Произошла ошибка при поиске: {error}</p>
              <button onClick={handleRetry}>Повторить поиск</button>
            </div>
          )}
          {!loading && !error && (
            <>
              {items.length === 0 && <div className="no-results">Навыки не найдены</div>}
              {items.length > 0 && (
                <ul>
                  {items.map((o) => (
                    <li key={o.id}>{o.name}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </>
      )}
    </main>
  );
}
