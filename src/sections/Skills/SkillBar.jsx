import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

export default function SkillBar({ skill }) {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__header">
        <span className="skill-bar__name">{skill.name}</span>
        <span className="skill-bar__percent">{skill.level}%</span>
      </div>
      <div className="skill-bar__track">
        <div 
          className="skill-bar__fill" 
          style={{ 
            width: isIntersecting ? `${skill.level}%` : '0%',
            transition: 'width 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s'
          }} 
        />
      </div>
    </div>
  );
}
