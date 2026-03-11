import './SectionTitle.css';

/**
 * Standardized Section Heading
 */
export default function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`section-title ${className}`}>
      {subtitle && <span className="section-title__subtitle">{subtitle}</span>}
      <h2 className="section-title__heading">{title}</h2>
      <div className="section-title__line" aria-hidden="true" />
    </div>
  );
}
