package br.com.peanutsexplorer.character.service;

import br.com.peanutsexplorer.character.entity.CharacterEntity;
import br.com.peanutsexplorer.character.repository.CharacterRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CharacterServiceTest {
    @Mock CharacterRepository repository;
    CharacterService service;

    @BeforeEach
    void setUp() {
        service = new CharacterService(repository);
    }

    @Test
    void listaPersonagensEConverteParaResumo() {
        CharacterEntity snoopy = mock(CharacterEntity.class);
        when(snoopy.getId()).thenReturn(1L);
        when(snoopy.getName()).thenReturn("Snoopy");
        when(snoopy.getSlug()).thenReturn("snoopy");
        when(snoopy.getDescription()).thenReturn("Um beagle.");
        when(repository.findAll(any(PageRequest.class)))
            .thenReturn(new PageImpl<>(List.of(snoopy)));

        var result = service.list(PageRequest.of(0, 12));

        assertEquals(1, result.getTotalElements());
        assertEquals("Snoopy", result.getContent().get(0).name());
    }

    @Test
    void consultaDetalhesPeloSlug() {
        CharacterEntity snoopy = mock(CharacterEntity.class);
        when(snoopy.getId()).thenReturn(1L);
        when(snoopy.getName()).thenReturn("Snoopy");
        when(snoopy.getSlug()).thenReturn("snoopy");
        when(snoopy.getAppearances()).thenReturn(List.of());
        when(snoopy.getCuriosities()).thenReturn(List.of());
        when(snoopy.getSources()).thenReturn(java.util.Set.of());
        when(repository.findBySlug("snoopy")).thenReturn(Optional.of(snoopy));

        var result = service.findBySlug("snoopy");

        assertEquals("Snoopy", result.name());
        assertTrue(result.appearances().isEmpty());
        assertTrue(result.curiosities().isEmpty());
        assertTrue(result.sources().isEmpty());
    }

    @Test
    void pesquisaPorNomeIgnoraMaiusculasEMinusculasNoRepositorio() {
        CharacterEntity snoopy = mock(CharacterEntity.class);
        when(snoopy.getId()).thenReturn(1L);
        when(snoopy.getName()).thenReturn("Snoopy");
        when(snoopy.getSlug()).thenReturn("snoopy");
        when(repository.findByNameContainingIgnoreCase("snoo")).thenReturn(List.of(snoopy));

        var result = service.searchByName(" snoo ");

        assertEquals(1, result.size());
        assertEquals("Snoopy", result.get(0).name());
        verify(repository).findByNameContainingIgnoreCase("snoo");
    }

    @Test
    void slugInexistenteLancaExcecaoDeDominio() {
        when(repository.findBySlug("nao-existe")).thenReturn(Optional.empty());
        assertThrows(CharacterNotFoundException.class, () -> service.findBySlug("nao-existe"));
    }
}
