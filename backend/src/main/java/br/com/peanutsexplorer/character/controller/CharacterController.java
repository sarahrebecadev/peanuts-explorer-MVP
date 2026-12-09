package br.com.peanutsexplorer.character.controller;

import br.com.peanutsexplorer.character.dto.CharacterDetailResponse;
import br.com.peanutsexplorer.character.dto.CharacterSummaryResponse;
import br.com.peanutsexplorer.character.service.CharacterService;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/characters")
@Validated
@CrossOrigin(origins = "${app.cors.allowed-origins:http://localhost:5173}")
public class CharacterController {
    private final CharacterService service;

    public CharacterController(CharacterService service) {
        this.service = service;
    }

    @GetMapping
    public Page<CharacterSummaryResponse> list(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "12") int size
    ) {
        if (page < 0 || size < 1 || size > 100) {
            throw new IllegalArgumentException("Use page >= 0 e size entre 1 e 100.");
        }
        return service.list(PageRequest.of(page, size, Sort.by("name").ascending()));
    }

    @GetMapping("/{slug}")
    public CharacterDetailResponse findBySlug(@PathVariable @NotBlank String slug) {
        return service.findBySlug(slug);
    }

    @GetMapping("/search")
    public List<CharacterSummaryResponse> search(@RequestParam @NotBlank String name) {
        return service.searchByName(name);
    }
}
