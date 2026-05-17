// src/pages/Home.jsx (с детальным просмотром)
import React from 'react';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import RecipesSection from '../components/RecipesSection';
import AdminPanel from '../components/AdminPanel';
import RecipeDetail from '../components/RecipeDetail';
import '../styles/home.css';

const Home = () => {
  const theme = useSelector(state => state.ui.theme);
  const selectedRecipe = useSelector(state => state.recipes.selectedRecipe);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  // Если выбран рецепт - показываем детали
  if (selectedRecipe) {
    return <RecipeDetail />;
  }

  return (
    <main className="home container">
      <section className="welcome">
        <h2>Добро пожаловать в MatchaLatte</h2>
        <p>Выберите свой идеальный напиток дня</p>
      </section>

      <AdminPanel />
      <RecipesSection />
    </main>
  );
};

export default Home;