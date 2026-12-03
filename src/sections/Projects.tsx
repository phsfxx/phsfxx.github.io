import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

type Repository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

type LoadState = 'loading' | 'ready' | 'error';

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' });

export function Projects() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const controller = useRef<AbortController | null>(null);

  const loadRepositories = async () => {
    controller.current?.abort();
    const nextController = new AbortController();
    controller.current = nextController;
    setState('loading');

    try {
      const response = await fetch('https://api.github.com/users/phsfxx/repos?sort=pushed&per_page=20', {
        headers: { Accept: 'application/vnd.github+json' },
        signal: nextController.signal,
      });
      if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
      const data = await response.json() as Repository[];
      const recent = data
        .filter((repo) => !repo.fork && !repo.archived && repo.name !== 'phsfxx' && !repo.name.endsWith('.github.io') && !repo.name.startsWith('dev.web_'))
        .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
        .slice(0, 4);
      setRepositories(recent);
      setState('ready');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setState('error');
    }
  };

  useEffect(() => {
    void loadRepositories();
    return () => controller.current?.abort();
  }, []);

  return (
    <section className="section projects-section" id="projetos" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading-row">
          <div><p className="section-index">PROJETOS</p><h2 id="projects-title">Atividade pública no GitHub.</h2></div>
          <p>A lista é carregada do meu perfil público e acompanha os repositórios atualizados mais recentemente.</p>
        </div>
        <div className="projects-toolbar">
          <span>REPOSITÓRIOS RECENTES</span>
          <button type="button" onClick={() => void loadRepositories()} disabled={state === 'loading'}>Atualizar lista</button>
        </div>
        <div className="projects-grid" aria-live="polite" aria-busy={state === 'loading'}>
          {state === 'loading' && <p className="projects-message">Carregando repositórios...</p>}
          {state === 'error' && <p className="projects-message">A lista não pôde ser carregada agora. Você pode consultar os projetos diretamente no GitHub.</p>}
          {state === 'ready' && repositories.length === 0 && <p className="projects-message">Nenhum repositório público recente encontrado.</p>}
          {state === 'ready' && repositories.map((repo) => (
            <article className="project-card" key={repo.id}>
              <span className="project-language">{repo.language ?? 'REPOSITÓRIO PÚBLICO'}</span>
              <h3>{repo.name.replaceAll('-', ' ').replaceAll('_', ' ')}</h3>
              {repo.description && <p>{repo.description}</p>}
              <div className="project-bottom"><time dateTime={repo.pushed_at}>Atualizado {dateFormatter.format(new Date(repo.pushed_at))}</time><a href={repo.html_url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir repositório ${repo.name} no GitHub`}>Abrir no GitHub</a></div>
            </article>
          ))}
        </div>
        <a className="inline-link projects-all" href={profile.github} target="_blank" rel="noopener noreferrer">Ver perfil completo no GitHub</a>
      </div>
    </section>
  );
}
