package com.otrolevel.barberia;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AdminPasswordResetRequest(
        @NotBlank @Size(min = 4, max = 100) String nuevaPassword
) {}
