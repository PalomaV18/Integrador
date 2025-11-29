const API_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

if (!token) {
  alert("⚠️ Debes iniciar sesión para acceder.");
  window.location.href = "login.html";
}

// === ELEMENTOS ===
const modal = document.getElementById("modalCita");
const btnAddCita = document.getElementById("btnAddCita");
const closeModal = document.getElementById("closeModalCita");
const formCita = document.getElementById("formCita");

// === ABRIR / CERRAR MODAL ===
btnAddCita.addEventListener("click", async () => {
  await cargarSelects();
  modal.style.display = "block";
});

closeModal.addEventListener("click", () => (modal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// === CARGAR LISTA DE CITAS ===
async function cargarCitas() {
  try {
    const res = await fetch(`${API_URL}/citas`, {
      headers: { "Authorization": `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Error al obtener citas");

    const citas = await res.json();
    const tbody = document.querySelector("#tablaCitas tbody");
    tbody.innerHTML = "";

    citas.forEach((c) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${c.cliente?.nombre || "-"}</td>
        <td>${c.mascota?.nombre || "-"}</td>
        <td>${c.servicio?.nombre || "-"}</td>
        <td>${c.fecha}</td>
        <td>${c.hora}</td>
        <td>
          <button class="delete" onclick="eliminarCita(${c.idCita})">Eliminar</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert("❌ Error al cargar las citas.");
  }
}

// === CARGAR SELECTS ===
async function cargarSelects() {
  await Promise.all([cargarClientes(), cargarMascotas(), cargarServicios()]);
}

async function cargarClientes() {
  const res = await fetch(`${API_URL}/clientes`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  const clientes = await res.json();
  const select = document.getElementById("clienteSelect");
  select.innerHTML = `<option value="">-- Selecciona cliente --</option>`;
  clientes.forEach((c) => {
    select.innerHTML += `<option value="${c.idCliente}">${c.nombre}</option>`;
  });
}

async function cargarMascotas() {
  const res = await fetch(`${API_URL}/mascotas`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  const mascotas = await res.json();
  const select = document.getElementById("mascotaSelect");
  select.innerHTML = `<option value="">-- Selecciona mascota --</option>`;
  mascotas.forEach((m) => {
    select.innerHTML += `<option value="${m.idMascota}">${m.nombre}</option>`;
  });
}

async function cargarServicios() {
  const res = await fetch(`${API_URL}/servicios`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  const servicios = await res.json();
  const select = document.getElementById("servicioSelect");
  select.innerHTML = `<option value="">-- Selecciona servicio --</option>`;
  servicios.forEach((s) => {
    select.innerHTML += `<option value="${s.idServicio}">${s.nombre}</option>`;
  });
}



// === JOINS  ===



async function guardarCita() {
  const idMascota = selectMascota.value;
  const idServicio = selectServicio.value;
  const fecha = document.getElementById("fechaCita").value;
  const hora = document.getElementById("horaCita").value;
  const observacion = document.getElementById("observacionCita").value.trim();

  // === VALIDACIONES ===
  if (!idMascota || !idServicio || !fecha || !hora) {
    alert("⚠️ Todos los campos son obligatorios.");
    return;
  }

  // Validar fecha (no anterior a hoy)
  const hoy = new Date().toISOString().split("T")[0];
  if (fecha < hoy) {
    alert("⚠️ La fecha no puede ser anterior al día actual.");
    return;
  }

  const cita = {
    fecha,
    hora,
    observacion,
    mascota: { idMascota: parseInt(idMascota) },
    servicio: { idServicio: parseInt(idServicio) }
  };

  try {
    const res = await fetch(`${API_URL}/citas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(cita),
    });

    if (!res.ok) throw new Error("Error al registrar cita");

    alert("✅ Cita registrada correctamente");
    formCita.reset();

  } catch (error) {
    console.error(error);
    alert("❌ No se pudo registrar la cita. Verifica la conexión o el backend.");
  }
}

