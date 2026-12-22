package com.otrolevel.barberia;
public record CatalogoCorteDTO(Long id, Long barberoId, String barberoNombre, String nombre, String descripcion, String imagenUrl, Integer orden, boolean activo) {
    public static CatalogoCorteDTO from(CatalogoCorte c, String barberoNombre) {
        return new CatalogoCorteDTO(c.getId(), c.getBarberoId(), barberoNombre, c.getNombre(), c.getDescripcion(), c.getImagenUrl(), c.getOrden(), c.isActivo());
    }
}
