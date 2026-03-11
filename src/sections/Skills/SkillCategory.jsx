import Card from '../../components/ui/Card';
import SkillBar from './SkillBar';

export default function SkillCategory({ category }) {
  return (
    <Card className="skill-category" hoverEffect={false}>
      <h3 className="skill-category__title">{category.title}</h3>
      <div className="skill-category__list">
        {category.skills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
    </Card>
  );
}
