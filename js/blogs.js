(function initDetalle() {
    console.log("Vista Detalle cargada correctamente");

    // 1. Base de datos con precios y resúmenes extendidos
    const juegosDB = {
        "Cyberpunk 2077": {
            titulo: "Cyberpunk 2077: Phantom Liberty",
            categoria: "RPG / Acción",
            precio: "$29.99 USD",
            descripcion: "Cyberpunk 2077 es un RPG de acción e historia ambientado en Night City, una megalópolis obsesionada con el poder, el glamour y las modificaciones corporales. En la expansión Phantom Liberty encarnarás a V en una arriesgada misión de espionaje dentro del peligroso distrito de Dogtown.",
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
            precio: "$39.99 USD",
            descripcion: "EL DEN RING, ganador de cientos de premios al Juego del Año, te invita a explorar las Tierras Intermedias. Con la expansión Shadow of the Erdtree te adentrarás en la Tierra de las Sombras para descubrir secretos oscuros, enfrentarte a jefes memorables y dominar nuevas armas y magia.",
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
            precio: "$59.99 USD",
            descripcion: "Un RPG de nueva generación ambientado en el mundo de Dungeons & Dragons. Una misteriosa larva alienígena implantada en tu cerebro te otorga poderes oscuros mientras luchas por resistir la corrupción o aceptarla para conquistar los Reinos Olvidados.",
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
            precio: "$14.99 USD",
            descripcion: "Desciende al mundo de Hallownest, un vasto reino subterráneo en ruinas habitado por insectos y héroes olvidados. Explora cavernas interconectadas, combate criaturas corrompidas y resuelve antiguos misterios en este aclamado juego de acción en 2D.",
            imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
            resenas: [
                { usuario: "BugKnight", rating: 5, comentario: "Obra de arte indie. La música es increíble.", fecha: "Hace 2 semanas" }
            ],
            foro: [
                { usuario: "GeoHunter", mensaje: "¿Dónde consigo el amuleto de Atrapasombras?", fecha: "Ayer" }
            ]
        }
    };

    // 2. Leer juego activo
    const juegoActualKey = localStorage.getItem('juegoSeleccionado') || "Cyberpunk 2077";
    const datosJuego = juegosDB[juegoActualKey] || juegosDB["Cyberpunk 2077"];

    // 3. Ejecutar renderizado
    renderizarEncabezado();
    renderizarResenas();
    renderizarForo();
    configurarSelectorEstrellas();
    configurarFormularios();
    configurarModalCompra();

    function renderizarEncabezado() {
        const tituloEl = document.getElementById('juego-titulo');
        if (tituloEl) tituloEl.textContent = datosJuego.titulo;
        
        const catEl = document.getElementById('juego-categoria');
        if (catEl) catEl.textContent = datosJuego.categoria;
        
        const descEl = document.getElementById('juego-descripcion');
        if (descEl) descEl.textContent = datosJuego.descripcion;
        
        const imgEl = document.getElementById('juego-img');
        if (imgEl) imgEl.src = datosJuego.imagen;

        // Datos de Compra Estilo Steam
        const buyTitle = document.getElementById('buy-juego-titulo');
        if (buyTitle) buyTitle.textContent = datosJuego.titulo;

        const buyPrice = document.getElementById('buy-juego-precio');
        if (buyPrice) buyPrice.textContent = datosJuego.precio;

        // Puntuaciones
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

    // LÓGICA DEL MODAL DE COMPRA SIMULADA
    function configurarModalCompra() {
        const modal = document.getElementById('modal-pago');
        const btnAbrir = document.getElementById('btn-abrir-compra');
        const btnCerrar = document.getElementById('btn-cerrar-modal');
        const btnCancelar = document.getElementById('btn-cancelar-pago');
        const btnFinalizar = document.getElementById('btn-finalizar-compra');
        const formPago = document.getElementById('form-pago-steam');

        const pasoForm = document.getElementById('paso-formulario');
        const pasoLoading = document.getElementById('paso-loading');
        const pasoExito = document.getElementById('paso-exito');

        if (!modal || !btnAbrir) return;

        // Abrir Modal y cargar datos del juego
        btnAbrir.addEventListener('click', () => {
            document.getElementById('modal-juego-titulo').textContent = datosJuego.titulo;
            document.getElementById('modal-juego-precio').textContent = datosJuego.precio;
            document.getElementById('modal-juego-img').src = datosJuego.imagen;

            // Restablecer vista del modal
            pasoForm.style.display = 'block';
            pasoLoading.style.display = 'none';
            pasoExito.style.display = 'none';

            modal.classList.add('active');
        });

        // Funciones para cerrar modal
        const cerrarModal = () => modal.classList.remove('active');

        if (btnCerrar) btnCerrar.addEventListener('click', cerrarModal);
        if (btnCancelar) btnCancelar.addEventListener('click', cerrarModal);
        if (btnFinalizar) btnFinalizar.addEventListener('click', cerrarModal);

        // Ocultar al hacer clic fuera del modal
        modal.addEventListener('click', (e) => {
            if (e.target === modal) cerrarModal();
        });

        // Simulación de Proceso de Pago
        if (formPago) {
            formPago.addEventListener('submit', (e) => {
                e.preventDefault();

                // Mostrar pantalla de carga
                pasoForm.style.display = 'none';
                pasoLoading.style.display = 'flex';

                // Simular retraso de pasarela de pago (2.5 segundos)
                setTimeout(() => {
                    pasoLoading.style.display = 'none';
                    pasoExito.style.display = 'flex';
                }, 2500);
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