from django.shortcuts import render
from .forms import LoginForm, RegisterForm

def login_view(request):
    if request.method == "POST":
        form = LoginForm(request.POST)
    else:
        form = LoginForm()

    return render(request, "registration/login.html", {"form": form})
def register_view(request):
    if request.method == "POST":
        form = RegisterForm(request.POST)
    else:
        form = RegisterForm()

    return render(request, "registration/register.html", {"form": form})