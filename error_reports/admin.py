from django.contrib import admin
from .models import ErrorReport


@admin.register(ErrorReport)
class ErrorReportAdmin(admin.ModelAdmin):
    list_display = ['titulo', 'tipo_error', 'metodo_http', 'fecha_reporte', 'activo']
    list_filter = ['tipo_error', 'activo', 'fecha_reporte']
    search_fields = ['titulo', 'descripcion', 'url']
