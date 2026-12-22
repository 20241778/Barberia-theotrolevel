package com.otrolevel.barberia;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class BarberiaController {

    private final BarberiaService barberiaService;
    private final BarberoAutenticado barberoAutenticado;
    private final RateLimitService rateLimitService;

    public BarberiaController(BarberiaService barberiaService, BarberoAutenticado barberoAutenticado,
                              RateLimitService rateLimitService) {
        this.barberiaService = barberiaService;
        this.barberoAutenticado = barberoAutenticado;
        this.rateLimitService = rateLimitService;
    }

    private String ipCliente(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip != null && !ip.isBlank()) {
            return ip.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }

    @GetMapping("/barberos")
    public List<Barbero> obtenerBarberos() {
        return barberiaService.listarBarberos();
    }

    @GetMapping("/barberos/{id}")
    public ResponseEntity<Barbero> obtenerBarberoPorId(@PathVariable Long id) {
        return barberiaService.buscarBarberoPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/citas")
    public List<Cita> obtenerCitas(@RequestParam(required = false) String estado,
                                   @RequestParam(required = false) String cliente,
                                   Authentication authentication) {
        Long barberoId = barberoAutenticado.id(authentication);
        return barberiaService.listarCitas(barberoId, estado, cliente);
    }

    @GetMapping("/citas/disponibilidad")
    public List<String> disponibilidad(@RequestParam Long barberoId, @RequestParam LocalDate fecha) {
        return barberiaService.horasOcupadas(barberoId, fecha);
    }

    @GetMapping("/citas/consulta")
    public List<CitaConsultaDTO> consultarCita(@RequestParam String telefono, HttpServletRequest request) {
        rateLimitService.verificar("consulta:" + ipCliente(request),
                "Demasiadas consultas. Espera unos minutos e intenta de nuevo.");
        return barberiaService.consultarCitas(telefono);
    }

    @PostMapping("/citas")
    public ResponseEntity<?> crearCita(@Valid @RequestBody Cita nuevaCita, HttpServletRequest request) {
        rateLimitService.verificar("agendar:" + ipCliente(request),
                "Demasiados intentos de reserva. Espera unos minutos e intenta de nuevo.");
        return barberiaService.agendarCita(nuevaCita)
                .<ResponseEntity<?>>map(creada -> ResponseEntity.status(HttpStatus.CREATED).body(new CitaCreadaDTO(
                        creada.getId(),
                        creada.getCodigoConsulta(),
                        creada.getFechaHora(),
                        creada.getEstado())))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "El barbero indicado no existe.")));
    }

    @PatchMapping("/citas/{id}/horario")
    public ResponseEntity<?> reprogramarCita(@PathVariable Long id, @RequestParam String fechaHora,
                                             Authentication authentication) {
        LocalDateTime nuevaFecha;
        try {
            nuevaFecha = LocalDateTime.parse(fechaHora);
        } catch (DateTimeParseException ex) {
            throw new IllegalArgumentException("Formato de fecha y hora inválido. Use AAAA-MM-DDTHH:mm:ss.", ex);
        }
        Long barberoId = barberoAutenticado.id(authentication);
        return barberiaService.reprogramarCita(id, nuevaFecha, barberoId)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Cita no encontrada.")));
    }

    @PatchMapping("/citas/{id}/estado")
    public ResponseEntity<?> cambiarEstadoCita(@PathVariable Long id, @RequestParam String estado,
                                               Authentication authentication) {
        Long barberoId = barberoAutenticado.id(authentication);
        return barberiaService.actualizarEstadoCita(id, estado, barberoId)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Cita no encontrada.")));
    }

    @DeleteMapping("/citas/{id}")
    public ResponseEntity<Void> eliminarCita(@PathVariable Long id, Authentication authentication) {
        Long barberoId = barberoAutenticado.id(authentication);
        if (barberiaService.eliminarCita(id, barberoId)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/resumen")
    public Map<String, Object> obtenerResumen(Authentication authentication) {
        return barberiaService.obtenerResumen(barberoAutenticado.id(authentication));
    }
}
