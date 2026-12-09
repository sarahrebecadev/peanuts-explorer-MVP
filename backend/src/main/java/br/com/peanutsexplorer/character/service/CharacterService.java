package br.com.peanutsexplorer.character.service;

import br.com.peanutsexplorer.character.dto.CharacterDetailResponse;
import br.com.peanutsexplorer.character.dto.CharacterSummaryResponse;
import br.com.peanutsexplorer.character.entity.CharacterEntity;
import br.com.peanutsexplorer.character.entity.AppearanceEntity;
import br.com.peanutsexplorer.character.repository.CharacterRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class CharacterService {
    private final CharacterRepository repository;

    public CharacterService(CharacterRepository repository) {
        this.repository = repository;
    }

    public Page<CharacterSummaryResponse> list(Pageable pageable) {
        return repository.findAll(pageable).map(this::toSummary);
    }

    public CharacterDetailResponse findBySlug(String slug) {
        CharacterEntity character = repository.findBySlug(slug)
            .orElseThrow(() -> new CharacterNotFoundException(slug));
        return toDetail(character);
    }

    public List<CharacterSummaryResponse> searchByName(String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("O parâmetro 'name' é obrigatório.");
        }
        return repository.findByNameContainingIgnoreCase(name.trim())
            .stream().map(this::toSummary).toList();
    }

    private CharacterSummaryResponse toSummary(CharacterEntity c) {
        return new CharacterSummaryResponse(c.getId(), c.getName(), c.getSlug(),
            c.getDescription(), c.getImageUrl(), c.getImageAlt());
    }

    private CharacterDetailResponse toDetail(CharacterEntity c) {
        LocalDate firstDate = c.getAppearances().stream()
            .filter(AppearanceEntity::isFirstAppearance)
            .map(a -> a.getAppearanceDate())
            .filter(date -> date != null)
            .min(LocalDate::compareTo).orElse(null);

        var appearances = c.getAppearances().stream()
            .map(a -> new CharacterDetailResponse.AppearanceResponse(
                a.getAppearanceDate(), a.getDescription(), a.isFirstAppearance())).toList();
        var curiosities = c.getCuriosities().stream()
            .map(x -> new CharacterDetailResponse.CuriosityResponse(x.getTitle(), x.getContent())).toList();
        var sources = c.getSources().stream()
            .map(s -> new CharacterDetailResponse.SourceResponse(s.getTitle(), s.getUrl(), s.getSourceType())).toList();

        return new CharacterDetailResponse(c.getId(), c.getName(), c.getSlug(),
            c.getDescription(), c.getPersonality(), c.getCreationDate(), firstDate,
            c.getImageUrl(), c.getImageAlt(), c.getImageCredit(), c.getImageSourceUrl(),
            appearances, curiosities, sources);
    }
}