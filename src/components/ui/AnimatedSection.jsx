import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

/**
 * Wrapper component to trigger scroll reveal animations
 * @param {string} animation - 'reveal-up' or 'reveal-scale'
 */
export default function AnimatedSection({ 
  children, 
  animation = 'reveal-up',
  className = '',
  delay = 0
}) {
  const [ref, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  return (
    <div 
      ref={ref} 
      className={`${animation} ${isIntersecting ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
