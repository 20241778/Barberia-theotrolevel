package com.otrolevel.barberia;
import java.math.BigDecimal;
import java.util.List;
public record IngresosReporteDTO(BigDecimal totalUltimos30Dias, long citasCompletadas30Dias, String fechaSeleccionada, BigDecimal totalDia, long citasCompletadasDia, List<IngresoBarberoDTO> desglosePorBarberoDia) {
    public record IngresoBarberoDTO(Long barberoId, String barberoNombre, long citasCompletadas, BigDecimal total) {}
}
