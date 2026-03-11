export default function ProjectFilter({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="project-filters">
      {filters.map(filter => (
        <button
          key={filter}
          className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
