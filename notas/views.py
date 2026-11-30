from django.shortcuts import render
from .forms import LoginForm

def login_view(request):
    if request.method == "POST":
        form = LoginForm(request.POST)
    else:
        form = LoginForm()

    return render(request, "registration/login.html", {"form": form})