from django.urls import path
from .views import register_user, login_user, create_post, get_posts

urlpatterns = [
    path('register/', register_user),
    path('login/', login_user),
    path('create-post/', create_post),
    path('get-posts/', get_posts),
]