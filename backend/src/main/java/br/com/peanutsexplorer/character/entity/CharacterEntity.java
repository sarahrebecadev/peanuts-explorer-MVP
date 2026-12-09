package br.com.peanutsexplorer.character.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "characters")
public class CharacterEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120)
    private String name;
    @Column(nullable = false, unique = true, length = 140)
    private String slug;
    @Column(columnDefinition = "TEXT")
    private String description;
    @Column(columnDefinition = "TEXT")
    private String personality;
    private LocalDate creationDate;
    @Column(length = 1000)
    private String imageUrl;
    @Column(length = 255)
    private String imageAlt;
    @Column(length = 255)
    private String imageCredit;
    @Column(length = 1000)
    private String imageSourceUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "character", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("appearanceDate ASC")
    private List<AppearanceEntity> appearances = new ArrayList<>();

    @OneToMany(mappedBy = "character", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CuriosityEntity> curiosities = new ArrayList<>();

    @ManyToMany
    @JoinTable(name = "character_sources",
        joinColumns = @JoinColumn(name = "character_id"),
        inverseJoinColumns = @JoinColumn(name = "source_id"))
    private Set<SourceEntity> sources = new LinkedHashSet<>();

    protected CharacterEntity() {}

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getSlug() { return slug; }
    public String getDescription() { return description; }
    public String getPersonality() { return personality; }
    public LocalDate getCreationDate() { return creationDate; }
    public String getImageUrl() { return imageUrl; }
    public String getImageAlt() { return imageAlt; }
    public String getImageCredit() { return imageCredit; }
    public String getImageSourceUrl() { return imageSourceUrl; }
    public List<AppearanceEntity> getAppearances() { return appearances; }
    public List<CuriosityEntity> getCuriosities() { return curiosities; }
    public Set<SourceEntity> getSources() { return sources; }
}