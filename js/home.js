function verResena(nombreJuego) {
    // 1. Guardamos el juego seleccionado
    localStorage.setItem('juegoSeleccionado', nombreJuego);
    
    // 2. Navegamos a la vista de detalle
    if (typeof navegar === 'function') {
        navegar('blogs');
    }
}

(function initHome() {
    console.log("Vista Home cargada correctamente");

    // Filtros de categoría
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');
            const cards = document.querySelectorAll('.game-card');

            cards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
})();