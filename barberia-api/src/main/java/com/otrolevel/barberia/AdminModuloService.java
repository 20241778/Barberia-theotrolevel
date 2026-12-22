package com.otrolevel.barberia;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminModuloService {
    private final BarberoRepository barberoRepo;
    private final CatalogoCorteRepository catalogoRepo;
    private final ServicioBarberiaRepository servicioRepo;
    private final HorarioBarberoRepository horarioRepo;
    private final BloqueoHorarioRepository bloqueoRepo;
    private final AuditoriaAdminRepository auditoriaRepo;
    private final CitaRepository citaRepo;
    private final AuditoriaAdminService auditoria;

    public AdminModuloService(BarberoRepository barberoRepo, CatalogoCorteRepository catalogoRepo,
                              ServicioBarberiaRepository servicioRepo, HorarioBarberoRepository horarioRepo,
                              BloqueoHorarioRepository bloqueoRepo, AuditoriaAdminRepository auditoriaRepo,
                              CitaRepository citaRepo, AuditoriaAdminService auditoria) {
        this.barberoRepo = barberoRepo; this.catalogoRepo = catalogoRepo; this.servicioRepo = servicioRepo;
        this.horarioRepo = horarioRepo; this.bloqueoRepo = bloqueoRepo; this.auditoriaRepo = auditoriaRepo;
        this.citaRepo = citaRepo; this.auditoria = auditoria;
    }

    private String nombreBarbero(Long id) { return barberoRepo.findById(id).map(Barbero::getNombre).orElse("Barbero #" + id); }
    private Barbero barbero(Long id) { return barberoRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado.")); }

    /* Catalogo */
    @Transactional(readOnly = true)
    public List<CatalogoCorteDTO> listarCatalogo(Long barberoId) {
        List<CatalogoCorte> list = barberoId == null ? catalogoRepo.findAll() : catalogoRepo.findByBarberoIdOrderByOrdenAscIdAsc(barberoId);
        list.sort(Comparator.comparing(CatalogoCorte::getBarberoId).thenComparing(c -> c.getOrden() == null ? 999 : c.getOrden()).thenComparing(CatalogoCorte::getId));
        return list.stream().map(c -> CatalogoCorteDTO.from(c, nombreBarbero(c.getBarberoId()))).toList();
    }
    public CatalogoCorteDTO actualizarCatalogo(Long id, CatalogoCorteUpdateRequest req, String actor) {
        CatalogoCorte c = catalogoRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Corte no encontrado."));
        String antes = c.getNombre();
        c.setNombre(req.nombre().trim());
        c.setDescripcion(req.descripcion() == null ? null : req.descripcion().trim());
        if (req.orden() != null) c.setOrden(req.orden());
        if (req.activo() != null) c.setActivo(req.activo());
        catalogoRepo.save(c);
        auditoria.registrar(actor, "ACTUALIZAR", "CATALOGO_CORTE", String.valueOf(id), "Nombre: '" + antes + "' -> '" + c.getNombre() + "' (" + nombreBarbero(c.getBarberoId()) + ")");
        return CatalogoCorteDTO.from(c, nombreBarbero(c.getBarberoId()));
    }
    public CatalogoCorteDTO cambiarFotoCatalogo(Long id, MultipartFile archivo, String actor) {
        CatalogoCorte c = catalogoRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Corte no encontrado."));
        if (archivo == null || archivo.isEmpty()) throw new IllegalArgumentException("Debes seleccionar una imagen.");
        if (archivo.getSize() > 3L * 1024 * 1024) throw new IllegalArgumentException("La imagen no debe superar 3 MB.");
        String ct = archivo.getContentType() == null ? "" : archivo.getContentType().toLowerCase(Locale.ROOT);
        String ext = ct.contains("png") ? ".png" : (ct.contains("webp") ? ".webp" : ".jpg");
        if (!ct.contains("jpeg") && !ct.contains("jpg") && !ct.contains("png") && !ct.contains("webp")) throw new IllegalArgumentException("Solo JPG, PNG o WebP.");
        Barbero b = barbero(c.getBarberoId());
        String filename = b.getSlug() + "-" + c.getId() + ext;
        try {
            byte[] bytes = archivo.getBytes();
            Path staticDir = resolverStaticCatalogo();
            Path targetDir = resolverTargetCatalogo();
            Files.createDirectories(staticDir);
            Files.write(staticDir.resolve(filename), bytes, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING);
            if (targetDir != null) {
                Files.createDirectories(targetDir);
                Files.write(targetDir.resolve(filename), bytes, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING);
            }
            c.setImagenUrl("/catalogo/" + filename + "?v=" + System.currentTimeMillis());
            catalogoRepo.save(c);
            auditoria.registrar(actor, "CAMBIAR_FOTO", "CATALOGO_CORTE", String.valueOf(id), "Foto actualizada para '" + c.getNombre() + "' (" + b.getNombre() + ")");
            return CatalogoCorteDTO.from(c, b.getNombre());
        } catch (IOException e) {
            throw new IllegalArgumentException("No se pudo guardar la imagen del catálogo.", e);
        }
    }
    private Path resolverStaticCatalogo() {
        Path p1 = Paths.get("src/main/resources/static/catalogo").toAbsolutePath().normalize();
        if (Files.exists(p1.getParent())) return p1;
        Path p2 = Paths.get("barberia-api/src/main/resources/static/catalogo").toAbsolutePath().normalize();
        return p2;
    }
    private Path resolverTargetCatalogo() {
        Path p1 = Paths.get("target/classes/static/catalogo").toAbsolutePath().normalize();
        if (Files.exists(p1.getParent().getParent())) return p1;
        Path p2 = Paths.get("barberia-api/target/classes/static/catalogo").toAbsolutePath().normalize();
        if (Files.exists(p2.getParent().getParent())) return p2;
        return null;
    }

    /* Redes (barbero) */
    public AdminBarberoDTO actualizarRedes(Long barberoId, String whatsapp, String instagram, String actor) {
        Barbero b = barbero(barberoId);
        if ("ADMIN".equalsIgnoreCase(valor(b.getRol()))) throw new IllegalArgumentException("No aplica al admin.");
        String tel = whatsapp == null ? "" : whatsapp.replaceAll("[^0-9]", "");
        if (tel.length() < 10) throw new IllegalArgumentException("WhatsApp inválido (mínimo 10 dígitos).");
        b.setTelefonoWhatsapp(tel);
        b.setInstagramUrl((instagram == null || instagram.isBlank()) ? null : instagram.trim());
        barberoRepo.save(b);
        auditoria.registrar(actor, "ACTUALIZAR_REDES", "BARBERO", String.valueOf(barberoId), "WhatsApp/Instagram actualizados para " + b.getNombre());
        return AdminBarberoDTO.from(b);
    }

    /* Servicios */
    @Transactional(readOnly = true)
    public List<ServicioDTO> listarServicios(Long barberoId) {
        List<ServicioBarberia> list = barberoId == null ? servicioRepo.findAll() : servicioRepo.findByBarberoIdOrderByIdAsc(barberoId);
        list.sort(Comparator.comparing(ServicioBarberia::getBarberoId).thenComparing(ServicioBarberia::getId));
        return list.stream().map(s -> ServicioDTO.from(s, nombreBarbero(s.getBarberoId()))).toList();
    }
    public ServicioDTO crearServicio(ServicioRequest req, String actor) {
        Barbero b = barbero(req.barberoId());
        ServicioBarberia s = new ServicioBarberia();
        aplicarServicio(s, req);
        servicioRepo.save(s);
        auditoria.registrar(actor, "CREAR", "SERVICIO", String.valueOf(s.getId()), "Servicio '" + s.getNombre() + "' para " + b.getNombre() + " RD$" + s.getPrecio());
        return ServicioDTO.from(s, b.getNombre());
    }
    public ServicioDTO actualizarServicio(Long id, ServicioRequest req, String actor) {
        ServicioBarberia s = servicioRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Servicio no encontrado."));
        aplicarServicio(s, req);
        servicioRepo.save(s);
        auditoria.registrar(actor, "ACTUALIZAR", "SERVICIO", String.valueOf(id), "Servicio '" + s.getNombre() + "' (" + nombreBarbero(s.getBarberoId()) + ") RD$" + s.getPrecio());
        return ServicioDTO.from(s, nombreBarbero(s.getBarberoId()));
    }
    public void eliminarServicio(Long id, String actor) {
        ServicioBarberia s = servicioRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Servicio no encontrado."));
        servicioRepo.delete(s);
        auditoria.registrar(actor, "ELIMINAR", "SERVICIO", String.valueOf(id), "Servicio '" + s.getNombre() + "' (" + nombreBarbero(s.getBarberoId()) + ")");
    }
    private void aplicarServicio(ServicioBarberia s, ServicioRequest req) {
        barbero(req.barberoId());
        s.setBarberoId(req.barberoId());
        s.setNombre(req.nombre().trim());
        s.setDescripcion(req.descripcion() == null ? null : req.descripcion().trim());
        s.setPrecio(req.precio() == null ? BigDecimal.ZERO : req.precio());
        s.setDuracionMinutos(req.duracionMinutos() == null ? 30 : req.duracionMinutos());
        s.setActivo(req.activo() == null || req.activo());
    }

    /* Horarios */
    @Transactional(readOnly = true)
    public List<HorarioBarberoDTO> listarHorarios(Long barberoId) {
        List<HorarioBarbero> list = barberoId == null ? horarioRepo.findAll() : horarioRepo.findByBarberoIdOrderByDiaSemanaAsc(barberoId);
        list.sort(Comparator.comparing(HorarioBarbero::getBarberoId).thenComparing(HorarioBarbero::getDiaSemana));
        return list.stream().map(h -> HorarioBarberoDTO.from(h, nombreBarbero(h.getBarberoId()))).toList();
    }
    public HorarioBarberoDTO guardarHorario(HorarioBarberoRequest req, String actor) {
        Barbero b = barbero(req.barberoId());
        LocalTime inicio = LocalTime.parse(req.horaInicio());
        LocalTime fin = LocalTime.parse(req.horaFin());
        if (!fin.isAfter(inicio)) throw new IllegalArgumentException("La hora fin debe ser mayor que la hora inicio.");
        HorarioBarbero h = horarioRepo.findByBarberoIdAndDiaSemana(req.barberoId(), req.diaSemana()).orElseGet(HorarioBarbero::new);
        h.setBarberoId(req.barberoId());
        h.setDiaSemana(req.diaSemana());
        h.setHoraInicio(inicio);
        h.setHoraFin(fin);
        h.setActivo(req.activo() == null || req.activo());
        horarioRepo.save(h);
        auditoria.registrar(actor, "GUARDAR_HORARIO", "HORARIO", String.valueOf(h.getId()), b.getNombre() + " día " + req.diaSemana() + " " + inicio + "-" + fin + (h.isActivo() ? "" : " (inactivo)"));
        return HorarioBarberoDTO.from(h, b.getNombre());
    }

    /* Bloqueos */
    @Transactional(readOnly = true)
    public List<BloqueoHorarioDTO> listarBloqueos(Long barberoId) {
        List<BloqueoHorario> list = barberoId == null ? bloqueoRepo.findAll() : bloqueoRepo.findByBarberoIdOrderByFechaDescHoraInicioAsc(barberoId);
        list.sort(Comparator.comparing(BloqueoHorario::getFecha).reversed().thenComparing(BloqueoHorario::getBarberoId));
        return list.stream().map(bq -> BloqueoHorarioDTO.from(bq, nombreBarbero(bq.getBarberoId()))).toList();
    }
    public BloqueoHorarioDTO crearBloqueo(BloqueoHorarioRequest req, String actor) {
        Barbero b = barbero(req.barberoId());
        BloqueoHorario bl = new BloqueoHorario();
        bl.setBarberoId(req.barberoId());
        bl.setFecha(LocalDate.parse(req.fecha()));
        bl.setHoraInicio((req.horaInicio() == null || req.horaInicio().isBlank()) ? null : LocalTime.parse(req.horaInicio()));
        bl.setHoraFin((req.horaFin() == null || req.horaFin().isBlank()) ? null : LocalTime.parse(req.horaFin()));
        bl.setMotivo(req.motivo() == null ? null : req.motivo().trim());
        bloqueoRepo.save(bl);
        auditoria.registrar(actor, "CREAR_BLOQUEO", "BLOQUEO", String.valueOf(bl.getId()), b.getNombre() + " " + bl.getFecha() + " " + (bl.getMotivo() == null ? "" : bl.getMotivo()));
        return BloqueoHorarioDTO.from(bl, b.getNombre());
    }
    public void eliminarBloqueo(Long id, String actor) {
        BloqueoHorario bl = bloqueoRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Bloqueo no encontrado."));
        bloqueoRepo.delete(bl);
        auditoria.registrar(actor, "ELIMINAR_BLOQUEO", "BLOQUEO", String.valueOf(id), nombreBarbero(bl.getBarberoId()) + " " + bl.getFecha());
    }

    /* Auditoria + ingresos */
    @Transactional(readOnly = true)
    public List<AuditoriaDTO> listarAuditoria() {
        return auditoriaRepo.findTop200ByOrderByFechaHoraDesc().stream().map(AuditoriaDTO::from).toList();
    }
    @Transactional(readOnly = true)
    public IngresosReporteDTO reporteIngresos(LocalDate fecha) {
        LocalDate dia = fecha == null ? LocalDate.now() : fecha;
        LocalDateTime inicio30 = LocalDate.now().minusDays(29).atStartOfDay();
        LocalDateTime fin30 = LocalDate.now().plusDays(1).atStartOfDay();
        LocalDateTime inicioDia = dia.atStartOfDay();
        LocalDateTime finDia = dia.plusDays(1).atStartOfDay();
        List<Cita> todas = citaRepo.buscarConFiltros(null, "COMPLETADA", null);
        BigDecimal total30 = BigDecimal.ZERO; long count30 = 0;
        BigDecimal totalDia = BigDecimal.ZERO; long countDia = 0;
        Map<Long, long[]> porBarbero = new LinkedHashMap<>();
        Map<Long, BigDecimal> montoBarbero = new LinkedHashMap<>();
        for (Cita c : todas) {
            if (c.getFechaHora() == null) continue;
            BigDecimal monto = resolverMonto(c);
            if (!c.getFechaHora().isBefore(inicio30) && c.getFechaHora().isBefore(fin30)) { total30 = total30.add(monto); count30++; }
            if (!c.getFechaHora().isBefore(inicioDia) && c.getFechaHora().isBefore(finDia)) {
                totalDia = totalDia.add(monto); countDia++;
                porBarbero.computeIfAbsent(c.getBarberoId(), k -> new long[]{0})[0]++;
                montoBarbero.merge(c.getBarberoId(), monto, BigDecimal::add);
            }
        }
        List<IngresosReporteDTO.IngresoBarberoDTO> desglose = porBarbero.entrySet().stream()
                .map(e -> new IngresosReporteDTO.IngresoBarberoDTO(e.getKey(), nombreBarbero(e.getKey()), e.getValue()[0], montoBarbero.getOrDefault(e.getKey(), BigDecimal.ZERO)))
                .sorted((a,b) -> b.total().compareTo(a.total()))
                .toList();
        return new IngresosReporteDTO(total30, count30, dia.toString(), totalDia, countDia, desglose);
    }
    private BigDecimal resolverMonto(Cita c) {
        // Usa precio_cita si existe vía reflexión/columna; fallback por nombre de servicio
        try {
            var m = c.getClass().getMethod("getPrecioCita");
            Object v = m.invoke(c);
            if (v instanceof BigDecimal bd && bd.compareTo(BigDecimal.ZERO) > 0) return bd;
        } catch (Exception ignored) {}
        // fallback: buscar servicio por barbero+nombre
        try {
            List<ServicioBarberia> servicios = servicioRepo.findByBarberoIdOrderByIdAsc(c.getBarberoId());
            for (ServicioBarberia s : servicios) {
                if (s.getNombre() != null && c.getServicio() != null && s.getNombre().equalsIgnoreCase(c.getServicio().trim())) {
                    return s.getPrecio() == null ? BigDecimal.ZERO : s.getPrecio();
                }
            }
        } catch (Exception ignored) {}
        return BigDecimal.ZERO;
    }

    /* Public catalog payload for index */
    @Transactional(readOnly = true)
    public List<Map<String, Object>> catalogoPublico() {
        List<Barbero> barberos = barberoRepo.findAll().stream().filter(Barbero::isActivo).filter(b -> !"ADMIN".equalsIgnoreCase(valor(b.getRol()))).toList();
        List<Map<String, Object>> out = new ArrayList<>();
        for (Barbero b : barberos) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", b.getId()); m.put("slug", b.getSlug()); m.put("nombre", b.getNombre());
            m.put("especialidad", b.getEspecialidad()); m.put("telefonoWhatsapp", b.getTelefonoWhatsapp());
            m.put("instagramUrl", b.getInstagramUrl()); m.put("fotoUrl", b.getFotoUrl());
            m.put("servicios", servicioRepo.findByBarberoIdAndActivoTrueOrderByIdAsc(b.getId()).stream().map(s -> {
                Map<String,Object> sm = new LinkedHashMap<>();
                sm.put("id", s.getId()); sm.put("nombre", s.getNombre()); sm.put("descripcion", s.getDescripcion());
                sm.put("precio", s.getPrecio()); sm.put("duracionMinutos", s.getDuracionMinutos()); return sm;
            }).toList());
            m.put("catalogo", catalogoRepo.findByBarberoIdAndActivoTrueOrderByOrdenAscIdAsc(b.getId()).stream().map(c -> {
                Map<String,Object> cm = new LinkedHashMap<>();
                cm.put("id", c.getId()); cm.put("nombre", c.getNombre()); cm.put("descripcion", c.getDescripcion());
                cm.put("imagenUrl", c.getImagenUrl()); cm.put("orden", c.getOrden()); return cm;
            }).toList());
            out.add(m);
        }
        return out;
    }

    private String valor(String v) { return v == null ? "" : v; }
}
