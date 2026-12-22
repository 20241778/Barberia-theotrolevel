/* Admin panel JS - modulos completos */
(function () {
  const loginView = document.getElementById('admin-login-view');
  const app = document.getElementById('admin-app');
  const loginForm = document.getElementById('admin-login-form');
  const loginMsg = document.getElementById('admin-login-msg');
  const logoutBtn = document.getElementById('admin-logout');
  const tbody = document.getElementById('admin-barberos-tbody');
  const search = document.getElementById('admin-search');
  const title = document.getElementById('admin-title');

  let barberos = [];
  let filtro = 'todos';
  let currentAdmin = null;
  let servicios = [];
  let horarios = [];
  let catalogo = [];

  function esc(v) { return String(v ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  function initials(name) { return String(name || '').trim().split(/\s+/).slice(0,2).map(p=>p[0]||'').join('').toUpperCase() || 'BR'; }
  function waLink(num) { const d = String(num || '').replace(/\D/g,''); return d ? `https://wa.me/${d}` : ''; }
  function money(v){ const n=Number(v||0); return 'RD$ ' + n.toLocaleString('es-DO',{minimumFractionDigits:2, maximumFractionDigits:2}); }
  function diaNombre(n){ return ({1:'Lunes',2:'Martes',3:'Miércoles',4:'Jueves',5:'Viernes',6:'Sábado',7:'Domingo'})[Number(n)] || n; }
  function fmtFechaHora(v){ if(!v) return '-'; const d=new Date(v); if(isNaN(d)) return String(v).replace('T',' ').slice(0,19); return d.toLocaleString('es-DO'); }
  function showLogin(msg, isErr) { app.style.display='none'; loginView.style.display='grid'; if(msg){ loginMsg.textContent=msg; loginMsg.style.color=isErr?'#ff9b9b':'#7dffb0'; } }
  function showApp() { loginView.style.display='none'; app.style.display='grid'; }
  function setApiStatus(ok) { const el=document.getElementById('admin-api-status'); if(el){ el.textContent=ok?'Conectado':'Error'; el.style.color=ok?'#7dffb0':'#ff9b9b'; } }
  function todayStr(){ const d=new Date(); const p=n=>String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`; }

  async function ensureAdmin() {
    try {
      const me = await API.me();
      if ((me.rol || '').toUpperCase() !== 'ADMIN') throw new Error('No admin');
      currentAdmin = me;
      document.getElementById('admin-name').textContent = me.nombre || me.slug || 'Admin';
      document.getElementById('admin-avatar').textContent = initials(me.nombre || me.slug || 'A');
      showApp();
      await loadAll();
    } catch (_) { showLogin(); }
  }

  async function loadResumen() {
    try {
      const r = await API.adminResumen();
      const map = { 'kpi-activos': r.barberosActivos, 'kpi-hoy': r.citasHoy, 'kpi-pendientes': r.pendientesHoy, 'kpi-completadas': r.completadasHoy,
        'kpi-activos-2': r.barberosActivos, 'kpi-hoy-2': r.citasHoy, 'kpi-pendientes-2': r.pendientesHoy, 'kpi-completadas-2': r.completadasHoy };
      Object.entries(map).forEach(([id,val]) => { const el=document.getElementById(id); if(el) el.textContent = val ?? 0; });
      setApiStatus(true);
    } catch (e) { setApiStatus(false); console.error(e); }
  }

  async function loadBarberos() {
    tbody.innerHTML = '<tr><td colspan="5" class="admin-empty">Cargando...</td></tr>';
    try { barberos = await API.adminListarBarberos(); renderBarberos(); fillBarberoSelects(); }
    catch (e) { tbody.innerHTML = `<tr><td colspan="5" class="admin-empty">Error cargando barberos: ${esc(e.message)}</td></tr>`; }
  }

  function fillBarberoSelects() {
    const opts = '<option value="">Todos los barberos</option>' + barberos.map(b => `<option value="${b.id}">${esc(b.nombre)}</option>`).join('');
    ['catalogo-barbero-filter','servicio-barbero-filter','horario-barbero-filter'].forEach(id => { const el=document.getElementById(id); if(el){ const v=el.value; el.innerHTML=opts; if(v) el.value=v; }});
    const bl=document.getElementById('bloqueo-barbero'); if(bl) bl.innerHTML = barberos.map(b => `<option value="${b.id}">${esc(b.nombre)}</option>`).join('');
  }

  function renderBarberos() {
    const q = (search.value || '').trim().toLowerCase();
    let list = barberos.slice();
    if (filtro === 'activos') list = list.filter(b => b.activo);
    if (filtro === 'inactivos') list = list.filter(b => !b.activo);
    if (q) list = list.filter(b => [b.nombre,b.slug,b.telefonoWhatsapp,b.instagramUrl].some(v => String(v||'').toLowerCase().includes(q)));
    if (!list.length) { tbody.innerHTML = '<tr><td colspan="5" class="admin-empty">No hay barberos para este filtro.</td></tr>'; return; }
    tbody.innerHTML = list.map(b => {
      const wa = waLink(b.telefonoWhatsapp);
      const ig = b.instagramUrl ? String(b.instagramUrl) : '';
      const foto = b.fotoUrl ? `<img class="admin-barber-avatar" src="${esc(b.fotoUrl)}" alt="${esc(b.nombre)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="admin-barber-avatar-fallback" style="display:none;">${esc(initials(b.nombre))}</div>` : `<div class="admin-barber-avatar-fallback">${esc(initials(b.nombre))}</div>`;
      return `<tr>
        <td><div class="admin-barber-cell">${foto}<div><div class="admin-barber-name">${esc(b.nombre)}</div><div class="admin-barber-slug">@${esc(b.slug)}</div></div></div></td>
        <td>${wa ? `<a class="admin-link" href="${esc(wa)}" target="_blank" rel="noopener">${esc(b.telefonoWhatsapp||'')}</a>` : `<span class="admin-muted">-</span>`}</td>
        <td>${ig ? `<a class="admin-link" href="${esc(ig)}" target="_blank" rel="noopener">Instagram</a>` : `<span class="admin-muted">Sin enlace</span>`}</td>
        <td>${b.activo ? '<span class="admin-pill ok">Activo</span>' : '<span class="admin-pill off">Inactivo</span>'}</td>
        <td><div class="admin-actions">
          <button class="admin-action-btn" data-action="edit" data-id="${b.id}">Editar</button>
          <button class="admin-action-btn warn" data-action="pass" data-id="${b.id}">Reset clave</button>
          <button class="admin-action-btn ${b.activo ? 'danger':'good'}" data-action="toggle" data-id="${b.id}">${b.activo ? 'Archivar':'Reactivar'}</button>
        </div></td></tr>`;
    }).join('');
  }

  async function loadAll() { await Promise.all([loadResumen(), loadBarberos()]); }

  // Redes
  async function loadRedes() {
    const tb = document.getElementById('admin-redes-tbody'); if(!tb) return;
    tb.innerHTML = '<tr><td colspan="4" class="admin-empty">Cargando...</td></tr>';
    try {
      if (!barberos.length) barberos = await API.adminListarBarberos();
      if (!barberos.length) { tb.innerHTML = '<tr><td colspan="4" class="admin-empty">No hay barberos.</td></tr>'; return; }
      tb.innerHTML = barberos.map(b => `
        <tr>
          <td><div class="admin-barber-cell"><div class="admin-barber-avatar-fallback">${esc(initials(b.nombre))}</div><div><div class="admin-barber-name">${esc(b.nombre)}</div><div class="admin-barber-slug">@${esc(b.slug)}</div></div></div></td>
          <td><input class="admin-inline-input" id="red-wa-${b.id}" value="${esc(b.telefonoWhatsapp||'')}" placeholder="1809..." maxlength="25"></td>
          <td><input class="admin-inline-input" id="red-ig-${b.id}" value="${esc(b.instagramUrl||'')}" placeholder="https://instagram.com/..." maxlength="255"></td>
          <td><button class="admin-action-btn good" data-red-save="${b.id}">Guardar</button></td>
        </tr>`).join('');
    } catch(e) { tb.innerHTML = `<tr><td colspan="4" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-red-save]'); if(!btn) return;
    const id = Number(btn.dataset.redSave);
    const wa = document.getElementById('red-wa-'+id)?.value?.trim();
    const ig = document.getElementById('red-ig-'+id)?.value?.trim();
    btn.disabled = true; const old = btn.textContent; btn.textContent='...';
    try { await API.adminActualizarRedes(id, { telefonoWhatsapp: wa, instagramUrl: ig }); btn.textContent='Guardado'; await loadBarberos(); setTimeout(()=>btn.textContent=old,900); }
    catch(err){ alert(err.message||'Error guardando redes'); btn.textContent=old; }
    finally{ btn.disabled=false; }
  });

  // Catalogo
  async function loadCatalogo() {
    const tb = document.getElementById('admin-catalogo-tbody'); if(!tb) return;
    tb.innerHTML = '<tr><td colspan="5" class="admin-empty">Cargando...</td></tr>';
    try {
      const barberoId = document.getElementById('catalogo-barbero-filter')?.value || '';
      catalogo = await API.adminListarCatalogo(barberoId || null);
      if(!catalogo.length){ tb.innerHTML='<tr><td colspan="5" class="admin-empty">No hay cortes en catálogo. (Ejecuta el SQL de semilla)</td></tr>'; return; }
      tb.innerHTML = catalogo.map(c => `
        <tr>
          <td><img class="admin-catalog-img" src="${esc(c.imagenUrl||'')}" alt="${esc(c.nombre)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="admin-barber-avatar-fallback" style="display:none;width:56px;height:56px;border-radius:10px;">✂</div></td>
          <td><div class="admin-barber-name">${esc(c.nombre)}</div><div class="admin-barber-slug">${esc(c.descripcion||'')}</div></td>
          <td>${esc(c.barberoNombre||'')}</td>
          <td>${esc(c.orden ?? '')}</td>
          <td><div class="admin-actions">
            <button class="admin-action-btn" data-cat-edit="${c.id}">Editar nombre</button>
            <label class="admin-action-btn warn" style="cursor:pointer;">Cambiar foto<input type="file" accept="image/jpeg,image/png,image/webp" data-cat-foto="${c.id}" style="display:none"></label>
          </div></td>
        </tr>`).join('');
    } catch(e){ tb.innerHTML = `<tr><td colspan="5" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat-edit]'); if(!btn) return;
    const c = catalogo.find(x=>x.id===Number(btn.dataset.catEdit)); if(!c) return;
    openModal('Catálogo', 'Editar corte', `
      <form id="form-edit-corte">
        <div class="admin-form-grid">
          <div class="field full"><label>Nombre del corte *</label><input name="nombre" required maxlength="120" value="${esc(c.nombre)}" /></div>
          <div class="field full"><label>Descripción</label><input name="descripcion" maxlength="300" value="${esc(c.descripcion||'')}" /></div>
          <div class="field"><label>Orden</label><input name="orden" type="number" min="1" max="999" value="${esc(c.orden||1)}" /></div>
          <div class="field"><label class="admin-check"><input type="checkbox" name="activo" ${c.activo?'checked':''}/> Activo</label></div>
        </div>
        <div class="form-msg" data-msg style="margin-top:10px;"></div>
        <div class="admin-modal-actions"><button type="button" class="btn btn-secondary" id="cancel-modal">Cancelar</button><button type="submit" class="btn btn-primary">Guardar</button></div>
      </form>`);
    document.getElementById('cancel-modal').onclick = closeModal;
    bindSubmit('form-edit-corte', async (fd) => {
      await API.adminActualizarCatalogo(c.id, { nombre: fd.get('nombre'), descripcion: fd.get('descripcion'), orden: Number(fd.get('orden')||1), activo: fd.get('activo')==='on' });
      await loadCatalogo();
    });
  });
  document.addEventListener('change', async (e) => {
    const inp = e.target.closest('[data-cat-foto]'); if(!inp) return;
    const id = Number(inp.dataset.catFoto); const file = inp.files && inp.files[0]; if(!file) return;
    try { await API.adminSubirFotoCatalogo(id, file); await loadCatalogo(); }
    catch(err){ alert(err.message || 'No se pudo subir la foto'); }
    finally { inp.value=''; }
  });

  // Servicios
  async function loadServicios() {
    const tb = document.getElementById('admin-servicios-tbody'); if(!tb) return;
    tb.innerHTML = '<tr><td colspan="6" class="admin-empty">Cargando...</td></tr>';
    try {
      const barberoId = document.getElementById('servicio-barbero-filter')?.value || '';
      servicios = await API.adminListarServicios(barberoId || null);
      if(!servicios.length){ tb.innerHTML='<tr><td colspan="6" class="admin-empty">No hay servicios. (Ejecuta el SQL de semilla)</td></tr>'; return; }
      tb.innerHTML = servicios.map(s => `
        <tr>
          <td><div class="admin-barber-name">${esc(s.nombre)}</div><div class="admin-barber-slug">${esc(s.descripcion||'')}</div></td>
          <td>${esc(s.barberoNombre||'')}</td>
          <td>${money(s.precio)}</td>
          <td>${esc(s.duracionMinutos)} min</td>
          <td>${s.activo ? '<span class="admin-pill ok">Activo</span>' : '<span class="admin-pill off">Inactivo</span>'}</td>
          <td><div class="admin-actions"><button class="admin-action-btn" data-svc-edit="${s.id}">Editar</button><button class="admin-action-btn danger" data-svc-del="${s.id}">Eliminar</button></div></td>
        </tr>`).join('');
    } catch(e){ tb.innerHTML = `<tr><td colspan="6" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  function openServicioModal(svc) {
    const isEdit = !!svc;
    const bopts = barberos.map(b => `<option value="${b.id}" ${(svc&&svc.barberoId===b.id)?'selected':''}>${esc(b.nombre)}</option>`).join('');
    openModal('Servicio', isEdit ? 'Editar servicio' : 'Nuevo servicio', `
      <form id="form-servicio">
        <div class="admin-form-grid">
          <div class="field"><label>Barbero *</label><select name="barberoId" required>${bopts}</select></div>
          <div class="field"><label>Nombre *</label><input name="nombre" required maxlength="120" value="${esc(svc?.nombre||'')}" /></div>
          <div class="field"><label>Precio (RD$) *</label><input name="precio" type="number" min="0" step="0.01" required value="${esc(svc?.precio ?? 0)}" /></div>
          <div class="field"><label>Duración (min) *</label><input name="duracionMinutos" type="number" min="5" max="480" required value="${esc(svc?.duracionMinutos ?? 30)}" /></div>
          <div class="field full"><label>Descripción</label><input name="descripcion" maxlength="300" value="${esc(svc?.descripcion||'')}" /></div>
          <div class="field"><label class="admin-check"><input type="checkbox" name="activo" ${(svc?svc.activo:true)?'checked':''}/> Activo</label></div>
        </div>
        <div class="form-msg" data-msg style="margin-top:10px;"></div>
        <div class="admin-modal-actions"><button type="button" class="btn btn-secondary" id="cancel-modal">Cancelar</button><button type="submit" class="btn btn-primary">Guardar</button></div>
      </form>`);
    document.getElementById('cancel-modal').onclick = closeModal;
    bindSubmit('form-servicio', async (fd) => {
      const payload = { barberoId: Number(fd.get('barberoId')), nombre: fd.get('nombre'), descripcion: fd.get('descripcion'), precio: Number(fd.get('precio')), duracionMinutos: Number(fd.get('duracionMinutos')), activo: fd.get('activo')==='on' };
      if (isEdit) await API.adminActualizarServicio(svc.id, payload); else await API.adminCrearServicio(payload);
      await loadServicios();
    });
  }
  document.addEventListener('click', async (e) => {
    const ed = e.target.closest('[data-svc-edit]'); if(ed){ const s=servicios.find(x=>x.id===Number(ed.dataset.svcEdit)); if(s) openServicioModal(s); return; }
    const del = e.target.closest('[data-svc-del]'); if(del){ const id=Number(del.dataset.svcDel); const s=servicios.find(x=>x.id===id); if(!s||!confirm(`Eliminar servicio "${s.nombre}"?`)) return; try{ await API.adminEliminarServicio(id); await loadServicios(); }catch(err){ alert(err.message||'Error'); } }
  });

  // Horarios
  async function loadHorarios() {
    const tb = document.getElementById('admin-horarios-tbody'); if(!tb) return;
    tb.innerHTML = '<tr><td colspan="6" class="admin-empty">Cargando...</td></tr>';
    try {
      const barberoId = document.getElementById('horario-barbero-filter')?.value || '';
      horarios = await API.adminListarHorarios(barberoId || null);
      if(!horarios.length){ tb.innerHTML='<tr><td colspan="6" class="admin-empty">No hay horarios configurados (se usa horario por defecto). Usa "Guardar horario" abajo para crear.</td></tr>'; }
      else {
        tb.innerHTML = horarios.map(h => `
          <tr>
            <td>${esc(h.barberoNombre||'')}</td><td>${esc(diaNombre(h.diaSemana))}</td>
            <td><input class="admin-inline-input small" type="time" id="h-ini-${h.id}" value="${esc((h.horaInicio||'').slice(0,5))}"></td>
            <td><input class="admin-inline-input small" type="time" id="h-fin-${h.id}" value="${esc((h.horaFin||'').slice(0,5))}"></td>
            <td><label class="admin-check" style="padding:0;gap:6px;"><input type="checkbox" id="h-act-${h.id}" ${h.activo?'checked':''}> Activo</label></td>
            <td><button class="admin-action-btn good" data-h-save="${h.id}">Guardar</button></td>
          </tr>`).join('');
      }
      await loadBloqueos();
    } catch(e){ tb.innerHTML = `<tr><td colspan="6" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-h-save]'); if(!btn) return;
    const id = Number(btn.dataset.hSave); const h = horarios.find(x=>x.id===id); if(!h) return;
    const payload = { barberoId: h.barberoId, diaSemana: h.diaSemana, horaInicio: document.getElementById('h-ini-'+id).value, horaFin: document.getElementById('h-fin-'+id).value, activo: document.getElementById('h-act-'+id).checked };
    btn.disabled=true; const old=btn.textContent; btn.textContent='...';
    try { await API.adminGuardarHorario(payload); btn.textContent='Guardado'; await loadHorarios(); }
    catch(err){ alert(err.message||'Error guardando horario'); btn.textContent=old; }
    finally{ btn.disabled=false; }
  });

  async function loadBloqueos() {
    const tb = document.getElementById('admin-bloqueos-tbody'); if(!tb) return;
    try {
      const barberoId = document.getElementById('horario-barbero-filter')?.value || '';
      const bloqueos = await API.adminListarBloqueos(barberoId || null);
      if(!bloqueos.length){ tb.innerHTML='<tr><td colspan="5" class="admin-empty">No hay bloqueos.</td></tr>'; return; }
      tb.innerHTML = bloqueos.map(b => `
        <tr><td>${esc(b.barberoNombre||'')}</td><td>${esc(b.fecha||'')}</td><td>${b.horaInicio?`${esc((b.horaInicio||'').slice(0,5))} - ${esc((b.horaFin||'').slice(0,5))}`:'Día completo'}</td><td>${esc(b.motivo||'-')}</td>
        <td><button class="admin-action-btn danger" data-bl-del="${b.id}">Quitar</button></td></tr>`).join('');
    } catch(e){ tb.innerHTML = `<tr><td colspan="5" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-bl-del]'); if(!btn) return;
    if(!confirm('¿Quitar este bloqueo?')) return;
    try { await API.adminEliminarBloqueo(Number(btn.dataset.blDel)); await loadBloqueos(); } catch(err){ alert(err.message||'Error'); }
  });

  const formBloqueo = document.getElementById('form-bloqueo');
  if (formBloqueo) formBloqueo.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('bloqueo-msg'); msg.textContent='Guardando...'; msg.style.color='#f5c518';
    try {
      await API.adminCrearBloqueo({
        barberoId: Number(document.getElementById('bloqueo-barbero').value),
        fecha: document.getElementById('bloqueo-fecha').value,
        horaInicio: document.getElementById('bloqueo-inicio').value || null,
        horaFin: document.getElementById('bloqueo-fin').value || null,
        motivo: document.getElementById('bloqueo-motivo').value || null
      });
      msg.textContent='Bloqueo agregado.'; msg.style.color='#7dffb0';
      formBloqueo.reset(); fillBarberoSelects(); await loadBloqueos();
    } catch(err){ msg.textContent = err.message || 'Error al guardar bloqueo.'; msg.style.color='#ff9b9b'; }
  });

  // Auditoria + ingresos
  async function loadAuditoria() {
    const tb = document.getElementById('admin-auditoria-tbody'); if(!tb) return;
    tb.innerHTML = '<tr><td colspan="5" class="admin-empty">Cargando...</td></tr>';
    try {
      const list = await API.adminListarAuditoria();
      if(!list.length){ tb.innerHTML='<tr><td colspan="5" class="admin-empty">Sin registros.</td></tr>'; return; }
      tb.innerHTML = list.map(a => `<tr><td>${esc(fmtFechaHora(a.fechaHora))}</td><td>${esc(a.actor||'')}</td><td><span class="admin-pill ok" style="color:#f5c518;border-color:rgba(245,197,24,.25);background:rgba(245,197,24,.08)">${esc(a.accion||'')}</span></td><td>${esc(a.entidad||'')} ${a.entidadId?('#'+esc(a.entidadId)) : ''}</td><td>${esc(a.detalle||'')}</td></tr>`).join('');
    } catch(e){ tb.innerHTML = `<tr><td colspan="5" class="admin-empty">Error: ${esc(e.message)}</td></tr>`; }
  }
  async function loadIngresos() {
    const fecha = document.getElementById('ingresos-fecha')?.value || todayStr();
    const inputFecha = document.getElementById('ingresos-fecha'); if(inputFecha && !inputFecha.value) inputFecha.value = fecha;
    try {
      const r = await API.adminIngresos(fecha);
      document.getElementById('kpi-ingresos-30').textContent = money(r.totalUltimos30Dias);
      document.getElementById('kpi-ingresos-30-note').textContent = `Citas completadas: ${r.citasCompletadas30Dias ?? 0}`;
      document.getElementById('kpi-ingresos-dia').textContent = money(r.totalDia);
      document.getElementById('kpi-ingresos-dia-note').textContent = `Fecha: ${r.fechaSeleccionada || fecha}`;
      document.getElementById('kpi-citas-dia').textContent = r.citasCompletadasDia ?? 0;
      const tb = document.getElementById('admin-ingresos-tbody');
      const list = r.desglosePorBarberoDia || [];
      if(!list.length){ tb.innerHTML = '<tr><td colspan="3" class="admin-empty">Sin ingresos completados para esta fecha.</td></tr>'; }
      else { tb.innerHTML = list.map(x => `<tr><td>${esc(x.barberoNombre||'')}</td><td>${esc(x.citasCompletadas||0)}</td><td>${money(x.total)}</td></tr>`).join(''); }
    } catch(e) {
      const tb = document.getElementById('admin-ingresos-tbody'); if(tb) tb.innerHTML = `<tr><td colspan="3" class="admin-empty">Error: ${esc(e.message)}</td></tr>`;
    }
  }

  // Login
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginMsg.textContent = 'Verificando...'; loginMsg.style.color = '#f5c518';
    const slug = document.getElementById('admin-user').value.trim();
    const password = document.getElementById('admin-pass').value;
    try {
      const sesion = await API.login(slug, password);
      if ((sesion.rol || '').toUpperCase() !== 'ADMIN') { await API.logout().catch(()=>{}); loginMsg.textContent = 'Este usuario no tiene rol ADMIN.'; loginMsg.style.color = '#ff9b9b'; return; }
      loginMsg.textContent = ''; currentAdmin = sesion;
      document.getElementById('admin-name').textContent = sesion.nombre || sesion.slug;
      document.getElementById('admin-avatar').textContent = initials(sesion.nombre || sesion.slug);
      showApp(); await loadAll();
    } catch (err) { loginMsg.textContent = err.message || 'No se pudo iniciar sesión.'; loginMsg.style.color = '#ff9b9b'; }
  });
  logoutBtn.addEventListener('click', async () => { await API.logout().catch(()=>{}); currentAdmin = null; showLogin(); });

  // Nav
  document.querySelectorAll('.admin-nav-item[data-view]').forEach(btn => {
    btn.addEventListener('click', async () => {
      document.querySelectorAll('.admin-nav-item').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      document.querySelectorAll('.admin-view').forEach(v => v.style.display = 'none');
      const target = document.getElementById('admin-view-' + view); if (target) target.style.display = 'block';
      title.textContent = ({resumen:'Resumen',barberos:'Gestión de Barberos',catalogo:'Catálogo y Redes',servicios:'Servicios y Precios',horarios:'Horarios',auditoria:'Auditoría e Ingresos'})[view] || 'Panel Admin';
      const showBarberTools = view === 'barberos';
      document.querySelector('.admin-search-wrap').style.display = showBarberTools ? '' : 'none';
      document.getElementById('btn-nuevo-barbero').style.display = showBarberTools ? '' : 'none';
      if (view === 'resumen' || view === 'barberos') loadResumen();
      if (view === 'catalogo') { await loadRedes(); await loadCatalogo(); }
      if (view === 'servicios') await loadServicios();
      if (view === 'horarios') await loadHorarios();
      if (view === 'auditoria') { await loadIngresos(); await loadAuditoria(); }
    });
  });

  document.querySelectorAll('.admin-tab[data-filter]').forEach(btn => { btn.addEventListener('click', () => { document.querySelectorAll('.admin-tab').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); filtro = btn.dataset.filter; renderBarberos(); }); });
  search.addEventListener('input', renderBarberos);
  document.getElementById('btn-refrescar-resumen').addEventListener('click', loadResumen);
  document.getElementById('btn-refrescar-redes').addEventListener('click', loadRedes);
  document.getElementById('btn-refrescar-catalogo').addEventListener('click', loadCatalogo);
  document.getElementById('catalogo-barbero-filter').addEventListener('change', loadCatalogo);
  document.getElementById('servicio-barbero-filter').addEventListener('change', loadServicios);
  document.getElementById('btn-nuevo-servicio').addEventListener('click', () => openServicioModal(null));
  document.getElementById('horario-barbero-filter').addEventListener('change', loadHorarios);
  document.getElementById('btn-refrescar-horarios').addEventListener('click', loadHorarios);
  document.getElementById('btn-refrescar-auditoria').addEventListener('click', loadAuditoria);
  document.getElementById('btn-refrescar-ingresos').addEventListener('click', loadIngresos);
  document.getElementById('ingresos-fecha').addEventListener('change', loadIngresos);

  const modal = document.getElementById('admin-modal');
  const modalBody = document.getElementById('admin-modal-body');
  const modalTitle = document.getElementById('admin-modal-title');
  const modalKicker = document.getElementById('admin-modal-kicker');
  function openModal(kicker, titleText, html) { modalKicker.textContent=kicker; modalTitle.textContent=titleText; modalBody.innerHTML=html; modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); }
  function closeModal() { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); modalBody.innerHTML=''; }
  document.getElementById('admin-modal-close').addEventListener('click', closeModal);
  document.getElementById('admin-modal-backdrop').addEventListener('click', closeModal);

  function bindSubmit(formId, handler) {
    const f = document.getElementById(formId); if (!f) return;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = f.querySelector('[data-msg]'); const btn = f.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true; if (msg) { msg.textContent = 'Guardando...'; msg.style.color = '#f5c518'; }
      try { await handler(new FormData(f), f); if (msg) { msg.textContent = 'Guardado.'; msg.style.color = '#7dffb0'; } await loadAll(); setTimeout(closeModal, 350); }
      catch (err) { if (msg) { msg.textContent = err.message || 'Error al guardar.'; msg.style.color = '#ff9b9b'; } }
      finally { if (btn) btn.disabled = false; }
    });
  }

  function openCreate() {
    openModal('Barbero', 'Agregar barbero', `
      <form id="form-create-barbero">
        <div class="admin-form-grid">
          <div class="field"><label>Nombre visible *</label><input name="nombre" required maxlength="100" /></div>
          <div class="field"><label>Usuario / slug *</label><input name="slug" required maxlength="60" /></div>
          <div class="field"><label>Contraseña inicial *</label><input name="password" type="password" required minlength="4" maxlength="100" /></div>
          <div class="field"><label>WhatsApp *</label><input name="telefonoWhatsapp" required maxlength="25" /></div>
          <div class="field"><label>Especialidad</label><input name="especialidad" maxlength="150" placeholder="Barbero Profesional" /></div>
          <div class="field"><label>Instagram (URL)</label><input name="instagramUrl" maxlength="255" /></div>
          <div class="field full"><label>Foto URL (opcional)</label><input name="fotoUrl" maxlength="500" /></div>
          <div class="field"><label class="admin-check"><input type="checkbox" name="activo" checked /> Activo</label></div>
        </div>
        <div class="form-msg" data-msg style="margin-top:10px;"></div>
        <div class="admin-modal-actions"><button type="button" class="btn btn-secondary" id="cancel-modal">Cancelar</button><button type="submit" class="btn btn-primary">Crear barbero</button></div>
      </form>`);
    document.getElementById('cancel-modal').onclick = closeModal;
    bindSubmit('form-create-barbero', async (fd) => { await API.adminCrearBarbero({ nombre: fd.get('nombre'), slug: fd.get('slug'), password: fd.get('password'), especialidad: fd.get('especialidad'), telefonoWhatsapp: fd.get('telefonoWhatsapp'), instagramUrl: fd.get('instagramUrl'), fotoUrl: fd.get('fotoUrl'), activo: fd.get('activo') === 'on' }); });
  }
  function openEdit(id) {
    const b = barberos.find(x => x.id === id); if (!b) return;
    openModal('Barbero', 'Editar barbero', `
      <form id="form-edit-barbero">
        <div class="admin-form-grid">
          <div class="field"><label>Nombre visible *</label><input name="nombre" required maxlength="100" value="${esc(b.nombre)}" /></div>
          <div class="field"><label>Usuario / slug *</label><input name="slug" required maxlength="60" value="${esc(b.slug)}" /></div>
          <div class="field"><label>WhatsApp *</label><input name="telefonoWhatsapp" required maxlength="25" value="${esc(b.telefonoWhatsapp||'')}" /></div>
          <div class="field"><label>Especialidad</label><input name="especialidad" maxlength="150" value="${esc(b.especialidad||'')}" /></div>
          <div class="field"><label>Instagram (URL)</label><input name="instagramUrl" maxlength="255" value="${esc(b.instagramUrl||'')}" /></div>
          <div class="field"><label>Foto URL (opcional)</label><input name="fotoUrl" maxlength="500" value="${esc(b.fotoUrl||'')}" /></div>
          <div class="field full"><label class="admin-check"><input type="checkbox" name="activo" ${b.activo ? 'checked':''} /> Activo</label></div>
        </div>
        <div class="form-msg" data-msg style="margin-top:10px;"></div>
        <div class="admin-modal-actions"><button type="button" class="btn btn-secondary" id="cancel-modal">Cancelar</button><button type="submit" class="btn btn-primary">Guardar cambios</button></div>
      </form>`);
    document.getElementById('cancel-modal').onclick = closeModal;
    bindSubmit('form-edit-barbero', async (fd) => { await API.adminActualizarBarbero(id, { nombre: fd.get('nombre'), slug: fd.get('slug'), especialidad: fd.get('especialidad'), telefonoWhatsapp: fd.get('telefonoWhatsapp'), instagramUrl: fd.get('instagramUrl'), fotoUrl: fd.get('fotoUrl'), activo: fd.get('activo') === 'on' }); });
  }
  function openPassword(id) {
    const b = barberos.find(x => x.id === id); if (!b) return;
    openModal('Seguridad', `Resetear contraseña: ${b.nombre}`, `
      <form id="form-pass-barbero">
        <div class="admin-form-grid"><div class="field full"><label>Nueva contraseña *</label><input name="nuevaPassword" type="password" required minlength="4" maxlength="100" /></div></div>
        <div class="form-msg" data-msg style="margin-top:10px;"></div>
        <div class="admin-modal-actions"><button type="button" class="btn btn-secondary" id="cancel-modal">Cancelar</button><button type="submit" class="btn btn-primary">Actualizar contraseña</button></div>
      </form>`);
    document.getElementById('cancel-modal').onclick = closeModal;
    bindSubmit('form-pass-barbero', async (fd) => { await API.adminResetPassword(id, fd.get('nuevaPassword')); });
  }

  tbody.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]'); if (!btn) return;
    const id = Number(btn.dataset.id); const action = btn.dataset.action;
    if (action === 'edit') return openEdit(id);
    if (action === 'pass') return openPassword(id);
    if (action === 'toggle') {
      const b = barberos.find(x => x.id === id); if (!b) return;
      const nuevo = !b.activo; if (!confirm(`${nuevo ? 'Reactivar' : 'Archivar'} a "${b.nombre}"?`)) return;
      btn.disabled = true; try { await API.adminCambiarEstado(id, nuevo); await loadAll(); } catch (err) { alert(err.message || 'No se pudo cambiar el estado.'); } finally { btn.disabled = false; }
    }
  });

  document.getElementById('btn-nuevo-barbero').addEventListener('click', openCreate);
  ensureAdmin();
})();
