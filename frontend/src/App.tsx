import { Link, Route, Routes } from "react-router-dom";

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Uma enciclopédia digital</p>
          <h1>Explore o universo Peanuts.</h1>
          <p className="hero-description">
            Conheça personagens, histórias e curiosidades do mundo criado por
            Charles M. Schulz.
          </p>
          <Link className="primary-link" to="/personagens">Explorar personagens</Link>
        </div>
        <div className="hero-art" aria-label="Espaço reservado para imagem autorizada do Snoopy">
          <span>Imagem oficial do Snoopy</span>
          <small>Será adicionada após confirmação de autorização.</small>
        </div>
      </section>
      <section className="featured">
        <div className="section-heading">
          <div><p className="eyebrow">Comece por aqui</p><h2>Personagens em destaque</h2></div>
          <Link to="/personagens">Ver todos</Link>
        </div>
        <div className="character-grid">
          {["Snoopy", "Woodstock", "Charlie Brown"].map((name) => (
            <article className="character-card" key={name}>
              <div className="character-placeholder" aria-hidden="true">Imagem autorizada</div>
              <h3>{name}</h3>
              <p>As informações serão carregadas pela API.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function CharactersPage() {
  return <section className="page-content"><p className="eyebrow">Biblioteca</p><h1>Personagens</h1><p>A listagem e a pesquisa serão conectadas à API na etapa de integração.</p></section>;
}

function AboutPage() {
  return <section className="page-content"><p className="eyebrow">Sobre o projeto</p><h1>Peanuts Explorer</h1><p>Um projeto para descobrir informações sobre os personagens do universo Peanuts, com conteúdo organizado e referências verificáveis.</p></section>;
}

function NotFoundPage() {
  return <section className="page-content"><h1>Página não encontrada</h1><Link to="/">Voltar ao início</Link></section>;
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/">PEANUTS EXPLORER</Link>
        <nav aria-label="Navegação principal">
          <Link to="/">Início</Link><Link to="/personagens">Personagens</Link><Link to="/sobre">Sobre</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/personagens" element={<CharactersPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">Peanuts Explorer · Projeto em desenvolvimento</footer>
    </div>
  );
}
