import './Button.css';

/**
 * Reusable Button Component
 * @param {string} variant - 'primary', 'outline', or 'ghost'
 * @param {string} href - if provided, renders as an <a> tag
 * @param {function} onClick - click handler
 * @param {ReactNode} icon - optional SVG icon component
 * @param {boolean} iconRight - position icon on the right
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  icon,
  iconRight = false,
  className = '',
  ...props
}) {
  const baseClass = `btn btn--${variant} ${className}`;

  const content = (
    <>
      {!iconRight && icon && <span className="btn-icon">{icon}</span>}
      {children}
      {iconRight && icon && <span className="btn-icon btn-icon--right">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseClass} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass} {...props}>
      {content}
    </button>
  );
}
