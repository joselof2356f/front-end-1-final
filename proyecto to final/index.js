//  CONFIGURACIÓN DE CREDENCIALES DE TWITCH
const TWITCH_CLIENT_ID = "69mb0qfxt2g943lv5a7jm0hp5orcqh"; //  ID real
const TWITCH_CLIENT_SECRET = "ldhz27zyw6l06cy8ps6qd32e3o1t4s"; //  Secret

// ELEMENTOS DEL DOM CAPTURADOS
const gamesContainer = document.getElementById("gamesContainer");
const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// MODAL DEL CARRITO Y SUS COMPONENTES
const cartModal = document.getElementById("cartModal");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

// ESTADO DEL CARRITO (Persistencia local)
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let accessToken = ""; 


// GENERACIÓN DEL TOKEN DE ACCESO DE TWITCH (OAUTH 2.0) 
async function getTwitchAuthToken() {
  try {
    const authUrl = `https://id.twitch.tv/oauth2/token?client_id=${TWITCH_CLIENT_ID}&client_secret=${TWITCH_CLIENT_SECRET}&grant_type=client_credentials`;
    const response = await fetch(`https://corsproxy.io/?${encodeURIComponent(authUrl)}`, {
      method: 'POST'
    });

    if (!response.ok) throw new Error("Error obteniendo el token de Twitch");

    const data = await response.json();
    accessToken = data.access_token;
    console.log("🔑 Autenticación con Twitch exitosa.");
  } catch (error) {
    console.error(error);
    message.innerHTML = `<p style="color:red; text-align:center;">Error de autenticación con el servidor de videojuegos.</p>`;
  }
}


//  FETCH API (Consumo Asíncrono Avanzado de IGDB - Twitch) 
async function loadGames(search = "") {
  try {
    message.innerHTML = `
      <div class="loader"></div>
      <p>Consultando base de datos de Twitch de forma asíncrona...</p>
    `;
    gamesContainer.innerHTML = "";

    if (!accessToken) {
      await getTwitchAuthToken();
    }

    const targetUrl = "https://api.igdb.com/v4/games";
    let queryBody = "fields name, rating, cover.url, platforms.name; limit 12;";
    
    if (search.trim() !== "") {
      queryBody = `fields name, rating, cover.url, platforms.name; search "${search}"; limit 12;`;
    } else {
      queryBody += " sort rating desc; where rating != null & cover != null;";
    }

    const response = await fetch(`https://corsproxy.io/?${encodeURIComponent(targetUrl)}`, {
      method: 'POST',
      headers: {
        'Client-ID': TWITCH_CLIENT_ID,
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'text/plain'
      },
      body: queryBody
    });

    if (!response.ok) throw new Error("Falla al consultar el catálogo de IGDB");

    const games = await response.json();
    message.innerHTML = ""; 

    if (games.length === 0) {
      message.innerHTML = "<p style='text-align:center;'>No se encontraron videojuegos.</p>";
      return;
    }

    renderGames(games);

  } catch (error) {
    console.error(error);
    message.innerHTML = `
      <p style="color:red; font-weight:bold; text-align:center;">
        No se pudieron cargar los videojuegos comerciales. Verifica el Client Secret.
      </p>
    `;
  }
}


//  MANIPULACIÓN DEL DOM: RENDERIZADO DINÁMICO DE LA TIENDA 
function renderGames(games) {
  gamesContainer.innerHTML = "";

  games.forEach(game => {
    let imageUrl = "https://via.placeholder.com/264x352?text=No+Image";
    if (game.cover && game.cover.url) {
      imageUrl = "https:" + game.cover.url.replace("t_thumb", "t_cover_big");
    }

    const platformName = game.platforms ? game.platforms[0].name : "Multiplataforma";
    const ratingStar = game.rating ? (game.rating / 20).toFixed(1) : "4.5";
    const price = (game.id % 30) + 29; 

    // SOLUCIÓN AL ESPACIO EN TIENDA: Evita que se rompan las comillas en los atributos data
    const cleanName = game.name.replace(/"/g, '&quot;');

    const card = document.createElement("div");
    card.classList.add("game-card");

    card.innerHTML = `
      <img src="${imageUrl}" alt="${cleanName}">
      <div class="game-info">
        <h3>${game.name}</h3>
        <p class="rating">⭐ ${ratingStar}</p>
        <p>Plataforma: ${platformName}</p>
        <p class="price">$${price}.99 USD</p>
        <button class="btn-add-cart" 
                data-id="${game.id}" 
                data-name="${cleanName}" 
                data-price="${price}.99" 
                data-img="${imageUrl}">
          Comprar
        </button>
      </div>
    `;
    gamesContainer.appendChild(card);
  });

  const addButtons = document.querySelectorAll(".btn-add-cart");
  addButtons.forEach(button => {
    button.addEventListener("click", addToCart);
  });
}


// CONTROL DE LA MODAL DEL CARRITO 
document.getElementById("openCart").addEventListener("click", () => {
  cartModal.style.display = "flex";
  renderCart();
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === cartModal) cartModal.style.display = "none";
});


//  MANEJO DE BÚSQUEDA 
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query !== "") {
    loadGames(query);
  }
});


//  GESTIÓN INTERNA DEL CARRITO DE COMPRAS 
function updateCartBadge() {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  cartCount.textContent = totalItems;
}

function addToCart(e) {
  const id = e.target.getAttribute("data-id");
  const name = e.target.getAttribute("data-name");
  const price = parseFloat(e.target.getAttribute("data-price"));
  const img = e.target.getAttribute("data-img");

  const existingGame = cart.find(item => item.id === id);

  if (existingGame) {
    existingGame.quantity += 1;
  } else {
    cart.push({ id, name, price, img, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  alert(`"${name}" agregado al carrito.`);
}


// PINTAR EL CARRITO CON PROTECCIÓN DE ESPACIOS VISUALES (REDISEÑADO) 
function renderCart() {
  cartItemsContainer.innerHTML = "";
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p class='empty-msg' style='text-align:center; color:#999;'>El carrito está vacío.</p>";
    cartTotal.textContent = "0.00";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    const itemSubtotal = item.price * item.quantity;
    total += itemSubtotal;

    const row = document.createElement("div");
    row.classList.add("cart-item");
    
    // Nueva estructura con clases CSS para amarrar el tamaño del texto y de la imagen
    row.innerHTML = `
      <img src="${item.img}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p class="cart-item-price">$${item.price} x ${item.quantity}</p>
      </div>
      <button class="btn-remove" data-id="${item.id}">❌</button>
    `;
    cartItemsContainer.appendChild(row);
  });

  cartTotal.textContent = total.toFixed(2);

  const removeButtons = document.querySelectorAll(".btn-remove");
  removeButtons.forEach(button => {
    button.addEventListener("click", removeFromCart);
  });
}

function removeFromCart(e) {
  const id = e.target.getAttribute("data-id");
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

clearCartBtn.addEventListener("click", () => {
  if (cart.length > 0) {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartBadge();
    renderCart();
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("El carrito está vacío.");
    return;
  }
  alert("¡Compra procesada con éxito! Tu orden de Twitch Games ha sido registrada.");
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  cartModal.style.display = "none";
});


// ARRANQUE COMPLETO DE LA APLICACIÓN 
async function initApp() {
  await getTwitchAuthToken();
  await loadGames();
  updateCartBadge();
}

initApp();