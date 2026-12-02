from django.contrib import messages
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from django.utils import timezone

import traceback

from .forms import LoginForm, RegisterForm, UploadNotaForm
from .models import Nota
from .services import processar_nota

User = get_user_model()
LIMITE_DIARIO = 10


def main_view(request):
    if request.user.is_authenticated:
        return redirect("home")

    return render(request, "main.html")


def login_view(request):
    if request.user.is_authenticated:
        return redirect("home")

    if request.method == "POST":
        form = LoginForm(request.POST)
        if form.is_valid():
            user = authenticate(
                request,
                username=form.cleaned_data["username"],
                password=form.cleaned_data["password"],
            )
            if user is not None:
                login(request, user)
                return redirect("home")
            form.add_error(None, "Usuário ou senha inválidos.")
    else:
        form = LoginForm()

    return render(request, "registration/login.html", {"form": form})


def register_view(request):
    if request.user.is_authenticated:
        return redirect("home")

    if request.method == "POST":
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = User.objects.create_user(
                username=form.cleaned_data["username"],
                email=form.cleaned_data["email"],
                password=form.cleaned_data["password"],
            )
            login(request, user)
            return redirect("home")
    else:
        form = RegisterForm()

    return render(request, "registration/register.html", {"form": form})


@login_required
def home_view(request):
    notas = Nota.objects.filter(user=request.user)

    if request.method == "POST":
        form = UploadNotaForm(request.POST, request.FILES)
        if form.is_valid():
            enviadas_hoje = notas.filter(criada_em__date=timezone.localdate()).count()

            if enviadas_hoje >= LIMITE_DIARIO:
                messages.error(request, "Você atingiu o limite de notas de hoje.")
            else:
                try:
                    processar_nota(request.user, form.cleaned_data["arquivo"])
                    messages.success(request, "Nota processada!")
                except Exception as e:
                    traceback.print_exc()
                    messages.error(request, f"Erro: {e}")
            return redirect("home")
    else:
        form = UploadNotaForm()

    return render(
        request,
        "registration/logged/home.html",
        {"form": form, "notas": notas},
    )


@login_required
def nota_detail_view(request, nota_id):
    nota = get_object_or_404(
        Nota.objects.prefetch_related("itens"),
        pk=nota_id,
        user=request.user,
    )
    return render(request, "notas/nota_detail.html", {"nota": nota})

def logout_view(request):
    logout(request)
    return redirect("login")

def scaner_view(request):
    return render(request, "registration/logged/scanner.html")