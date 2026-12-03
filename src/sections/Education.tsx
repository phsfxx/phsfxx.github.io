import { profile } from '../data/profile';

export function Education() {
  return (
    <section className="section education-section" id="formacao" aria-labelledby="education-title">
      <div className="container education-layout">
        <p className="section-index">FORMAÇÃO</p>
        <div>
          <p className="education-tag">2023 — EM ANDAMENTO</p>
          <h2 id="education-title">Bacharelado em<br /><em>Sistemas de Informação.</em></h2>
          <a className="inline-link" href={profile.lattes} target="_blank" rel="noopener noreferrer">Consultar formação no Lattes</a>
        </div>
        <p>Universidade do Estado de Minas Gerais (UEMG), Unidade Carangola. Uma formação que fortalece minha atuação em tecnologia, processos e gestão.</p>
      </div>
    </section>
  );
}
