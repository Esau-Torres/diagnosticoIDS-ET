document.addEventListener("DOMContentLoaded", () => {
    // Escuchar clics en el menú de navegación
    const navLinks = document.querySelectorAll("nav a[data-view]");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const vista = link.getAttribute("data-view");
            navegar(vista);
        });
    });

    // Cargar la vista por defecto
    navegar("home");
});

function navegar(vista) {
    // 1. Cargar el HTML de la vista
    fetch(`views/${vista}.html`)
        .then(response => {
            if (!response.ok) throw new Error(`No se pudo encontrar la vista: ${vista}`);
            return response.text();
        })
        .then(html => {
            document.getElementById("content-layout").innerHTML = html;
            
            // 2. Cargar el CSS de la vista
            cargarCSS(vista);

            // 3. Cargar el JS específico de esta vista
            cargarJS(vista);
        })
        .catch(error => console.error(error));
}

function cargarCSS(vista) {
    const linkEstilos = document.getElementById("view-styles");
    linkEstilos.href = `css/${vista}.css`; 
}

function cargarJS(vista) {
    const scriptAnterior = document.getElementById("view-script");
    if (scriptAnterior) scriptAnterior.remove();

    // Inyectar el nuevo script
    const nuevoScript = document.createElement("script");
    nuevoScript.id = "view-script";
    nuevoScript.src = `js/${vista}.js`;

    document.body.appendChild(nuevoScript);
}

// Función global accesible para todas las vistas
function verResena(nombreJuego) {
    localStorage.setItem('juegoSeleccionado', nombreJuego);
    navegar('detalle');
}