// Validación de registro
if (window.location.pathname.includes("registro.html")) {
  document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = document.querySelectorAll("input");
    for (let input of inputs) {
      if (!input.value.trim()) {
        alert("Por favor llene todos los campos.");
        return;
      }
    }

    const dia = parseInt(inputs[2].value.trim());
    const mes = parseInt(inputs[3].value.trim()) - 1;
    const anio = parseInt(inputs[4].value.trim());
    const email = inputs[6].value.trim();
    const password = inputs[7].value.trim();
    const confirmPassword = inputs[8].value.trim();

    // Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    // Validar que el correo sea gmail, hotmail u outlook
    const correoValido = /^[\w.-]+@(?:gmail|hotmail|outlook)\.com$/i;
    if (!correoValido.test(email)) {
      alert("Solo se permiten correos de gmail, hotmail u outlook.");
      return;
    }

    // Validar edad máxima 100 años a la fecha actual
    const hoy = new Date();
    const nacimiento = new Date(anio, mes, dia);
    const edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesDiferencia = hoy.getMonth() - nacimiento.getMonth();
    const diaDiferencia = hoy.getDate() - nacimiento.getDate();
    const edadReal =
      mesDiferencia < 0 || (mesDiferencia === 0 && diaDiferencia < 0)
        ? edad - 1
        : edad;

    if (edadReal < 18 || edadReal > 100) {
      alert(
        "La fecha ingresada no es válida. Solo se permite usuarios con una edad entre 18 y 100 años."
      );
      return;
    }

    alert("Usuario registrado exitosamente.");
  });
}

// --- GEOCODE client-side auth glue ---

// Helper to call API with credentials
async function api(path, options = {}) {
  const res = await fetch("/api/auth" + path, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Error de red");
  return data;
}

// On registro.html: add backend submit
if (window.location.pathname.endsWith("registro.html")) {
  const form = document.getElementById("register-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      // Grab values
      const payload = {
        nombres: document.getElementById("reg-nombres").value.trim(),
        apellidos: document.getElementById("reg-apellidos").value.trim(),
        dia: document.getElementById("reg-dia").value.trim(),
        mes: document.getElementById("reg-mes").value.trim(),
        anio: document.getElementById("reg-anio").value.trim(),
        cedula: document.getElementById("reg-cedula").value.trim(),
        email: document.getElementById("reg-email").value.trim(),
        password: document.getElementById("reg-password").value,
      };
      try {
        await api("/register", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        alert("Usuario registrado exitosamente.");
        window.location.href = "index.html";
      } catch (err) {
        alert(err.message);
      }
    });
  }
}

// On login.html: handle login
if (
  window.location.pathname.endsWith("login.html") ||
  window.location.pathname === "/"
) {
  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      try {
        await api("/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        });
        window.location.href = "index.html";
      } catch (err) {
        alert(err.message);
      }
    });
  }
}

// On index.html/menu_principal: show user or redirect if not logged
async function loadMeIfNeeded() {
  const nameNode = document.getElementById("user-name");
  if (!nameNode) return; // si la página no tiene el nombre, no hacemos nada
  try {
    const me = await api("/me", { method: "GET" });
    nameNode.textContent = me.nombres || me.email || "Usuario";
  } catch {
    // si no hay sesión, redirige al login
    window.location.href = "login.html";
  }
}
loadMeIfNeeded();

// Logout
const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    try {
      await api("/logout", { method: "POST" });
    } finally {
      window.location.href = "login.html";
    }
  });
}
