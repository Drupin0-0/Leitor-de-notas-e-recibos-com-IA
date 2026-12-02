from django.conf import settings
from django.db import models


class Nota(models.Model):
    class Status(models.TextChoices):
        PROCESSADA = "processada", "Processada"
        REVISAR = "revisar", "Revisar"
        APROVADA = "aprovada", "Aprovada"
        ERRO = "erro", "Erro"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notas",
    )
    fornecedor = models.CharField(max_length=200, blank=True)
    data_emissao = models.DateField(null=True, blank=True)
    total = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PROCESSADA
    )
    confianca = models.FloatField(null=True, blank=True)
    motivo_revisao = models.CharField(max_length=300, blank=True)
    json_bruto = models.JSONField(null=True, blank=True)
    criada_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-criada_em"]

    def __str__(self):
        return f"{self.fornecedor or 'Sem fornecedor'} - {self.total}"


class ItemNota(models.Model):
    nota = models.ForeignKey(Nota, on_delete=models.CASCADE, related_name="itens")
    descricao = models.CharField(max_length=300)
    quantidade = models.DecimalField(max_digits=10, decimal_places=3, default=1)
    valor_unitario = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    valor_total = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)

    def __str__(self):
        return self.descricao
