const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact', href: '#contact' },
];

const programs = [
  'Beginners Training',
  'Intermediate Training',
  'Advanced Training',
  'Competitive Swimming',
  'Special Kids Training',
  'Masters Swimming',
];

const socials = [
  { label: 'Facebook', url: '#', symbol: 'f' },
  { label: 'Instagram', url: '#', symbol: '📸' },
  { label: 'LinkedIn', url: '#', symbol: 'in' },
  { label: 'WhatsApp', url: 'https://wa.me/8668062669', symbol: '💬' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/logo.png" alt="Individual Medley" className="logo-img" />
          <p>Building confident swimmers with premium coaching, safety-first training, and international sports academy standards.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            {quickLinks.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Programs</h4>
          <ul className="footer-links">
            {programs.map((p) => (
              <li key={p}><a href="#programs">{p}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-links">
            <li><a href="tel:8668062669">+91 86680 62669</a></li>
            <li><a href="mailto:sujith@individualmedley.com">sujith@individualmedley.com</a></li>
            <li><a href="#contact">Nolambur, Mogappair West, Chennai</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Individual Medley Swimming Academy. All rights reserved.</p>
        <div className="social-row">
          {socials.map((s) => (
            <a key={s.label} href={s.url} className="social-pill" aria-label={s.label} target="_blank" rel="noreferrer">
              {s.symbol}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
