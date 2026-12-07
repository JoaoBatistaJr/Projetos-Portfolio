import { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';

function formatDate(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('pt-BR', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function ProjectCard({ project }) {
  const language = project.language || 'Repositório';
  const updatedAt = formatDate(project.updated_at);
  const topics = Array.isArray(project.topics) ? project.topics : [];
  const visibleTopics = topics.slice(0, project.language ? 3 : 4);
  const technologies = [project.language, ...visibleTopics].filter(Boolean);
  const title = project.name.replace(/[-_]/g, ' ');

  return (
    <article className="project-card">
      <div className="project-preview" aria-hidden="true">
        <div className="preview-toolbar">
          <span />
          <span />
          <span />
          <p>github.com / {project.name}</p>
        </div>
        <div className="preview-content">
          <p>
            PROJETO OPEN SOURCE{project.language ? ` · ${project.language.toUpperCase()}` : ''}
          </p>
          <h3>{title}</h3>
          <div className="preview-decoration">
            <span />
            <span />
            <span />
          </div>
        </div>
        <span className="preview-index">
          {String(project.id || '').slice(-4) || 'JB'}
        </span>
      </div>

      <div className="project-card-content">
        <div className="project-card-meta">
          <span className="project-category">{language}</span>
          {project.stargazers_count > 0 && (
            <span className="project-stars" aria-label={`${project.stargazers_count} estrelas`}>
              ★ {project.stargazers_count}
            </span>
          )}
          {updatedAt && <span className="updated-date">{updatedAt}</span>}
        </div>

        <ul
          className="technology-list"
          aria-label={
            technologies.length
              ? `Tecnologias: ${technologies.join(', ')}`
              : 'Tecnologias não informadas'
          }
        >
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
          {topics.length > visibleTopics.length && <li>+{topics.length - visibleTopics.length}</li>}
        </ul>

        <h2>{title}</h2>
        <p className="project-description">
          {project.description || 'Explore o código e os detalhes deste projeto no GitHub.'}
        </p>

        <div className="project-actions">
          <a href={project.html_url} target="_blank" rel="noreferrer">
            Código <span aria-hidden="true">↗</span>
          </a>
          {project.homepage && (
            <a className="primary-action" href={project.homepage} target="_blank" rel="noreferrer">
              Ver projeto <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('Todos');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/repos', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Não foi possível carregar os projetos.');
        return response.json();
      })
      .then((payload) => {
        const repos = Array.isArray(payload) ? payload : payload?.data;
        if (!Array.isArray(repos)) {
          throw new Error('A resposta recebida não contém uma lista de projetos.');
        }

        setProjects(repos);
        setStatus('success');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        console.error('Erro ao carregar projetos:', error);
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = projects.reduce((result, project) => {
      if (project.language) {
        result[project.language] = (result[project.language] || 0) + 1;
      }
      return result;
    }, {});

    return Object.entries(counts).sort(([first], [second]) =>
      first.localeCompare(second, 'pt-BR'),
    );
  }, [projects]);

  const visibleProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('pt-BR');

    return projects.filter((project) => {
      const matchesLanguage =
        selectedLanguage === 'Todos' || project.language === selectedLanguage;
      const searchableText = [
        project.name,
        project.description,
        project.language,
        ...(Array.isArray(project.topics) ? project.topics : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase('pt-BR');

      return matchesLanguage && searchableText.includes(normalizedSearch);
    });
  }, [projects, search, selectedLanguage]);

  return (
    <>
      <Head>
        <title>Projetos · João Batista Júnior</title>
        <meta
          name="description"
          content="Explore os projetos de João Batista Júnior, com filtros por linguagem e busca."
        />
      </Head>
      <a className="skip-link" href="#projects">Pular para o conteúdo</a>
      <div className="site-shell">
        <main id="projects" className="projects-section">
          <h1>Projetos<span>.</span></h1>

          <div className="project-controls">
            <div className="filter-row" role="group" aria-label="Filtrar projetos por linguagem">
              <button
                className={`filter-chip${selectedLanguage === 'Todos' ? ' active' : ''}`}
                onClick={() => setSelectedLanguage('Todos')}
                aria-pressed={selectedLanguage === 'Todos'}
              >
                Todos
              </button>
              {languages.map(([language]) => (
                <button
                  className={`filter-chip${selectedLanguage === language ? ' active' : ''}`}
                  key={language}
                  onClick={() => setSelectedLanguage(language)}
                  aria-pressed={selectedLanguage === language}
                >
                  {language}
                </button>
              ))}
            </div>

            <label className="search-field">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
              <input
                type="search"
                placeholder="Buscar projetos..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Buscar projetos por nome, descrição ou tecnologia"
              />
            </label>
          </div>

          {status === 'loading' && (
            <p className="feedback-message" role="status">Carregando projetos...</p>
          )}
          {status === 'error' && (
            <p className="feedback-message error-message" role="alert">
              Não foi possível carregar os projetos. Tente novamente mais tarde.
            </p>
          )}
          {status === 'success' && (
            <>
              <p className="results-count" aria-live="polite">
                {visibleProjects.length} {visibleProjects.length === 1 ? 'projeto' : 'projetos'}
              </p>
              {visibleProjects.length > 0 ? (
                <div className="projects-grid">
                  {visibleProjects.map((project) => (
                    <ProjectCard key={project.id || project.html_url} project={project} />
                  ))}
                </div>
              ) : (
                <p className="feedback-message">
                  Nenhum projeto encontrado{search || selectedLanguage !== 'Todos' ? ' com esses filtros.' : '.'}
                </p>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
