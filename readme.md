# 🎮 NovaGames

NovaGames es una aplicación web de tienda de videojuegos desarrollada en JavaScript que consume la API de IGDB/Twitch para mostrar videojuegos comerciales dinámicamente.
El sistema permite buscar videojuegos, visualizarlos en tarjetas interactivas y administrarlos mediante un carrito de compras persistente usando LocalStorage.

---

# 📌 Características

* ✅ Consumo de API externa (IGDB/Twitch)
* ✅ Autenticación OAuth 2.0 con Twitch
* ✅ Uso de Fetch API y Async/Await
* ✅ Renderizado dinámico del DOM
* ✅ Sistema de búsqueda de videojuegos
* ✅ Carrito de compras interactivo
* ✅ Persistencia de datos con LocalStorage
* ✅ Modal dinámico para el carrito
* ✅ Manipulación avanzada de eventos
* ✅ Diseño responsive basado en tarjetas

---

# 🛠️ Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Fetch API
* Twitch API
* IGDB API
* LocalStorage

---

# ⚙️ Funcionamiento General

La aplicación realiza el siguiente flujo:

1. Obtiene un token OAuth desde Twitch.
2. Consume la API de IGDB.
3. Consulta videojuegos comerciales.
4. Renderiza dinámicamente las tarjetas de juegos.
5. Permite buscar videojuegos específicos.
6. Gestiona un carrito de compras persistente.
7. Guarda los datos del carrito en LocalStorage.

---

# 🔑 Autenticación con Twitch

NovaGames utiliza autenticación OAuth 2.0 mediante Client Credentials.

```javascript
const TWITCH_CLIENT_ID = "TU_CLIENT_ID";
const TWITCH_CLIENT_SECRET = "TU_SECRET";
```

⚠️ Importante:
Actualmente las credenciales están expuestas en frontend únicamente con fines académicos.
En un entorno profesional se recomienda utilizar un backend para proteger el Client Secret.

---

# 🌐 API Consumida

## IGDB API

Endpoint principal:

```txt
https://api.igdb.com/v4/games
```

Consulta principal:

```javascript
fields name, rating, cover.url, platforms.name;
limit 12;
```

---

# 🛒 Sistema de Carrito

El carrito permite:

* Agregar videojuegos
* Eliminar videojuegos
* Vaciar carrito
* Persistir datos localmente
* Calcular totales automáticamente

Ejemplo de estructura:

```javascript
{
  id,
  name,
  price,
  img,
  quantity
}
```

---

# 💾 Persistencia Local

NovaGames utiliza LocalStorage para mantener el estado del carrito:

```javascript
localStorage.setItem("cart", JSON.stringify(cart));
```

Esto permite conservar los productos aunque el navegador sea cerrado.

---

# 📂 Estructura del Proyecto

```txt
📁 NovaGames
 ├── index.html
 ├── style.css
 ├── app.js
 └── README.md
```

---

# 🚀 Inicialización

La aplicación inicia mediante:

```javascript
initApp();
```

Esta función:

* autentica con Twitch
* carga videojuegos
* actualiza el carrito

---

# 📚 Conceptos Implementados

* Async/Await
* Fetch API
* DOM Manipulation
* Eventos en JavaScript
* Programación Asíncrona
* LocalStorage
* APIs REST
* OAuth 2.0
* Renderizado dinámico

---

# ⚠️ Consideraciones Técnicas

El proyecto utiliza:

```txt
https://corsproxy.io/
```

como proxy temporal para evitar problemas de CORS durante el desarrollo.

En producción se recomienda implementar un backend propio para manejar las solicitudes hacia Twitch e IGDB de manera segura.

---

# 👨‍💻 Autores

* Alejandro Trujillo
* Jose David Toro

---

# 📄 Licencia

Proyecto desarrollado con fines educativos y académicos.
