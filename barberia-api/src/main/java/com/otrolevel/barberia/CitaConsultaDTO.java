package com.otrolevel.barberia;

import java.time.LocalDateTime;

public record CitaConsultaDTO(Long id, String servicio, LocalDateTime fechaHora,
                              String estado, String barberoNombre, String codigoConsulta) {
}
