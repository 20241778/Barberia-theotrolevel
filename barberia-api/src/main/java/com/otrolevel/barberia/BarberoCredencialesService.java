package com.otrolevel.barberia;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BarberoCredencialesService {

    private final BarberoRepository barberoRepository;
    private final PasswordEncoder passwordEncoder;

    public BarberoCredencialesService(BarberoRepository barberoRepository, PasswordEncoder passwordEncoder) {
        this.barberoRepository = barberoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void cambiarClave(Long barberoId, String actual, String nueva, String confirmacion) {
        Barbero barbero = barberoRepository.findById(barberoId)
                .orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado."));
        if (actual == null || !passwordEncoder.matches(actual, barbero.getPasswordHash())) {
            throw new IllegalArgumentException("La contraseña actual no es correcta.");
        }
        if (nueva == null || nueva.trim().length() < 4) {
            throw new IllegalArgumentException("La nueva contraseña debe tener al menos 4 caracteres.");
        }
        if (confirmacion == null || !nueva.trim().equals(confirmacion.trim())) {
            throw new IllegalArgumentException("Las contraseñas nuevas no coinciden.");
        }
        barbero.setPasswordHash(passwordEncoder.encode(nueva.trim()));
        barberoRepository.save(barbero);
    }
}
