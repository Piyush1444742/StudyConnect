from django.db import models

# ✅ DEFINE FIRST
class College(models.Model):
    name = models.CharField(max_length=200, unique=True)

    def __str__(self):
        return self.name


# ✅ THEN USE IT
class Student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    username = models.CharField(max_length=50, unique=True)
    password = models.CharField(max_length=100)

    college = models.ForeignKey(College, on_delete=models.CASCADE)

    branch = models.CharField(max_length=100)
    year = models.CharField(max_length=20)

    skills = models.TextField()
    bio = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.username
    
class Post(models.Model):
    user = models.ForeignKey(Student, on_delete=models.CASCADE)
    content = models.TextField()
    image = models.ImageField(upload_to='posts/', null=True, blank=True)  # 🔥 NEW
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.content[:20]