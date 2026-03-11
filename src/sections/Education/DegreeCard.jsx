import Card from '../../components/ui/Card';

export default function DegreeCard({ edu }) {
  return (
    <Card className="degree-card">
      <div className="degree-card__header">
        <div className="degree-card__logo">{edu.logo}</div>
        <span className="degree-card__year">{edu.year}</span>
      </div>
      <h3 className="degree-card__title">{edu.degree}</h3>
      <h4 className="degree-card__institution">{edu.institution}</h4>
      <p className="degree-card__details">{edu.details}</p>
    </Card>
  );
}
