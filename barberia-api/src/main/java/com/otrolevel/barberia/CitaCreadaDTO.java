package com.otrolevel.barberia;

import java.time.LocalDateTime;

public record CitaCreadaDTO(Long id, String codigoConsulta, LocalDateTime fechaHora, String estado) {
}
