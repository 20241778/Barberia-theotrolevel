package com.otrolevel.barberia;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class BarberoUserDetailsService implements UserDetailsService {

    private final BarberoRepository barberoRepository;

    public BarberoUserDetailsService(BarberoRepository barberoRepository) {
        this.barberoRepository = barberoRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String slug) throws UsernameNotFoundException {
        Barbero barbero = barberoRepository.findBySlug(slug)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado."));
        if (barbero.getPasswordHash() == null || barbero.getPasswordHash().isBlank()) {
            throw new UsernameNotFoundException("El usuario no tiene contraseña configurada.");
        }
        String rol = (barbero.getRol() == null || barbero.getRol().isBlank()) ? "BARBERO" : barbero.getRol().trim().toUpperCase();
        return User.withUsername(barbero.getSlug())
                .password(barbero.getPasswordHash())
                .roles(rol)
                .disabled(!barbero.isActivo())
                .build();
    }
}
