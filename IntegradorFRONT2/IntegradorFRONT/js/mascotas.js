const API_URL = "http://localhost:8080";
const token = localStorage.getItem("token");

if (!token) {
  alert("⚠️ Debes iniciar sesión para acceder.");
  window.location.href = "login.html";
}

// --- Escucha el formulario ---
const formCliente = document.getElementById("formCliente");

formCliente.addEventListener("submit", async (e) => {
  e.preventDefault();
  guardarCliente();
});

async function guardarCliente() {
  const nombre = document.getElementById("nombreCliente").value.trim();
  const apellido = document.getElementById("apellidoCliente").value.trim();
  const dni = document.getElementById("dniCliente").value.trim();
  const telefono = document.getElementById("telefonoCliente").value.trim();
  const email = document.getElementById("emailCliente").value.trim();

  // === VALIDACIONES ===
  if (!nombre || !apellido || !dni) {
    alert("⚠️ Los campos nombre, apellido y DNI son obligatorios.");
    return;
  }

  if (!/^\d{8}$/.test(dni)) {
    alert("⚠️ El DNI debe contener exactamente 8 dígitos numéricos.");
    return;
  }

  if (telefono && !/^\d{9}$/.test(telefono)) {
    alert("⚠️ El teléfono debe contener 9 dígitos numéricos.");
    return;
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("⚠️ Ingresa un correo electrónico válido.");
    return;
  }

  // === OBJETO CLIENTE ===
  const cliente = { nombre, apellido, dni, telefono, email };

  try {
    const res = await fetch(`${API_URL}/clientes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(cliente),
    });

    if (!res.ok) throw new Error("Error al registrar cliente");

    alert("✅ Cliente registrado correctamente");
    formCliente.reset();
    cargarClientes();

  } catch (error) {
    console.error(error);
    alert("❌ No se pudo registrar el cliente. Verifica la conexión o el backend.");
  }
}

// === GUARDAR MASCOTA ===
async function guardarMascota() {
  const nombre = document.getElementById("nombreMascota").value.trim();
  const especie = document.getElementById("especieMascota").value.trim();
  const raza = document.getElementById("razaMascota").value.trim();
  const edad = document.getElementById("edadMascota").value.trim();
  const peso = document.getElementById("pesoMascota").value.trim();
  const descripcion = document.getElementById("descripcionMascota").value.trim();
  const idCliente = document.getElementById("clienteSelect").value;

  // === VALIDACIONES ===
  if (!nombre || !especie || !idCliente) {
    alert("⚠️ Los campos nombre, especie y propietario son obligatorios.");
    return;
  }

  if (edad && (!/^\d+$/.test(edad) || edad < 0 || edad > 40)) {
    alert("⚠️ La edad debe ser un número válido entre 0 y 40.");
    return;
  }

  if (peso && (!/^\d+(\.\d{1,2})?$/.test(peso) || peso < 0 || peso > 200)) {
    alert("⚠️ El peso debe ser un número válido (ejemplo: 12.5).");
    return;
  }

  const mascota = {
    nombre,
    especie,
    raza,
    edad: edad ? parseInt(edad) : null,
    peso: peso ? parseFloat(peso) : null,
    descripcion,
    propietario: { idCliente: parseInt(idCliente) },
  };

  try {
    const res = await fetch(`${API_URL}/mascotas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(mascota),
    });

    if (!res.ok) throw new Error("Error al registrar mascota");

    alert("✅ Mascota registrada correctamente");
    formMascota.reset();
    document.getElementById("modalMascota").style.display = "none";
    cargarMascotas(); // recarga tabla

  } catch (error) {
    console.error(error);
    alert("❌ No se pudo registrar la mascota. Verifica la conexión o el backend.");
  }
}