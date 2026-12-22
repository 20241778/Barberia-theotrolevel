package com.otrolevel.barberia;

import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/barberos")
public class BarberoFotoController {

    private final BarberoFotoService fotoService;
    private final BarberoAutenticado barberoAutenticado;

    public BarberoFotoController(BarberoFotoService fotoService, BarberoAutenticado barberoAutenticado) {
        this.fotoService = fotoService;
        this.barberoAutenticado = barberoAutenticado;
    }

    @GetMapping("/{slug}/foto")
    public ResponseEntity<byte[]> obtener(@PathVariable String slug) {
        BarberoFotoService.BarberoFoto foto = fotoService.obtener(slug);
        String contentType = foto.contentType() == null ? "application/octet-stream" : foto.contentType();
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .cacheControl(CacheControl.noCache())
                .body(foto.bytes());
    }

    @PutMapping("/{slug}/foto")
    public ResponseEntity<Void> guardar(@PathVariable String slug,
                                        @RequestPart("foto") MultipartFile foto,
                                        Authentication authentication) {
        fotoService.guardar(slug, foto, barberoAutenticado.id(authentication));
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{slug}/foto")
    public ResponseEntity<Void> eliminar(@PathVariable String slug, Authentication authentication) {
        fotoService.eliminar(slug, barberoAutenticado.id(authentication));
        return ResponseEntity.noContent().build();
    }
}
