import { takeLatest, put, spawn, retry } from "redux-saga/effects";
import { searchSkillsRequest, searchSkillsSuccess, searchSkillsFailure, changeSearchField } from "../actions/actionCreators";
import { searchSkills } from "../api";
import type { PayloadAction } from "@reduxjs/toolkit";

/**
 * Saga для обработки изменения поля поиска.
 * Если поисковая строка не пустая, диспатчит действие начала поиска.
 *
 * @param action - действие changeSearchField с payload строки поиска
 */
function* handleChangeSearchSaga(action: PayloadAction<string>): Generator {
  const search = action.payload;
  if (search.trim() === "") {
    return;
  }
  yield put(searchSkillsRequest(search));
}

/**
 * Saga для обработки запроса поиска навыков.
 * Выполняет API вызов с retry (3 попытки, задержка 1 сек).
 * При успехе диспатчит success с данными, при ошибке - failure с сообщением.
 *
 * @param action - действие searchSkillsRequest с payload строки поиска
 */
function* handleSearchSkillsSaga(action: PayloadAction<string>): Generator {
  try {
    const retryCount = 3;
    const retryDelay = 1 * 1000;
    const data = yield retry(
      retryCount,
      retryDelay,
      searchSkills,
      action.payload
    );

    yield put(searchSkillsSuccess(data));
  } catch (error) {
    const e = error as Error;
    yield put(searchSkillsFailure(e.message));
  }
}

/**
 * Watcher saga для изменения поля поиска.
 * Слушает действия changeSearchField и запускает handleChangeSearchSaga.
 */
function* watchChangeSearchSaga(): Generator {
  yield takeLatest(changeSearchField, handleChangeSearchSaga);
}

/**
 * Watcher saga для запросов поиска навыков.
 * Слушает действия searchSkillsRequest и запускает handleSearchSkillsSaga.
 */
function* watchSearchSkillsSaga(): Generator {
  yield takeLatest(searchSkillsRequest, handleSearchSkillsSaga);
}

/**
 * Корневая saga приложения.
 * Запускает все watcher sagas параллельно.
 */
export default function* saga(): Generator {
  yield spawn(watchChangeSearchSaga);
  yield spawn(watchSearchSkillsSaga);
}
