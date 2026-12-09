package br.com.peanutsexplorer.character.controller;

import br.com.peanutsexplorer.character.dto.CharacterDetailResponse;
import br.com.peanutsexplorer.character.dto.CharacterSummaryResponse;
import br.com.peanutsexplorer.character.service.CharacterNotFoundException;
import br.com.peanutsexplorer.character.service.CharacterService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.web.servlet.MockMvc;
import java.time.LocalDate;
import java.util.List;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CharacterController.class)
@Import(br.com.peanutsexplorer.common.ApiExceptionHandler.class)
class CharacterControllerTest {
    @Autowired MockMvc mvc;
    @MockBean CharacterService service;

    @Test
    void deveListarPersonagensComPaginacao() throws Exception {
        var item = new CharacterSummaryResponse(1L, "Snoopy", "snoopy", "Beagle", null, null);
        Page<CharacterSummaryResponse> page = new PageImpl<>(List.of(item), PageRequest.of(0, 12), 1);
        when(service.list(any())).thenReturn(page);

        mvc.perform(get("/api/v1/characters"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.content[0].name").value("Snoopy"))
            .andExpect(jsonPath("$.totalElements").value(1));
        verify(service).list(any());
    }

    @Test
    void deveConsultarPersonagemPeloSlug() throws Exception {
        var detail = new CharacterDetailResponse(1L, "Snoopy", "snoopy", "Beagle",
            "Imaginativo", LocalDate.of(1950, 10, 4), LocalDate.of(1950, 10, 4),
            null, null, null, null, List.of(), List.of(), List.of());
        when(service.findBySlug("snoopy")).thenReturn(detail);

        mvc.perform(get("/api/v1/characters/snoopy"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Snoopy"))
            .andExpect(jsonPath("$.slug").value("snoopy"));
        verify(service).findBySlug("snoopy");
    }

    @Test
    void deveRetornar404QuandoSlugNaoExiste() throws Exception {
        when(service.findBySlug("inexistente")).thenThrow(new CharacterNotFoundException("inexistente"));
        mvc.perform(get("/api/v1/characters/inexistente"))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void devePesquisarPorNome() throws Exception {
        when(service.searchByName("snoo")).thenReturn(
            List.of(new CharacterSummaryResponse(1L, "Snoopy", "snoopy", "Beagle", null, null)));

        mvc.perform(get("/api/v1/characters/search").param("name", "snoo"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").value("Snoopy"));
        verify(service).searchByName("snoo");
    }

    @Test
    void pesquisaSemNomeDeveRetornar400() throws Exception {
        mvc.perform(get("/api/v1/characters/search"))
            .andExpect(status().isBadRequest());
    }
}