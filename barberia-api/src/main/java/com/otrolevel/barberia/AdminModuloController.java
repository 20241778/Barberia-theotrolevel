package com.otrolevel.barberia;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminModuloController {
    private final AdminModuloService service;
    private final BarberoAutenticado barberoAutenticado;

    public AdminModuloController(AdminModuloService service, BarberoAutenticado barberoAutenticado) {
        this.service = service; this.barberoAutenticado = barberoAutenticado;
    }
    private String actor(Authentication auth) { return barberoAutenticado.obtenerAdmin(auth).getSlug(); }

    /* Catalogo */
    @GetMapping("/catalogo")
    public List<CatalogoCorteDTO> catalogo(@RequestParam(required=false) Long barberoId, Authentication auth) {
        barberoAutenticado.obtenerAdmin(auth); return service.listarCatalogo(barberoId);
    }
    @PutMapping("/catalogo/{id}")
    public CatalogoCorteDTO actualizarCatalogo(@PathVariable Long id, @Valid @RequestBody CatalogoCorteUpdateRequest req, Authentication auth) {
        return service.actualizarCatalogo(id, req, actor(auth));
    }
    @PostMapping(value = "/catalogo/{id}/foto", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public CatalogoCorteDTO fotoCatalogo(@PathVariable Long id, @RequestPart("foto") MultipartFile foto, Authentication auth) {
        return service.cambiarFotoCatalogo(id, foto, actor(auth));
    }

    /* Redes */
    @PatchMapping("/barberos/{id}/redes")
    public AdminBarberoDTO redes(@PathVariable Long id, @RequestBody Map<String,String> body, Authentication auth) {
        return service.actualizarRedes(id, body.get("telefonoWhatsapp"), body.get("instagramUrl"), actor(auth));
    }

    /* Servicios */
    @GetMapping("/servicios")
    public List<ServicioDTO> servicios(@RequestParam(required=false) Long barberoId, Authentication auth) {
        barberoAutenticado.obtenerAdmin(auth); return service.listarServicios(barberoId);
    }
    @PostMapping("/servicios")
    public ServicioDTO crearServicio(@Valid @RequestBody ServicioRequest req, Authentication auth) { return service.crearServicio(req, actor(auth)); }
    @PutMapping("/servicios/{id}")
    public ServicioDTO actualizarServicio(@PathVariable Long id, @Valid @RequestBody ServicioRequest req, Authentication auth) { return service.actualizarServicio(id, req, actor(auth)); }
    @DeleteMapping("/servicios/{id}")
    public void eliminarServicio(@PathVariable Long id, Authentication auth) { service.eliminarServicio(id, actor(auth)); }

    /* Horarios */
    @GetMapping("/horarios")
    public List<HorarioBarberoDTO> horarios(@RequestParam(required=false) Long barberoId, Authentication auth) {
        barberoAutenticado.obtenerAdmin(auth); return service.listarHorarios(barberoId);
    }
    @PutMapping("/horarios")
    public HorarioBarberoDTO guardarHorario(@Valid @RequestBody HorarioBarberoRequest req, Authentication auth) { return service.guardarHorario(req, actor(auth)); }
    @GetMapping("/bloqueos")
    public List<BloqueoHorarioDTO> bloqueos(@RequestParam(required=false) Long barberoId, Authentication auth) {
        barberoAutenticado.obtenerAdmin(auth); return service.listarBloqueos(barberoId);
    }
    @PostMapping("/bloqueos")
    public BloqueoHorarioDTO crearBloqueo(@Valid @RequestBody BloqueoHorarioRequest req, Authentication auth) { return service.crearBloqueo(req, actor(auth)); }
    @DeleteMapping("/bloqueos/{id}")
    public void eliminarBloqueo(@PathVariable Long id, Authentication auth) { service.eliminarBloqueo(id, actor(auth)); }

    /* Auditoria + ingresos */
    @GetMapping("/auditoria")
    public List<AuditoriaDTO> auditoria(Authentication auth) { barberoAutenticado.obtenerAdmin(auth); return service.listarAuditoria(); }
    @GetMapping("/ingresos")
    public IngresosReporteDTO ingresos(@RequestParam(required=false) @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate fecha, Authentication auth) {
        barberoAutenticado.obtenerAdmin(auth); return service.reporteIngresos(fecha);
    }
}
