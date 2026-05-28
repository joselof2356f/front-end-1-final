# 🎮 Proyecto Frontend - Tienda de Videojuegos (Gaming Store)

## 📝 Descripción del Proyecto
Este proyecto es una interfaz web interactiva y dinámica diseñada para simular una tienda en línea de videojuegos. La aplicación se conecta de forma asíncrona a una API externa para obtener información en tiempo real sobre los títulos más populares, permitiendo realizar búsquedas personalizadas, visualizar detalles como el rating, fecha de lanzamiento, géneros, y simular flujos de usuario esenciales como el registro y el inicio de sesión.

---

## 🚀 Características Principales

*   **Consumo Asíncrono de Datos:** Integración con la API pública de **RAWG** mediante la Fetch API utilizando la sintaxis moderna `async/await`.
*   **Gestión del Estado de Carga:** Interfaz de usuario reactiva que muestra un mensaje y un *spinner* de "Cargando videojuegos..." mientras se procesa la petición HTTP.
*   **Manejo Robustecido de Errores:** Implementación de bloques `try...catch` que validan el estado de la respuesta (`response.ok`) e inyectan mensajes de error amigables en el DOM en caso de fallas de red o credenciales.
*   **Manipulación Avanzada del DOM:** Renderizado dinámico de tarjetas de productos utilizando métodos nativos de JavaScript (`document.createElement`, `innerHTML`, `appendChild`), limpiando adecuadamente los contenedores antes de cada nueva renderización.
*   **Persistencia Temporal de Datos:** Sistema de autenticación simulado (Login y Registro) mediante formularios validados que almacenan y leen la información del usuario en formato JSON a través de `LocalStorage`.

---

## 🔄 Documento de Integración: Relación FrontEnd y BackEnd

Actualmente, la aplicación funciona de forma desacoplada consumiendo un servicio externo (RAWG API) y guardando las sesiones de forma local. Para evolucionar este sistema hacia una arquitectura cliente-servidor real, la integración con un **BackEnd propio** se estructuraría de la siguiente manera:

### 1. Gestión de Usuarios y Autenticación
*   **Estado Actual:** Los datos del formulario se serializan con `JSON.stringify()` y se guardan en el navegador mediante `localStorage.setItem('user')`.
*   **Integración BackEnd:** Los eventos de escucha (`submit`) de los formularios se refactorizarán para realizar peticiones HTTP `POST` hacia un servidor propio (por ejemplo, endpoints como `/api/auth/register` y `/api/auth/login`). El servidor procesará la información, validará contra una base de datos relacional y retornará un token de acceso (JWT).

### 2. Catálogo y Persistencia de Productos
*   **Estado Actual:** La información se solicita a un proveedor externo y los precios de los juegos se generan de forma aleatoria en el FrontEnd (`Math.random()`).
*   **Integración BackEnd:** Se creará un endpoint local (ej: `GET /api/v1/games`). El BackEnd actuará como un intermediario que controle el stock, aplique descuentos reales, maneje la paginación de manera segura y almacene el catálogo en la base de datos para no depender de limitaciones o caídas de APIs de terceros.

### 3. Flujo de Compras y Transacciones
*   **Estado Actual:** El botón "Comprar" dentro de la función `renderGames` es puramente estético y no genera persistencia.
*   **Integración BackEnd:** Al presionar "Comprar", el FrontEnd capturará el ID del juego y el ID del usuario logueado para enviar un *payload* JSON mediante una petición `POST /api/orders`. Esto registrará la compra en el historial del usuario en el BackEnd.

---

## 🛠️ Tecnologías Utilizadas

*   **HTML5:** Estructuración semántica de la interfaz y ventanas modales.
*   **CSS3:** Diseño adaptativo, maquetación de tarjetas y animación del loader de carga.
*   **JavaScript (ES6+):** Lógica de negocio, consumo de APIs, manejo del almacenamiento local y manipulación de eventos del DOM.
*   **RAWG Video Games Database API:** Proveedor de datos para el catálogo de videojuegos.

---

## 📦 Instrucciones de Ejecución

1. Clona el repositorio o descarga los archivos del proyecto.
2. Asegúrate de contar con una API Key válida en la constante `API_KEY` al inicio del archivo `index.js`.
3. Para evitar restricciones locales de navegación o bloqueos de políticas de origen, se recomienda levantar el proyecto utilizando un servidor local.
   * Si utilizas **VS Code**, puedes usar la extensión **Live Server**.
   * Alternativamente, desde la terminal en la carpeta del proyecto puedes ejecutar:
```bash
     npx http-server
     ```
     o con Python:
```bash
     python -m http.server 8000
     ```
4. Abre el navegador en la dirección local indicada (normalmente `http://localhost:5500` o `http://localhost:8000`).