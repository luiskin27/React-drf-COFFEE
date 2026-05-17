// src/components/RecipesSection.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes, selectRecipe, startEditRecipe } from '../features/recipe/recipeSlice';
import '../styles/recipes.css';

const RecipesSection = () => {
  const dispatch = useDispatch();
  const { items: recipes, status, error } = useSelector((state) => state.recipes);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchRecipes());
    }
  }, [status, dispatch]);

  const handleEdit = (e, recipe) => {
    e.stopPropagation();
    console.log('Редактируем рецепт:', recipe); // Проверяем в консоли
    dispatch(startEditRecipe(recipe));
  };

  if (status === 'loading') {
    return (
      <div className="recipes-section">
        <div style={{ textAlign: 'center', padding: '50px' }}>Загрузка рецептов... ☕</div>
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="recipes-section">
        <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>
          Ошибка: {JSON.stringify(error)}
        </div>
      </div>
    );
  }

  return (
    <div className="recipes-section">
      <h2>Наши авторские рецепты</h2>
      <div className="recipes-grid">
        {recipes?.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <img 
  src={`${recipe.image}?t=${Date.now()}`} 
  alt={recipe.name} 
  onClick={() => dispatch(selectRecipe(recipe))}
  style={{ cursor: 'pointer' }}
  onError={(e) => {
    // Если картинка не загружается, показываем заглушку
    e.target.src = 'https://via.placeholder.com/400x280?text=No+Image';
  }}
/>
            <div className="content">
              <h3 onClick={() => dispatch(selectRecipe(recipe))} style={{ cursor: 'pointer' }}>
                {recipe.name}
              </h3>
              <button 
                onClick={(e) => handleEdit(e, recipe)}
                style={{
                  marginTop: '10px',
                  padding: '8px 16px',
                  backgroundColor: '#006241',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer'
                }}
              >
                ✏️ Редактировать
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipesSection;