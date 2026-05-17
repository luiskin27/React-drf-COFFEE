# recipes/management/commands/import_recipes.py
import json
import os
from django.core.management.base import BaseCommand
from recipes.models import Recipe

class Command(BaseCommand):
    help = 'Import recipes from JSON file'

    def handle(self, *args, **kwargs):
        # ✅ Правильный путь к твоему JSON файлу
        # Предполагается, что recipes.json находится в папке src/data/
        json_path = os.path.join(
            os.path.dirname(__file__), 
            '../../../src/data/recipes.json'
        )
        
        # Или просто полный путь от корня проекта:
        # json_path = 'C:/Users/admin/Desktop/Barista-webcouch/react-redux-site/src/data/recipes.json'
        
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
                        self.stdout.write(self.style.SUCCESS(f'✅ Добавлен: {recipe.name}'))
                    else:
                        self.stdout.write(self.style.WARNING(f'⏩ Уже существует: {recipe.name}'))
                
                self.stdout.write(self.style.SUCCESS(f'\n✨ Импорт завершен! Добавлено рецептов: {len(data["recipes"])}'))
                
        except FileNotFoundError:
            self.stdout.write(self.style.ERROR(f'❌ Файл не найден по пути: {json_path}'))
            self.stdout.write(self.style.ERROR('Укажи правильный путь к recipes.json'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'❌ Ошибка: {str(e)}'))