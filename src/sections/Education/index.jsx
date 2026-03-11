import { EDUCATION_DATA } from '../../data/education';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import DegreeCard from './DegreeCard';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle
            title="Academic Background"
            subtitle="05 / Education"
          />
        </AnimatedSection>

        <div className="education__grid">
          {EDUCATION_DATA.map((edu, idx) => (
            <AnimatedSection key={edu.id} delay={0.1 * (idx + 1)}>
              <DegreeCard edu={edu} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
