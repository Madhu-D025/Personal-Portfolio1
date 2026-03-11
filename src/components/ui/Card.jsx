import './Card.css';

/**
 * Reusable Card Container
 */
export default function Card({ children, className = '', hoverEffect = true, ...props }) {
  const baseClass = `card ${hoverEffect ? 'card--hoverable' : ''} ${className}`;
  
  return (
    <div className={baseClass} {...props}>
      {children}
    </div>
  );
}
