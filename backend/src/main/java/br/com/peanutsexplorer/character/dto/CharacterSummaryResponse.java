package br.com.peanutsexplorer.character.dto;

public record CharacterSummaryResponse(
    Long id, String name, String slug, String description,
    String imageUrl, String imageAlt
) {}