import { useEffect, useState, type FormEvent } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";

import {
  getCharacterBySlug,
  getCharacters,
  searchCharacters,
  type Character,
  type CharacterDetail,
} from "./services/characterService";

const PAGE_SIZE = 12;

// Exibe a imagem cadastrada e tenta o arquivo local pelo slug se ela falhar.
function CharacterImage({
  character,
  className,
}: {
  character: Character;
  className: string;
}) {
  const fallbackSrc = `/images/characters/${character.slug}.webp`;
  const initialSrc = character.imageUrl || fallbackSrc;
  const [src, setSrc] = useState(initialSrc);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(initialSrc);
    setFailed(false);
  }, [initialSrc]);

  if (failed) {
    return (
      <div className={`${className} image-placeholder`} role="img" aria-label={`Imagem de ${character.name} indisponível`}>
        Imagem indisponível
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={character.imageAlt || character.name}
      loading="lazy"
      onError={() => {
        if (src !== fallbackSrc) {
          setSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

function CharacterCard({ character }: { character: Character }) {
  return (
    <article className="character-card">
      <CharacterImage character={character} className="character-image" />
      <h2>{character.name}</h2>
      <p>
        {character.description ||
          "Ainda não há uma descrição cadastrada para este personagem."}
      </p>
      <Link className="text-link" to={`/personagens/${character.slug}`}>
        Ver detalhes
      </Link>
    </article>
  );
}

function HomePage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCharacters(0, 3)
      .then((result) => {
        if (active) setCharacters(result.content);
      })
      .catch(() => {
        if (active) {
          setError("Não foi possível carregar os destaques. Confira se a API está em execução.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Uma enciclopédia digital</p>
          <h1>Explore o universo Peanuts.</h1>
          <p className="hero-description">
            Conheça personagens, histórias e curiosidades do mundo criado por Charles M. Schulz.
          </p>
          <Link className="primary-link" to="/personagens">
            Explorar personagens
          </Link>
        </div>

        <div className="hero-art" aria-label="Área de destaque do projeto">
          <span>Peanuts Explorer</span>
          <small>Descubra os personagens e suas histórias.</small>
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

        {loading && <p className="feedback" role="status">Carregando personagens...</p>}
        {error && <p className="feedback error" role="alert">{error}</p>}

        {!loading && !error && characters.length === 0 && (
          <p className="feedback">Nenhum destaque disponível no momento.</p>
        )}

        <div className="character-grid">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </section>
    </>
  );
}

function CharactersPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCharacters() {
      setLoading(true);
      setError("");

      try {
        if (submittedSearch) {
          const result = await searchCharacters(submittedSearch);
          if (active) {
            setCharacters(result);
            setTotalPages(0);
          }
        } else {
          const result = await getCharacters(currentPage, PAGE_SIZE);
          if (active) {
            setCharacters(result.content);
            setTotalPages(result.totalPages);
          }
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar os personagens."
          );
          setCharacters([]);
          setTotalPages(0);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadCharacters();

    return () => {
      active = false;
    };
  }, [currentPage, submittedSearch]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCurrentPage(0);
    setSubmittedSearch(search.trim());
  }

  function clearSearch() {
    setSearch("");
    setCurrentPage(0);
    setSubmittedSearch("");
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
        <button className="primary-link search-button" type="submit">
          Buscar
        </button>
        {search && (
          <button className="secondary-button" type="button" onClick={clearSearch}>
            Limpar
          </button>
        )}
      </form>

      {loading && <p className="feedback" role="status">Carregando personagens...</p>}
      {error && <p className="feedback error" role="alert">{error}</p>}

      {!loading && !error && characters.length === 0 && (
        <p className="feedback">Nenhum personagem encontrado. Tente outro nome.</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <div className="character-grid">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          {!submittedSearch && totalPages > 1 && (
            <nav className="pagination" aria-label="Paginação de personagens">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                disabled={currentPage === 0 || loading}
              >
                Anterior
              </button>
              <span aria-live="polite">
                Página {currentPage + 1} de {totalPages}
              </span>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setCurrentPage((page) => Math.min(totalPages - 1, page + 1))}
                disabled={currentPage >= totalPages - 1 || loading}
              >
                Próxima
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}

function CharacterDetailsPage() {
  const { slug = "" } = useParams();
  const [character, setCharacter] = useState<CharacterDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setCharacter(null);

    getCharacterBySlug(slug)
      .then((result) => {
        if (active) setCharacter(result);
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
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <section className="page-content"><p>Carregando personagem...</p></section>;
  }

  if (error || !character) {
    return (
      <section className="page-content">
        <p className="feedback error" role="alert">
          {error || "Personagem não encontrado."}
        </p>
        <Link className="text-link" to="/personagens">Voltar aos personagens</Link>
      </section>
    );
  }

  return (
    <section className="page-content">
      <Link className="text-link" to="/personagens">← Voltar aos personagens</Link>
      <p className="eyebrow detail-eyebrow">Personagem</p>
      <h1>{character.name}</h1>

      <CharacterImage character={character} className="detail-image" />

      {character.description && <p className="detail-description">{character.description}</p>}

      {character.personality && (
        <>
          <h2>Personalidade</h2>
          <p>{character.personality}</p>
        </>
      )}

      {character.creationDate && (
        <p><strong>Data de criação:</strong> {character.creationDate}</p>
      )}

      {character.firstAppearanceDate && (
        <p><strong>Primeira aparição:</strong> {character.firstAppearanceDate}</p>
      )}

      {(character.curiosities ?? []).length > 0 && (
        <>
          <h2>Curiosidades</h2>
          <ul>
            {character.curiosities.map((item, index) => (
              <li key={`${item.title}-${index}`}>
                <strong>{item.title}:</strong> {item.content}
              </li>
            ))}
          </ul>
        </>
      )}

      {(character.appearances ?? []).length > 0 && (
        <>
          <h2>Aparições</h2>
          <ul>
            {character.appearances.map((item, index) => (
              <li key={`${item.date || "sem-data"}-${index}`}>
                {item.date ? `${item.date} — ` : ""}
                {item.description || "Aparição registrada"}
                {item.firstAppearance ? " (primeira aparição)" : ""}
              </li>
            ))}
          </ul>
        </>
      )}

      {(character.sources ?? []).length > 0 && (
        <>
          <h2>Fontes</h2>
          <ul>
            {character.sources.map((source) => (
              <li key={source.url}>
                <a className="text-link" href={source.url} target="_blank" rel="noreferrer">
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

function AboutPage() {
  return (
    <section className="page-content">
      <p className="eyebrow">Sobre o projeto</p>
      <h1>Peanuts Explorer</h1>
      <p>
        Um projeto para descobrir informações sobre os personagens do universo Peanuts,
        com conteúdo organizado e referências verificáveis.
      </p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="page-content">
      <h1>Página não encontrada</h1>
      <Link className="text-link" to="/">Voltar ao início</Link>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">PEANUTS EXPLORER</Link>
        <nav aria-label="Navegação principal">
          <Link to="/">Início</Link>
          <Link to="/personagens">Personagens</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/personagens" element={<CharactersPage />} />
          <Route path="/personagens/:slug" element={<CharacterDetailsPage />} />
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
