import { useState, useEffect } from 'react';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import ThemeToggle from '../shared/ThemeToggle';
import { PERSONAL_DATA } from '../../data/personal';
import './Navbar.css';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track active section for highlighting
  const activeSection = useScrollSpy(
    ['home', 'about', 'skills', 'experience', 'projects', 'contact'],
    150
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    // Prevent scrolling when menu is open
    document.body.style.overflow = !mobileMenuOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo */}
        <a href="#home" className="navbar__logo" onClick={closeMenu}>
          <span className="logo-icon">▲</span>
          <span className="logo-text">{PERSONAL_DATA.name.split(' ')[0]}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="navbar__nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                >
                  {/* <span className="nav-link-num">
                    0{navLinks.indexOf(link) + 1}.
                  </span> */}
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions (Theme + Resume + Mobile Hamburger) */}
        <div className="navbar__actions">
          <ThemeToggle />

          <a href="#contact" className="nav-resume-btn">
            Hire Me!
          </a>

          <button
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </button>
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      <aside className={`mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav">
          <ul className="mobile-nav-list">
            {navLinks.map((link, index) => (
              <li key={link.name} style={{ transitionDelay: `${0.1 + index * 0.1}s` }}>
                <a
                  href={link.href}
                  className={`mobile-nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  <span className="mobile-nav-num">0{index + 1}.</span>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-resume" style={{ transitionDelay: '0.6s' }}>
            <a href="https://drive.google.com/file/d/1aoMFAv68Nb3bSaZv3w0rnJ77lqOGy-Au/view?usp=sharing" target="_blank" className="btn btn--outline" onClick={closeMenu}>
              Resume
            </a>
          </div>
        </nav>
      </aside>
    </header>
  );
}
