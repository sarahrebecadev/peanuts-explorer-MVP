package br.com.peanutsexplorer.character.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "curiosities")
public class CuriosityEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "character_id", nullable = false)
    private CharacterEntity character;
    @Column(nullable = false, length = 180)
    private String title;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    protected CuriosityEntity() {}
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
}