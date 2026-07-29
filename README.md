# 🎮 EL PANA — Plataforma de Reseñas, Foro y Tienda de Juegos

**EL PANA** es una aplicación web de página única (SPA — *Single Page Application*) desarrollada con **HTML5, CSS3 y JavaScript vanilla**, containerizada con **Docker** y servida mediante un servidor **Nginx**. 

Permite a los usuarios explorar lanzamientos de videojuegos, leer críticas, participar en hilos de discusión de la comunidad, simular compras en línea y gestionar su propia biblioteca personal con un diseño moderno inspirado en la estética *Dark/Steam*.

---

## 🚀 Características Principales

- **Enrutamiento Dinámico (SPA Vanilla):** Carga de vistas fragmentadas (`.html`), estilos (`.css`) y módulos JS (`.js`) asíncronamente mediante `fetch` sin recargar la página.
- **Catálogo & Filtros:** Clasificación dinámica de juegos por categorías (Acción, RPG, Indie, Estrategia).
- **Vista de Detalle & Reseñas:**
  - Sistema interactivo de puntuación mediante valoración de 1 a 5 estrellas.
  - Generación de promedios de calificación en tiempo real.
  - Formularios para agregar nuevas críticas y comentarios.
- **Foro de Discusión:** Espacio dedicado a la comunidad dentro de cada juego para resolver dudas o compartir guías.
- **Simulación de Compra:** Modal interactivo estilo pasarela de pago para adquirir juegos.
- **Mi Biblioteca:** Panel personal donde los usuarios visualizan sus juegos comprados, estado de instalación, horas jugadas, logros desbloqueados y simulación de descarga.
- **Módulos de Autenticación:** Diseños adaptados para las vistas de *Login* y *Registro*.
- **Despliegue con Docker & Nginx:** Preparado para entornos de producción en contenedores ligeros (*Alpine Linux*).

---

## 🛠️ Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3 (Variables CSS, Flexbox, CSS Grid), JavaScript Vanilla (ES6+).
- **Iconografía & Fuentes:** [FontAwesome 6](https://fontawesome.com/), Google Fonts (*Orbitron*, *Roboto*, *Motiva Sans*).
- **Servidor Web & Containerización:** Nginx, Docker, Docker Compose.

---

## 📂 Estructura del Proyecto

```text
diagnosticoIDS-ET/
├── images/               # carpeta dedicada a las imagenes guardadas
├── css/                  # Hojas de estilo específicas por vista
│   ├── style.css         # Estilos globales y variables
│   ├── home.css          # Estilos de la landing/inicio
│   ├── blogs.css         # Estilos de detalle de juego y modal de pago
│   ├── biblioteca.css    # Estilos de la biblioteca del usuario
│   ├── login.css         # Estilos del módulo de inicio de sesión
│   └── registro.css      # Estilos del módulo de registro
├── js/                   # Scripts y lógica modular
│   ├── main.js           # Enrutador principal de la SPA y carga asíncrona
│   ├── home.js           # Lógica de filtros y acciones en el home
│   ├── catalogo.js       # Lógica de filtros y acciones en el catalogo de juegos
│   ├── blogs.js          # Lógica de reseñas, foro, estrellas y modal de pago
│   └── biblioteca.js     # Lógica de juegos instalados, horas y logros
├── views/                # Vistas parciales inyectadas dinámicamente
│   ├── home.html
│   ├── blogs.html
│   ├── biblioteca.html
│   ├── login.html
│   └── registro.html
│   └── catalogo.html
├── index.html            # Layout base de la aplicación (Navbar, Main, Footer)
├── nginx.conf            # Configuración personalizada del servidor Nginx
├── Dockerfile            # Construcción de la imagen del contenedor
├── docker-compose.yml    # Orquestación del contenedor
└── README.md             # Documentación del proyecto