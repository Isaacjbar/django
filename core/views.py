from django.shortcuts import render
from core.forms import ContactoForm
""" from alumno.alumno import alumno
 """
def index(request):
    return render(request, 'core/index.html')

def about(request):
    return render(request, 'core/about.html')

def carreras(request):
    return render(request, 'core/carreras.html')

def contacto_view(request):
    if request.method == 'POST':
        form = ContactoForm(request.POST)
        if form.is_valid():
            # Los datos ya pasaron las validaciones de front y back
            nombre = form.cleaned_data['nombre']
            email = form.cleaned_data['email']
            mensaje = form.cleaned_data['mensaje']
            
            print(f"--- NUEVO MENSAJE ---")
            print(f"Nombre: {nombre}\nEmail: {email}\nMensaje: {mensaje}")
            
            return render(request, 'core/formulario.html', {'form': form, 'success': True})
    else:
        form = ContactoForm()
    
    return render(request, 'core/formulario.html', {'form': form})