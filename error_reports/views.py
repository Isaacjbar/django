from django.shortcuts import render
from django.http import JsonResponse
from .forms import ErrorReportForm
from .models import ErrorReport


def reporte_error_view(request):
    if request.method == 'POST':
        form = ErrorReportForm(request.POST)
        if form.is_valid():
            form.save()
            return JsonResponse({
                'status': 'ok',
                'mensaje': 'registro exitoso'
            })
        else:
            return JsonResponse({
                'status': 'error',
                'mensaje': 'algo salio mal',
                'errors': form.errors
            })
    else:
        form = ErrorReportForm()
        return render(request, 'reporte_error.html', {'form': form})


def obtener_reportes_view(request):
    reportes = ErrorReport.objects.all().values(
        'id', 'titulo', 'descripcion', 'tipo_error', 'url',
        'metodo_http', 'ip_cliente', 'fecha_reporte', 'activo'
    )
    return JsonResponse(list(reportes), safe=False)
