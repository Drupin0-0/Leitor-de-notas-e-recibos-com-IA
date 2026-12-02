from django import forms


class LoginForm(forms.Form):
    username = forms.CharField(label='Username', max_length=100)
    password = forms.CharField(label='Password', widget=forms.PasswordInput)

class RegisterForm(forms.Form):

    username = forms.CharField(label='Username', max_length=100)
    email = forms.EmailField(label='Email')
    password = forms.CharField(label='Password', widget=forms.PasswordInput)
    confirm_password = forms.CharField(label='Confirm Password', widget=forms.PasswordInput)

class UploadNotaForm(forms.Form):
    arquivo = forms.FileField(label='Selecione o arquivo da nota')

class ScanerForm(forms.Form):
    arquivo = forms.FileField(label='Selecione o arquivo da nota')