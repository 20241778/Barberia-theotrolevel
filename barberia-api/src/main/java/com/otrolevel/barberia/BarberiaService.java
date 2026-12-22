package com.otrolevel.barberia;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class BarberiaService {

    private static final List<String> ESTADOS_PERMITIDOS =
            List.of("PENDIENTE", "CONFIRMADA", "COMPLETADA", "CANCELADA");
    private static final List<String> ESTADOS_REPROGRAMABLES =
            List.of("PENDIENTE", "CONFIRMADA");
    private static final DateTimeFormatter HORA_FORMATO = DateTimeFormatter.ofPattern("HH:mm");

    private final BarberoRepository barberoRepository;
    private final CitaRepository citaRepository;
    private final HorarioBarberoRepository horarioBarberoRepository;
    private final BloqueoHorarioRepository bloqueoHorarioRepository;
    private final SecureRandom random = new SecureRandom();

    public BarberiaService(BarberoRepository barberoRepository, CitaRepository citaRepository,
                           HorarioBarberoRepository horarioBarberoRepository,
                           BloqueoHorarioRepository bloqueoHorarioRepository) {
        this.barberoRepository = barberoRepository;
        this.citaRepository = citaRepository;
        this.horarioBarberoRepository = horarioBarberoRepository;
        this.bloqueoHorarioRepository = bloqueoHorarioRepository;
    }

    public List<Barbero> listarBarberos() {
        return barberoRepository.findAll().stream()
                .filter(Barbero::isActivo)
                .filter(b -> !"ADMIN".equalsIgnoreCase(b.getRol()))
                .toList();
    }

    public Optional<Barbero> buscarBarberoPorId(Long id) {
        return barberoRepository.findById(id).filter(b -> b.isActivo() && !"ADMIN".equalsIgnoreCase(b.getRol()));
    }

    public Optional<Barbero> buscarBarberoPorSlug(String slug) {
        return barberoRepository.findBySlug(slug);
    }

    @Transactional
    public List<Cita> listarCitas(Long barberoId, String estado, String cliente) {
        cancelarCitasVencidas();
        return citaRepository.buscarConFiltros(barberoId, estado, cliente);
    }

    @Transactional
    public List<String> horasOcupadas(Long barberoId, LocalDate fecha) {
        cancelarCitasVencidas();
        if (barberoId == null || fecha == null) {
            throw new IllegalArgumentException("Barbero y fecha son obligatorios.");
        }
        LocalDateTime inicio = fecha.atStartOfDay();
        LocalDateTime fin = fecha.plusDays(1).atStartOfDay();
        Set<String> ocupadas = new LinkedHashSet<>(citaRepository.buscarFechasOcupadas(barberoId, inicio, fin).stream()
                .map(fechaHora -> fechaHora.toLocalTime().format(HORA_FORMATO))
                .toList());

        // Bloqueos por fecha (día completo o por rango)
        try {
            List<BloqueoHorario> bloqueos = bloqueoHorarioRepository.findByBarberoIdAndFechaOrderByHoraInicioAsc(barberoId, fecha);
            List<String> slots = generarSlotsDelDia(barberoId, fecha);
            for (BloqueoHorario b : bloqueos) {
                if (b.getHoraInicio() == null || b.getHoraFin() == null) {
                    ocupadas.addAll(slots); // día completo bloqueado
                } else {
                    for (String s : slots) {
                        java.time.LocalTime t = java.time.LocalTime.parse(s);
                        if (!t.isBefore(b.getHoraInicio()) && t.isBefore(b.getHoraFin())) ocupadas.add(s);
                    }
                }
            }
            // Si no hay horario laboral configurado para ese día, bloquear todo
            if (horarioBarberoRepository != null) {
                int dia = fecha.getDayOfWeek().getValue(); // 1..7
                java.util.Optional<HorarioBarbero> h = horarioBarberoRepository.findByBarberoIdAndDiaSemana(barberoId, dia);
                if (h.isPresent() && !h.get().isActivo()) {
                    ocupadas.addAll(slots.isEmpty() ? generarSlotsPorDefecto(fecha) : slots);
                } else if (h.isEmpty()) {
                    // sin config explícita: usar default por día (no bloqueamos)
                } else {
                    // activos: marcar fuera de rango como ocupados
                    HorarioBarbero hb = h.get();
                    for (String s : (slots.isEmpty() ? generarSlotsPorDefecto(fecha) : slots)) {
                        java.time.LocalTime t = java.time.LocalTime.parse(s);
                        if (t.isBefore(hb.getHoraInicio()) || !t.isBefore(hb.getHoraFin())) ocupadas.add(s);
                    }
                }
            }
        } catch (Exception ignored) {
            // si tablas aún no existen, no romper disponibilidad
        }

        return ocupadas.stream().sorted().toList();
    }

    private List<String> generarSlotsDelDia(Long barberoId, LocalDate fecha) {
        try {
            int dia = fecha.getDayOfWeek().getValue();
            java.util.Optional<HorarioBarbero> h = horarioBarberoRepository.findByBarberoIdAndDiaSemana(barberoId, dia);
            java.time.LocalTime inicio;
            java.time.LocalTime fin;
            if (h.isPresent() && h.get().isActivo()) { inicio = h.get().getHoraInicio(); fin = h.get().getHoraFin(); }
            else if (h.isPresent() && !h.get().isActivo()) { return generarSlotsPorDefecto(fecha); }
            else {
                // default
                if (dia == 6 || dia == 7) { inicio = java.time.LocalTime.of(9,0); fin = java.time.LocalTime.of(22,0); }
                else { inicio = java.time.LocalTime.of(10,0); fin = java.time.LocalTime.of(21,0); }
            }
            List<String> out = new ArrayList<>();
            java.time.LocalTime t = inicio;
            while (t.isBefore(fin)) { out.add(t.format(HORA_FORMATO)); t = t.plusMinutes(30); }
            return out;
        } catch (Exception e) {
            return generarSlotsPorDefecto(fecha);
        }
    }
    private List<String> generarSlotsPorDefecto(LocalDate fecha) {
        int dia = fecha.getDayOfWeek().getValue();
        java.time.LocalTime inicio = (dia == 6 || dia == 7) ? java.time.LocalTime.of(9,0) : java.time.LocalTime.of(10,0);
        java.time.LocalTime fin = (dia == 6 || dia == 7) ? java.time.LocalTime.of(22,0) : java.time.LocalTime.of(21,0);
        List<String> out = new ArrayList<>(); java.time.LocalTime t = inicio;
        while (t.isBefore(fin)) { out.add(t.format(HORA_FORMATO)); t = t.plusMinutes(30); }
        return out;
    }

    @Transactional
    public List<CitaConsultaDTO> consultarCitas(String telefono) {
        cancelarCitasVencidas();
        String telefonoNormalizado = normalizarTelefono(telefono);
        if (telefonoNormalizado.length() < 7) {
            throw new IllegalArgumentException("Ingresa un numero de telefono valido.");
        }

        return citaRepository.buscarPorTelefono(telefonoNormalizado).stream()
                .map(cita -> new CitaConsultaDTO(
                        cita.getId(),
                        cita.getServicio(),
                        cita.getFechaHora(),
                        cita.getEstado(),
                        barberoRepository.findById(cita.getBarberoId())
                                .map(Barbero::getNombre)
                                .orElse("Barbero asignado"),
                        cita.getCodigoConsulta()))
                .toList();
    }

    private String normalizarTelefono(String telefono) {
        if (telefono == null) {
            return "";
        }
        return telefono.replaceAll("[\\s-]", "").trim();
    }

    private String generarCodigoUnico() {
        for (int intento = 0; intento < 20; intento++) {
            String codigo = String.format(Locale.ROOT, "%06d", random.nextInt(1_000_000));
            if (!citaRepository.existeCodigo(codigo)) {
                return codigo;
            }
        }
        throw new IllegalStateException("No se pudo generar un codigo de consulta unico.");
    }

    private String validarEstado(String estado) {
        if (estado == null || estado.isBlank()) {
            throw new IllegalArgumentException("El estado de la cita es obligatorio.");
        }
        String normalizado = estado.trim().toUpperCase(Locale.ROOT);
        if (!ESTADOS_PERMITIDOS.contains(normalizado)) {
            throw new IllegalArgumentException("Estado no valido: " + estado
                    + ". Permitidos: " + String.join(", ", ESTADOS_PERMITIDOS) + ".");
        }
        return normalizado;
    }

    private void validarFechaFutura(LocalDateTime fechaHora) {
        if (fechaHora == null || !fechaHora.isAfter(LocalDateTime.now())) {
            throw new IllegalArgumentException("La fecha y hora deben ser posteriores a la actual.");
        }
    }

    private void validarHorarioLaboral(Long barberoId, LocalDateTime fechaHora) {
        if (barberoId == null || fechaHora == null) return;
        try {
            int dia = fechaHora.toLocalDate().getDayOfWeek().getValue();
            java.util.Optional<HorarioBarbero> horario = horarioBarberoRepository.findByBarberoIdAndDiaSemana(barberoId, dia);
            if (horario.isPresent()) {
                HorarioBarbero h = horario.get();
                if (!h.isActivo()) throw new IllegalArgumentException("El barbero no trabaja ese día.");
                java.time.LocalTime t = fechaHora.toLocalTime();
                if (t.isBefore(h.getHoraInicio()) || !t.isBefore(h.getHoraFin())) {
                    throw new IllegalArgumentException("La hora está fuera del horario laboral del barbero.");
                }
            }
            List<BloqueoHorario> bloqueos = bloqueoHorarioRepository.findByBarberoIdAndFechaOrderByHoraInicioAsc(barberoId, fechaHora.toLocalDate());
            for (BloqueoHorario b : bloqueos) {
                if (b.getHoraInicio() == null || b.getHoraFin() == null) throw new IllegalArgumentException("El barbero no está disponible en esa fecha.");
                java.time.LocalTime t = fechaHora.toLocalTime();
                if (!t.isBefore(b.getHoraInicio()) && t.isBefore(b.getHoraFin())) {
                    throw new IllegalArgumentException("Ese horario está bloqueado para el barbero.");
                }
            }
        } catch (IllegalArgumentException e) {
            throw e;
        } catch (Exception ignored) {
            // Si las tablas no existen aún, no bloquear.
        }
    }

    public boolean existeChoqueHorario(Long barberoId, LocalDateTime fechaHora, Long excluirCitaId) {
        if (barberoId == null || fechaHora == null) {
            return false;
        }
        return citaRepository.existeChoqueHorario(barberoId, fechaHora, excluirCitaId);
    }

    private Cita citaDeBarbero(Long id, Long barberoId) {
        if (id == null || barberoId == null) {
            return null;
        }
        return citaRepository.findById(id)
                .filter(cita -> barberoId.equals(cita.getBarberoId()))
                .orElse(null);
    }

    @Transactional
    public Optional<Cita> agendarCita(Cita nuevaCita) {
        Optional<Barbero> barberoOpt = barberoRepository.findById(nuevaCita.getBarberoId() == null ? -1L : nuevaCita.getBarberoId());
        if (barberoOpt.isEmpty() || !barberoOpt.get().isActivo() || "ADMIN".equalsIgnoreCase(barberoOpt.get().getRol())) {
            return Optional.empty();
        }

        String telefonoNormalizado = normalizarTelefono(nuevaCita.getClienteTelefono());
        if (telefonoNormalizado.isBlank()) {
            throw new IllegalArgumentException("El telefono del cliente es obligatorio.");
        }
        if (citaRepository.existeCitaActivaPorTelefono(telefonoNormalizado, null)) {
            throw new TelefonoDuplicadoException("Ya tienes una cita activa con este telefono. Espera a que se complete para agendar otra.");
        }

        LocalDateTime fechaSolicitada = nuevaCita.getFechaHora() != null
                ? nuevaCita.getFechaHora()
                : LocalDateTime.now().plusHours(1);
        if (existeChoqueHorario(nuevaCita.getBarberoId(), fechaSolicitada, null)) {
            throw new HorarioOcupadoException("Ese barbero ya tiene una cita agendada en esa fecha y hora.");
        }
        validarHorarioLaboral(nuevaCita.getBarberoId(), fechaSolicitada);
        validarFechaFutura(fechaSolicitada);

        nuevaCita.setId(null);
        nuevaCita.setClienteTelefono(telefonoNormalizado);
        nuevaCita.setFechaHora(fechaSolicitada);
        if (nuevaCita.getEstado() == null || nuevaCita.getEstado().isBlank()) {
            nuevaCita.setEstado("CONFIRMADA");
        } else {
            nuevaCita.setEstado(validarEstado(nuevaCita.getEstado()));
        }
        if (nuevaCita.getCodigoConsulta() == null || !nuevaCita.getCodigoConsulta().matches("\\d{6}")) {
            nuevaCita.setCodigoConsulta(generarCodigoUnico());
        }

        return Optional.of(citaRepository.save(nuevaCita));
    }

    @Transactional
    public Optional<Cita> reprogramarCita(Long id, LocalDateTime nuevaFechaHora, Long barberoId) {
        validarFechaFutura(nuevaFechaHora);
        Cita cita = citaDeBarbero(id, barberoId);
        if (cita == null) {
            return Optional.empty();
        }

        String estado = validarEstado(cita.getEstado());
        if (!ESTADOS_REPROGRAMABLES.contains(estado)) {
            throw new IllegalArgumentException("No se puede reprogramar una cita " + estado + ".");
        }
        if (existeChoqueHorario(cita.getBarberoId(), nuevaFechaHora, cita.getId())) {
            throw new HorarioOcupadoException("Ese barbero ya tiene otra cita en el nuevo horario.");
        }
        validarHorarioLaboral(cita.getBarberoId(), nuevaFechaHora);

        cita.setEstado(estado);
        cita.setFechaHora(nuevaFechaHora);
        return Optional.of(citaRepository.save(cita));
    }

    @Transactional
    public Optional<Cita> actualizarEstadoCita(Long id, String nuevoEstado, Long barberoId) {
        String estado = validarEstado(nuevoEstado);
        Cita cita = citaDeBarbero(id, barberoId);
        if (cita == null) {
            return Optional.empty();
        }
        cita.setEstado(estado);
        return Optional.of(citaRepository.save(cita));
    }

    @Transactional
    public boolean eliminarCita(Long id, Long barberoId) {
        Cita cita = citaDeBarbero(id, barberoId);
        if (cita == null) {
            return false;
        }
        citaRepository.deleteById(id);
        return true;
    }

    @Transactional
    public int cancelarCitasVencidas() {
        return citaRepository.cancelarVencidas(LocalDateTime.now());
    }

    @Scheduled(fixedDelay = 60000)
    @Transactional
    public void cancelarCitasVencidasAutomatico() {
        cancelarCitasVencidas();
    }

    @Transactional
    public Map<String, Object> obtenerResumen(Long barberoId) {
        cancelarCitasVencidas();
        List<Cita> filtradas = citaRepository.buscarConFiltros(barberoId, null, null);
        long totalCitas = filtradas.size();
        long confirmadas = filtradas.stream().filter(c -> "CONFIRMADA".equalsIgnoreCase(c.getEstado())).count();
        long completadas = filtradas.stream().filter(c -> "COMPLETADA".equalsIgnoreCase(c.getEstado())).count();
        long canceladas = filtradas.stream().filter(c -> "CANCELADA".equalsIgnoreCase(c.getEstado())).count();

        Map<String, Object> resumen = new LinkedHashMap<>();
        resumen.put("barberoId", barberoId);
        resumen.put("totalCitas", totalCitas);
        resumen.put("confirmadas", confirmadas);
        resumen.put("completadas", completadas);
        resumen.put("canceladas", canceladas);
        return resumen;
    }

    public static class HorarioOcupadoException extends RuntimeException {
        public HorarioOcupadoException(String message) {
            super(message);
        }
    }

    public static class TelefonoDuplicadoException extends RuntimeException {
        public TelefonoDuplicadoException(String message) {
            super(message);
        }
    }
}







