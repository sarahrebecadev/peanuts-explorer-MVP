package br.com.peanutsexplorer.character.service;

public class CharacterNotFoundException extends RuntimeException {
    public CharacterNotFoundException(String slug) {
        super("Personagem não encontrado: " + slug);
    }
}