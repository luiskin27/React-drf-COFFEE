# import_data.py - положи в корень проекта barista_backend
import os
import sys
import django
import json

# Добавляем путь к проекту
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'barista_backend.settings')
django.setup()

from recipes.models import Recipe

# Укажи полный путь к твоему recipes.json
json_path = r'C:\Users\admin\Desktop\Barista-webcouch\react-redux-site\src\data\recipes.json'

try:
    with open(json_path, 'r', encoding='utf-8') as file:
        data = json.load(file)
        
        for recipe_data in data['recipes']:
            recipe, created = Recipe.objects.get_or_create(
                id=recipe_data['id'],
                defaults={
                    'name': recipe_data['name'],
                    'image': recipe_data['image'],
                    'grains': recipe_data['grains'],
                    'milk': recipe_data['milk'],
                    'temperature': recipe_data['temperature'],
                    'ingredients': recipe_data['ingredients'],
                    'steps': recipe_data['steps'],
                }
            )
            if created:
                print(f'✅ Добавлен: {recipe.name}')
            else:
                print(f'⏩ Уже существует: {recipe.name}')
    
    print(f'\n✨ Импорт завершен!')
    
except FileNotFoundError:
    print(f'❌ Файл не найден: {json_path}')
    print(f'Проверь, что файл существует по этому пути')
except Exception as e:
    print(f'❌ Ошибка: {e}')