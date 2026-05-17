// src/components/RecipeDetail.jsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearSelected } from '../features/recipe/recipeSlice';
import '../styles/recipes.css';

const RecipeDetail = () => {
  const dispatch = useDispatch();
  const recipe = useSelector((state) => state.recipes.selectedRecipe);

  if (!recipe) {
    return <div>Рецепт не найден</div>;
  }

  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={() => dispatch(clearSelected())}>
        ← Назад к рецептам
      </button>
      
      <img src={recipe.image} alt={recipe.name} />
      
      <h2>{recipe.name}</h2>
      
      <div className="info">
        <p><strong>☕ Зерно / Матча:</strong> {recipe.grains}</p>
        <p><strong>🥛 Молоко:</strong> {recipe.milk}</p>
        <p><strong>🌡️ Температура:</strong> {recipe.temperature}</p>
        
        <h3>📝 Ингредиенты:</h3>
        <ul>
          {recipe.ingredients?.map((ing, index) => (
            <li key={index}>{ing}</li>
          ))}
        </ul>
        
        <h3>👨‍🍳 Приготовление:</h3>
        <ol>
          {recipe.steps?.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeDetail;