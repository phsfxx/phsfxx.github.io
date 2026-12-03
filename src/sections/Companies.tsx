import { useState } from 'react';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';

type CompanyKey = 'sabor' | 'aurelabs';

const companies = {
  sabor: {
    name: 'Sabor Caparaó',
    category: 'CAFÉ DE ORIGEM',
    role: 'Sócio-gerente · administração e finanças',
    description: 'Café 100% arábica de grãos selecionados, cultivado nas montanhas do Caparaó. Minha atuação está ligada à administração, às finanças e à organização dos processos da empresa.',
    url: profile.sabor,
    logo: 'images/sabor-logo.png',
  },
  aurelabs: {
    name: 'Aurelabs',
    category: 'TECNOLOGIA PARA NEGÓCIOS',
    role: 'Sócio-gerente · soluções digitais',
    description: 'Sistemas sob medida, automações e produtos digitais desenvolvidos em torno de desafios reais. Participo da gestão dessa frente de tecnologia e produto.',
    url: profile.aurelabs,
    logo: 'images/aurelabs-mark.svg',
  },
} as const;

export function Companies() {
  const [selected, setSelected] = useState<CompanyKey>('sabor');
  const company = companies[selected];

  return (
    <section className="section businesses-section" id="empresas" aria-labelledby="businesses-title">
      <div className="container">
        <div className="section-heading-row">
          <div><p className="section-index">EMPRESAS</p><h2 id="businesses-title">Duas frentes de atuação.</h2></div>
          <p>Selecione uma empresa para conhecer meu papel e o trabalho que ela desenvolve.</p>
        </div>
        <div className="company-switcher" role="group" aria-label="Selecionar empresa">
          <button type="button" aria-pressed={selected === 'sabor'} onClick={() => setSelected('sabor')}>Sabor Caparaó</button>
          <button type="button" aria-pressed={selected === 'aurelabs'} onClick={() => setSelected('aurelabs')}>Aurelabs</button>
        </div>
        <div className="company-panel" aria-live="polite" key={selected}>
          <div className={`company-visual company-visual-${selected}`}>
            {selected === 'sabor'
              ? <img src={asset('images/caparao.webp')} alt="Embalagem de café Sabor Caparaó fotografada no Pico da Bandeira" loading="lazy" />
              : <div className="aure-word" aria-hidden="true">aure<span>labs</span><i>.</i></div>}
          </div>
          <div className="company-details">
            <img className={`company-mark ${selected}-mark`} src={asset(company.logo)} alt={`Marca ${company.name}`} />
            <p className="company-category">{company.category}</p>
            <h3>{company.name}</h3>
            <p className="company-role">{company.role}</p>
            <p className="company-description">{company.description}</p>
            <a className="inline-link" href={company.url} target="_blank" rel="noopener noreferrer">Conhecer a empresa</a>
          </div>
        </div>
      </div>
    </section>
  );
}
