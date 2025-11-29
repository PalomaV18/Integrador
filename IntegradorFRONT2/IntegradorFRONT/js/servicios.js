const API_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

if (!token) {
  alert("⚠️ Debes iniciar sesión para acceder.");
  window.location.href = "login.html";
}

// === ELEMENTOS ===
const modal = document.getElementById("modalServicio");
const btnAddServicio = document.getElementById("btnAddServicio");
const closeModal = document.getElementById("closeModalServicio");
const formServicio = document.getElementById("formServicio");

// === ABRIR MODAL ===
btnAddServicio.addEventListener("click", () => {
  modal.style.display = "block";
});

// === CERRAR MODAL ===
closeModal.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// === CARGAR SERVICIOS ===
async function cargarServicios() {
  try {
    const res = await fetch(`${API_URL}/servicios`, {
      headers: { "Authorization": `Bearer ${token}` },
    });

    if (!res.ok) throw new Error("Error al obtener servicios");

    const servicios = await res.json();
    const tbody = document.querySelector("#tablaServicios tbody");
    tbody.innerHTML = "";

    servicios.forEach((s) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${s.nombre}</td>
        <td>S/ ${parseFloat(s.precio).toFixed(2)}</td>
        <td>
          <button class="delete" onclick="eliminarServicio(${s.idServicio})">Eliminar</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert("❌ Error al cargar servicios. Verifica la conexión con el backend.");
  }
}

// === VALIDAR Y GUARDAR SERVICIO ===
formServicio.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombreServicio").value.trim();
  const precio = document.getElementById("precioServicio").value.trim();

  // 🔹 Validaciones
  if (!nombre) {
    alert("⚠️ El nombre del servicio es obligatorio.");
    return;
  }

  if (!/^[a-zA-ZÀ-ÿ0-9\s]{3,100}$/.test(nombre)) {
    alert("⚠️ El nombre solo puede contener letras, números y espacios (mínimo 3 caracteres).");
    return;
  }

  if (!precio || isNaN(precio) || parseFloat(precio) <= 0) {
    alert("⚠️ Ingresa un precio válido mayor a 0.");
    return;
  }

  const servicio = {
    nombre,
    precio: parseFloat(precio),
  };

  try {
    const res = await fetch(`${API_URL}/servicios`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(servicio),
    });

    if (!res.ok) throw new Error("Error al registrar servicio");

    alert("✅ Servicio registrado correctamente");
    formServicio.reset();
    modal.style.display = "none";
    cargarServicios();
  } catch (error) {
    console.error(error);
    alert("❌ Error al registrar el servicio.");
  }
});

// === ELIMINAR SERVICIO ===
async function eliminarServicio(id) {
  if (!confirm("¿Seguro que deseas eliminar este servicio?")) return;

  try {
    const res = await fetch(`${API_URL}/servicios/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` },
    });

    if (res.status === 204) {
      alert("✅ Servicio eliminado correctamente");
      cargarServicios();
    } else {
      alert("❌ No se pudo eliminar el servicio.");
    }
  } catch (error) {
    console.error(error);
    alert("❌ Error al eliminar el servicio.");
  }
}

// === INICIALIZAR ===
document.addEventListener("DOMContentLoaded", cargarServicios);
