// ============================================================================
// 1. CONFIGURACIÓN GENERAL Y CATÁLOGO DE BARBEROS
// ============================================================================
// Información pública de barberos, especialidades, servicios y WhatsApp
const DEFAULT_PERFILES_BARBEROS = [
 {
    id: 1,
    slug: "angel-daniel-bp",
    nombre: "Angel Daniel DP",
    iniciales: "AD",
    rol: "Barbero Profesional",
    whatsapp: "18094494455",
    whatsappUrl: "https://wa.me/18094494455?s=p",
    instagramUrl: "https://www.instagram.com/theotrolevelbarbershop?knvt=eGk0Ymc4d3IwbDUx",
    telefonoVisible: "809-449-4455",
    bio: "Especialista en degradados limpios, transiciones marcadas con precisión y perfilado de barba con navaja. Cuida cada detalle para lograr un acabado prolijo y duradero.",
    especialidades: ["Corte Completo", "Blowout Fade", "Navaja & Barba", "Diseños Adicionales"],
   servicios: [
  { nombre: "Corte Completo", desc: "Corte completo con acabado limpio y detalle profesional.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/angel-daniel-bp-1.jpg" },
  { nombre: "Mid Fade", desc: "Degradado limpio con transición marcada y acabado a navaja.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/angel-daniel-bp-2.jpg" },
  { nombre: "Low Fade", desc: "Degradado bajo pegado al contorno con transición suave.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/angel-daniel-bp-3.jpg" },
  { nombre: "Blowout", desc: "Degradado con volumen en la parte superior y contornos limpios.", duracion: "45 min", precio: "RD$ 550", img: "/catalogo/angel-daniel-bp-4.jpg" },
  { nombre: "Fade Taper", desc: "Degradado en patillas y nuca manteniendo el largo superior.", duracion: "40 min", precio: "RD$ 450", img: "/catalogo/angel-daniel-bp-5.jpg" },
  { nombre: "Cerquillo y Barba", desc: "Perfilado de cerquillo y arreglo completo de barba con navaja.", duracion: "30 min", precio: "RD$ 350", img: "/catalogo/angel-daniel-bp-6.jpg" },
  { nombre: "Cerquillo", desc: "Marcado y limpieza de frente y contornos.", duracion: "15 min", precio: "RD$ 150", img: "/catalogo/angel-daniel-bp-7.jpg" },
  { nombre: "Cejas", desc: "Limpieza y perfilado definido de cejas.", duracion: "15 min", precio: "RD$ 150", img: "/catalogo/angel-daniel-bp-8.jpg" },
  { nombre: "Diseños Adicionales", desc: "Diseños o líneas extra personalizadas en el corte.", duracion: "20 min", precio: "RD$ 200", img: "/catalogo/angel-daniel-bp-9.jpg" },
  { nombre: "Diseños Complejos", desc: "Diseños o líneas extra personalizadas en el corte.", duracion: "25 min", precio: "RD$ 300", img: "/catalogo/angel-daniel-bp-10.jpg" }
]
  },
  {
    id: 2,
    slug: "juanfry-buret",
    nombre: "Juanfry Buret",
    iniciales: "JB",
    rol: "Barbero Profesional",
    whatsapp: "18098183224",
    whatsappUrl: "https://wa.me/message/EJ55GMPZHFPVG1",
    instagramUrl: "https://www.instagram.com/juanfryrd?evlk=anMxMzVzNG5nbGsx",
    telefonoVisible: "809-818-3224",
    bio: "Enfocado en taper fade, cortes clásicos y estilo urbano con atención cercana y puntualidad. Ideal si buscas un acabado equilibrado, natural y fácil de mantener.",
    especialidades: ["Blow Out", "Mid Fade", "Corte Completo", "Diseños adicionales"],
    servicios: [
  { nombre: "Corte Completo", desc: "Corte completo con acabado limpio y detalle profesional.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/juanfry-buret-1.jpeg" },
  { nombre: "Blow Out", desc: "Degradado con volumen en la parte superior y contornos limpios.", duracion: "45 min", precio: "RD$ 550", img: "/catalogo/juanfry-buret-2.jpeg" },
  { nombre: "Mid Fade", desc: "Degradado a media altura con transición suave y prolija.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/juanfry-buret-3.jpeg" },
  { nombre: "High Fade", desc: "Degradado alto con contraste marcado y acabado limpio.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/juanfry-buret-4.jpeg" },
  { nombre: "Taper Fade", desc: "Degradado limpio con transición definida y acabado a navaja.", duracion: "45 min", precio: "RD$ 500", img: "/catalogo/juanfry-buret-5.jpeg" },
  { nombre: "Barba y Cerquillo", desc: "Arreglo de barba y perfilado de cerquillo con navaja.", duracion: "30 min", precio: "RD$ 350", img: "/catalogo/juanfry-buret-6.jpeg" },
  { nombre: "Cerquillo", desc: "Marcado y limpieza de frente y contornos.", duracion: "15 min", precio: "RD$ 150", img: "/catalogo/juanfry-buret-7.jpeg" },
  { nombre: "Diseños Sencillos", desc: "Limpieza y perfilado definido de cejas.", duracion: "15 min", precio: "RD$ 150", img: "/catalogo/juanfry-buret-8.jpeg" },
  { nombre: "Diseños Adicionales", desc: "Diseños o líneas extra personalizadas en el corte.", duracion: "20 min", precio: "RD$ 200", img: "/catalogo/juanfry-buret-9.jpeg" },
  { nombre: "Diseños Complejos", desc: "Diseños o líneas extra personalizadas en el corte.", duracion: "40 min", precio: "RD$ 450", img: "/catalogo/juanfry-buret-10.jpeg" }
]
  }
];
function generarHoras(inicio, fin, pasoMin){
  const [hi,mi]=inicio.split(':').map(Number); const [hf,mf]=fin.split(':').map(Number);
  const res=[]; let m=hi*60+mi; const end=hf*60+mf; while(m < end){ const hh=String(Math.floor(m/60)).padStart(2,'0'); const mm=String(m%60).padStart(2,'0'); res.push(`${hh}:${mm}`); m+=pasoMin; } return res;
}
const HORAS_DISPONIBLES = generarHoras('09:00','22:00',30);

let PERFILES_BARBEROS = JSON.parse(JSON.stringify(DEFAULT_PERFILES_BARBEROS));

function _iniciales(nombre) {
  return String(nombre || '').trim().split(/\s+/).slice(0,2).map(p => p[0] || '').join('').toUpperCase() || 'BR';
}
function _telVisible(v) {
  const d = String(v || '').replace(/\D/g,'');
  if (d.length === 10) return `${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}`;
  if (d.length === 11 && d.startsWith('1')) return `${d.slice(1,4)}-${d.slice(4,7)}-${d.slice(7)}`;
  return v || '';
}
function _waUrl(whatsapp) {
  const d = String(whatsapp || '').replace(/\D/g,'');
  return d ? `https://wa.me/${d}` : '';
}
function _precioTexto(v){ const n=Number(v||0); return 'RD$ ' + n.toLocaleString('es-DO',{maximumFractionDigits:0}); }
async function sincronizarBarberosDesdeApi() {
  if (!window.API || typeof API.fetchBarberos !== 'function') return;
  try {
    const remotos = await API.fetchBarberos();
    if (!Array.isArray(remotos) || !remotos.length) return;
    PERFILES_BARBEROS = remotos.map(r => {
      const local = DEFAULT_PERFILES_BARBEROS.find(d => d.slug === r.slug) || {};
      const tel = r.telefonoWhatsapp || local.whatsapp || '';
      return {
        ...local,
        id: r.id,
        slug: r.slug,
        nombre: r.nombre || local.nombre || r.slug,
        iniciales: _iniciales(r.nombre || local.nombre),
        rol: r.especialidad || local.rol || 'Barbero Profesional',
        whatsapp: String(tel).replace(/\D/g,''),
        whatsappUrl: _waUrl(tel),
        instagramUrl: r.instagramUrl || local.instagramUrl || '',
        telefonoVisible: _telVisible(tel),
        bio: local.bio || `Barbero profesional en THE OTRO LEVEL.`,
        especialidades: local.especialidades || [r.especialidad || 'Barberia'],
        servicios: local.servicios || []
      };
    });
  } catch (_) { /* fallback local */ }
}

async function sincronizarCatalogoPublico() {
  if (!window.API || typeof API.fetchCatalogoPublico !== 'function') return;
  try {
    const data = await API.fetchCatalogoPublico();
    if (!Array.isArray(data) || !data.length) return;
    PERFILES_BARBEROS = PERFILES_BARBEROS.map(local => {
      const remoto = data.find(d => d.slug === local.slug || Number(d.id) === Number(local.id));
      if (!remoto) return local;
      const tel = remoto.telefonoWhatsapp || local.whatsapp || '';
      let servicios = local.servicios || [];
      if (Array.isArray(remoto.servicios) && remoto.servicios.length) {
        servicios = remoto.servicios.map((s, idx) => {
          const prev = (local.servicios || [])[idx] || {};
          return { nombre: s.nombre || prev.nombre || 'Servicio', desc: s.descripcion || prev.desc || '', duracion: (s.duracionMinutos ? `${s.duracionMinutos} min` : prev.duracion || '30 min'), precio: (s.precio != null ? _precioTexto(s.precio) : prev.precio || 'RD$ 0'), img: prev.img || '' };
        });
      }
      if (Array.isArray(remoto.catalogo) && remoto.catalogo.length) {
        servicios = (servicios || []).map((s, idx) => {
          const c = remoto.catalogo[idx] || remoto.catalogo.find(x => (x.nombre||'').toLowerCase() === (s.nombre||'').toLowerCase());
          return { ...s, nombre: (c && c.nombre) ? c.nombre : s.nombre, img: (c && c.imagenUrl) ? c.imagenUrl : s.img, desc: (c && c.descripcion) ? c.descripcion : s.desc };
        });
        if (remoto.catalogo.length > servicios.length) {
          remoto.catalogo.slice(servicios.length).forEach(c => servicios.push({ nombre: c.nombre || 'Corte', desc: c.descripcion || '', duracion: '30 min', precio: 'RD$ 0', img: c.imagenUrl || '' }));
        }
      }
      return {
        ...local,
        nombre: remoto.nombre || local.nombre,
        iniciales: _iniciales(remoto.nombre || local.nombre),
        rol: remoto.especialidad || local.rol,
        whatsapp: String(tel).replace(/\D/g,''),
        whatsappUrl: _waUrl(tel),
        instagramUrl: remoto.instagramUrl || local.instagramUrl || '',
        telefonoVisible: _telVisible(tel),
        servicios
      };
    });
  } catch (_) { /* fallback local */ }
}
let barberoActivoId = 1;
let filtroAgendaBarberoId = null;

// ============================================================================
// 2. SESIÓN PRIVADA POR BARBERO (COMPATIBLE CON panel-barberos.js)
// ============================================================================
function estaAutenticado(slug) {
  return sessionStorage.getItem("the_otro_level_sesion_barbero_activa") === slug;
}

function marcarAutenticado(slug) {
  sessionStorage.setItem("the_otro_level_sesion_barbero_activa", slug);
}

async function cerrarSesionBarbero(slug, contenedorId) {
  try {
    await API.logout();
  } catch (_) {}
  sessionStorage.removeItem("the_otro_level_sesion_barbero_activa");
  if (typeof window.alCerrarSesionPortal === "function") {
    window.alCerrarSesionPortal(slug);
    return;
  }
  if (typeof renderPortalIndividual === "function") {
    await renderPortalIndividual(slug, contenedorId);
  }
}

// ============================================================================
// 3. FOTOS DE PERFIL Y ENLACES DE WHATSAPP
// ============================================================================
const API_BASE_URL = (window.API && typeof window.API.base === "string") ? window.API.base : "/api";
function versionFoto(slug) {
  return window.__FOTO_VERSION__?.[slug] || "";
}

function urlFotoBarbero(slug) {
  const v = versionFoto(slug);
  const base = `${API_BASE_URL}/barberos/${encodeURIComponent(slug)}/foto`;
  return v ? `${base}?v=${encodeURIComponent(v)}` : base;
}

function marcarFotoActualizada(slug) {
  window.__FOTO_VERSION__ = window.__FOTO_VERSION__ || {};
  window.__FOTO_VERSION__[slug] = Date.now();
}

function limpiarFotoActualizada(slug) {
  if (window.__FOTO_VERSION__) {
    delete window.__FOTO_VERSION__[slug];
  }
}

function avatarHTML(barbero) {
  const slug = escaparCatalogo(barbero.slug);
  const nombre = escaparCatalogo(barbero.nombre);
  return `
    <div class="barber-avatar-wrap">
      <img src="${urlFotoBarbero(barbero.slug)}" alt="${nombre}" class="barber-avatar"
        data-foto-slug="${slug}" onerror="mostrarInicialesAvatar(this)" />
      <div class="barber-avatar barber-avatar-fallback" data-foto-fallback="${slug}" style="display:none;">${barbero.iniciales}</div>
    </div>
  `;
}

function mostrarInicialesAvatar(img) {
  img.style.display = "none";
  const fallback = img.parentElement?.querySelector(".barber-avatar-fallback");
  if (fallback) {
    fallback.style.display = "flex";
  }
}

function restaurarAvatarFoto(slug) {
  const img = document.querySelector(`img[data-foto-slug="${CSS.escape(slug)}"]`);
  const fallback = document.querySelector(`[data-foto-fallback="${CSS.escape(slug)}"]`);
  if (img) {
    img.style.display = "";
    img.src = urlFotoBarbero(slug);
  }
  if (fallback) {
    fallback.style.display = "none";
  }
}

function ocultarAvatarFoto(slug) {
  const img = document.querySelector(`img[data-foto-slug="${CSS.escape(slug)}"]`);
  const fallback = document.querySelector(`[data-foto-fallback="${CSS.escape(slug)}"]`);
  if (img) img.style.display = "none";
  if (fallback) fallback.style.display = "flex";
}

function linkWhatsApp(barbero, servicioTexto = "") {
  if (barbero.whatsappUrl && barbero.whatsappUrl.trim() !== "") {
    return barbero.whatsappUrl.trim();
  }
  const msg = servicioTexto
    ? `Hola ${barbero.nombre}, quiero consultar disponibilidad para "${servicioTexto}" en THE OTRO LEVEL.`
    : `Hola ${barbero.nombre}, te escribo desde THE OTRO LEVEL para agendar o consultar mi turno.`;
  return `https://wa.me/${barbero.whatsapp || ""}?text=${encodeURIComponent(msg)}`;
}

function linkWhatsAppCliente(cita, barberoNombre) {
  const digitos = String(cita.telefono || "").replace(/\D/g, "");
  if (!digitos) return "";
  const numero = digitos.length === 10 ? `1${digitos}` : digitos;
  const texto = `Hola ${cita.clienteNombre}, te escribe ${barberoNombre} de THE OTRO LEVEL sobre tu cita de "${cita.servicio}" (${cita.fechaHora}).`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

function linkInstagram(barbero) {
  return String(barbero?.instagramUrl || "").trim();
}

function numeroWhatsAppBarbero(barbero) {
  const directo = String(barbero?.whatsapp || "").replace(/\D/g, "");
  if (directo) return directo;
  const desdeUrl = String(barbero?.whatsappUrl || "").match(/wa\.me\/(\d+)/);
  if (desdeUrl) return desdeUrl[1];
  const visible = String(barbero?.telefonoVisible || "").replace(/\D/g, "");
  return visible.length === 10 ? `1${visible}` : visible;
}

function formatearHora12h(hora24) {
  const [horas, minutos] = String(hora24).split(":").map(Number);
  if (!Number.isFinite(horas) || !Number.isFinite(minutos)) return String(hora24);
  const sufijo = horas >= 12 ? "PM" : "AM";
  const hora12 = horas % 12 || 12;
  return `${String(hora12).padStart(2, "0")}:${String(minutos).padStart(2, "0")} ${sufijo}`;
}

async function copiarTextoComprobante(texto) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch (_) {}
  const temporal = document.createElement("textarea");
  temporal.value = texto;
  temporal.setAttribute("readonly", "");
  temporal.style.position = "fixed";
  temporal.style.top = "-1000px";
  document.body.appendChild(temporal);
  temporal.select();
  let copiado = false;
  try {
    copiado = document.execCommand("copy");
  } catch (_) {}
  temporal.remove();
  return copiado;
}

function mostrarComprobanteCita(datos) {
  const contenedor = document.getElementById("comprobante-cita");
  if (!contenedor) return;

  const texto = [
    "✅ *COMPROBANTE DE CITA - THE OTRO LEVEL* 💈",
    `📌 *Cita #:* ${datos.id}`,
    `✂️ *Barbero:* ${datos.barbero}`,
    `👤 *Cliente:* ${datos.cliente}`,
    `💈 *Servicio:* ${datos.servicio}`,
    `📅 *Fecha:* ${datos.fecha}`,
    `⏰ *Hora:* ${datos.hora}`
  ].join("\n");

  contenedor.hidden = false;
  contenedor.innerHTML = `
    <div class="comprobante-titulo">✅ Comprobante de cita 💈</div>
    <pre id="texto-comprobante" class="comprobante-texto"></pre>
    <div class="comprobante-acciones">
      <button type="button" class="btn btn-secondary btn-sm" id="btn-copiar-comprobante">Copiar comprobante</button>
      <a class="btn btn-whatsapp btn-sm" id="btn-whatsapp-comprobante" target="_blank" rel="noopener">Enviar por WhatsApp</a>
    </div>
  `;

  contenedor.querySelector("#texto-comprobante").textContent = texto;

  const botonCopiar = contenedor.querySelector("#btn-copiar-comprobante");
  let temporizadorCopiado = null;
  botonCopiar.addEventListener("click", async () => {
    const copiado = await copiarTextoComprobante(texto);
    if (!copiado) {
      botonCopiar.textContent = "No se pudo copiar";
      return;
    }
    botonCopiar.textContent = "¡Copiado!";
    clearTimeout(temporizadorCopiado);
    temporizadorCopiado = setTimeout(() => {
      botonCopiar.textContent = "Copiar comprobante";
    }, 2000);
  });

  const barbero = PERFILES_BARBEROS.find(b => b.id === Number(datos.barberoId));
  const numero = numeroWhatsAppBarbero(barbero);
  const enlaceWhatsApp = contenedor.querySelector("#btn-whatsapp-comprobante");
  if (numero) {
    enlaceWhatsApp.href = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  } else {
    enlaceWhatsApp.remove();
  }
}
// ============================================================================
// 4. NOTAS INTERNAS POR CITA (localStorage)
// ============================================================================
function obtenerNotasCitas(slug) {
  try {
    const raw = localStorage.getItem(`the_otro_level_notas_${slug}`);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === "object" ? obj : {};
  } catch (_) {
    return {};
  }
}

function guardarNotaCita(slug, citaId, nota) {
  const notas = obtenerNotasCitas(slug);
  const limpia = String(nota || "").trim();
  if (limpia) {
    notas[String(citaId)] = limpia;
  } else {
    delete notas[String(citaId)];
  }
  localStorage.setItem(`the_otro_level_notas_${slug}`, JSON.stringify(notas));
}

// ============================================================================
// MODAL DINÁMICO PARA AGREGAR / EDITAR NOTAS INTERNAS EN CITAS
// ============================================================================
let estadoNotaCita = null;

function asegurarModalNota() {
  let backdrop = document.getElementById("modal-nota-backdrop");
  if (backdrop) return backdrop;

  backdrop = document.createElement("div");
  backdrop.id = "modal-nota-backdrop";
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-nota-titulo">
      <div class="modal-header">
        <h3 id="modal-nota-titulo" class="modal-title">📝 Nota interna de la cita</h3>
        <button type="button" class="modal-close" id="modal-nota-cerrar" aria-label="Cerrar">✕</button>
      </div>
      <p id="modal-nota-sub" class="modal-sub"></p>

      <form id="modal-nota-form">
        <div class="field">
          <label for="modal-nota-texto">Nota privada del barbero</label>
          <textarea
            id="modal-nota-texto"
            rows="3"
            placeholder="Ej. Cliente prefiere degradado bajo, llegar 5 min antes..."
            style="width:100%;resize:vertical;"
          ></textarea>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-danger-outline btn-sm" id="modal-nota-limpiar">Quitar nota</button>
          <button type="button" class="btn btn-dark btn-sm" id="modal-nota-cancelar">Cancelar</button>
          <button type="submit" class="btn btn-gold btn-sm" id="modal-nota-guardar">Guardar nota</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const cerrar = () => {
    backdrop.classList.remove("abierto");
    estadoNotaCita = null;
  };

  const refrescarPortal = async ({ barberoId, slug }) => {
    const barbero = PERFILES_BARBEROS.find(b => b.id === Number(barberoId));
    await cargarDatosPortal(barberoId, slug, barbero ? barbero.nombre : "");
  };

  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) cerrar();
  });
  document.getElementById("modal-nota-cerrar").addEventListener("click", cerrar);
  document.getElementById("modal-nota-cancelar").addEventListener("click", cerrar);

  document.getElementById("modal-nota-limpiar").addEventListener("click", async () => {
    if (!estadoNotaCita) return;
    const { citaId, slug } = estadoNotaCita;
    guardarNotaCita(slug, citaId, "");
    const ctx = { ...estadoNotaCita };
    cerrar();
    await refrescarPortal(ctx);
  });

  document.getElementById("modal-nota-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!estadoNotaCita) return;

    const { citaId, slug } = estadoNotaCita;
    const texto = document.getElementById("modal-nota-texto").value;
    guardarNotaCita(slug, citaId, texto);
    const ctx = { ...estadoNotaCita };
    cerrar();
    await refrescarPortal(ctx);
  });

  return backdrop;
}

window.editarNotaCita = function(citaId, barberoId, slug) {
  const backdrop = asegurarModalNota();
  const notas = obtenerNotasCitas(slug);
  const actual = notas[String(citaId)] || "";

  estadoNotaCita = { citaId, barberoId, slug };

  document.getElementById("modal-nota-titulo").textContent = actual
    ? "✏️ Editar nota de la cita"
    : "📝 Agregar nota a la cita";
  document.getElementById("modal-nota-sub").textContent = `Cita #${citaId} · Solo visible en este portal`;

  const textarea = document.getElementById("modal-nota-texto");
  textarea.value = actual;

  backdrop.classList.add("abierto");
  setTimeout(() => textarea.focus(), 40);
};

// ============================================================================
// 5. DÍAS NO LABORABLES POR BARBERO (localStorage + BLOQUEO EN AGENDA)
// ============================================================================
function obtenerDiasNoLaborables(slug) {
  try {
    const raw = localStorage.getItem(`the_otro_level_dias_no_laborables_${slug}`);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function guardarDiasNoLaborables(slug, fechas) {
  const unicas = [...new Set(fechas)].sort();
  localStorage.setItem(`the_otro_level_dias_no_laborables_${slug}`, JSON.stringify(unicas));
}

function esDiaNoLaborable(barberoId, fechaStr) {
  if (!fechaStr) return false;
  const perfil = PERFILES_BARBEROS.find(b => b.id === Number(barberoId));
  if (!perfil) return false;
  return obtenerDiasNoLaborables(perfil.slug).includes(fechaStr);
}

window.agregarDiaNoLaborable = function(slug, contenedorId) {
  const input = document.getElementById(`fecha-bloqueo-${slug}`);
  const msg = document.getElementById(`msg-bloqueo-${slug}`);
  if (!input || !input.value) return;

  const actual = obtenerDiasNoLaborables(slug);
  if (actual.includes(input.value)) {
    if (msg) {
      msg.style.color = "var(--gold)";
      msg.textContent = "Ese día ya está marcado como no laborable.";
    }
    return;
  }

  actual.push(input.value);
  guardarDiasNoLaborables(slug, actual);
  if (msg) {
    msg.style.color = "var(--green)";
    msg.textContent = `Día ${input.value} marcado como no laborable.`;
  }
  renderPortalIndividual(slug, contenedorId);
};

window.quitarDiaNoLaborable = function(slug, fecha, contenedorId) {
  const filtradas = obtenerDiasNoLaborables(slug).filter(f => f !== fecha);
  guardarDiasNoLaborables(slug, filtradas);
  renderPortalIndividual(slug, contenedorId);
};

// ============================================================================
// 6. NAVEGACIÓN ENTRE VISTAS DEL PORTAL PÚBLICO (index.html)
// ============================================================================
function mostrarVista(nombreVista, scrollId = null) {
  const vistas = document.querySelectorAll(".vista");
  if (!vistas.length) return;

  vistas.forEach(v => v.classList.remove("activa"));
  const target = document.getElementById(`vista-${nombreVista}`);
  if (target) target.classList.add("activa");

  document.querySelectorAll(".nav-btn[data-vista]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.vista === nombreVista && !btn.dataset.scroll);
  });

  if (scrollId) {
    setTimeout(() => {
      document.getElementById(scrollId)?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (nombreVista === "agendar" && typeof renderGrillaHoras === "function") {
    renderGrillaHoras();
  }
  if (nombreVista === "catalogo" && typeof renderCatalogoCortes === "function") {
    renderCatalogoCortes();
  }
}

document.querySelectorAll("[data-vista]").forEach(el => {
  el.addEventListener("click", e => {
    const vista = el.dataset.vista;
    if (!vista || !document.getElementById(`vista-${vista}`)) return;
    e.preventDefault();
    mostrarVista(vista, el.dataset.scroll || null);
  });
});

document.querySelectorAll("[data-ir-vista]").forEach(btn => {
  btn.addEventListener("click", () => {
    const vista = btn.dataset.irVista;
    if (vista && document.getElementById(`vista-${vista}`)) {
      mostrarVista(vista);
    }
  });
});

// ============================================================================
// 7. RENDERIZADO PÚBLICO DE BARBEROS Y SERVICIOS (AFUERA DE LOS PORTALES)
// ============================================================================
function renderPreviewBarberos() {
  const cont = document.getElementById("preview-barberos");
  if (!cont) return;

  cont.innerHTML = PERFILES_BARBEROS.map(b => `
    <div class="barber-card">
      <div class="barber-top">
        ${avatarHTML(b)}
        <div>
          <div class="barber-name">${b.nombre}</div>
          <div class="barber-meta">${b.rol}</div>
          <div class="barber-phone">${b.telefonoVisible}</div>
        </div>
      </div>
      <p class="barber-bio">${b.bio}</p>
      <div class="badges">
        ${b.especialidades.map(e => `<span class="badge">${e}</span>`).join("")}
      </div>
            <div class="barber-btns">
        <a href="${linkWhatsApp(b)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>
        <button type="button" class="btn btn-gold btn-sm" onclick="irAgendarConBarbero('${b.slug}')">Agendar cita</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="irCatalogoConBarbero('${b.slug}')">🖼️ Catálogo</button>
      </div>
    </div>
  `).join("");
}

function renderBarberosDetalle() {
  const cont = document.getElementById("barberos-detalle-grid");
  if (!cont) return;

  cont.innerHTML = PERFILES_BARBEROS.map(b => `
    <article class="barber-card">
      <div class="barber-top">
        ${avatarHTML(b)}
        <div>
          <div class="barber-name">${b.nombre}</div>
          <div class="barber-meta">${b.rol}</div>
          <div class="barber-phone">Tel / WhatsApp: ${b.telefonoVisible}</div>
        </div>
      </div>

      <p class="barber-bio">${b.bio}</p>

      <div class="badges">
        ${b.especialidades.map(esp => `<span class="badge">${esp}</span>`).join("")}
      </div>

            <div class="barber-btns">
        <a href="${linkWhatsApp(b)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>
        <button type="button" class="btn btn-gold btn-sm" onclick="irAgendarConBarbero('${b.slug}')">Agendar cita</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="irCatalogoConBarbero('${b.slug}')">🖼️ Catálogo</button>
      </div>
    </article>
  `).join("");
}

window.quitarFotoBarbero = function(slug) {
  limpiarFotoActualizada(slug);
  ocultarAvatarFoto(slug);
};

function renderTodoPerfil() {
  renderPreviewBarberos();
  renderBarberosDetalle();
}

function renderServiciosPorBarbero() {
  const cont = document.getElementById("servicios-por-barbero-grid");
  if (!cont) return;

  cont.innerHTML = PERFILES_BARBEROS.map(b => `
    <section class="barber-card">
      <div class="barber-top">
        ${avatarHTML(b)}
        <div style="flex:1">
          <div class="barber-name">${b.nombre}</div>
          <div class="barber-phone">${b.rol} · ${b.telefonoVisible}</div>
        </div>
        <a href="${linkWhatsApp(b)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>
      </div>

      <div>
        ${b.servicios.map(s => `
          <div class="service-row">
            <div>
              <h4>${s.nombre}</h4>
              <p>${s.desc}</p>
            </div>
            <div class="service-right">
              <div class="service-price">${s.precio}</div>
              <div class="service-dur">${s.duracion}</div>
              <button type="button" class="btn btn-gold btn-sm" onclick="irAgendarServicio('${b.slug}', '${s.nombre.replace(/'/g, "\\'")}')">
                Agendar
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function escaparCatalogo(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderCatalogoCortes() {
  const cont = document.getElementById("catalogoGrid");
  if (!cont) return;

  cont.innerHTML = PERFILES_BARBEROS.map(b => {
    const cortes = (b.servicios || []).slice(0, 10);

    return `
      <section class="catalogo-barbero-bloque">
        <div class="catalogo-barbero-head">
          ${avatarHTML(b)}
          <div class="catalogo-barbero-nombre">${escaparCatalogo(b.nombre)}</div>
          ${linkInstagram(b) ? `<a href="${escaparCatalogo(linkInstagram(b))}" target="_blank" rel="noopener" class="btn btn-instagram btn-sm" aria-label="Instagram de ${escaparCatalogo(b.nombre)}">Instagram</a>` : ""}
        </div>

        <div class="catalogo-cortes-grid">
          ${cortes.map((s, idx) => {
            const imgSrc = s.img || `/catalogo/${b.slug}-${idx + 1}.jpg`;
            return `
              <figure class="catalogo-foto-card">
                <img
                  src="${escaparCatalogo(imgSrc)}"
                  alt="${escaparCatalogo(s.nombre)}"
                  loading="lazy"
                  onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                />
                <div class="catalogo-foto-placeholder" style="display:none;">✂️</div>
                <figcaption class="catalogo-foto-nombre">${escaparCatalogo(s.nombre)}</figcaption>
              </figure>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function inicializarCatalogoCortes() {
  renderCatalogoCortes();
}

window.irAgendarConBarbero = function(slug) {
  const perfil = PERFILES_BARBEROS.find(p => p.slug === slug);
  if (perfil) {
    barberoActivoId = perfil.id;
    filtroAgendaBarberoId = perfil.id;
    sincronizarSelectBarbero();
    poblarServiciosDelBarbero();
    renderChipsAgenda();
  }
  mostrarVista("agendar");
};

window.irCatalogoConBarbero = function(slug) {
  mostrarVista("catalogo");
  setTimeout(() => {
    const card = document.querySelector(`[data-catalogo-slug="${CSS.escape(slug)}"]`);
    if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 60);
};

window.irAgendarServicio = function(slug, nombreServicio) {
  irAgendarConBarbero(slug);
  const selServicio = document.getElementById("select-servicio");
  if (selServicio) {
    selServicio.value = nombreServicio;
  }
};

// ============================================================================
// 8. AGENDA PÚBLICA DE CLIENTES Y CREACIÓN DE CITAS
// ============================================================================
const selectBarbero = document.getElementById("select-barbero");
const selectServicio = document.getElementById("select-servicio");
const inputFecha = document.getElementById("input-fecha");
const grillaHoras = document.getElementById("grilla-horas");
const inputHoraHidden = document.getElementById("input-hora-seleccionada");
const formAgendar = document.getElementById("form-agendar");

const inputCliente = document.getElementById("input-cliente");
const inputTelefono = document.getElementById("input-telefono");

inputCliente?.addEventListener("input", () => {
  inputCliente.value = inputCliente.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "");
});

inputTelefono?.addEventListener("input", () => {
  inputTelefono.value = inputTelefono.value.replace(/\D/g, "").slice(0, 10);
});

function formatearFechaLocal(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatearHora12h(hora24) {
  const [hStr, minStr] = hora24.split(":");
  let h = Number(hStr);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${minStr} ${ampm}`;
}
function formatearFechaHoraAmigable(fechaHoraStr) {
  if (typeof fechaHoraStr !== "string" || fechaHoraStr.length < 16) {
    return fechaHoraStr || "";
  }
  const fecha = fechaHoraStr.slice(0, 10);
  const hora24 = fechaHoraStr.slice(11, 16);
  return `${fecha} · ${formatearHora12h(hora24)}`;
}



function sincronizarSelectBarbero() {
  if (!selectBarbero) return;
  selectBarbero.innerHTML = PERFILES_BARBEROS.map(b =>
    `<option value="${b.id}">${b.nombre}</option>`
  ).join("");
  selectBarbero.value = String(barberoActivoId);
}

function poblarServiciosDelBarbero() {
  if (!selectBarbero || !selectServicio) return;
  const idActual = Number(selectBarbero.value) || barberoActivoId;
  const perfil = PERFILES_BARBEROS.find(p => p.id === idActual) || PERFILES_BARBEROS[0];
  selectServicio.innerHTML = perfil.servicios.map(s =>
    `<option value="${s.nombre}">${s.nombre} (${s.precio})</option>`
  ).join("");
}

function renderChipsAgenda() {
  const cont = document.getElementById("filtro-barberos-chips");
  if (!cont) return;

  cont.innerHTML = [
    `<button type="button" class="chip ${filtroAgendaBarberoId === null ? "active" : ""}" onclick="cambiarFiltroAgenda(null)">Todos</button>`,
    ...PERFILES_BARBEROS.map(b => `
      <button type="button" class="chip ${filtroAgendaBarberoId === b.id ? "active" : ""}" onclick="cambiarFiltroAgenda(${b.id})">${b.nombre}</button>
    `)
  ].join("");

  const sub = document.getElementById("subtitulo-agenda");
  if (sub) {
    if (filtroAgendaBarberoId === null) {
      sub.textContent = "Reserva pública · THE OTRO LEVEL";
    } else {
      const b = PERFILES_BARBEROS.find(x => x.id === filtroAgendaBarberoId);
      sub.textContent = b ? `Reservando con ${b.nombre}` : "Reserva pública";
    }
  }
}

window.cambiarFiltroAgenda = async function(id) {
  filtroAgendaBarberoId = id;
  if (id !== null) {
    barberoActivoId = id;
    sincronizarSelectBarbero();
    poblarServiciosDelBarbero();
  }
  renderChipsAgenda();
  await renderGrillaHoras();
};

async function renderGrillaHoras() {
  if (!selectBarbero || !inputFecha || !grillaHoras || !inputHoraHidden) return;

  const ahora = new Date();
  const hoyStr = formatearFechaLocal(ahora);
  inputFecha.min = hoyStr;

  const barberoId = Number(selectBarbero.value);
  const fecha = inputFecha.value;
  inputHoraHidden.value = "";

  if (!fecha) {
    grillaHoras.innerHTML = `<p class="barber-bio" style="grid-column: 1 / -1;">Selecciona una fecha para ver las horas disponibles.</p>`;
    return;
  }

  // Bloqueo si el día elegido es anterior a hoy
  if (fecha < hoyStr) {
    grillaHoras.innerHTML = `<p class="barber-bio" style="grid-column: 1 / -1;">No puedes agendar citas en fechas pasadas (${fecha}). Elige hoy o una fecha futura.</p>`;
    return;
  }

  // Bloqueo si el barbero marcó esa fecha como no laborable
  if (esDiaNoLaborable(barberoId, fecha)) {
    grillaHoras.innerHTML = `<p class="barber-bio" style="grid-column: 1 / -1;">Este barbero no trabaja en la fecha seleccionada (${fecha}). Elige otro día.</p>`;
    return;
  }

  let horasOcupadas = new Set();
  try {
    horasOcupadas = new Set(await API.fetchDisponibilidad(barberoId, fecha));
  } catch (_) {}
  const esHoy = fecha === hoyStr;
  const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();

  function esHoraPasada(hora24) {
    if (!esHoy) return false;
    const [hStr, mStr] = hora24.split(":");
    const minutosSlot = Number(hStr) * 60 + Number(mStr || 0);
    return minutosSlot <= minutosActuales;
  }

  grillaHoras.innerHTML = HORAS_DISPONIBLES.map(hora => {
    const ocupada = horasOcupadas.has(hora);
    const pasada = esHoraPasada(hora);
    const noDisponible = ocupada || pasada;
    const tituloExtra = pasada ? `title="Hora ya pasada"` : ocupada ? `title="Hora reservada"` : "";

    return `
      <button
        type="button"
        class="slot-btn ${noDisponible ? "ocupada" : ""}"
        ${noDisponible ? "disabled" : ""}
        ${tituloExtra}
        data-hora="${hora}"
      >
        ${formatearHora12h(hora)}
      </button>
    `;
  }).join("");

  grillaHoras.querySelectorAll(".slot-btn:not(.ocupada)").forEach(btn => {
    btn.addEventListener("click", () => {
      grillaHoras.querySelectorAll(".slot-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      inputHoraHidden.value = btn.dataset.hora;
    });
  });
}

if (formAgendar) {
  formAgendar.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("mensaje-form");
    if (!msg) return;
    msg.textContent = "";
    const comprobante = document.getElementById("comprobante-cita");
    if (comprobante) {
      comprobante.hidden = true;
      comprobante.innerHTML = "";
    }

    const hora = inputHoraHidden.value;
    if (!hora) {
      msg.style.color = "var(--red)";
      msg.textContent = "Selecciona una hora disponible en la grilla.";
      return;
    }

    // --- AQUÍ VA EL REFUERZO (justo antes de construir payload) ---
    const nombreLimpio = (inputCliente?.value || "").trim();
const telefonoLimpio = (inputTelefono?.value || "").trim();

if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{2,80}$/.test(nombreLimpio)) {
  msg.style.color = "var(--red)";
  msg.textContent = "El nombre solo debe contener letras y espacios (mínimo 2 caracteres).";
  inputCliente?.focus();
  return;
}

if (!/^\d{10}$/.test(telefonoLimpio)) {
  msg.style.color = "var(--red)";
  msg.textContent = "El teléfono solo debe contener 10 dígitos numéricos.";
  inputTelefono?.focus();
  return;
}
    const ahora = new Date();
    const hoyStr = formatearFechaLocal(ahora);
    const fechaElegida = inputFecha.value;

    if (!fechaElegida || fechaElegida < hoyStr) {
      msg.style.color = "var(--red)";
      msg.textContent = "No puedes agendar en una fecha pasada.";
      return;
    }

    const [hElegida, mElegida] = hora.split(":").map(Number);
    const minutosElegidos = hElegida * 60 + (mElegida || 0);
    const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();

    if (fechaElegida === hoyStr && minutosElegidos <= minutosActuales) {
      msg.style.color = "var(--red)";
      msg.textContent = "Esa hora ya pasó. Elige una hora posterior a la actual.";
      await renderGrillaHoras();
      return;
    }
    // --- FIN DEL REFUERZO ---

    const payload = {
      barberoId: Number(selectBarbero.value),
      clienteNombre: document.getElementById("input-cliente").value.trim(),
      clienteTelefono: document.getElementById("input-telefono").value.trim(),
      servicio: selectServicio.value,
      fechaHora: `${inputFecha.value}T${hora}:00`
    };

    

    try {
      const data = await API.crearCita(payload);
      const barbero = PERFILES_BARBEROS.find(b => b.id === Number(payload.barberoId));
      msg.style.color = "var(--green)";
      msg.innerHTML = `Cita #${data.id} confirmada. Guarda este numero para consultar tu turno.`;
      mostrarComprobanteCita({
        id: data.id,
        barberoId: payload.barberoId,
        barbero: barbero?.nombre || "",
        cliente: payload.clienteNombre,
        servicio: payload.servicio,
        fecha: payload.fechaHora.slice(0, 10),
        hora: formatearHora12h(hora)
      });
      document.getElementById("input-cliente").value = "";
      document.getElementById("input-telefono").value = "";
      const consultaTel = document.getElementById("input-consulta-telefono");
      if (consultaTel) consultaTel.value = payload.clienteTelefono;
      await renderGrillaHoras();
    } catch (error) {
      msg.style.color = "var(--red)";
      msg.textContent = error.message || "No se pudo agendar la cita.";
    }
  });
}

if (selectBarbero) {
  selectBarbero.addEventListener("change", async () => {
    barberoActivoId = Number(selectBarbero.value);
    poblarServiciosDelBarbero();
    await renderGrillaHoras();
  });
}

if (inputFecha) {
  const actualizarFechaLegible = () => {
    const out = document.getElementById("fecha-legible");
    if (!out || !inputFecha?.value) { if (out) out.textContent = ""; return; }
    const f = new Date(inputFecha.value + "T00:00:00");
    const txt = f.toLocaleDateString("es-DO", { weekday:"long", day:"numeric", month:"long" });
    out.textContent = txt.charAt(0).toUpperCase() + txt.slice(1);
  };
  inputFecha.addEventListener("change", async () => { actualizarFechaLegible(); await renderGrillaHoras(); });
  const btnHoy = document.getElementById("btn-fecha-hoy");
  const btnManana = document.getElementById("btn-fecha-manana");
  if (btnHoy) btnHoy.addEventListener("click", async () => { inputFecha.value = formatearFechaLocal(new Date()); actualizarFechaLegible(); await renderGrillaHoras(); });
  if (btnManana) btnManana.addEventListener("click", async () => { const d = new Date(); d.setDate(d.getDate()+1); inputFecha.value = formatearFechaLocal(d); actualizarFechaLegible(); await renderGrillaHoras(); });
  actualizarFechaLegible();
}

// ============================================================================
// 8B. CONSULTA DE CITAS POR TELÉFONO Y CÓDIGO EN EL PORTAL PÚBLICO
// ============================================================================
const formConsultarCita = document.getElementById("form-consultar-cita");
const inputConsultaTelefono = document.getElementById("input-consulta-telefono");

const mensajeConsultaCita = document.getElementById("mensaje-consulta-cita");
const resultadoConsultaCita = document.getElementById("resultado-consulta-cita");

function escaparHTMLConsulta(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizarTelefono(tel) {
  const digitos = String(tel || "").replace(/\D/g, "");
  if (digitos.length === 11 && digitos.startsWith("1")) {
    return digitos.slice(1);
  }
  return digitos;
}

function obtenerTelefonoCita(cita) {
  return (
    cita?.clienteTelefono ??
    cita?.telefono ??
    cita?.telefonoCliente ??
    cita?.tel ??
    cita?.cliente?.telefono ??
    ""
  );
}

function obtenerNombreBarbero(barberoId) {
  const b = PERFILES_BARBEROS.find(item => item.id === Number(barberoId));
  return b ? b.nombre : "Barbero asignado";
}

function claseEstadoCita(estado) {
  const est = String(estado || "").toUpperCase();
  if (est === "CONFIRMADA") return "stat-green";
  if (est === "COMPLETADA") return "stat-gold";
  if (est === "CANCELADA") return "stat-red";
  return "";
}

function renderResultadosConsulta(citas) {
  if (!resultadoConsultaCita) return;

  if (!Array.isArray(citas) || !citas.length) {
    resultadoConsultaCita.innerHTML = "";
    return;
  }

  resultadoConsultaCita.innerHTML = citas.map(cita => {
    const estadoTexto = cita.estado || "PENDIENTE";
    const colorClass = claseEstadoCita(estadoTexto);
    return `
      <div class="cita-card" style="margin-top:0.75rem;">
        <div class="cita-top" style="align-items:flex-start; gap:0.75rem;">
          <div>
            <div class="barber-name" style="font-size:1rem;">Cita #${escaparHTMLConsulta(cita.id)} - ${escaparHTMLConsulta(cita.servicio || "Servicio")}</div>
            <div class="cita-meta">${escaparHTMLConsulta(cita.clienteNombre || "Cliente")} · ${escaparHTMLConsulta(obtenerNombreBarbero(cita.barberoId))}</div>
            <div class="cita-meta">${escaparHTMLConsulta(formatearFechaHoraAmigable(cita.fechaHora))}</div>
          </div>
          <span class="badge ${colorClass}">${escaparHTMLConsulta(estadoTexto)}</span>
        </div>
      </div>
    `;
  }).join("");
}

if (formConsultarCita) {
  formConsultarCita.addEventListener("submit", async e => {
    e.preventDefault();
    if (!inputConsultaTelefono || !mensajeConsultaCita || !resultadoConsultaCita) return;

    const telBuscado = normalizarTelefono(inputConsultaTelefono.value);
    mensajeConsultaCita.textContent = "";
    resultadoConsultaCita.innerHTML = "";

    if (telBuscado.length < 7) {
      mensajeConsultaCita.style.color = "var(--red)";
      mensajeConsultaCita.textContent = "Ingresa un numero de telefono valido (minimo 7 digitos).";
      return;
    }

    mensajeConsultaCita.style.color = "var(--gold)";
    mensajeConsultaCita.textContent = "Buscando tus citas...";

    try {
      const encontradas = await API.consultarCitas(telBuscado);

      if (!encontradas.length) {
        mensajeConsultaCita.style.color = "var(--gold)";
        mensajeConsultaCita.textContent = "No encontramos citas con ese telefono.";
        return;
      }

      mensajeConsultaCita.style.color = "var(--green)";
      mensajeConsultaCita.textContent = `Se ${encontradas.length === 1 ? "encontro 1 cita" : `encontraron ${encontradas.length} citas`}.`;
      renderResultadosConsulta(encontradas);
    } catch (error) {
      mensajeConsultaCita.style.color = "var(--red)";
      mensajeConsultaCita.textContent = error.message || "No se pudieron consultar las citas.";
    }
  });
}






// ============================================================================
// 9. PORTALES PRIVADOS (angel.html y juanfry.html): GESTIÓN DIARIA Y CITAS
// ============================================================================
async function renderPortalIndividual(slug, contenedorId) {
  const cont = document.getElementById(contenedorId);
  const barbero = PERFILES_BARBEROS.find(b => b.slug === slug);
  if (!cont || !barbero) return;

  let sesionActiva = false;
  try {
    const sesion = await API.me();
    sesionActiva = sesion.slug === slug;
  } catch (_) {
    sesionActiva = false;
  }

  if (!sesionActiva || !estaAutenticado(slug)) {
    sessionStorage.removeItem("the_otro_level_sesion_barbero_activa");
    cont.innerHTML = `
      <div class="card login-box">
        <h2>🔒 Portal Privado · ${barbero.nombre}</h2>
        <p>Ingresa con tu usuario y contraseña para administrar tus citas, calendario y reportes.</p>
        <form id="login-form-${slug}">
          <div class="field">
            <label for="slug-${slug}">Usuario</label>
            <input type="text" id="slug-${slug}" value="${slug}" readonly />
          </div>
          <div class="field">
            <label for="pass-${slug}">Contraseña</label>
            <input type="password" id="pass-${slug}" placeholder="Ingresa tu contraseña" required />
          </div>
          <button type="submit" class="btn btn-gold btn-full">Entrar a mi portal</button>
          <div id="login-err-${slug}" class="form-msg" style="color: var(--red);"></div>
        </form>
      </div>
    `;

    document.getElementById(`login-form-${slug}`).addEventListener("submit", async e => {
      e.preventDefault();
      const errorBox = document.getElementById(`login-err-${slug}`);
      errorBox.textContent = "Verificando...";
      errorBox.style.color = "var(--gold)";
      try {
        const clave = document.getElementById(`pass-${slug}`).value;
        const sesion = await API.login(slug, clave);
        marcarAutenticado(sesion.slug);
        await renderPortalIndividual(slug, contenedorId);
      } catch (error) {
        errorBox.style.color = "var(--red)";
        errorBox.textContent = error.message || "No se pudo iniciar sesión.";
      }
    });
    return;
  }

  const tieneFoto = Boolean(versionFoto(slug));

  cont.innerHTML = `
    <div class="barber-portal-head">
      <div class="barber-top">
        ${avatarHTML(barbero)}
        <div>
          <h2 class="agenda-heading">Panel de ${barbero.nombre}</h2>
          <p class="agenda-sub">Gestión privada · ${barbero.telefonoVisible}</p>
        </div>
      </div>
      <div class="barber-portal-actions">
        <label class="btn-upload" for="portal-foto-${slug}">📷 Cambiar foto</label>
        <input type="file" id="portal-foto-${slug}" accept="image/*" style="display:none" />
        ${tieneFoto ? `<button type="button" class="btn btn-dark btn-sm" id="portal-quitar-foto-${slug}">Quitar foto</button>` : ""}
        <a href="${linkWhatsApp(barbero)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">💬 Mi WhatsApp</a>
        <a href="index.html" class="btn btn-dark btn-sm">Ver portal público</a>
        <button type="button" class="btn btn-dark btn-sm" onclick="cerrarSesionBarbero('${slug}', '${contenedorId}')">Cerrar sesión</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-box"><span class="stat-label">Total</span><strong class="stat-num" id="p-total-${slug}">0</strong></div>
      <div class="stat-box"><span class="stat-label">Confirmadas</span><strong class="stat-num stat-green" id="p-conf-${slug}">0</strong></div>
      <div class="stat-box"><span class="stat-label">Completadas</span><strong class="stat-num stat-gold" id="p-comp-${slug}">0</strong></div>
      <div class="stat-box"><span class="stat-label">Canceladas</span><strong class="stat-num stat-red" id="p-canc-${slug}">0</strong></div>
    </div>

    <div class="card" style="margin-top: 1.35rem;">
      <div class="citas-header">
        <h3 class="card-title-gold" style="margin: 0;">📌 CITAS DE HOY</h3>
        <span class="badge" id="p-hoy-count-${slug}">0 hoy</span>
      </div>
      <div id="p-hoy-${slug}"></div>
    </div>

    <div class="card" style="margin-top: 1.35rem;">
      <div class="citas-header">
        <h3 class="card-title-gold" style="margin: 0;">✂ TODAS MIS CITAS</h3>
        <div class="citas-filters">
          <button type="button" class="btn btn-dark btn-sm" id="p-btn-hoy-${slug}">Hoy</button>
          <button type="button" class="btn btn-dark btn-sm" id="p-btn-manana-${slug}">Mañana</button>
          <input type="date" id="p-fecha-${slug}" />
          <button type="button" class="btn btn-dark btn-sm" id="p-btn-limpiar-fecha-${slug}">Todas las fechas</button>
          <input type="text" id="p-buscar-${slug}" placeholder="Buscar cliente..." />
          <select id="p-estado-${slug}">
            <option value="">Todos</option>
            <option value="CONFIRMADA">CONFIRMADA</option>
            <option value="COMPLETADA">COMPLETADA</option>
            <option value="CANCELADA">CANCELADA</option>
          </select>
        </div>
      </div>
      <div id="p-lista-${slug}"></div>
    </div>

    <div id="p-extra-${slug}"></div>
  `;

  document.getElementById(`portal-foto-${slug}`).addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await API.subirFotoBarbero(slug, file);
      marcarFotoActualizada(slug);
      restaurarAvatarFoto(slug);
      await renderPortalIndividual(slug, contenedorId);
    } catch (error) {
      alert(error.message || "No se pudo subir la foto.");
    } finally {
      e.target.value = "";
    }
  });

  const btnQuitarFoto = document.getElementById(`portal-quitar-foto-${slug}`);
  if (btnQuitarFoto) {
    btnQuitarFoto.addEventListener("click", async () => {
      try {
        await API.eliminarFotoBarbero(slug);
        limpiarFotoActualizada(slug);
        ocultarAvatarFoto(slug);
        await renderPortalIndividual(slug, contenedorId);
      } catch (error) {
        alert(error.message || "No se pudo quitar la foto.");
      }
    });
  }

  document.getElementById(`p-btn-hoy-${slug}`).addEventListener("click", () => {
    document.getElementById(`p-fecha-${slug}`).value = formatearFechaLocal(new Date());
    cargarDatosPortal(barbero.id, slug, barbero.nombre);
  });

  document.getElementById(`p-btn-manana-${slug}`).addEventListener("click", () => {
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    document.getElementById(`p-fecha-${slug}`).value = formatearFechaLocal(manana);
    cargarDatosPortal(barbero.id, slug, barbero.nombre);
  });

  document.getElementById(`p-btn-limpiar-fecha-${slug}`).addEventListener("click", () => {
    document.getElementById(`p-fecha-${slug}`).value = "";
    cargarDatosPortal(barbero.id, slug, barbero.nombre);
  });

  document.getElementById(`p-fecha-${slug}`).addEventListener("change", () => cargarDatosPortal(barbero.id, slug, barbero.nombre));
  document.getElementById(`p-buscar-${slug}`).addEventListener("input", () => cargarDatosPortal(barbero.id, slug, barbero.nombre));
  document.getElementById(`p-estado-${slug}`).addEventListener("change", () => cargarDatosPortal(barbero.id, slug, barbero.nombre));

  cargarDatosPortal(barbero.id, slug, barbero.nombre);
  renderHistorialYCalendario(barbero, slug, contenedorId);
}

function tarjetaCitaHTML(c, barberoId, slug, barberoNombre, notasMap) {
  const waCliente = linkWhatsAppCliente(c, barberoNombre);
  const nota = notasMap[String(c.id)] || "";
  const telCliente = c.telefono || c.clienteTelefono || c.telefonoCliente || c.tel || "No registrado";
  const fechaHoraLegible = formatearFechaHoraAmigable(c.fechaHora);

  return `
    <div class="cita-card">
      <div class="cita-top">
        <strong>#${c.id} · ${c.clienteNombre}</strong>
        <span class="badge">${c.estado}</span>
      </div>
      <div class="cita-meta">
        Tel: ${telCliente} · Servicio: ${c.servicio} · Fecha/Hora: ${fechaHoraLegible}
      </div>
      ${nota ? `<div class="cita-meta" style="margin-top:0.35rem;color:var(--gold);">📝 Nota: ${nota}</div>` : ""}
      <div class="cita-btns">
        <button type="button" class="btn btn-dark btn-sm" onclick="accionPortalCita(${c.id}, 'COMPLETADA', ${barberoId}, '${slug}')">Completar</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="accionPortalCita(${c.id}, 'CANCELADA', ${barberoId}, '${slug}')">Cancelar</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="reprogramarPortalCita(${c.id}, '${c.fechaHora}', ${barberoId}, '${slug}')">Reprogramar</button>
        <button type="button" class="btn btn-dark btn-sm" onclick="editarNotaCita(${c.id}, ${barberoId}, '${slug}')">${nota ? "Editar nota" : "Agregar nota"}</button>
        ${waCliente ? `<a href="${waCliente}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>` : ""}
        <button type="button" class="btn btn-danger-outline btn-sm" onclick="borrarPortalCita(${c.id}, ${barberoId}, '${slug}')">Eliminar</button>
      </div>
    </div>
  `;
}

async function cargarDatosPortal(barberoId, slug, barberoNombre = "") {
  try {
    const estado = document.getElementById(`p-estado-${slug}`)?.value || "";
    const cliente = document.getElementById(`p-buscar-${slug}`)?.value.trim() || "";
    const fechaFiltro = document.getElementById(`p-fecha-${slug}`)?.value || "";
    const hoyStr = formatearFechaLocal(new Date());
    const notasMap = obtenerNotasCitas(slug);

    const [resumen, todasCitas] = await Promise.all([
      API.fetchResumen(barberoId),
      API.fetchCitas({ barberoId, estado, cliente })
    ]);

    document.getElementById(`p-total-${slug}`).textContent = resumen.totalCitas ?? 0;
    document.getElementById(`p-conf-${slug}`).textContent = resumen.confirmadas ?? 0;
    document.getElementById(`p-comp-${slug}`).textContent = resumen.completadas ?? 0;
    document.getElementById(`p-canc-${slug}`).textContent = resumen.canceladas ?? 0;

    const lista = document.getElementById(`p-lista-${slug}`);
    const contHoy = document.getElementById(`p-hoy-${slug}`);
    const badgeHoy = document.getElementById(`p-hoy-count-${slug}`);
    if (!lista) return;

    // Citas de hoy ordenadas por hora
    const citasHoy = todasCitas
      .filter(c => typeof c.fechaHora === "string" && c.fechaHora.startsWith(hoyStr))
      .sort((a, b) => String(a.fechaHora).localeCompare(String(b.fechaHora)));

    if (badgeHoy) {
      badgeHoy.textContent = `${citasHoy.length} hoy`;
    }
    if (contHoy) {
      contHoy.innerHTML = citasHoy.length
        ? citasHoy.map(c => tarjetaCitaHTML(c, barberoId, slug, barberoNombre, notasMap)).join("")
        : `<p class="barber-bio">No tienes citas programadas para hoy (${hoyStr}).</p>`;
    }

    // Listado general con filtro opcional por fecha
    const citasFiltradas = fechaFiltro
      ? todasCitas.filter(c => typeof c.fechaHora === "string" && c.fechaHora.startsWith(fechaFiltro))
      : todasCitas;

    if (!citasFiltradas.length) {
      lista.innerHTML = `<p class="barber-bio">No tienes citas registradas con ese filtro.</p>`;
      return;
    }

    lista.innerHTML = citasFiltradas
      .map(c => tarjetaCitaHTML(c, barberoId, slug, barberoNombre, notasMap))
      .join("");
  } catch (_) {}
}

window.accionPortalCita = async function(id, estado, barberoId, slug) {
  try {
    await API.actualizarEstadoCita(id, estado);
  } catch (error) {
    alert(error.message || "No se pudo actualizar el estado.");
    return;
  }
  const barbero = PERFILES_BARBEROS.find(b => b.id === Number(barberoId));
  await cargarDatosPortal(barberoId, slug, barbero ? barbero.nombre : "");
};

// ============================================================================
// MODAL DINÁMICO PARA REPROGRAMAR CITAS
// ============================================================================
let estadoReprogramacion = null;

function asegurarModalReprogramar() {
  let backdrop = document.getElementById("modal-reprogramar-backdrop");
  if (backdrop) return backdrop;

  backdrop = document.createElement("div");
  backdrop.id = "modal-reprogramar-backdrop";
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-reprog-titulo">
      <div class="modal-header">
        <h3 id="modal-reprog-titulo" class="modal-title">🕒 Reprogramar cita</h3>
        <button type="button" class="modal-close" id="modal-reprog-cerrar" aria-label="Cerrar">✕</button>
      </div>
      <p id="modal-reprog-info" class="modal-sub"></p>

      <form id="modal-reprog-form">
        <div class="modal-grid">
          <div class="field">
            <label for="modal-reprog-fecha">Nueva fecha</label>
            <input type="date" id="modal-reprog-fecha" required />
          </div>
          <div class="field">
            <label for="modal-reprog-hora">Nueva hora</label>
            <select id="modal-reprog-hora" required>
              ${HORAS_DISPONIBLES.map(h => `<option value="${h}">${formatearHora12h(h)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="modal-quick">
          <button type="button" class="btn btn-dark btn-sm" id="modal-reprog-manana">Mañana misma hora</button>
          <button type="button" class="btn btn-dark btn-sm" id="modal-reprog-mas1h">+1 hora</button>
        </div>

        <div id="modal-reprog-error" class="form-msg" style="color: var(--red); margin-top: 0.65rem;"></div>

        <div class="modal-footer">
          <button type="button" class="btn btn-dark btn-sm" id="modal-reprog-cancelar">Cancelar</button>
          <button type="submit" class="btn btn-gold btn-sm" id="modal-reprog-guardar">Guardar cambio</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(backdrop);

  const cerrar = () => {
    backdrop.classList.remove("abierto");
    estadoReprogramacion = null;
  };

  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) cerrar();
  });
  document.getElementById("modal-reprog-cerrar").addEventListener("click", cerrar);
  document.getElementById("modal-reprog-cancelar").addEventListener("click", cerrar);

  document.getElementById("modal-reprog-manana").addEventListener("click", () => {
    const inputF = document.getElementById("modal-reprog-fecha");
    const base = inputF.value ? new Date(`${inputF.value}T12:00:00`) : new Date();
    base.setDate(base.getDate() + 1);
    inputF.value = formatearFechaLocal(base);
  });

  document.getElementById("modal-reprog-mas1h").addEventListener("click", () => {
    const selH = document.getElementById("modal-reprog-hora");
    const idx = HORAS_DISPONIBLES.indexOf(selH.value);
    if (idx >= 0 && idx < HORAS_DISPONIBLES.length - 1) {
      selH.value = HORAS_DISPONIBLES[idx + 1];
    }
  });

  document.getElementById("modal-reprog-form").addEventListener("submit", async e => {
    e.preventDefault();
    if (!estadoReprogramacion) return;

    const fecha = document.getElementById("modal-reprog-fecha").value;
    const hora = document.getElementById("modal-reprog-hora").value;
    const errEl = document.getElementById("modal-reprog-error");
    errEl.textContent = "";

    if (!fecha || !hora) {
      errEl.textContent = "Selecciona una fecha y una hora válidas.";
      return;
    }

    if (esDiaNoLaborable(estadoReprogramacion.barberoId, fecha)) {
      errEl.textContent = `El día ${fecha} está marcado como no laborable.`;
      return;
    }

    const nuevaFechaHora = `${fecha}T${hora}:00`;
    const btnGuardar = document.getElementById("modal-reprog-guardar");
    btnGuardar.disabled = true;

    try {
      await API.reprogramarCita(estadoReprogramacion.id, nuevaFechaHora);

      const { barberoId, slug } = estadoReprogramacion;
      cerrar();
      const barbero = PERFILES_BARBEROS.find(b => b.id === Number(barberoId));
      await cargarDatosPortal(barberoId, slug, barbero ? barbero.nombre : "");
    } catch (error) {
      errEl.textContent = error.message || "No se pudo reprogramar la cita.";
    } finally {
      btnGuardar.disabled = false;
    }
  });

  return backdrop;
}

window.reprogramarPortalCita = function(id, actual, barberoId, slug) {
  const backdrop = asegurarModalReprogramar();
  estadoReprogramacion = { id, barberoId, slug };

  const fechaActual = typeof actual === "string" && actual.length >= 10
    ? actual.slice(0, 10)
    : formatearFechaLocal(new Date());
  const horaActual = typeof actual === "string" && actual.length >= 16
    ? actual.slice(11, 16)
    : HORAS_DISPONIBLES[0];

  document.getElementById("modal-reprog-info").textContent = `Cita #${id} · Actual: ${actual || "Sin fecha"}`;
  document.getElementById("modal-reprog-fecha").value = fechaActual;

  const selHora = document.getElementById("modal-reprog-hora");
  if (HORAS_DISPONIBLES.includes(horaActual)) {
    selHora.value = horaActual;
  } else {
    selHora.selectedIndex = 0;
  }

  document.getElementById("modal-reprog-error").textContent = "";
  backdrop.classList.add("abierto");
};

window.borrarPortalCita = async function(id, barberoId, slug) {
  try {
    await API.eliminarCita(id);
  } catch (error) {
    alert(error.message || "No se pudo eliminar la cita.");
    return;
  }
  const barbero = PERFILES_BARBEROS.find(b => b.id === Number(barberoId));
  await cargarDatosPortal(barberoId, slug, barbero ? barbero.nombre : "");
};

// ============================================================================
// 10. HISTORIAL POR MES (+30 DÍAS DESCARGABLE EN PDF) Y CALENDARIO NO LABORABLE
// ============================================================================
function diasTranscurridosDesde(fechaIso) {
  const fecha = new Date(`${fechaIso}T23:59:59`);
  if (Number.isNaN(fecha.getTime())) return 0;
  const diffMs = Date.now() - fecha.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

function agruparCitasPorMes(citas) {
  const grupos = {};
  for (const c of citas) {
    if (typeof c.fechaHora !== "string" || c.fechaHora.length < 10) continue;
    const fechaDia = c.fechaHora.slice(0, 10);
    const claveMes = c.fechaHora.slice(0, 7);
    if (!grupos[claveMes]) {
      grupos[claveMes] = {
        mes: claveMes,
        ultimaFecha: fechaDia,
        citas: []
      };
    }
    grupos[claveMes].citas.push(c);
    if (fechaDia > grupos[claveMes].ultimaFecha) {
      grupos[claveMes].ultimaFecha = fechaDia;
    }
  }
  return Object.values(grupos).sort((a, b) => b.mes.localeCompare(a.mes));
}

window.exportarMesPdf = function(barberoNombre, mes, citasJsonEncoded) {
  const citas = JSON.parse(decodeURIComponent(citasJsonEncoded));
  const filas = citas.map(c => `
    <tr>
      <td>#${c.id}</td>
      <td>${c.fechaHora || ""}</td>
      <td>${c.clienteNombre || ""}</td>
      <td>${c.telefono || ""}</td>
      <td>${c.servicio || ""}</td>
      <td>${c.estado || ""}</td>
    </tr>
  `).join("");

  const ventana = window.open("", "_blank", "width=900,height=650");
  if (!ventana) {
    alert("Permite las ventanas emergentes para generar el PDF.");
    return;
  }

  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>Historial ${barberoNombre} - ${mes}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 24px; color: #111; }
        h1 { margin: 0 0 6px; font-size: 20px; }
        p { margin: 0 0 18px; color: #555; font-size: 13px; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #f4f4f4; }
      </style>
    </head>
    <body>
      <h1>THE OTRO LEVEL — Historial Mensual (${mes})</h1>
      <p>Barbero: <strong>${barberoNombre}</strong> · Total de registros: <strong>${citas.length}</strong></p>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Fecha / Hora</th>
            <th>Cliente</th>
            <th>Teléfono</th>
            <th>Servicio</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
      </table>
      <script>
        window.onload = function() {
          window.print();
        };
      <\/script>
    </body>
    </html>
  `);
  ventana.document.close();
};

async function renderHistorialYCalendario(barbero, slug, contenedorId) {
  const contExtra = document.getElementById(`p-extra-${slug}`);
  if (!contExtra) return;

  const diasBloqueados = obtenerDiasNoLaborables(slug);
  let citasBarbero = [];
  try {
    citasBarbero = await API.fetchCitas({ barberoId: barbero.id });
  } catch (_) {}

  const gruposMes = agruparCitasPorMes(citasBarbero);

  contExtra.innerHTML = `
    <div class="card" style="margin-top: 1.35rem;">
      <h3 class="card-title-gold" style="margin-top: 0;">🗓 DÍAS NO LABORABLES</h3>
      <p class="barber-bio">Marca los días que no trabajarás para bloquear su reserva en la agenda pública.</p>
      <div class="citas-filters" style="margin-bottom: 0.9rem;">
        <input type="date" id="fecha-bloqueo-${slug}" />
        <button type="button" class="btn btn-gold btn-sm" onclick="agregarDiaNoLaborable('${slug}', '${contenedorId}')">
          Marcar como no laborable
        </button>
      </div>
      <div id="msg-bloqueo-${slug}" class="form-msg"></div>
      <div class="badges" style="margin-top: 0.5rem;">
        ${
          diasBloqueados.length
            ? diasBloqueados.map(f => `
                <span class="badge">
                  ${f}
                  <button type="button" style="margin-left:6px;background:none;border:none;color:inherit;cursor:pointer;" onclick="quitarDiaNoLaborable('${slug}', '${f}', '${contenedorId}')">✕</button>
                </span>
              `).join("")
            : `<span class="barber-bio">No tienes días bloqueados por ahora.</span>`
        }
      </div>
    </div>

    <div class="card" style="margin-top: 1.35rem;">
      <h3 class="card-title-gold" style="margin-top: 0;">📄 HISTORIAL MENSUAL (DISPONIBLE TRAS 30 DÍAS)</h3>
      ${
        gruposMes.length
          ? gruposMes.map(g => {
              const antiguedadDias = diasTranscurridosDesde(g.ultimaFecha);
              const habilitadoPdf = antiguedadDias >= 30;
              const encoded = encodeURIComponent(JSON.stringify(g.citas));
              return `
                <div class="cita-card">
                  <div class="cita-top">
                    <strong>Mes ${g.mes} · ${g.citas.length} cita(s)</strong>
                    <span class="badge">${habilitadoPdf ? "PDF listo (+30 días)" : `Faltan ${30 - antiguedadDias} día(s)`}</span>
                  </div>
                  <div class="cita-btns" style="margin-top: 0.6rem;">
                    ${
                      habilitadoPdf
                        ? `<button type="button" class="btn btn-gold btn-sm" onclick="exportarMesPdf('${barbero.nombre.replace(/'/g, "\\'")}', '${g.mes}', '${encoded}')">Descargar PDF</button>`
                        : `<button type="button" class="btn btn-dark btn-sm" disabled>Descargar PDF (tras 30 días)</button>`
                    }
                  </div>
                </div>
              `;
            }).join("")
          : `<p class="barber-bio">Aún no hay meses con citas registradas.</p>`
      }
    </div>
  `;
}

// ============================================================================
// 11. INICIALIZACIÓN SEGÚN PÁGINA ACTUAL
// ============================================================================
(async function init() {
  if (document.body.dataset.page === "portal-barbero") {
    renderPortalIndividual(document.body.dataset.slug, document.body.dataset.contenedor);
    return;
  }
  if (inputFecha) { inputFecha.value = formatearFechaLocal(new Date()); }
  await sincronizarBarberosDesdeApi();
  await sincronizarCatalogoPublico();
  renderTodoPerfil();
  renderServiciosPorBarbero();
  inicializarCatalogoCortes();
  sincronizarSelectBarbero();
  poblarServiciosDelBarbero();
  renderChipsAgenda();
  await renderGrillaHoras();
})();



