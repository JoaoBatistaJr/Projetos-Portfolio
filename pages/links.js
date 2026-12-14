import Head from 'next/head';
import { profile, projects, socials } from '../data/links-content';

function ProjectCard({ project }) {
  return (
    <article className="link-project-card">
      <div className="link-project-cover">
        {project.image ? (
          <img src={project.image} alt={`Captura de tela do projeto: ${project.name}`} />
        ) : (
          <div className="link-project-placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="link-project-content">
        <div className="link-project-meta">
          <div className="link-project-identity">
            <span className="link-project-category" data-category={project.categoryType}>
              {project.category}
            </span>
            {project.status && <span className="link-project-status">{project.status}</span>}
            {project.stars && (
              <span className="link-project-stars" aria-label={`${project.stars} estrelas`}>
                ★ {project.stars}
              </span>
            )}
          </div>
          <ul className="link-technology-list" aria-label="Tecnologias">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
        <h3>{project.name}</h3>
        <p className="link-project-description">{project.description}</p>
        <div className="link-project-actions">
          <a
            className="link-project-button link-project-button-secondary"
            href={project.repository}
            target="_blank"
            rel="noreferrer"
          >
            Código <span aria-hidden="true">↗</span>
          </a>
          {project.website && (
            <a
              className="link-project-button link-project-button-primary"
              href={project.website}
              target="_blank"
              rel="noreferrer"
            >
              Ver projeto <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Links() {
  return (
    <>
      <Head>
        <title>João Batista Júnior | Desenvolvedor de software</title>
        <meta
          name="description"
          content="Conheça o trabalho, projetos e redes sociais de João Batista Júnior, desenvolvedor de software."
        />
        <meta name="theme-color" content="#080808" />
        <meta property="og:title" content="João Batista Júnior | Desenvolvedor de software" />
        <meta
          property="og:description"
          content="Trabalho, projetos e contatos de João Batista Júnior."
        />
        <meta property="og:image" content={profile.photo} />
        <meta property="og:type" content="website" />
      </Head>
      <a className="link-page-skip" href="#link-projects">Pular para os projetos</a>
      <main className="personal-links-page">
        <header className="link-page-header">
          <div className="link-page-header-inner">
            <a className="link-page-brand" href="https://juniorsantos.dev.br/">
              João Batista Júnior<span>.</span>
            </a>
            <a className="link-page-home" href="https://juniorsantos.dev.br/#projects">
              Portfólio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <div className="personal-links-shell">
          <section className="link-hero" aria-labelledby="link-page-title">
            <div className="link-hero-copy">
              <h1 id="link-page-title">
                Desenvolvedor
                <br />
                <span>de software</span>
                <span className="link-title-dot">.</span>
              </h1>
              <p>{profile.description}</p>
            </div>
            <div className="link-hero-visual">
              <div className="link-profile-frame">
                <img
                  src={profile.photo}
                  alt="João Batista Júnior"
                  width="288"
                  height="432"
                />
              </div>
              <nav className="link-socials" aria-label="Perfis profissionais">
                {socials.map((social) => (
                  <a
                    href={social.href}
                    key={social.label}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <img src={social.icon} alt="" width="40" height="40" />
                  </a>
                ))}
              </nav>
            </div>
          </section>

          <section
            className="link-projects-section"
            id="link-projects"
            aria-labelledby="link-projects-title"
          >
            <div className="link-section-inner">
              <div className="link-section-heading">
                <h2 id="link-projects-title">Projetos<span>.</span></h2>
                <a href="https://juniorsantos.dev.br/#projects" target="_blank" rel="noreferrer">
                  Portfólio completo <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="link-project-grid">
                {projects.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </div>
          </section>

          <section className="link-contact-section" aria-labelledby="link-contact-title">
            <div>
              <p>Vamos conversar</p>
              <h2 id="link-contact-title">Aberto a oportunidades em desenvolvimento de software.</h2>
            </div>
            <a href="mailto:joaob.dev@gmail.com">
              joaob.dev@gmail.com <span aria-hidden="true">↗</span>
            </a>
          </section>

          <footer className="link-page-footer">
            João Batista Júnior · Desenvolvedor de software © {new Date().getFullYear()}
          </footer>
        </div>
      </main>
    </>
  );
}
