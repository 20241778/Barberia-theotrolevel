package com.otrolevel.barberia;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Locale;
import java.util.Objects;
import java.util.Set;

@Service
public class BarberoFotoService {

    private static final long TAMANO_MAXIMO = 2L * 1024 * 1024;
    private static final Set<String> TIPOS_PERMITIDOS = Set.of("image/jpeg", "image/png", "image/webp");

    private final BarberoRepository barberoRepository;

    public BarberoFotoService(BarberoRepository barberoRepository) {
        this.barberoRepository = barberoRepository;
    }

    public BarberoFoto obtener(String slug) {
        Barbero barbero = barberoRepository.findBySlug(slug)
                .orElseThrow(() -> new FotoNoEncontradaException());
        if (barbero.getFoto() == null || barbero.getFoto().length == 0) {
            throw new FotoNoEncontradaException();
        }
        return new BarberoFoto(barbero.getFoto(), barbero.getFotoContentType());
    }

    @Transactional
    public void guardar(String slug, MultipartFile archivo, Long barberoAutenticadoId) {
        Barbero barbero = verificarPropietario(slug, barberoAutenticadoId);
        if (archivo == null || archivo.isEmpty()) {
            throw new IllegalArgumentException("Debes seleccionar una imagen.");
        }
        if (archivo.getSize() > TAMANO_MAXIMO) {
            throw new IllegalArgumentException("La imagen no debe superar 2 MB.");
        }

        String tipo = archivo.getContentType();
        tipo = tipo == null ? "" : tipo.split(";")[0].trim().toLowerCase(Locale.ROOT);
        if (!TIPOS_PERMITIDOS.contains(tipo)) {
            throw new IllegalArgumentException("Solo se permiten imágenes JPG, PNG o WebP.");
        }

        byte[] bytes;
        try {
            bytes = archivo.getBytes();
        } catch (IOException ex) {
            throw new IllegalArgumentException("No se pudo leer la imagen.", ex);
        }
        if (!esFirmaValida(bytes, tipo)) {
            throw new IllegalArgumentException("El archivo no es una imagen válida.");
        }

        barbero.setFoto(bytes);
        barbero.setFotoContentType(tipo);
        barberoRepository.save(barbero);
    }

    @Transactional
    public void eliminar(String slug, Long barberoAutenticadoId) {
        Barbero barbero = verificarPropietario(slug, barberoAutenticadoId);
        barbero.setFoto(null);
        barbero.setFotoContentType(null);
        barberoRepository.save(barbero);
    }

    private Barbero verificarPropietario(String slug, Long barberoAutenticadoId) {
        Barbero barbero = barberoRepository.findBySlug(slug)
                .orElseThrow(() -> new IllegalArgumentException("Barbero no encontrado."));
        if (!Objects.equals(barbero.getId(), barberoAutenticadoId)) {
            throw new AccessDeniedException("Solo puedes cambiar tu propia foto.");
        }
        return barbero;
    }

    private boolean esFirmaValida(byte[] bytes, String tipo) {
        if (tipo.equals("image/png")) {
            return bytes.length > 8 && bytes[0] == (byte) 0x89 && bytes[1] == 'P'
                    && bytes[2] == 'N' && bytes[3] == 'G';
        }
        if (tipo.equals("image/jpeg")) {
            return bytes.length > 3 && bytes[0] == (byte) 0xFF && bytes[1] == (byte) 0xD8
                    && bytes[2] == (byte) 0xFF;
        }
        return bytes.length > 11 && bytes[0] == 'R' && bytes[1] == 'I' && bytes[2] == 'F'
                && bytes[3] == 'F' && bytes[8] == 'W' && bytes[9] == 'E'
                && bytes[10] == 'B' && bytes[11] == 'P';
    }

    public record BarberoFoto(byte[] bytes, String contentType) {
    }

    public static class FotoNoEncontradaException extends RuntimeException {
    }
}
