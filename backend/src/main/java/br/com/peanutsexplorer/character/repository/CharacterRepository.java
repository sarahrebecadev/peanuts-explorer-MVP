package br.com.peanutsexplorer.character.repository;

import br.com.peanutsexplorer.character.entity.CharacterEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CharacterRepository extends JpaRepository<CharacterEntity, Long> {
    Optional<CharacterEntity> findBySlug(String slug);
    List<CharacterEntity> findByNameContainingIgnoreCase(String name);
}