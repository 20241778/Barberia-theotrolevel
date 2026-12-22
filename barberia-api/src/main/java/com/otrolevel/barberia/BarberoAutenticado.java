package com.otrolevel.barberia;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component
public class BarberoAutenticado {

    private final BarberoRepository barberoRepository;

    public BarberoAutenticado(BarberoRepository barberoRepository) {
        this.barberoRepository = barberoRepository;
    }

    public Barbero obtener(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AccessDeniedException("Debes iniciar sesión.");
        }
        return barberoRepository.findBySlug(authentication.getName())
                .orElseThrow(() -> new AccessDeniedException("Sesión no válida."));
    }

    public Long id(Authentication authentication) {
        return obtener(authentication).getId();
    }

    public Barbero obtenerAdmin(Authentication authentication) {
        Barbero barbero = obtener(authentication);
        String rol = barbero.getRol() == null ? "" : barbero.getRol().trim().toUpperCase();
        if (!"ADMIN".equals(rol)) {
            throw new AccessDeniedException("Acceso solo para administradores.");
        }
        return barbero;
    }
}
