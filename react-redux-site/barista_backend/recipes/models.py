# recipes/models.py
from django.db import models

class Recipe(models.Model):
    name = models.CharField(max_length=200)
    image = models.URLField(max_length=500)
    grains = models.TextField()
    milk = models.TextField()
    temperature = models.TextField()
    ingredients = models.JSONField(default=list)
    steps = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

# Выполни:
# python manage.py makemigrations
# python manage.py migrate