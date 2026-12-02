from django.urls import path
from django.contrib.auth import views as auth_views

from django.urls import path
from . import views

urlpatterns = [
    path("", views.main_view, name="main"),
    path("login/", views.login_view, name="login"),
    path("register/", views.register_view, name="register"),
    path("home/", views.home_view, name="home"),
    path("notas/<int:nota_id>/", views.nota_detail_view, name="nota_detail"),
    path("logout/", views.logout_view, name="logout_view"),
]
