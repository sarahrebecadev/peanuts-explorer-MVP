
import { useEffect, useState, type FormEvent } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";

import {
  getCharacterBySlug,
  getCharacters,
  searchCharacters,
  type Character,
  type CharacterDetail,
} from "./services/characterService";

// ==========================================
// CARD DE PERSONAGEM
// ==========================================

function CharacterCard({ character }: { character: Character }) {
  const imagePath =
    character.imageUrl ||
    `/images/characters/${character.slug}.webp`;

  return (
    <article className="character-card">
      <img
        className="character-image"
        src={imagePath}
        alt={character.imageAlt || character.name}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      <h2>{character.name}</h2>

      <p>
        {character.description ||
          "Ainda não há uma descrição cadastrada para este personagem."}
      </p>

      <Link
        className="text-link"
        to={`/personagens/${character.slug}`}
      >
        Ver detalhes
      </Link>
    </article>
  );
}

// ==========================================
// PÁGINA INICIAL
// ==========================================

function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getCharacters(0, 3)
      .then((result) => setCharacters(result.content))
      .catch(() =>
        setError(
          "Não foi possível carregar os destaques. Confira se a API está em execução."
        )
      );
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Uma enciclopédia digital</p>

          <h1>Explore o universo Peanuts.</h1>

          <p className="hero-description">
            Conheça personagens, histórias e curiosidades do mundo
            criado por Charles M. Schulz.
          </p>

          <Link className="primary-link" to="/personagens">
            Explorar personagens
          </Link>
        </div>

        <div className="hero-art" aria-label="Área de destaque do projeto">
          <span>Peanuts Explorer</span>
          <small>
            Descubra os personagens e suas histórias.
          </small>
        </div>
      </section>

      <section className="featured">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Comece por aqui</p>
            <h2>Personagens em destaque</h2>
          </div>

          <Link to="/personagens">Ver todos</Link>
        </div>

        {error && (
          <p className="feedback error" role="status">
            {error}
          </p>
        )}

        {!error && characters.length === 0 && (
          <p className="feedback">
            Carregando personagens...
          </p>
        )}

        <div className="character-grid">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
            />
          ))}
        </div>
      </section>
    </>
  );
}

// ==========================================
// PÁGINA DE PERSONAGENS
// ==========================================

function CharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCharacters(term = "") {
    setLoading(true);
    setError("");

    try {
      const result = term.trim()
        ? await searchCharacters(term.trim())
        : (await getCharacters()).content;

      setCharacters(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os personagens."
      );

      setCharacters([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadCharacters();
  }, []);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void loadCharacters(search);
  }

  function clearSearch() {
    setSearch("");
    void loadCharacters();
  }

  return (
    <section className="page-content page-wide">
      <p className="eyebrow">Biblioteca</p>

      <h1>Personagens</h1>

      <p className="page-intro">
        Pesquise e descubra os personagens do universo Peanuts.
      </p>

      <form className="search-form" onSubmit={handleSearch}>
        <label className="sr-only" htmlFor="character-search">
          Buscar personagem
        </label>

        <input
          id="character-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Digite o nome de um personagem"
        />

        <button
          className="primary-link search-button"
          type="submit"
        >
          Buscar
        </button>

        {search && (
          <button
            className="secondary-button"
            type="button"
            onClick={clearSearch}
          >
            Limpar
          </button>
        )}
      </form>

      {loading && (
        <p className="feedback" role="status">
          Carregando personagens...
        </p>
      )}

      {error && (
        <p className="feedback error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && characters.length === 0 && (
        <p className="feedback">
          Nenhum personagem encontrado. Tente outro nome.
        </p>
      )}

      {!loading && !error && characters.length > 0 && (
        <div className="character-grid">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ==========================================
// PÁGINA DE DETALHES DO PERSONAGEM
// ==========================================

function CharacterDetailsPage() {
  const { slug = "" } = useParams();

  const [character, setCharacter] =
    useState<CharacterDetail | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setCharacter(null);

    getCharacterBySlug(slug)
      .then((result) => {
        if (active) {
          setCharacter(result);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar este personagem."
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="page-content">
        <p>Carregando personagem...</p>
      </section>
    );
  }

  if (error || !character) {
    return (
      <section className="page-content">
        <p className="feedback error">
          {error || "Personagem não encontrado."}
        </p>

        <Link className="text-link" to="/personagens">
          Voltar aos personagens
        </Link>
      </section>
    );
  }

  const imagePath =
    character.imageUrl ||
    `/images/characters/${character.slug}.webp`;

  return (
    <section className="page-content">
      <Link className="text-link" to="/personagens">
        ← Voltar aos personagens
      </Link>

      <p className="eyebrow detail-eyebrow">
        Personagem
      </p>

      <h1>{character.name}</h1>

      <img
        className="detail-image"
        src={imagePath}
        alt={character.imageAlt || character.name}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />

      {character.description && (
        <p className="detail-description">
          {character.description}
        </p>
      )}

      {character.personality && (
        <>
          <h2>Personalidade</h2>
          <p>{character.personality}</p>
        </>
      )}

      {character.creationDate && (
        <p>
          <strong>Data de criação:</strong>{" "}
          {character.creationDate}
        </p>
      )}

      {character.firstAppearanceDate && (
        <p>
          <strong>Primeira aparição:</strong>{" "}
          {character.firstAppearanceDate}
        </p>
      )}

      {character.curiosities.length > 0 && (
        <>
          <h2>Curiosidades</h2>

          <ul>
            {character.curiosities.map((item) => (
              <li key={item.title}>
                <strong>{item.title}:</strong> {item.content}
              </li>
            ))}
          </ul>
        </>
      )}

      {character.appearances.length > 0 && (
        <>
          <h2>Aparições</h2>

          <ul>
            {character.appearances.map((item, index) => (
              <li key={`${item.date || "sem-data"}-${index}`}>
                {item.date ? `${item.date} — ` : ""}
                {item.description || "Aparição registrada"}
                {item.firstAppearance
                  ? " (primeira aparição)"
                  : ""}
              </li>
            ))}
          </ul>
        </>
      )}

      {character.sources.length > 0 && (
        <>
          <h2>Fontes</h2>

          <ul>
            {character.sources.map((source) => (
              <li key={source.url}>
                <a
                  className="text-link"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

// ==========================================
// PÁGINA SOBRE
// ==========================================

function AboutPage() {
  return (
    <section className="page-content">
      <p className="eyebrow">Sobre o projeto</p>

      <h1>Peanuts Explorer</h1>

      <p>
        Um projeto para descobrir informações sobre os
        personagens do universo Peanuts, com conteúdo
        organizado e referências verificáveis.
      </p>
    </section>
  );
}

// ==========================================
// PÁGINA NÃO ENCONTRADA
// ==========================================

function NotFoundPage() {
  return (
    <section className="page-content">
      <h1>Página não encontrada</h1>

      <Link className="text-link" to="/">
        Voltar ao início
      </Link>
    </section>
  );
}

// ==========================================
// APLICAÇÃO PRINCIPAL
// ==========================================

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">
          PEANUTS EXPLORER
        </Link>

        <nav aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/personagens">Personagens</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/personagens"
            element={<CharactersPage />}
          />

          <Route
            path="/personagens/:slug"
            element={<CharacterDetailsPage />}
          />

          <Route path="/sobre" element={<AboutPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        Peanuts Explorer · Projeto em desenvolvimento
      </footer>
    </div>
  );
}

