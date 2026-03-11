import { useState } from 'react';
import { PROJECTS_DATA, PROJECT_FILTERS } from '../../data/projects';
import SectionTitle from '../../components/ui/SectionTitle';
import AnimatedSection from '../../components/ui/AnimatedSection';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import './Projects.css';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS_DATA.filter(project => {
    if (activeFilter === 'All') return true;
    return project.tags.includes(activeFilter);
  });

  return (
    <section id="projects" className="projects-section">
      <div className="section-inner">
        <AnimatedSection>
          <SectionTitle 
            title="Featured Work" 
            subtitle="04 / Projects" 
          />
        </AnimatedSection>
        
        <AnimatedSection delay={0.1}>
          <ProjectFilter 
            filters={PROJECT_FILTERS} 
            activeFilter={activeFilter} 
            onFilterChange={setActiveFilter} 
          />
        </AnimatedSection>

        <div className="projects__grid">
          {filteredProjects.map((project, idx) => (
            // using project.id + filter as key forces re-animation on filter change
            <AnimatedSection key={`${project.id}-${activeFilter}`} delay={0.1 * idx}>
              <ProjectCard project={project} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
