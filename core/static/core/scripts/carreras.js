document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('cards-container');
    const MAX_CARDS = 100;

    const imagenes = [];

    if (typeof titulos === 'undefined' || typeof descripciones === 'undefined' || typeof imagenes === 'undefined') {
        console.error("Los arrays de datos (titulos, descripciones, imagenes) no están definidos.");
        return;
    }

    let contador = 0;

    for (let id = 1; id <= 10; id++) {
        imagenes.push(STATIC_ASSETS_URL + id + ".png");
    }

    function generarTarjeta() {
        if (contador >= MAX_CARDS) return;

        const index = Math.floor(Math.random() * titulos.length);

        const titulo = titulos[index];
        const descripcion = descripciones[index];
        const imagen = imagenes[index];

        const col = document.createElement('div');
        col.className = 'col';
        col.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${imagen}" class="card-img-top" alt="${titulo}" style="height: 200px; object-fit: cover; width: 100%;">
                <div class="card-body">
                    <h5 class="card-title">${titulo} #${contador + 1}</h5>
                    <p class="card-text">${descripcion}</p>
                    <a href="#" class="btn btn-primary btn-sm">Ver más</a>
                </div>
            </div>
        `;

        container.appendChild(col);
        contador++;
    }

    function loadCards(amount = 10) {
        for (let i = 0; i < amount; i++) {
            if (contador >= MAX_CARDS) return;
            generarTarjeta();
        }
    }

    loadCards(100);

    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
            loadCards();
        }
    });
});
''