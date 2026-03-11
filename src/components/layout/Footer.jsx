import { PERSONAL_DATA } from '../../data/personal';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo-icon">▲</span>
            <span className="footer__name">{PERSONAL_DATA.name}</span>
          </div>
          <p className="footer__tagline">
            Building digital products, brands, and intelligent experiences
          </p>
          <div className="footer__socials">
            {PERSONAL_DATA.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label={social.label}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {PERSONAL_DATA.name}. All rights reserved.
          </p>
          <p className="footer__made-with">
            Designed & Built with <span className="heart">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
