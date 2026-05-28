
document.getElementById("loginForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const email    = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const msg  = document.getElementById("login-msg");
    const bar  = document.getElementById("redirectBar");
    const fill = document.getElementById("redirectFill");

    // Siempre hacer visible el div de mensaje (sin depender de clases CSS)
    function showMsg(text, color) {
      msg.style.display      = "block";
      msg.style.color        = color;
      msg.style.background   = color === "#00ff88"
        ? "rgba(0,255,136,.1)"
        : "rgba(255,60,60,.1)";
      msg.style.border       = `1px solid ${color}`;
      msg.style.borderRadius = "10px";
      msg.style.padding      = "14px 18px";
      msg.style.fontWeight   = "500";
      msg.style.textAlign    = "center";
      msg.style.marginTop    = "18px";
      msg.textContent        = text;
    }

    // Campos vacíos 
    if (!email || !password) {
      showMsg("❌ Ingresa tu correo y contraseña.", "#ff4444");
      return;
    }

    // Leer usuario guardado 
    const savedUser = JSON.parse(localStorage.getItem("novagames_user"));

    // Debug: ver qué hay guardado
    console.log("👤 Usuario en localStorage:", savedUser);
    console.log("📧 Email ingresado:", email);
    console.log("🔑 Password ingresado:", password);

   
    if (!savedUser) {
      showMsg("❌ No hay ningún usuario registrado. Crea una cuenta primero.", "#ff4444");
      return;
    }

    // Verificar credenciales 
    if (savedUser.email === email && savedUser.password === password) {

      localStorage.setItem(
        "novagames_session",
        JSON.stringify({ name: savedUser.name, email: savedUser.email })
      );

      showMsg(`✅ ¡Bienvenido, ${savedUser.name}! Ingresando a la tienda...`, "#00ff88");

      bar.classList.add("show");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          fill.style.width = "100%";
        });
      });

      setTimeout(() => {
        window.location.href = "index.html";
      }, 3000);

    } else {
      showMsg("❌ Correo o contraseña incorrectos.", "#ff4444");
      console.log("❌ No coincide. Guardado:", savedUser.email, savedUser.password);
    }
  });