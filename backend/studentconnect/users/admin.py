from django.contrib import admin
from .models import Student, College, Post

admin.site.register(Student)
admin.site.register(College)
admin.site.register(Post)   # 🔥 THIS LINE IS MISSING