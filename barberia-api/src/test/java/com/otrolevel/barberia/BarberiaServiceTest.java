package com.otrolevel.barberia;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BarberiaServiceTest {

    @Mock
    private BarberoRepository barberoRepository;

    @Mock
    private CitaRepository citaRepository;

    @Mock
    private HorarioBarberoRepository horarioBarberoRepository;

    @Mock
    private BloqueoHorarioRepository bloqueoHorarioRepository;

    @InjectMocks
    private BarberiaService service;

    private Barbero barberoActivo() {
        Barbero b = new Barbero(1L, "Angel Daniel DP", "Degradados", "8094494455", "angel-daniel-bp", true, "hash");
        b.setRol("BARBERO");
        return b;
    }

    @Test
    void agendarRechazaEstadoInvalido() {
        when(barberoRepository.findById(1L)).thenReturn(Optional.of(barberoActivo()));
        when(citaRepository.existeCitaActivaPorTelefono("8095551234", null)).thenReturn(false);
        when(citaRepository.existeChoqueHorario(eq(1L), any(LocalDateTime.class), isNull())).thenReturn(false);

        Cita cita = nuevaCita(LocalDateTime.now().plusDays(1));
        cita.setEstado("SAS");

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> service.agendarCita(cita));
        assertTrue(ex.getMessage().toLowerCase().contains("estado"));
        verify(citaRepository, never()).save(any());
    }

    @Test
    void agendarRechazaFechaPasada() {
        when(barberoRepository.findById(1L)).thenReturn(Optional.of(barberoActivo()));
        when(citaRepository.existeCitaActivaPorTelefono("8095551234", null)).thenReturn(false);
        when(citaRepository.existeChoqueHorario(eq(1L), any(LocalDateTime.class), isNull())).thenReturn(false);

        Cita cita = nuevaCita(LocalDateTime.now().minusHours(1));

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> service.agendarCita(cita));
        assertTrue(ex.getMessage().contains("posteriores a la actual"));
        verify(citaRepository, never()).save(any());
    }

    @Test
    void agendarGeneraCodigoDeConsulta() {
        when(barberoRepository.findById(1L)).thenReturn(Optional.of(barberoActivo()));
        when(citaRepository.existeCitaActivaPorTelefono("8095551234", null)).thenReturn(false);
        when(citaRepository.existeChoqueHorario(eq(1L), any(LocalDateTime.class), isNull())).thenReturn(false);
        when(citaRepository.existeCodigo(any(String.class))).thenReturn(false);
        when(citaRepository.save(any(Cita.class))).thenAnswer(inv -> inv.getArgument(0));

        Cita solicitud = nuevaCita(LocalDateTime.now().plusDays(1));
        solicitud.setCodigoConsulta(null);
        Cita guardada = service.agendarCita(solicitud).orElseThrow();

        assertTrue(guardada.getCodigoConsulta().matches("\\d{6}"));
        assertEquals("CONFIRMADA", guardada.getEstado());
    }

    @Test
    void actualizarEstadoRechazaEstadoInvalido() {
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> service.actualizarEstadoCita(10L, "SAS", 1L));
        assertTrue(ex.getMessage().toLowerCase().contains("estado"));
        verify(citaRepository, never()).findById(any());
    }

    @Test
    void actualizarEstadoRechazaCitaDeOtroBarbero() {
        Cita ajena = nuevaCita(LocalDateTime.now().plusDays(1));
        ajena.setId(10L);
        ajena.setBarberoId(2L);
        when(citaRepository.findById(10L)).thenReturn(Optional.of(ajena));

        Optional<Cita> resultado = service.actualizarEstadoCita(10L, "COMPLETADA", 1L);

        assertTrue(resultado.isEmpty());
        verify(citaRepository, never()).save(any());
    }

    @Test
    void reprogramarRechazaFechaPasada() {
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> service.reprogramarCita(10L, LocalDateTime.now().minusDays(1), 1L));
        assertTrue(ex.getMessage().contains("posteriores a la actual"));
        verify(citaRepository, never()).findById(any());
    }

    @Test
    void reprogramarRechazaCitaCancelada() {
        Cita cancelada = nuevaCita(LocalDateTime.now().plusDays(1));
        cancelada.setId(10L);
        cancelada.setEstado("CANCELADA");
        when(citaRepository.findById(10L)).thenReturn(Optional.of(cancelada));

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> service.reprogramarCita(10L, LocalDateTime.now().plusDays(2), 1L));
        assertTrue(ex.getMessage().contains("No se puede reprogramar"));
        verify(citaRepository, never()).save(any());
    }

    @Test
    void reprogramarRechazaChoqueHorario() {
        LocalDateTime nuevoHorario = LocalDateTime.now().plusDays(2);
        Cita confirmada = nuevaCita(LocalDateTime.now().plusDays(1));
        confirmada.setId(10L);
        confirmada.setEstado("CONFIRMADA");
        when(citaRepository.findById(10L)).thenReturn(Optional.of(confirmada));
        when(citaRepository.existeChoqueHorario(1L, nuevoHorario, 10L)).thenReturn(true);

        BarberiaService.HorarioOcupadoException ex = assertThrows(
                BarberiaService.HorarioOcupadoException.class,
                () -> service.reprogramarCita(10L, nuevoHorario, 1L));
        assertTrue(ex.getMessage().contains("otra cita"));
        verify(citaRepository, never()).save(any());
    }

    @Test
    void reprogramarActualizaFecha() {
        LocalDateTime nuevoHorario = LocalDateTime.now().plusDays(2);
        Cita confirmada = nuevaCita(LocalDateTime.now().plusDays(1));
        confirmada.setId(10L);
        confirmada.setEstado("confirmada");
        when(citaRepository.findById(10L)).thenReturn(Optional.of(confirmada));
        when(citaRepository.existeChoqueHorario(1L, nuevoHorario, 10L)).thenReturn(false);
        when(citaRepository.save(any(Cita.class))).thenAnswer(inv -> inv.getArgument(0));

        Cita resultado = service.reprogramarCita(10L, nuevoHorario, 1L).orElseThrow();

        assertEquals(nuevoHorario, resultado.getFechaHora());
        assertEquals("CONFIRMADA", resultado.getEstado());
        verify(citaRepository).save(confirmada);
    }

    @Test
    void horasOcupadasDevuelveSoloHoras() {
        LocalDate fecha = LocalDate.now().plusDays(1);
        when(citaRepository.buscarFechasOcupadas(eq(1L), any(LocalDateTime.class), any(LocalDateTime.class)))
                .thenReturn(List.of(fecha.atTime(10, 0), fecha.atTime(11, 30), fecha.atTime(10, 0)));

        List<String> horas = service.horasOcupadas(1L, fecha);

        assertEquals(List.of("10:00", "11:30"), horas);
    }

    @Test
    void consultarCitasFiltraPorTelefono() {
        Cita cita = nuevaCita(LocalDateTime.now().plusDays(1));
        cita.setId(10L);
        cita.setCodigoConsulta("123456");
        when(citaRepository.cancelarVencidas(any(LocalDateTime.class))).thenReturn(0);
        when(citaRepository.buscarPorTelefono("8095551234")).thenReturn(List.of(cita));
        when(barberoRepository.findById(1L)).thenReturn(Optional.of(barberoActivo()));

        List<CitaConsultaDTO> resultados = service.consultarCitas("809-555-1234");

        assertEquals(1, resultados.size());
        assertEquals("Angel Daniel DP", resultados.get(0).barberoNombre());
    }

    @Test
    void cancelarCitasVencidasMarcaPendientesYConfirmadas() {
        when(citaRepository.cancelarVencidas(any(LocalDateTime.class))).thenReturn(3);

        int afectadas = service.cancelarCitasVencidas();

        assertEquals(3, afectadas);
        verify(citaRepository).cancelarVencidas(any(LocalDateTime.class));
    }

    @Test
    void consultarCitasRechazaTelefonoInvalido() {
        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class, () -> service.consultarCitas("12"));
        assertTrue(ex.getMessage().toLowerCase().contains("telefono"));
        verify(citaRepository, never()).buscarPorTelefono(any());
    }

    private Cita nuevaCita(LocalDateTime fechaHora) {
        Cita cita = new Cita();
        cita.setBarberoId(1L);
        cita.setClienteNombre("Diego Burgos");
        cita.setClienteTelefono("8095551234");
        cita.setServicio("Corte Completo");
        cita.setFechaHora(fechaHora);
        cita.setEstado("CONFIRMADA");
        cita.setCodigoConsulta("123456");
        return cita;
    }
}

