package br.com.peanutsexplorer.character.dto;

import java.time.LocalDate;
import java.util.List;

public record CharacterDetailResponse(
    Long id, String name, String slug, String description, String personality,
    LocalDate creationDate, LocalDate firstAppearanceDate,
    String imageUrl, String imageAlt, String imageCredit, String imageSourceUrl,
    List<AppearanceResponse> appearances,
    List<CuriosityResponse> curiosities,
    List<SourceResponse> sources
) {
    public record AppearanceResponse(LocalDate date, String description, boolean firstAppearance) {}
    public record CuriosityResponse(String title, String content) {}
    public record SourceResponse(String title, String url, String type) {}
}