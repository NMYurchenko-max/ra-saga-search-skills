import { createSlice } from "@reduxjs/toolkit";
import {
  searchSkillsFailure,
  searchSkillsRequest,
  searchSkillsSuccess,
  changeSearchField,
} from "../actions/actionCreators";
import type { SkillsState } from "../types";

/**
 * Начальное состояние для slice навыков.
 * Содержит список навыков, флаги загрузки/ошибки и строку поиска.
 */
const initialState: SkillsState = { items: [], loading: false, error: null, search: "" };

/**
 * Slice для управления состоянием поиска навыков.
 * Использует createSlice из @reduxjs/toolkit для упрощения создания reducer.
 * Обрабатывает действия: searchSkillsRequest, searchSkillsFailure, searchSkillsSuccess, changeSearchField.
 */
const skillsSlice = createSlice({
  name: "skills",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSkillsRequest, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchSkillsFailure, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(searchSkillsSuccess, (state, action) => {
        state.items = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(changeSearchField, (state, action) => {
        state.search = action.payload;
      });
  },
});

/**
 * Reducer для slice навыков.
 * Экспортируется по умолчанию для использования в store.
 */
export default skillsSlice.reducer;
