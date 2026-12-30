import { Link } from 'react-router-dom';

// Replace '#' with your real profile URLs when ready
const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/relypods?bqrl=a3QzdmN4dml0MHFx',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/relypods',
    icon: (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21.75V13.1h2.9l.435-3.37H13.5V7.58c0-.975.27-1.64 1.67-1.64h1.78V2.93c-.307-.041-1.36-.13-2.59-.13-2.565 0-4.32 1.566-4.32 4.44v2.49H7.14v3.37h2.9v8.65h3.46z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://youtube.com/@relypods?si=B0hE7iAgk94TWQb0',
    icon: (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src="/assets/images/logo-transparent.png"
            alt="RelyPods"
            className="footer-logo"
            width="144"
            height="78"
          />
          <p>Think Modular. Build Smarter.</p>
          <div className="footer-contact-list">
            <p className="footer-address">
              <strong>Relypods</strong>, Pettukola Towers, 4th Floor, #190A, Poonamalle High Road, Kilpauk, Chennai – 600 010, India.
            </p>
            <p className="footer-contact-line">
              Call: <a href="tel:+919500307824">+91 95003 07824</a>
            </p>
            <p className="footer-contact-line">
              Email: <a href="mailto:info@relypods.com">info@relypods.com</a>
            </p>
            <p className="footer-contact-line">Our Branches: Tuticorin &amp; Cochin</p>
          </div>
          <div className="footer-social" aria-label="RelyPods social profiles">
            {SOCIAL_LINKS.map((item) => {
              const isConfigured = Boolean(item.href && item.href !== '#');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className="footer-social-link"
                  aria-label={`RelyPods on ${item.label}`}
                  title={item.label}
                  target={isConfigured ? '_blank' : undefined}
                  rel={isConfigured ? 'noopener noreferrer' : undefined}
                  onClick={isConfigured ? undefined : (event) => event.preventDefault()}
                >
                  {item.icon}
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li>
              <Link to="/shipping-containers">Shipping Container</Link>
            </li>
            <li>
              <Link to="/reefer-containers">Reefer Containers</Link>
            </li>
            <li>
              <Link to="/specialized-containers">Specialized Containers</Link>
            </li>
            <li>
              <Link to="/container-fabrication">Container Fabrication</Link>
            </li>
            <li>
              <Link to="/capsule-houses">Capsule Houses</Link>
            </li>
            <li>
              <Link to="/steel-fabrication">Steel Fabrication</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <a
          href="https://relystudio.com"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-credit"
        >
          DESIGNED BY RELYSTUDIO
        </a>
      </div>
    </footer>
  );
}
