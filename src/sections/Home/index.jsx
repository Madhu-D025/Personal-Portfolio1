import { useState, useEffect } from 'react';
import { PERSONAL_DATA } from '../../data/personal';
import Button from '../../components/ui/Button';
import './Home.css';

// --- Icons ---
function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
      <path d="M12 5v14M5 12l7 7 7-7" />
    </svg>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [titleText, setTitleText] = useState("");
  const { titles } = PERSONAL_DATA;

  // Typewriter effect
  useEffect(() => {
    let timeout;
    let wIdx = 0;
    let cIdx = 0;
    let deleting = false;

    const type = () => {
      const word = titles[wIdx];

      if (!deleting && cIdx < word.length) {
        setTitleText(word.slice(0, cIdx + 1));
        cIdx++;
        timeout = setTimeout(type, 80);
      } else if (!deleting && cIdx === word.length) {
        deleting = true;
        timeout = setTimeout(type, 2000);
      } else if (deleting && cIdx > 0) {
        setTitleText(word.slice(0, cIdx - 1));
        cIdx--;
        timeout = setTimeout(type, 40);
      } else {
        deleting = false;
        wIdx = (wIdx + 1) % titles.length;
        timeout = setTimeout(type, 200);
      }
    };

    // Stagger start
    timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, [titles]);

  // Mount animation
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  const handleScrollDown = () => {
    const next = document.getElementById("about");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className={`home ${mounted ? 'home--mounted' : ''}`}>
      {/* Grid background */}
      <div className="grid-bg" aria-hidden="true">
        <div className="grid-lines" />
        <div className="radial-glow" />
        <div className="noise-overlay" />
      </div>

      {/* Decorative labels */}
      {/* <div className="deco deco--tl" aria-hidden="true">00 / PORTFOLIO</div>
      <div className="deco deco--tr" aria-hidden="true">2025</div>
      <div className="deco deco--br" aria-hidden="true">v4.0.0</div> */}

      {/* Main content */}
      <div className="home__inner">
        {/* ── Left column ── */}
        <div className="home__left">
          <div className="home__greeting animate-up" style={{ animationDelay: "0.1s" }}>
            <div className="availability-badge">
              <span className={`dot ${PERSONAL_DATA.available ? 'dot--green' : 'dot--gray'}`} />
              {PERSONAL_DATA.available ? "Available for work" : "Currently engaged"}
            </div>
            <p className="greeting-text">{PERSONAL_DATA.greeting}</p>
          </div>

          <h1 className="home__name animate-up" style={{ animationDelay: "0.2s" }}>
            {PERSONAL_DATA.name.split(" ")[0]}{" "}
            <span className="name--accent">{PERSONAL_DATA.name.split(" ")[1]}</span>
          </h1>

          <div className="home__title animate-up" style={{ animationDelay: "0.35s" }}>
            <span className="title-prefix">{">"}</span>
            <span className="title-text">{titleText}</span>
            <span className="cursor">|</span>
          </div>

          <p className="home__tagline animate-up" style={{ animationDelay: "0.5s" }}>
            {PERSONAL_DATA.tagline}
          </p>

          <div className="home__location animate-up" style={{ animationDelay: "0.55s" }}>
            <MapPinIcon />
            <span>{PERSONAL_DATA.location}</span>
          </div>

          {/* CTA Buttons */}
          <div className="home__ctas animate-up" style={{ animationDelay: "0.65s" }}>
            <Button href="#projects" variant="primary" iconRight={true} icon={<span className="btn-arrow">→</span>}>
              View My Work
            </Button>
            <Button href="https://drive.google.com/file/d/1aoMFAv68Nb3bSaZv3w0rnJ77lqOGy-Au/view?usp=sharing" target="_blank" variant="outline" icon={<DownloadIcon />} download>
              Resume
            </Button>
          </div>

          {/* Social links */}
          <div className="home__socials animate-up" style={{ animationDelay: "0.75s" }}>
            <span className="socials-label">Find me on</span>
            <div className="socials-row">
              {PERSONAL_DATA.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label={s.label}
                >
                  <img src={`/images/${s.icon}.svg`} alt={s.label} width="35" height="35" className="social-icon" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="home__right">
          {/* Profile visual */}
          <div className="profile-visual animate-scale" style={{ animationDelay: "0.3s" }}>
            <div className="profile-ring profile-ring--outer" />
            <div className="profile-ring profile-ring--mid" />
            <div className="profile-img-wrap">
              <div className="profile-img-placeholder">
                <span>{PERSONAL_DATA.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
            </div>
            <div className="profile-badge profile-badge--1">Python</div>
            <div className="profile-badge profile-badge--2">ASP.NET</div>
            <div className="profile-badge profile-badge--3">React</div>
          </div>

          {/* Stats */}
          <div className="stats-grid animate-up" style={{ animationDelay: "0.5s" }}>
            {PERSONAL_DATA.stats.map((s, i) => (
              <div className="stat-card" key={s.label} style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button className="scroll-indicator" onClick={handleScrollDown} aria-label="Scroll to About">
        <span>Scroll</span>
        <ArrowDownIcon />
      </button>

      {/* Bottom rule */}
      <div className="home__rule" aria-hidden="true" />
    </section>
  );
}
