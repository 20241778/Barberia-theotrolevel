package com.otrolevel.barberia;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
@Transactional
public class AdminService {

    private final BarberoRepository barberoRepository;
    private final CitaRepository citaRepository;
    private final PasswordEncoder passwordEncoder;
    private final BarberiaService barberiaService;
    private final AuditoriaAdminService auditoria;

    public AdminService(BarberoRepository barberoRepository, CitaRepository citaRepository,
                        PasswordEncoder passwordEncoder, BarberiaService barberiaService,
                        AuditoriaAdminService auditoria) {
        this.barberoRepository = barberoRepository;
        this.citaRepository = citaRepository;
        this.passwordEncoder = passwordEncoder;
        this.barberiaService = barberiaService;
        this.auditoria = auditoria;
    }

    @Transactional(readOnly = true)
    public List<AdminBarberoDTO> listarBarberos() {
        return barberoRepository.findAll().stream()
                .filter(b -> !"ADMIN".equalsIgnoreCase(valor(b.getRol())))
                .map(AdminBarberoDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> resumen() {
        barberiaService.cancelarCitasVencidas();
        LocalDate hoy = LocalDate.now();
        LocalDateTime inicio = hoy.atStartOfDay();
        LocalDateTime fin = hoy.plusDays(1).atStartOfDay();
        List<Cita> citasHoy = citaRepository.buscarConFiltros(null, null, null).stream()
                .filter(c -> c.getFechaHora() != null && !c.getFechaHora().isBefore(inicio) && c.getFechaHora().isBefore(fin))
                .toList();

        long barberosActivos = barberoRepository.findAll().stream()
                .filter(b -> !"ADMIN".equalsIgnoreCase(valor(b.getRol())))
                .filter(Barbero::isActivo)
                .count();
        long citasDeHoy = citasHoy.size();
        long pendientes = citasHoy.stream().filter(c -> "PENDIENTE".equalsIgnoreCase(valor(c.getEstado()))).count();
        long completadas = citasHoy.stream().filter(c -> "COMPLETADA".equalsIgnoreCase(valor(c.getEstado()))).count();

        Map<String, Object> out = new LinkedHashMap<>();
        out.put("barberosActivos", barberosActivos);
        out.put("citasHoy", citasDeHoy);
        out.put("pendientesHoy", pendientes);
        out.put("completadasHoy", completadas);
        return out;
    }

    public AdminBarberoDTO crear(AdminBarberoCreateRequest req) {
        String slug = normalizarSlug(req.slug());
        if (barberoRepository.findBySlug(slug).isPresent()) {
            throw new IllegalArgumentException("Ya existe un usuario con ese slug.");
        }
        Barbero b = new Barbero();
        b.setNombre(req.nombre().trim());
        b.setSlug(slug);
        b.setEspecialidad(normalizarTexto(req.especialidad(), "Barbero Profesional"));
        b.setTelefonoWhatsapp(normalizarTelefono(req.telefonoWhatsapp()));
        b.setInstagramUrl(normalizarOpcional(req.instagramUrl()));
        b.setFotoUrl(normalizarOpcional(req.fotoUrl()));
        b.setActivo(req.activo() == null || req.activo());
        b.setRol("BARBERO");
        b.setPasswordHash(passwordEncoder.encode(req.password().trim()));
        AdminBarberoDTO dto = AdminBarberoDTO.from(barberoRepository.save(b));
        auditoria.registrar("admin", "CREAR_BARBERO", "BARBERO", String.valueOf(dto.id()), "Creado " + dto.nombre() + " (" + dto.slug() + ")");
        return dto;
    }

    public AdminBarberoDTO actualizar(Long id, AdminBarberoUpdateRequest req) {
        Barbero b = barberoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado."));
        if ("ADMIN".equalsIgnoreCase(valor(b.getRol()))) {
            throw new IllegalArgumentException("No se puede editar el usuario admin desde este mA3dulo.");
        }
        String slug = normalizarSlug(req.slug());
        barberoRepository.findBySlug(slug).ifPresent(otro -> {
            if (!otro.getId().equals(id)) throw new IllegalArgumentException("Ya existe un usuario con ese slug.");
        });
        b.setNombre(req.nombre().trim());
        b.setSlug(slug);
        b.setEspecialidad(normalizarTexto(req.especialidad(), b.getEspecialidad() == null ? "Barbero Profesional" : b.getEspecialidad()));
        b.setTelefonoWhatsapp(normalizarTelefono(req.telefonoWhatsapp()));
        b.setInstagramUrl(normalizarOpcional(req.instagramUrl()));
        b.setFotoUrl(normalizarOpcional(req.fotoUrl()));
        if (req.activo() != null) b.setActivo(req.activo());
        AdminBarberoDTO dto = AdminBarberoDTO.from(barberoRepository.save(b));
        auditoria.registrar("admin", "ACTUALIZAR_BARBERO", "BARBERO", String.valueOf(id), "Actualizado " + dto.nombre() + " (" + dto.slug() + ")");
        return dto;
    }

    public void resetPassword(Long id, AdminPasswordResetRequest req) {
        Barbero b = barberoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado."));
        String nueva = req.nuevaPassword() == null ? "" : req.nuevaPassword().trim();
        if (nueva.length() < 4) throw new IllegalArgumentException("La nueva contraseA�a debe tener al menos 4 caracteres.");
        b.setPasswordHash(passwordEncoder.encode(nueva));
        barberoRepository.save(b);
        auditoria.registrar("admin", "RESET_PASSWORD", "BARBERO", String.valueOf(id), "Contraseña reseteada para " + b.getNombre());
    }

    public AdminBarberoDTO cambiarEstado(Long id, boolean activo) {
        Barbero b = barberoRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado."));
        if ("ADMIN".equalsIgnoreCase(valor(b.getRol()))) {
            throw new IllegalArgumentException("No se puede desactivar el usuario admin.");
        }
        b.setActivo(activo);
        AdminBarberoDTO dto = AdminBarberoDTO.from(barberoRepository.save(b));
        auditoria.registrar("admin", activo ? "REACTIVAR_BARBERO" : "ARCHIVAR_BARBERO", "BARBERO", String.valueOf(id), (activo ? "Reactivado " : "Archivado ") + b.getNombre());
        return dto;
    }

    private String normalizarSlug(String slug) {
        String s = valor(slug).toLowerCase(Locale.ROOT).trim();
        if (s.isBlank()) throw new IllegalArgumentException("El slug/usuario es obligatorio.");
        if (!s.matches("[a-z0-9-]{3,60}")) throw new IllegalArgumentException("El slug solo puede tener minA�sculas, nA�meros y guiones (3-60).");
        return s;
    }

    private String normalizarTelefono(String tel) {
        String t = valor(tel).replaceAll("[^0-9]", "");
        if (t.length() < 10) throw new IllegalArgumentException("WhatsApp invA�lido. Usa al menos 10 dA-gitos.");
        return t;
    }

    private String normalizarTexto(String v, String def) {
        String s = valor(v).trim();
        return s.isBlank() ? def : s;
    }

    private String normalizarOpcional(String v) {
        String s = valor(v).trim();
        return s.isBlank() ? null : s;
    }

    private String valor(String v) { return v == null ? "" : v; }
}
