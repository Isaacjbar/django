let counter = 1;
const cardsWrapper = document.getElementById('cards-wrapper');
const loadingIndicator = document.getElementById('loading');
let isLoading = false;

// Función para crear una card simulada
function createCard(id) {
    const col = document.createElement('div');
    col.className = 'col';
    col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <img src="https://picsum.photos/seed/${id}/300/200" class="card-img-top" alt="Imagen aleatoria ${id}">
            <div class="card-body">
                <h5 class="card-title">Card Dinámica #${id}</h5>
                <p class="card-text">Esta es una descripción generada dinámicamente para simular contenido.</p>
            </div>
            <!--  <div class="card-footer">
                <small class="text-muted">Agregado al hacer scroll</small>
            </div> --!>
        </div>
    `;
    return col;
}

// Función principal para cargar cards (simula petición asíncrona)
function loadCards(amount = 6) {
    if (isLoading) return;
    isLoading = true;
    loadingIndicator.style.display = 'block';

    // Simulamos un pequeño delay como si viniera de un servidor real
    setTimeout(() => {
        for (let i = 0; i < amount; i++) {
            const card = createCard(counter++);
            cardsWrapper.appendChild(card);
        }
        isLoading = false;
        loadingIndicator.style.display = 'none';
    }, 800);
}

// Cargar elementos iniciales
loadCards(20);

// Evento de Scroll Infinito
window.addEventListener('scroll', () => {
    // Verificamos si llegamos al final de la página
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
        loadCards();
    }
});
