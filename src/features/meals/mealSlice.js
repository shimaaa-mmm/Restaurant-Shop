import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as api from '../../api/mealApi'

const initialState = {
  items: [],
  categories: [],
  status: 'idle',
  error: null
}

export const fetchMeals = createAsyncThunk('meals/fetchMeals', async (q = '') => {
  return await api.searchMeals(q)
})

export const fetchCategories = createAsyncThunk('meals/fetchCategories', async () => {
  return await api.getCategories()
})

export const filterCategory = createAsyncThunk('meals/filterCategory', async (cat) => {
  return await api.filterByCategory(cat)
})

const mealSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchMeals.pending, state => { state.status = 'loading' })
      .addCase(fetchMeals.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchMeals.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload })
      .addCase(filterCategory.fulfilled, (state, action) => { state.items = action.payload })
  }
})

export default mealSlice.reducer
