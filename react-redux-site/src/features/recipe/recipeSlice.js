// src/features/recipe/recipeSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Загрузка рецептов
export const fetchRecipes = createAsyncThunk(
  'recipes/fetchRecipes',
  async () => {
    const response = await api.get('/recipes/');
    return response.data;
  }
);

// Добавление рецепта
// В addRecipeToBackend, перед отправкой
export const addRecipeToBackend = createAsyncThunk(
  'recipes/addRecipeToBackend',
  async (newRecipe, { rejectWithValue }) => {
    console.log('📤 Отправляю на сервер:', JSON.stringify(newRecipe, null, 2));
    try {
      const response = await api.post('/recipes/', newRecipe);
      console.log('✅ Сервер ответил:', response.data);
      return response.data;
    } catch (error) {
      console.log('❌ Ошибка сервера:', error.response?.data);
      console.log('❌ Статус:', error.response?.status);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Обновление рецепта
export const updateRecipeOnBackend = createAsyncThunk(
  'recipes/updateRecipeOnBackend',
  async (updatedRecipe) => {
    const response = await api.put(`/recipes/${updatedRecipe.id}/`, updatedRecipe);
    return response.data;
  }
);

// Удаление рецепта
export const deleteRecipeFromBackend = createAsyncThunk(
  'recipes/deleteRecipeFromBackend',
  async (recipeId) => {
    await api.delete(`/recipes/${recipeId}/`);
    return recipeId;
  }
);

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    selectedRecipe: null,
    editingRecipe: null
  },
  reducers: {
    selectRecipe: (state, action) => {
      state.selectedRecipe = action.payload;
    },
    clearSelected: (state) => {
      state.selectedRecipe = null;
    },
    startEditRecipe: (state, action) => {
      state.editingRecipe = action.payload;
    },
    cancelEdit: (state) => {
      state.editingRecipe = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addRecipeToBackend.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateRecipeOnBackend.fulfilled, (state, action) => {
        const index = state.items.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.editingRecipe = null;
      })
      .addCase(deleteRecipeFromBackend.fulfilled, (state, action) => {
        state.items = state.items.filter(r => r.id !== action.payload);
      });
  }
});

export const { selectRecipe, clearSelected, startEditRecipe, cancelEdit } = recipeSlice.actions;
export default recipeSlice.reducer;