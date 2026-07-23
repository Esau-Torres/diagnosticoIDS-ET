(function initDetalle() {
    console.log("Vista Detalle cargada correctamente");

    // 1. Base de datos encapsulada para evitar colisiones de variables globales
    const juegosDB = {
        "Cyberpunk 2077": {
            titulo: "Cyberpunk 2077: Phantom Liberty",
            categoria: "RPG / Acción",
            descripcion: "Descubre el análisis definitivo sobre la expansión más ambiciosa en Night City.",
            imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
            resenas: [
                { usuario: "V_Mercenary", rating: 5, comentario: "Una redención fantástica. La historia es de 10.", fecha: "Hace 2 días" },
                { usuario: "Choom_2077", rating: 4, comentario: "Gráficamente impresionante y muy buena jugabilidad.", fecha: "Hace 1 semana" }
            ],
            foro: [
                { usuario: "NetRunner99", mensaje: "¿Alguien sabe cómo activar la misión secundaria secreta?", fecha: "Ayer" }
            ]
        },
        "Elden Ring": {
            titulo: "Elden Ring: Shadow of the Erdtree",
            categoria: "Action RPG",
            descripcion: "Un desafío formidable que perfecciona la fórmula de las Tierras Intermedias.",
            imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
            resenas: [
                { usuario: "Tarnished_01", rating: 5, comentario: "Dificultad elevada pero brutalmente gratificante.", fecha: "Hace 3 días" }
            ],
            foro: [
                { usuario: "SunBro", mensaje: "¿A qué nivel recomiendan entrar al DLC?", fecha: "Hace 4 días" }
            ]
        },
        "Baldur's Gate 3": {
            titulo: "Baldur's Gate 3",
            categoria: "RPG / Estrategia",
            descripcion: "Una obra maestra del rol donde cada decisión moldea tu camino por completo.",
            imagen: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80",
            resenas: [
                { usuario: "Roll20_Master", rating: 5, comentario: "Infinitas posibilidades. El mejor RPG de la década.", fecha: "Hace 5 días" }
            ],
            foro: [
                { usuario: "TavernBard", mensaje: "¿Cuál es la mejor build para un Bardo en el acto 1?", fecha: "Hace 2 días" }
            ]
        },
        "Hollow Knight": {
            titulo: "Hollow Knight",
            categoria: "Indie / Metroidvania",
            descripcion: "Atmósfera sublime, combate preciso y un mundo lleno de misterios por descubrir.",
            imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
            resenas: [
                { usuario: "BugKnight", rating: 5, comentario: "Obra de arte indie. La música es increíble.", fecha: "Hace 2 semanas" }
            ],
            foro: [
                { usuario: "GeoHunter", mensaje: "¿Dónde consigo el amuleto de Atrapasombras?", fecha: "Ayer" }
            ]
        }
    };

    // 2. Leer el juego seleccionado en CADA renderizado de la vista
    const juegoActualKey = localStorage.getItem('juegoSeleccionado') || "Cyberpunk 2077";
    const datosJuego = juegosDB[juegoActualKey] || juegosDB["Cyberpunk 2077"];

    // 3. Ejecutar renderizado con los datos frescos
    renderizarEncabezado();
    renderizarResenas();
    renderizarForo();
    configurarSelectorEstrellas();
    configurarFormularios();

    function renderizarEncabezado() {
        const tituloEl = document.getElementById('juego-titulo');
        if (tituloEl) tituloEl.textContent = datosJuego.titulo;
        
        const catEl = document.getElementById('juego-categoria');
        if (catEl) catEl.textContent = datosJuego.categoria;
        
        const descEl = document.getElementById('juego-descripcion');
        if (descEl) descEl.textContent = datosJuego.descripcion;
        
        const imgEl = document.getElementById('juego-img');
        if (imgEl) imgEl.src = datosJuego.imagen;

        const total = datosJuego.resenas.length;
        const suma = datosJuego.resenas.reduce((acc, r) => acc + r.rating, 0);
        const promedio = total > 0 ? (suma / total).toFixed(1) : "0.0";

        const scoreEl = document.getElementById('juego-score');
        if (scoreEl) scoreEl.textContent = promedio;
        
        const totalResenasEl = document.getElementById('juego-total-resenas');
        if (totalResenasEl) totalResenasEl.textContent = `${total} reseña(s) registrada(s)`;
        
        const estrellasEl = document.getElementById('juego-estrellas');
        if (estrellasEl) estrellasEl.innerHTML = generarEstrellasHTML(Math.round(promedio));
    }

    function renderizarResenas() {
        const contenedor = document.getElementById('lista-resenas');
        if (!contenedor) return;
        contenedor.innerHTML = datosJuego.resenas.map(r => `
            <div class="card-item">
                <div class="card-head">
                    <strong>${r.usuario}</strong>
                    <span class="stars">${generarEstrellasHTML(r.rating)}</span>
                </div>
                <p>${r.comentario}</p>
                <small class="fecha">${r.fecha}</small>
            </div>
        `).join('');
    }

    function renderizarForo() {
        const contenedor = document.getElementById('lista-foro');
        if (!contenedor) return;
        contenedor.innerHTML = datosJuego.foro.map(f => `
            <div class="card-item forum-item">
                <div class="card-head">
                    <strong>${f.usuario}</strong>
                    <small class="fecha">${f.fecha}</small>
                </div>
                <p>${f.mensaje}</p>
            </div>
        `).join('');
    }

    function generarEstrellasHTML(rating) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            html += i <= rating ? '<span style="color:#ffc107;">&#9733;</span>' : '<span style="color:#444;">&#9733;</span>';
        }
        return html;
    }

    function configurarSelectorEstrellas() {
        const stars = document.querySelectorAll('#star-picker span');
        const inputRating = document.getElementById('resena-rating');

        stars.forEach(star => {
            star.addEventListener('click', () => {
                const val = parseInt(star.getAttribute('data-value'));
                if (inputRating) inputRating.value = val;
                stars.forEach((s, idx) => {
                    s.style.color = idx < val ? '#ffc107' : '#444';
                });
            });
        });
    }

    function configurarFormularios() {
        const formResena = document.getElementById('form-resena');
        if (formResena) {
            formResena.addEventListener('submit', (e) => {
                e.preventDefault();
                const usuario = document.getElementById('resena-usuario').value;
                const rating = parseInt(document.getElementById('resena-rating').value);
                const comentario = document.getElementById('resena-comentario').value;

                datosJuego.resenas.unshift({ usuario, rating, comentario, fecha: "Justo ahora" });
                renderizarEncabezado();
                renderizarResenas();
                e.target.reset();
            });
        }

        const formForo = document.getElementById('form-foro');
        if (formForo) {
            formForo.addEventListener('submit', (e) => {
                e.preventDefault();
                const usuario = document.getElementById('foro-usuario').value;
                const mensaje = document.getElementById('foro-mensaje').value;

                datosJuego.foro.unshift({ usuario, mensaje, fecha: "Justo ahora" });
                renderizarForo();
                e.target.reset();
            });
        }
    }

    // Exponer la navegación de pestañas al ámbito global
    window.cambiarTab = function(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        if (tabName === 'resenas') {
            document.querySelectorAll('.tab-btn')[0]?.classList.add('active');
            document.getElementById('tab-resenas')?.classList.add('active');
        } else {
            document.querySelectorAll('.tab-btn')[1]?.classList.add('active');
            document.getElementById('tab-foro')?.classList.add('active');
        }
    };
})();