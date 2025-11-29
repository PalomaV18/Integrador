async function loadPage(page) {
  const res = await fetch(`pages/${page}.html`);
  const html = await res.text();
  document.getElementById("content").innerHTML = html;

  document.querySelectorAll(".menu-btn").forEach(btn => btn.classList.remove("active"));
  document.querySelector(`.menu-btn[data-view="${page}"]`).classList.add("active");

  switch (page) {
    case "mascotas": initMascotas(); break;
    case "servicios": initServicios(); break;
    case "citas": initCitas(); break;
    case "facturar": initFacturar(); break;
    case "reportes": initReportes(); break;
    default: break;
  }
}

// Eventos de menú lateral
document.querySelectorAll(".menu-btn").forEach(btn => {
  btn.addEventListener("click", () => loadPage(btn.dataset.view));
});

// Cargar por defecto
loadPage("dashboard");

// Ejemplo módulo de Mascotas
async function initMascotas() {
  try {
    const res = await fetch("http://localhost:8080/api/mascotas");
    const mascotas = await res.json();
    const tbody = document.querySelector("#tablaMascotas tbody");
    tbody.innerHTML = "";
    mascotas.forEach(m => {
      tbody.innerHTML += `
        <tr>
          <td>${m.nombre}</td>
          <td>${m.especie}</td>
          <td>${m.propietario ? m.propietario.nombre : ""}</td>
        </tr>`;
    });
  } catch (err) {
    console.error("Error cargando mascotas:", err);
  }
}


// Verificar token
const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "login.html";
}

// Cerrar sesión
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
});


// placeholders
function initServicios() {}
function initCitas() {}
function initFacturar() {}
function initReportes() {}
