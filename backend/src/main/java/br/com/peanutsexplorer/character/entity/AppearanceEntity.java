package br.com.peanutsexplorer.character.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "appearances")
public class AppearanceEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "character_id", nullable = false)
    private CharacterEntity character;
    private LocalDate appearanceDate;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(name = "is_first_appearance", nullable = false)
    private boolean firstAppearance;

    protected AppearanceEntity() {}
    public Long getId() { return id; }
    public LocalDate getAppearanceDate() { return appearanceDate; }
    public String getDescription() { return description; }
    public boolean isFirstAppearance() { return firstAppearance; }
}