import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function TimelineItem({ job, align }) {
  return (
    <div className={`timeline-item timeline-item--${align}`}>
      <div className="timeline-item__dot"></div>
      
      <div className="timeline-item__content-wrapper">
        <Card className="timeline-item__card" hoverEffect={true}>
          <div className="timeline-item__header">
            <h3 className="timeline-item__role">{job.role}</h3>
            <span className="timeline-item__date">{job.date}</span>
          </div>
          <h4 className="timeline-item__company">{job.company}</h4>
          
          <p className="timeline-item__desc">
            {job.description}
          </p>
          
          <div className="timeline-item__tech">
            {job.technologies.map(tech => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
