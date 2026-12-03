import { profile } from '../data/profile';

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container">
        <div className="workspace-topline"><span>VISÃO GERAL</span><span>PERFIL PROFISSIONAL</span></div>
        <div className="hero-layout">
          <div className="hero-main">
            <p className="overline">{profile.name}</p>
            <h1 id="hero-title">Desenvolvo sistemas que <span>resolvem problemas reais.</span></h1>
            <p className="hero-summary">Programação, APIs, integrações e automação fazem parte do meu trabalho. Também sou sócio-gerente no Sabor Caparaó e na Aurelabs e curso Sistemas de Informação na UEMG.</p>
            <div className="hero-actions">
              <a className="solid-link" href="#projetos">Explorar projetos</a>
              <a className="quiet-link" href={profile.lattes} target="_blank" rel="noopener noreferrer">Currículo Lattes</a>
            </div>
          </div>
          <aside className="hero-aside" aria-label="Atuação atual">
            <p className="aside-label">ÁREAS DE ATUAÇÃO <span className="live-dot" /></p>
            <div className="aside-item"><span>01</span><div><strong>Desenvolvimento web</strong><small>Aplicações e experiências digitais</small></div></div>
            <div className="aside-item"><span>02</span><div><strong>APIs e integrações</strong><small>Sistemas conectados e processos eficientes</small></div></div>
            <div className="aside-item"><span>03</span><div><strong>Automação</strong><small>Soluções para demandas do dia a dia</small></div></div>
            <div className="aside-footer"><span>ATUALMENTE</span><strong>Analista de Sistemas · Piagam</strong></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
