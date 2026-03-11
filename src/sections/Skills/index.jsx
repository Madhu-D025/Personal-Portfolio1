import { SKILL_CATEGORIES } from '../../data/skills';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import SkillCategory from './SkillCategory';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle 
            title="Technical Arsenal" 
            subtitle="02 / Skills" 
          />
        </AnimatedSection>
        
        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <AnimatedSection key={category.title} delay={0.1 * (idx + 1)}>
              <SkillCategory category={category} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
