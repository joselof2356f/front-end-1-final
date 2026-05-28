

document.getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name     = document.getElementById("registerName").value.trim();
    const email    = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirm  = document.getElementById("confirmPassword").value;

    const msg  = document.getElementById("register-msg");
    const bar  = document.getElementById("redirectBar");
    const fill = document.getElementById("redirectFill");

    // Siempre hacer visible el div de mensaje
    function showMsg(text, color) {
      msg.style.display    = "block";
      msg.style.color      = color;
      msg.style.background = color === "#00ff88"
        ? "rgba(0,255,136,.1)"
        : color === "#ffa500"
        ? "rgba(255,165,0,.1)"
        : "rgba(255,60,60,.1)";
      msg.style.border     = `1px solid ${color}`;
      msg.style.borderRadius = "10px";
      msg.style.padding    = "14px 18px";
      msg.style.fontWeight = "500";
      msg.style.textAlign  = "center";
      msg.style.marginTop  = "18px";
      msg.textContent      = text;
    }

    //  Campos vacíos 
    if (!name || !email || !password || !confirm) {
      showMsg("❌ Por favor completa todos los campos.", "#ff4444");
      return;
    }

    //  2. Contraseñas no coinciden 
    if (password !== confirm) {
      showMsg("❌ Las contraseñas no coinciden.", "#ff4444");
      return;
    }

    //  3. Contraseña muy corta 
    if (password.length < 6) {
      showMsg("❌ La contraseña debe tener al menos 6 caracteres.", "#ff4444");
      return;
    }

    //  4. Correo ya registrado → NARANJA 
    const existing = JSON.parse(localStorage.getItem("novagames_user"));
    if (existing && existing.email === email) {
      showMsg("⚠️ Este correo ya tiene una cuenta registrada.", "#ffa500");
      return;
    }

    //  5. Guardar usuario 
    const user = { name, email, password };
    localStorage.setItem("novagames_user", JSON.stringify(user));

    // Verificar que se guardó correctamente
    console.log("✅ Usuario guardado:", JSON.parse(localStorage.getItem("novagames_user")));

    showMsg(`✅ ¡Cuenta creada, ${name}! Redirigiendo al login...`, "#00ff88");

    //  6. Barra de progreso + redirect 
    bar.classList.add("show");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fill.style.width = "100%";
      });
    });

    setTimeout(() => {
      window.location.href = "login.html";
    }, 3000);
  });