window.API = (function () {
  const BASE = "/api";

  async function request(path, options = {}) {
    const res = await fetch(`${BASE}${path}`, {
      credentials: "same-origin",
      ...options
    });
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json") ? await res.json() : null;

    if (!res.ok) {
      const error = new Error((data && data.error) || `Error HTTP ${res.status}`);
      error.status = res.status;
      error.body = data;
      throw error;
    }
    return data;
  }

  function query(params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        search.set(key, value);
      }
    });
    const text = search.toString();
    return text ? `?${text}` : "";
  }

  function jsonBody(body) {
    return {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    };
  }

  return {
    base: BASE,
    fetchBarberos() { return request("/barberos"); },
    fetchCatalogoPublico() { return request("/public/catalogo"); },
    subirFotoBarbero(slug, archivo) {
      const body = new FormData();
      body.append("foto", archivo);
      return request(`/barberos/${encodeURIComponent(slug)}/foto`, { method: "PUT", body });
    },
    eliminarFotoBarbero(slug) { return request(`/barberos/${encodeURIComponent(slug)}/foto`, { method: "DELETE" }); },
    fetchResumen(barberoId) { return request(`/resumen${query({ barberoId })}`); },
    fetchCitas(filtros = {}) { return request(`/citas${query(filtros)}`); },
    fetchDisponibilidad(barberoId, fecha) { return request(`/citas/disponibilidad${query({ barberoId, fecha })}`); },
    consultarCitas(telefono) { return request(`/citas/consulta${query({ telefono })}`); },
    crearCita(payload) { return request("/citas", { method: "POST", ...jsonBody(payload) }); },
    actualizarEstadoCita(id, estado) { return request(`/citas/${id}/estado${query({ estado })}`, { method: "PATCH" }); },
    reprogramarCita(id, fechaHora) { return request(`/citas/${id}/horario${query({ fechaHora })}`, { method: "PATCH" }); },
    eliminarCita(id) { return request(`/citas/${id}`, { method: "DELETE" }); },
    login(slug, password) { return request("/auth/login", { method: "POST", ...jsonBody({ slug, password }) }); },
    me() { return request("/auth/me"); },
    logout() { return request("/auth/logout", { method: "POST" }); },
    cambiarClave(actual, nueva, confirmacion) { return request("/auth/password", { method: "POST", ...jsonBody({ actual, nueva, confirmacion }) }); },

    adminResumen() { return request("/admin/resumen"); },
    adminListarBarberos() { return request("/admin/barberos"); },
    adminCrearBarbero(payload) { return request("/admin/barberos", { method: "POST", ...jsonBody(payload) }); },
    adminActualizarBarbero(id, payload) { return request(`/admin/barberos/${id}`, { method: "PUT", ...jsonBody(payload) }); },
    adminResetPassword(id, nuevaPassword) { return request(`/admin/barberos/${id}/password`, { method: "PATCH", ...jsonBody({ nuevaPassword }) }); },
    adminCambiarEstado(id, activo) { return request(`/admin/barberos/${id}/estado${query({ activo })}`, { method: "PATCH" }); },
    adminActualizarRedes(id, payload) { return request(`/admin/barberos/${id}/redes`, { method: "PATCH", ...jsonBody(payload) }); },

    adminListarCatalogo(barberoId) { return request(`/admin/catalogo${query({ barberoId })}`); },
    adminActualizarCatalogo(id, payload) { return request(`/admin/catalogo/${id}`, { method: "PUT", ...jsonBody(payload) }); },
    adminSubirFotoCatalogo(id, archivo) { const body = new FormData(); body.append('foto', archivo); return request(`/admin/catalogo/${id}/foto`, { method: "POST", body }); },

    adminListarServicios(barberoId) { return request(`/admin/servicios${query({ barberoId })}`); },
    adminCrearServicio(payload) { return request('/admin/servicios', { method: 'POST', ...jsonBody(payload) }); },
    adminActualizarServicio(id, payload) { return request(`/admin/servicios/${id}`, { method: 'PUT', ...jsonBody(payload) }); },
    adminEliminarServicio(id) { return request(`/admin/servicios/${id}`, { method: 'DELETE' }); },

    adminListarHorarios(barberoId) { return request(`/admin/horarios${query({ barberoId })}`); },
    adminGuardarHorario(payload) { return request('/admin/horarios', { method: 'PUT', ...jsonBody(payload) }); },
    adminListarBloqueos(barberoId) { return request(`/admin/bloqueos${query({ barberoId })}`); },
    adminCrearBloqueo(payload) { return request('/admin/bloqueos', { method: 'POST', ...jsonBody(payload) }); },
    adminEliminarBloqueo(id) { return request(`/admin/bloqueos/${id}`, { method: 'DELETE' }); },

    adminListarAuditoria() { return request('/admin/auditoria'); },
    adminIngresos(fecha) { return request(`/admin/ingresos${query({ fecha })}`); }
  };
})();
