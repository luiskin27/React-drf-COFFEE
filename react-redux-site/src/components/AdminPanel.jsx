// src/components/AdminPanel.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRecipeToBackend, updateRecipeOnBackend, deleteRecipeFromBackend, cancelEdit, fetchRecipes } from '../features/recipe/recipeSlice';
import '../styles/admin.css';

const AdminPanel = () => {
  const dispatch = useDispatch();
  const editingRecipe = useSelector((state) => state.recipes.editingRecipe);
  
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    grains: '',
    milk: '',
    temperature: '',
    ingredients: '',
    steps: ''
  });

  useEffect(() => {
    if (editingRecipe) {
      setFormData({
        name: editingRecipe.name || '',
        image: editingRecipe.image || '',
        grains: editingRecipe.grains || '',
        milk: editingRecipe.milk || '',
        temperature: editingRecipe.temperature || '',
        ingredients: Array.isArray(editingRecipe.ingredients) 
          ? editingRecipe.ingredients.join('\n') 
          : '',
        steps: Array.isArray(editingRecipe.steps) 
          ? editingRecipe.steps.join('\n') 
          : ''
      });
    }
  }, [editingRecipe]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  console.log('=== НАЧАЛО ДОБАВЛЕНИЯ ===');
  console.log('Форма отправлена');
  console.log('Режим editingRecipe:', editingRecipe);
  console.log('Данные формы:', formData);
  
  const recipeData = {
    name: formData.name,
    image: formData.image,
    grains: formData.grains,
    milk: formData.milk,
    temperature: formData.temperature,
    ingredients: formData.ingredients.split('\n').filter(item => item.trim()),
    steps: formData.steps.split('\n').filter(item => item.trim())
  };
  
  console.log('Данные для отправки:', recipeData);
  
  // В handleSubmit - при добавлении НЕ должно быть id
if (editingRecipe) {
  // Обновление - есть id
  await dispatch(updateRecipeOnBackend({ ...recipeData, id: editingRecipe.id })).unwrap();
} else {
  // Добавление - НЕТ id
  await dispatch(addRecipeToBackend(recipeData)).unwrap();
}if (editingRecipe) {
    console.log('Режим ОБНОВЛЕНИЯ');
    const result = await dispatch(updateRecipeOnBackend({ 
      ...recipeData, 
      id: editingRecipe.id 
    }));
    console.log('Результат обновления:', result);
    if (result.payload) {
      alert('Рецепт обновлен!');
    } else {
      alert('Ошибка обновления!');
    }
  } else {
    console.log('Режим ДОБАВЛЕНИЯ');
    const result = await dispatch(addRecipeToBackend(recipeData));
    console.log('Результат добавления:', result);
    
    if (result.payload) {
      alert('Рецепт добавлен!');
      // Очищаем форму
      setFormData({
        name: '',
        image: '',
        grains: '',
        milk: '',
        temperature: '',
        ingredients: '',
        steps: ''
      });
    } else {
      alert('Ошибка добавления! Смотри консоль');
      console.error('Ошибка:', result.error);
    }
  }
  
  // Перезагружаем список рецептов
  console.log('Перезагружаю список рецептов');
  dispatch(fetchRecipes());
  dispatch(cancelEdit());
};

  const handleCancel = () => {
    dispatch(cancelEdit());
  };

  const handleDelete = async () => {
    if (editingRecipe && window.confirm('Удалить рецепт?')) {
      await dispatch(deleteRecipeFromBackend(editingRecipe.id));
      alert('Рецепт удален!');
      dispatch(fetchRecipes());
      dispatch(cancelEdit());
    }
  };

  return (
    <div className="admin">
      <h2>{editingRecipe ? 'Редактировать рецепт' : 'Добавить новый рецепт'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Название напитка</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>URL изображения</label>
          <input 
            type="url" 
            name="image" 
            value={formData.image} 
            onChange={handleChange} 
            required 
          />
          <small style={{ color: '#666' }}>Пример: https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400</small>
        </div>

        <div className="form-group">
          <label>Зерно / Матча</label>
          <textarea 
            name="grains" 
            value={formData.grains} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Молоко</label>
          <textarea 
            name="milk" 
            value={formData.milk} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Температура</label>
          <textarea 
            name="temperature" 
            value={formData.temperature} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Ингредиенты (каждый с новой строки)</label>
          <textarea 
            name="ingredients" 
            value={formData.ingredients}
            onChange={handleChange} 
            required 
            rows="5"
          />
        </div>

        <div className="form-group">
          <label>Шаги приготовления (каждый с новой строки)</label>
          <textarea 
            name="steps" 
            value={formData.steps}
            onChange={handleChange} 
            required 
            rows="5"
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button type="submit">{editingRecipe ? 'Обновить' : 'Добавить'}</button>
          {editingRecipe && (
            <>
              <button type="button" onClick={handleCancel} style={{ backgroundColor: '#6c757d' }}>
                Отмена
              </button>
              <button type="button" onClick={handleDelete} style={{ backgroundColor: '#dc3545' }}>
                Удалить
              </button>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

export default AdminPanel;