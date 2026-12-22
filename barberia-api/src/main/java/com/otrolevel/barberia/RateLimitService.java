package com.otrolevel.barberia;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {
    private static final int MAX_INTENTOS = 8;
    private static final long VENTANA_SEGUNDOS = 600;

    private final Map<String, Deque<Long>> intentosPorIp = new ConcurrentHashMap<>();

    public void verificar(String clave, String mensaje) {
        if (clave == null || clave.isBlank()) {
            return;
        }
        long ahora = Instant.now().getEpochSecond();
        Deque<Long> cola = intentosPorIp.computeIfAbsent(clave, k -> new ArrayDeque<>());
        synchronized (cola) {
            while (!cola.isEmpty() && ahora - cola.peekFirst() > VENTANA_SEGUNDOS) {
                cola.pollFirst();
            }
            if (cola.size() >= MAX_INTENTOS) {
                throw new DemasiadosIntentosException(mensaje);
            }
            cola.addLast(ahora);
        }
    }

    public static class DemasiadosIntentosException extends RuntimeException {
        public DemasiadosIntentosException(String message) {
            super(message);
        }
    }
}
