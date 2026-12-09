-- Script independente para criar o banco local do Peanuts Explorer.
-- Execute este arquivo com um usuário MySQL que tenha permissão para criar bancos.
CREATE DATABASE IF NOT EXISTS peanuts_explorer
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE peanuts_explorer;

CREATE TABLE IF NOT EXISTS characters (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL,
    description TEXT,
    personality TEXT,
    creation_date DATE,
    image_url VARCHAR(1000),
    image_alt VARCHAR(255),
    image_credit VARCHAR(255),
    image_source_url VARCHAR(1000),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_characters PRIMARY KEY (id),
    CONSTRAINT uk_characters_slug UNIQUE (slug)
);

CREATE TABLE IF NOT EXISTS appearances (
    id BIGINT NOT NULL AUTO_INCREMENT,
    character_id BIGINT NOT NULL,
    appearance_date DATE,
    description TEXT,
    is_first_appearance BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT pk_appearances PRIMARY KEY (id),
    CONSTRAINT fk_appearances_character FOREIGN KEY (character_id) REFERENCES characters (id)
);

CREATE TABLE IF NOT EXISTS curiosities (
    id BIGINT NOT NULL AUTO_INCREMENT,
    character_id BIGINT NOT NULL,
    title VARCHAR(180) NOT NULL,
    content TEXT NOT NULL,
    CONSTRAINT pk_curiosities PRIMARY KEY (id),
    CONSTRAINT fk_curiosities_character FOREIGN KEY (character_id) REFERENCES characters (id)
);

CREATE TABLE IF NOT EXISTS sources (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    url VARCHAR(1000) NOT NULL,
    source_type VARCHAR(80),
    CONSTRAINT pk_sources PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS character_sources (
    character_id BIGINT NOT NULL,
    source_id BIGINT NOT NULL,
    CONSTRAINT pk_character_sources PRIMARY KEY (character_id, source_id),
    CONSTRAINT fk_character_sources_character FOREIGN KEY (character_id) REFERENCES characters (id),
    CONSTRAINT fk_character_sources_source FOREIGN KEY (source_id) REFERENCES sources (id)
);

CREATE INDEX idx_appearances_character_id ON appearances (character_id);
CREATE INDEX idx_curiosities_character_id ON curiosities (character_id);
