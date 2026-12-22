package com.otrolevel.barberia;
import java.math.BigDecimal;
public record ServicioDTO(Long id, Long barberoId, String barberoNombre, String nombre, String descripcion, BigDecimal precio, Integer duracionMinutos, boolean activo) {
    public static ServicioDTO from(ServicioBarberia s, String barberoNombre) {
        return new ServicioDTO(s.getId(), s.getBarberoId(), barberoNombre, s.getNombre(), s.getDescripcion(), s.getPrecio(), s.getDuracionMinutos(), s.isActivo());
    }
}
