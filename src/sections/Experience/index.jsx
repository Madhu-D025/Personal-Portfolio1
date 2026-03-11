import { EXPERIENCE_DATA } from '../../data/experience';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import TimelineItem from './TimelineItem';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle 
            title="Where I've Worked" 
            subtitle="03 / Experience" 
          />
        </AnimatedSection>
        
        <div className="experience__timeline">
          <div className="timeline-line"></div>
          {EXPERIENCE_DATA.map((job, idx) => (
            <AnimatedSection key={job.id} delay={0.1 * (idx + 1)}>
              <TimelineItem job={job} align={idx % 2 === 0 ? 'left' : 'right'} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
