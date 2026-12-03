import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { asset } from '../lib/asset';

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Empresas', href: '#empresas' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Formação', href: '#formacao' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: [0, .1, .25] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#inicio" aria-label="Pedro Fonseca, voltar ao início" onClick={() => setMenuOpen(false)}>
          <img src={asset('brand/mark.svg')} alt="" width="39" height="39" />
          <span>{profile.name}</span>
        </a>
        <button
          type="button"
          className={`menu-button${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Navegação principal">
          {links.map(({ label, href }) => (
            <a key={href} href={href} aria-current={activeSection === href.slice(1) ? 'location' : undefined} onClick={() => { setActiveSection(href.slice(1)); setMenuOpen(false); }}>{label}</a>
          ))}
        </nav>
        <div className="header-foot"><span>PERFIL PROFISSIONAL</span><small>DESENVOLVIMENTO / GESTÃO</small></div>
      </div>
    </header>
  );
}
