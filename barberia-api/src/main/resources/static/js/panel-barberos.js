(function () {
  const CLAVE_SESION_BARBERO = "the_otro_level_sesion_barbero_activa";

  const selectBarbero = document.getElementById("login-barbero-select");
  const formAuth = document.getElementById("form-auth-barbero");
  const inputPass = document.getElementById("login-password");
  const inputPassConfirm = document.getElementById("login-password-confirm");
  const campoConfirmar = document.getElementById("campo-confirmar-pass");
  const labelPassPrincipal = document.getElementById("label-password-principal");
  const tituloAuth = document.getElementById("titulo-auth");
  const subtituloAuth = document.getElementById("subtitulo-auth");
  const btnSubmitAuth = document.getElementById("btn-submit-auth");
  const msgAuth = document.getElementById("mensaje-auth");

  const vistaLogin = document.getElementById("vista-login-barbero");
  const vistaPanel = document.getElementById("vista-panel-barbero");
  const contenedorPanel = document.getElementById("contenedor-panel-activo");
  const barraSesion = document.getElementById("barbero-sesion-bar");

  if (!selectBarbero || !formAuth || !contenedorPanel || typeof PERFILES_BARBEROS === "undefined") {
    return;
  }

  function obtenerSesionActiva() { return sessionStorage.getItem(CLAVE_SESION_BARBERO) || ""; }
  function establecerSesionActiva(slug) { sessionStorage.setItem(CLAVE_SESION_BARBERO, slug); }
  function limpiarSesionActiva() { sessionStorage.removeItem(CLAVE_SESION_BARBERO); }

  window.alCerrarSesionPortal = async function () { limpiarSesionActiva(); mostrarPantallaLogin(); };

  function actualizarModoFormulario() {
    msgAuth.textContent = "";
    inputPass.value = "";
    inputPassConfirm.value = "";
    tituloAuth.textContent = "Acceso de Barberos";
    subtituloAuth.textContent = "Ingresa con tu usuario y contraseña para administrar tus citas.";
    labelPassPrincipal.textContent = "Contraseña";
    campoConfirmar.style.display = "none";
    inputPassConfirm.required = false;
    btnSubmitAuth.textContent = "Entrar a mi portal";
  }

  function poblarSelectBarberos() {
    selectBarbero.innerHTML = PERFILES_BARBEROS.map(b => `<option value="${b.slug}">${b.nombre}</option>`).join("");
    actualizarModoFormulario();
  }

  window.abrirModalCambiarClave = function (slug) {
    const barbero = PERFILES_BARBEROS.find(b => b.slug === slug);
    if (!barbero) return;
    let backdrop = document.getElementById("modal-clave-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "modal-clave-backdrop";
      backdrop.className = "modal-backdrop";
      backdrop.innerHTML = `
        <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-clave-titulo">
          <div class="modal-header">
            <h3 id="modal-clave-titulo" class="modal-title">Cambiar contraseña</h3>
            <button type="button" class="modal-close" id="modal-clave-cerrar" aria-label="Cerrar">x</button>
          </div>
          <p id="modal-clave-sub" class="modal-sub"></p>
          <form id="modal-clave-form">
            <div class="field"><label for="clave-actual-input">Contraseña actual</label><input type="password" id="clave-actual-input" required /></div>
            <div class="field"><label for="clave-nueva-input">Nueva contraseña (mín. 4 caracteres)</label><input type="password" id="clave-nueva-input" minlength="4" required /></div>
            <div class="field"><label for="clave-confirmar-input">Confirmar nueva contraseña</label><input type="password" id="clave-confirmar-input" minlength="4" required /></div>
            <div id="clave-msg" class="form-msg" style="margin-bottom: 0.75rem;"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-dark btn-sm" id="modal-clave-cancelar">Cancelar</button>
              <button type="submit" class="btn btn-gold btn-sm">Guardar nueva contraseña</button>
            </div>
          </form>
        </div>`;
      document.body.appendChild(backdrop);
    }
    document.getElementById("modal-clave-sub").textContent = `Cuenta de ${barbero.nombre}`;
    document.getElementById("clave-actual-input").value = "";
    document.getElementById("clave-nueva-input").value = "";
    document.getElementById("clave-confirmar-input").value = "";
    const claveMsg = document.getElementById("clave-msg");
    claveMsg.textContent = "";
    const cerrar = () => backdrop.classList.remove("abierto");
    backdrop.onclick = e => { if (e.target === backdrop) cerrar(); };
    document.getElementById("modal-clave-cerrar").onclick = cerrar;
    document.getElementById("modal-clave-cancelar").onclick = cerrar;
    document.getElementById("modal-clave-form").onsubmit = async e => {
      e.preventDefault();
      const actual = document.getElementById("clave-actual-input").value;
      const nueva = document.getElementById("clave-nueva-input").value;
      const confirmar = document.getElementById("clave-confirmar-input").value;
      if (nueva.length < 4) { claveMsg.style.color = "var(--red)"; claveMsg.textContent = "La nueva contraseña debe tener al menos 4 caracteres."; return; }
      if (nueva !== confirmar) { claveMsg.style.color = "var(--red)"; claveMsg.textContent = "Las contraseñas nuevas no coinciden."; return; }
      claveMsg.style.color = "var(--gold)"; claveMsg.textContent = "Actualizando...";
      try {
        await API.cambiarClave(actual, nueva, confirmar);
        claveMsg.style.color = "var(--green)"; claveMsg.textContent = "Contraseña actualizada.";
        setTimeout(cerrar, 700);
      } catch (error) { claveMsg.style.color = "var(--red)"; claveMsg.textContent = error.message || "No se pudo cambiar la contraseña."; }
    };
    backdrop.classList.add("abierto");
    setTimeout(() => document.getElementById("clave-actual-input").focus(), 40);
  };

  async function mostrarPanelAutenticado(slug) {
    const barbero = PERFILES_BARBEROS.find(b => b.slug === slug);
    if (!barbero) { limpiarSesionActiva(); mostrarPantallaLogin(); return; }
    vistaLogin.style.display = "none";
    vistaPanel.style.display = "block";
    establecerSesionActiva(slug);
    barraSesion.innerHTML = `
      <span class="badge">${barbero.nombre}</span>
      <button type="button" class="btn btn-dark btn-sm" onclick="abrirModalCambiarClave('${slug}')">🔑 Cambiar contraseña</button>
      <button type="button" class="btn btn-dark btn-sm" id="btn-salir-panel">Cerrar sesión</button>`;
    document.getElementById("btn-salir-panel").onclick = async () => { try { await API.logout(); } catch (_) {} await window.alCerrarSesionPortal(slug); };
    if (typeof renderPortalIndividual === "function") { await renderPortalIndividual(slug, "contenedor-panel-activo"); }
  }

  function mostrarPantallaLogin() {
    vistaPanel.style.display = "none";
    vistaLogin.style.display = "block";
    barraSesion.innerHTML = "";
    actualizarModoFormulario();
  }

  selectBarbero.addEventListener("change", actualizarModoFormulario);

  formAuth.addEventListener("submit", async e => {
    e.preventDefault();
    const slug = selectBarbero.value;
    const pass = inputPass.value;
    msgAuth.style.color = "var(--gold)"; msgAuth.textContent = "Verificando...";
    try {
      const sesion = await API.login(slug, pass);
      if ((sesion.rol || '').toUpperCase() !== 'BARBERO') {
        await API.logout().catch(() => {});
        msgAuth.style.color = "var(--red)";
        msgAuth.textContent = "Este acceso es solo para barberos. Usa admin.html para administración.";
        return;
      }
      msgAuth.textContent = "";
      await mostrarPanelAutenticado(sesion.slug);
    } catch (error) {
      msgAuth.style.color = "var(--red)";
      msgAuth.textContent = error.message || "No se pudo iniciar sesión.";
    }
  });

  poblarSelectBarberos();
  (async () => {
    const sesionActual = obtenerSesionActiva();
    if (!sesionActual) { mostrarPantallaLogin(); return; }
    try {
      const sesion = await API.me();
      if (sesion.slug !== sesionActual || (sesion.rol || '').toUpperCase() !== 'BARBERO') throw new Error("Sesión no válida");
      await mostrarPanelAutenticado(sesionActual);
    } catch (_) { limpiarSesionActiva(); mostrarPantallaLogin(); }
  })();
})();
