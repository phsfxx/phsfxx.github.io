import { profile } from '../data/profile';

const contacts = [
  { label: 'E-MAIL', text: profile.email, href: `mailto:${profile.email}` },
  { label: 'WHATSAPP', text: profile.whatsappLabel, href: profile.whatsapp },
  { label: 'LINKEDIN', text: profile.name, href: profile.linkedin },
  { label: 'INSTAGRAM', text: '@phsfxx', href: profile.instagram },
  { label: 'GITHUB', text: 'phsfxx', href: profile.github },
  { label: 'LATTES', text: 'Currículo acadêmico', href: profile.lattes },
];

export function Contact() {
  return (
    <section className="section contact-section" id="contato" aria-labelledby="contact-title">
      <div className="container">
        <p className="section-index">CONTATO</p>
        <div className="contact-layout">
          <div><h2 id="contact-title">Vamos<br /><em>conversar.</em></h2><p>Para negócios, parcerias ou uma boa troca de ideias, estes são meus canais de contato.</p></div>
          <div className="contact-list">
            {contacts.map(({ label, text, href }) => (
              <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}>
                <span>{label}</span><strong>{text}</strong>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
