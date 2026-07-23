// Filtrado de Juegos por Categoría
const filterButtons = document.querySelectorAll('.filter-btn');
const gameCards = document.querySelectorAll('.game-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Cambiar estado activo en botones
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    // Mostrar/Ocultar Cards
    gameCards.forEach(card => {
      if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Datos simulados de Reseñas para el Modal
const reseñas = {
  'Cyberpunk 2077': 'Phantom Liberty transforma Cyberpunk 2077 en lo que siempre debió ser. Con una historia de espionaje apasionante y mejoras clave en la jugabilidad, es un imprescindible.',
  'Elden Ring': 'Shadow of the Erdtree eleva el listón de las expansiones. Su diseño de mapa interconectado y jefes memorables lo consolidan como un clásico instantáneo.',
  'Baldur\'s Gate 3': 'Un nivel de libertad narrativa nunca antes visto en el género. Cada decisión se siente importante y el sistema de combate es infinitamente profundo.',
  'Hollow Knight': 'Con un diseño de niveles magistral y una banda sonora inolvidable, Hollow Knight es una lección de cómo hacer un juego indie perfecto.'
};

// Control del Modal
const modal = document.getElementById('review-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');

function verResena(juego) {
  modalTitle.textContent = juego;
  modalBody.innerHTML = `<p>${reseñas[juego] || 'Reseña no disponible actualmente.'}</p>`;
  modal.style.display = 'flex';
}

// Cerrar Modal
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});