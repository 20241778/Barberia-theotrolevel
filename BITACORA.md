# Bitácora - Barbería Otro Level

## Objetivo
Mejorar el proyecto (calidad, seguridad, mantenibilidad) por fases pequeñas.

## Estado actual (2026-12-20)

### Completado
- [x] Análisis inicial del proyecto y plan de mejora por fases (0-6).
- [x] **Fase 1** Eliminada carpeta generada `barberia-api/target/`, ajustados `.gitignore` y creado `README.md`.
- [x] **Fase 2** Verificado UTF-8 en todo el texto y normalizado BOM en `.gitignore` y `BITACORA.md`.
- [x] **Fase 3** Estados permitidos (`PENDIENTE`, `CONFIRMADA`, `COMPLETADA`, `CANCELADA`), reprogramación validada y errores centralizados en `ApiExceptionHandler`.
- [x] **Fase 4.1** Credenciales DB externalizadas en `application.properties` (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`).
- [x] **Fase 4.2** Script `barberiadb.sql` ejecutado con `QUOTED_IDENTIFIER ON`; login `barberia_app` con roles `db_datareader`/`db_datawriter` (sin `db_owner`).
- [x] **Fase 4.3** Auth real de barberos con Spring Security + BCrypt + sesión HTTP (`ROLE_BARBERO`).
- [x] **Fase 4.4** Consulta pública filtrada en backend por teléfono + código de 6 dígitos (`codigo_consulta`).
- [x] **Fase 4.5** `password_hash` oculto en JSON (`@JsonIgnore`) y disponibilidad pública sin exponer datos de clientes.
- [x] **Fase 5.1** `api.js` convertido a `window.API` y cargado antes de `app.js` en todos los HTML.
- [x] **Fase 5.2** Eliminados fetchs directos y credenciales `localStorage` del frontend; login/cambio de clave usan backend.
- [x] **Fase 5.3** Portal público ahora pide código de 6 dígitos y muestra el código al agendar.
- [x] **Fase 6.1** `BarberiaServiceTest` ampliado a 12 pruebas de reglas, disponibilidad y consulta.
- [x] **Fase 5.4** Fotos de perfil movidas a SQL Server (`dbo.barberos.foto` / `foto_content_type`) con endpoints `GET/PUT/DELETE /api/barberos/{slug}/foto` (validación 2 MB, JPG/PNG/WebP, solo dueño autenticado).
- [x] `.\mvnw.cmd -q compile` y `.\mvnw.cmd -q test`: 13 pruebas, 0 fallos (con variables de entorno de BD).

### Decisiones confirmadas
- **D1 Auth barberos:** auth real en backend con Spring Security + BCrypt + sesión; CSRF deshabilitado para API same-origin.
- **D2 Consulta pública:** teléfono + código de 6 dígitos generado al agendar.
- **D3 Entorno:** se mantiene SQL Server + Spring Boot + frontend estático (sin framework).
- **D4 Encoding:** UTF-8 sin BOM como estándar del repo.

### Verificación final
- [x] App iniciada en `http://localhost:8080` y abierta en Chrome.
- [x] Endpoints verificados: `/` 200, `/api/barberos` sin `passwordHash`, disponibilidad pública, login/sesión 200, `me` sin sesión 401, logout 401 y consulta por teléfono + código.
- [x] Corregido `BadCredentialsException`: ahora devuelve 401 con `Usuario o contraseña incorrectos.` en vez de 500 `Error interno del servidor` (`ApiExceptionHandler`).
- [x] Verificación API fotos: GET sin foto 404, subida PNG 204, GET 200 `image/png`, DELETE 204.
- [ ] Revisión visual manual en Chrome (queda al usuario).

### En progreso
- [ ] **Fase 6 (opcional)** Pruebas `MockMvc` de endpoints 400/409/403.
- [ ] **Fase 5 (opcional)** Separar `app.js` en módulos más pequeños.

## Detalles de ejecución

### Base de datos
Ejecutar desde la raíz del proyecto:
```powershell
sqlcmd -S "localhost\SQLEXPRESS" -i ".\barberiadb.sql" -b
```
El script incluye `SET ANSI_NULLS ON` y `SET QUOTED_IDENTIFIER ON` para evitar:
`Msg 1934, Level 16, State 1, Server DBP\SQLEXPRESS, Line 2 UPDATE failed because the following SET options have incorrect settings: 'QUOTED_IDENTIFIER'...`

Verificación posterior: ambos barberos con `hash_len = 60` y `citas_sin_codigo = 0`.

Credenciales iniciales de barberos:
- `angel-daniel-bp` / `angel2026`
- `juanfry-buret` / `juanfry2026`

Usuario de aplicación BD: `barberia_app` / `BarberiaApp2026!`.

### Backend
```powershell
cd barberia-api
$env:DB_USERNAME = 'barberia_app'
$env:DB_PASSWORD = 'BarberiaApp2026!'
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```

### Hallazgos clave
- `app.js` concentra lógica de UI y sigue siendo monolítico (mejora opcional futura).
- Fotos de perfil se guardan en SQL Server; notas internas y días no laborables siguen en `localStorage` (funciones solo de navegador).
- Las credenciales ya no están hardcodeadas en `application.properties`.

## Cómo retomar rápido
1. Abrir este archivo y revisar "En progreso".
2. Configurar `DB_USERNAME`/`DB_PASSWORD` y ejecutar `.\mvnw.cmd spring-boot:run` en `barberia-api`.
3. Probar en `http://localhost:8080`.
