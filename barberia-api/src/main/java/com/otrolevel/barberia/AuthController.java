package com.otrolevel.barberia;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final BarberiaService barberiaService;
    private final BarberoCredencialesService credencialesService;
    private final BarberoAutenticado barberoAutenticado;

    public AuthController(AuthenticationManager authenticationManager,
                          BarberiaService barberiaService,
                          BarberoCredencialesService credencialesService,
                          BarberoAutenticado barberoAutenticado) {
        this.authenticationManager = authenticationManager;
        this.barberiaService = barberiaService;
        this.credencialesService = credencialesService;
        this.barberoAutenticado = barberoAutenticado;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request, HttpServletRequest servletRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.slug(), request.password()));
        SecurityContext context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);

        HttpSession session = servletRequest.getSession(true);
        session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY, context);

        Barbero barbero = barberiaService.buscarBarberoPorSlug(request.slug())
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado."));
        String rol = barbero.getRol() == null ? "BARBERO" : barbero.getRol().trim().toUpperCase();
        return new AuthResponse(barbero.getSlug(), barbero.getNombre(), rol);
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Sin sesión activa."));
        }
        try {
            Barbero barbero = barberoAutenticado.obtener(authentication);
            String rol = barbero.getRol() == null ? "BARBERO" : barbero.getRol().trim().toUpperCase();
            return ResponseEntity.ok(new AuthResponse(barbero.getSlug(), barbero.getNombre(), rol));
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Sesión no válida."));
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest servletRequest) {
        HttpSession session = servletRequest.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        SecurityContextHolder.clearContext();
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/password")
    public ResponseEntity<?> cambiarClave(@Valid @RequestBody CambiarClaveRequest request,
                                           Authentication authentication) {
        Barbero barbero = barberoAutenticado.obtener(authentication);
        credencialesService.cambiarClave(barbero.getId(), request.actual(), request.nueva(), request.confirmacion());
        return ResponseEntity.ok(Map.of("mensaje", "Contraseña actualizada."));
    }
}
