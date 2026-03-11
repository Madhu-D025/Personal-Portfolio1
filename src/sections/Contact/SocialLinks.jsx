export default function SocialLinks({ socials }) {
  return (
    <div className="social-links-grid">
      {socials.map((s) => (
        <a 
          key={s.label} 
          href={s.href} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="social-link-item" 
          aria-label={s.label}
        >
          <img src={`/images/${s.icon}.svg`} alt={s.label} width="20" height="20" className="social-icon" />
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  );
}
