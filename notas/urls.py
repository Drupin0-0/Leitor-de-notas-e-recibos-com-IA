# urls.py (do seu app ou do projeto principal)
from django.urls import path
from django.contrib.auth import views as auth_views

from django.urls import path
from . import views

urlpatterns = [
    path("login/", views.login_view, name="login"),
    path("register/", views.register_view, name="register"),
]