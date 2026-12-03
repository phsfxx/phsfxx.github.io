import { profile } from '../data/profile';

export function Experience() {
  return (
    <section className="section experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="container experience-layout">
        <div>
          <p className="section-index">EXPERIÊNCIA</p>
          <h2 id="experience-title">Tecnologia aplicada<br />ao <em>trabalho real.</em></h2>
          <p className="experience-intro">Além da atuação nas empresas, meu Currículo Lattes registra experiência em desenvolvimento de sistemas e participação em pesquisa acadêmica.</p>
          <a className="inline-link" href={profile.lattes} target="_blank" rel="noopener noreferrer">Ver Currículo Lattes</a>
        </div>
        <div className="experience-list">
          <article>
            <p>DESDE 2025 · ATUAÇÃO PROFISSIONAL</p>
            <h3>Analista de Sistemas</h3>
            <span>Piagam Soluções Inovadoras</span>
            <p>Desenvolvimento e evolução de sistemas web, APIs, integrações e automação de processos.</p>
          </article>
          <article>
            <p>PESQUISA ACADÊMICA</p>
            <h3>Tecnologia e educação</h3>
            <span>Universidade do Estado de Minas Gerais</span>
            <p>Participação em projetos sobre currículo, cultura maker, ensino híbrido e tecnologias digitais.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
