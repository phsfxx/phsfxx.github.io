import { profile } from '../data/profile';
import { asset } from '../lib/asset';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#inicio" aria-label="Pedro Fonseca, voltar ao início">
          <img src={asset('brand/mark.svg')} width="32" height="32" alt="" />
          <span>{profile.name}</span>
        </a>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#inicio">Voltar ao início</a>
      </div>
    </footer>
  );
}
