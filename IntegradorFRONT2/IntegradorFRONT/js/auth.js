const API_URL = "http://localhost:8080/auth";

// --- LOGIN ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // ✅ Validar campos vacíos
    if (!username || !password) {
      alert("Por favor, completa todos los campos.");
      return;
    } 

    // ✅ Validar contraseña segura
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "⚠️ La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un carácter especial."
      );
      return;
    }

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        alert("❌ Credenciales incorrectas");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      alert("✅ Inicio de sesión exitoso");
      window.location.href = "index.html"; // Redirige al panel principal
    } catch (error) {
      console.error("Error en login:", error);
      alert("Error de conexión con el servidor");
    }
  });
}


// ========== REGISTER ==========
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const firstname = document.getElementById("firstname").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const country = document.getElementById("country").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const msg = document.getElementById("registerMsg");

    // ✅ 1. Validar campos vacíos
    if (!firstname || !lastname || !country || !username || !password) {
      msg.textContent = "⚠️ Todos los campos son obligatorios.";
      msg.style.color = "red";
      return;
    }

    // ✅ 2. Validar correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      msg.textContent = "⚠️ Ingresa un correo electrónico válido.";
      msg.style.color = "red";
      return;
    }

    // ✅ 3. Validar contraseña fuerte
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    if (!passwordRegex.test(password)) {
      msg.textContent =
        "⚠️ La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un carácter especial.";
      msg.style.color = "red";
      return;
    }

    // ✅ 4. Si todo es correcto, registrar usuario
    const user = { username, password, firstname, lastname, country };

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (!res.ok) {
        msg.textContent = "❌ Error al registrar usuario. Intenta con otro correo.";
        msg.style.color = "red";
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);

      msg.textContent = "✅ Registro exitoso. Redirigiendo...";
      msg.style.color = "green";

      setTimeout(() => (window.location.href = "login.html"), 1500);
    } catch (error) {
      console.error("Error en registro:", error);
      msg.textContent = "❌ Error de conexión con el servidor.";
      msg.style.color = "red";
    }
  });
}


