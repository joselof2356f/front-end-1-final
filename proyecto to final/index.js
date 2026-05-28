const API_KEY = "8a8bab2bd76249cf920db3f72000e4e2";

const gamesContainer = document.getElementById("gamesContainer");
const message = document.getElementById("message");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

// MODALS

const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");

document.getElementById("openLogin")
.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

document.getElementById("openRegister")
.addEventListener("click", () => {
  registerModal.style.display = "flex";
});

document.getElementById("closeLogin")
.addEventListener("click", () => {
  loginModal.style.display = "none";
});

document.getElementById("closeRegister")
.addEventListener("click", () => {
  registerModal.style.display = "none";
});

// REGISTER

document.getElementById("registerForm")
.addEventListener("submit", (e) => {

  e.preventDefault();

  const name =
    document.getElementById("registerName").value;

  const email =
    document.getElementById("registerEmail").value;

  const password =
    document.getElementById("registerPassword").value;

  const user = {
    name,
    email,
    password
  };

  // JSON STRINGIFY

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );

  alert("Usuario registrado correctamente");

  registerModal.style.display = "none";

});

// LOGIN

document.getElementById("loginForm")
.addEventListener("submit", (e) => {

  e.preventDefault();

  const email =
    document.getElementById("loginEmail").value;

  const password =
    document.getElementById("loginPassword").value;

  // JSON PARSE

  const savedUser = JSON.parse(
    localStorage.getItem("user")
  );

  if(
    savedUser &&
    savedUser.email === email &&
    savedUser.password === password
  ){
    alert(`Bienvenido ${savedUser.name}`);
    loginModal.style.display = "none";
  }
  else{
    alert("Credenciales incorrectas");
  }

});

// BUSCAR JUEGOS

searchBtn.addEventListener("click", () => {

  const query = searchInput.value.trim();

  if(query !== ""){
    loadGames(query);
  }

});

// FETCH API

async function loadGames(search = "gta") {

  try{

    message.innerHTML = `
      <div class="loader"></div>
      <p>Cargando videojuegos...</p>
    `;

    gamesContainer.innerHTML = "";

    const response = await fetch(
      `https://api.rawg.io/api/games?key=${API_KEY}&search=${search}&page_size=12`
    );

    if(!response.ok){
      throw new Error("Error API");
    }

    const data = await response.json();

    message.innerHTML = "";

    renderGames(data.results);

  }
  catch(error){

    console.error(error);

    message.innerHTML = `
      <p style="color:red;">
        No se pudieron cargar los videojuegos
      </p>
    `;

  }

}

// RENDER

function renderGames(games){

  games.forEach(game => {

    // PRECIO RANDOM REALISTA

    const price =
      Math.floor(Math.random() * 40) + 20;

    const card = document.createElement("div");

    card.classList.add("game-card");

    card.innerHTML = `

      <img src="${game.background_image}" alt="${game.name}">

      <div class="game-info">

        <h3>${game.name}</h3>

        <p class="rating">
          ⭐ ${game.rating}
        </p>

        <p>
          Lanzamiento: ${game.released}
        </p>

        <div class="genres">
          ${game.genres.map(g =>
            `<span>${g.name}</span>`
          ).join("")}
        </div>

        <p class="price">
          $${price}.99 USD
        </p>

        <button>
          Comprar
        </button>

      </div>

    `;

    gamesContainer.appendChild(card);

  });

}

// CARGA INICIAL

loadGames();