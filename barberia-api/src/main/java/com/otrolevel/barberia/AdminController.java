package com.otrolevel.barberia;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final BarberoAutenticado barberoAutenticado;

    public AdminController(AdminService adminService, BarberoAutenticado barberoAutenticado) {
        this.adminService = adminService;
        this.barberoAutenticado = barberoAutenticado;
    }

    @GetMapping("/resumen")
    public Map<String, Object> resumen(Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        return adminService.resumen();
    }

    @GetMapping("/barberos")
    public List<AdminBarberoDTO> listar(Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        return adminService.listarBarberos();
    }

    @PostMapping("/barberos")
    public ResponseEntity<AdminBarberoDTO> crear(@Valid @RequestBody AdminBarberoCreateRequest request,
                                                 Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.crear(request));
    }

    @PutMapping("/barberos/{id}")
    public AdminBarberoDTO actualizar(@PathVariable Long id,
                                      @Valid @RequestBody AdminBarberoUpdateRequest request,
                                      Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        return adminService.actualizar(id, request);
    }

    @PatchMapping("/barberos/{id}/password")
    public ResponseEntity<Void> resetPassword(@PathVariable Long id,
                                              @Valid @RequestBody AdminPasswordResetRequest request,
                                              Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        adminService.resetPassword(id, request);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/barberos/{id}/estado")
    public AdminBarberoDTO cambiarEstado(@PathVariable Long id,
                                         @RequestParam boolean activo,
                                         Authentication authentication) {
        barberoAutenticado.obtenerAdmin(authentication);
        return adminService.cambiarEstado(id, activo);
    }
}
