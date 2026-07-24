(function initBiblioteca() {
    console.log("Vista Biblioteca cargada correctamente");

    // Base de datos simulada de juegos comprados
    const bibliotecaDB = [
        {
            id: "cyberpunk-2077",
            titulo: "Cyberpunk 2077: Phantom Liberty",
            categoria: "RPG / Acción",
            horasJugadas: 68,
            ultimaVez: "Ayer",
            instalado: true,
            favorito: true,
            tamano: "70.2 GB",
            imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
            logros: [
                { nombre: "Bienvenido a Night City", desc: "Completa el prólogo.", completado: true },
                { nombre: "Leyenda del Afterlife", desc: "Alcanza el máximo nivel de reputación.", completado: true },
                { nombre: "El Rey de Bastos", desc: "Completa Phantom Liberty.", completado: false }
            ]
        },
        {
            id: "elden-ring",
            titulo: "Elden Ring: Shadow of the Erdtree",
            categoria: "Action RPG",
            horasJugadas: 92,
            ultimaVez: "Hace 3 días",
            instalado: true,
            favorito: true,
            tamano: "48.5 GB",
            imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
            logros: [
                { nombre: "Señor del Círculo", desc: "Consigue el final principal.", completado: true },
                { nombre: "Derrota a Malenia", desc: "Vence a la Espada de Miquella.", completado: true },
                { nombre: "Sombra del Árbol", desc: "Entra a la Tierra de las Sombras.", completado: false }
            ]
        },
        {
            id: "baldurs-gate-3",
            titulo: "Baldur's Gate 3",
            categoria: "RPG / Estrategia",
            horasJugadas: 24,
            ultimaVez: "Hace 2 semanas",
            instalado: false,
            favorito: false,
            tamano: "122.0 GB",
            imagen: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
            logros: [
                { nombre: "Escape de la Nave", desc: "Sal del Nautiloid.", completado: true },
                { nombre: "Héroe de la Puerta", desc: "Completa el Acto 3.", completado: false }
            ]
        },
        {
            id: "hollow-knight",
            titulo: "Hollow Knight",
            categoria: "Indie / Metroidvania",
            horasJugadas: 15,
            ultimaVez: "Hace 1 mes",
            instalado: false,
            favorito: false,
            tamano: "9.0 GB",
            imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
            logros: [
                { nombre: "Sintonía", desc: "Obtén el Aguijón del Sueño.", completado: true },
                { nombre: "Panteón de Hallownest", desc: "Supera la prueba final.", completado: false }
            ]
        }
    ];

    let estadoFiltroActual = "all";

    renderizarGrid(bibliotecaDB);

    function renderizarGrid(juegos) {
        const grid = document.getElementById("lista-biblioteca");
        if (!grid) return;

        if (juegos.length === 0) {
            grid.innerHTML = `
                <div class="empty-library">
                    <p>No se encontraron juegos en esta sección.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = juegos.map(juego => `
            <article class="lib-card ${juego.favorito ? 'is-favorite' : ''}">
                <div class="lib-card-media">
                    <img src="${juego.imagen}" alt="${juego.titulo}">
                    <button class="btn-fav ${juego.favorito ? 'active' : ''}" onclick="toggleFavorito('${juego.id}')" title="Favorito">
                        ★
                    </button>
                    <span class="status-badge ${juego.instalado ? 'installed' : 'not-installed'}">
                        ${juego.instalado ? '✓ Instalado' : '☁ En la nube'}
                    </span>
                </div>

                <div class="lib-card-content">
                    <span class="tag">${juego.categoria}</span>
                    <h4>${juego.titulo}</h4>
                    
                    <div class="lib-card-meta">
                        <span><i class="fa-regular fa-clock"></i> ${juego.horasJugadas} hrs jugadas</span>
                        <small>Última vez: ${juego.ultimaVez}</small>
                    </div>

                    <div class="lib-card-actions">
                        ${juego.instalado ? `
                            <button class="btn-play" onclick="lanzarJuego('${juego.titulo}')">▶ JUGAR</button>
                        ` : `
                            <button class="btn-download" id="btn-dl-${juego.id}" onclick="simularDescarga('${juego.id}')">⬇ DESCARGAR (${juego.tamano})</button>
                        `}
                        <button class="btn-details" onclick="abrirDetalles('${juego.id}')">🏆 Logros</button>
                    </div>
                </div>
            </article>
        `).join('');
    }

    // Filtros y búsqueda
    window.filtrarBiblioteca = function() {
        const query = document.getElementById("library-search")?.value.toLowerCase() || "";
        let filtrados = bibliotecaDB.filter(j => j.titulo.toLowerCase().includes(query));

        if (estadoFiltroActual === "installed") {
            filtrados = filtrados.filter(j => j.instalado);
        } else if (estadoFiltroActual === "favorites") {
            filtrados = filtrados.filter(j => j.favorito);
        }

        renderizarGrid(filtrados);
    };

    window.filtrarPorEstado = function(estado, btn) {
        document.querySelectorAll(".lib-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        estadoFiltroActual = estado;
        window.filtrarBiblioteca();
    };

    window.toggleFavorito = function(id) {
        const juego = bibliotecaDB.find(j => j.id === id);
        if (juego) {
            juego.favorito = !juego.favorito;
            window.filtrarBiblioteca();
        }
    };

    // Acciones de Jugar / Descargar
    window.lanzarJuego = function(titulo) {
        alert(`🎮 Ejecutando ${titulo}...\n¡Que disfrutes tu partida!`);
    };

    window.simularDescarga = function(id) {
        const btn = document.getElementById(`btn-dl-${id}`);
        const juego = bibliotecaDB.find(j => j.id === id);
        if (!btn || !juego) return;

        btn.disabled = true;
        let progreso = 0;

        const interval = setInterval(() => {
            progreso += 25;
            btn.textContent = `Descargando... ${progreso}%`;

            if (progreso >= 100) {
                clearInterval(interval);
                juego.instalado = true;
                window.filtrarBiblioteca();
            }
        }, 500);
    };

    // Modal de Logros y Detalles
    window.abrirDetalles = function(id) {
        const juego = bibliotecaDB.find(j => j.id === id);
        const modal = document.getElementById("modal-game-detail");
        const titleEl = document.getElementById("modal-game-title");
        const bodyEl = document.getElementById("modal-game-body");

        if (!juego || !modal) return;

        titleEl.textContent = juego.titulo;

        const logrosCompletados = juego.logros.filter(l => l.completado).length;

        bodyEl.innerHTML = `
            <div class="modal-game-summary">
                <p><strong>Tamaño en disco:</strong> ${juego.tamano}</p>
                <p><strong>Tiempo registrado:</strong> ${juego.horasJugadas} horas</p>
                <p><strong>Progreso de Logros:</strong> ${logrosCompletados} de ${juego.logros.length}</p>
            </div>

            <h4>Logros del Juego</h4>
            <div class="achievements-list">
                ${juego.logros.map(l => `
                    <div class="achievement-item ${l.completado ? 'unlocked' : 'locked'}">
                        <div class="ach-icon">${l.completado ? '🏆' : '🔒'}</div>
                        <div>
                            <strong>${l.nombre}</strong>
                            <p>${l.desc}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        modal.classList.add("active");
    };

    window.cerrarModalBiblioteca = function() {
        document.getElementById("modal-game-detail")?.classList.remove("active");
    };
})();