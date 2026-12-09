package br.com.peanutsexplorer.character.entity;

import jakarta.persistence.*;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "sources")
public class SourceEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 255)
    private String title;
    @Column(nullable = false, length = 1000)
    private String url;
    @Column(length = 80)
    private String sourceType;
    @ManyToMany(mappedBy = "sources")
    private Set<CharacterEntity> characters = new LinkedHashSet<>();

    protected SourceEntity() {}
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getUrl() { return url; }
    public String getSourceType() { return sourceType; }
}