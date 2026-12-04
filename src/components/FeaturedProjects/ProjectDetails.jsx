import './FeaturedProjects.css'

export default function ProjectDetails({ project, onBack }) {
  if (!project) return null

  return (
    <section className="project-details" aria-labelledby="project-details-title">
      <div className="project-details__container">
        <button type="button" className="project-details__back" onClick={onBack}>
          &#8592; Back to Home
        </button>

        <span className="project-details__badge">{project.category}</span>
        <h1 id="project-details-title" className="project-details__title">
          {project.title}
        </h1>

        <div className="project-details__meta">
          <span>
            <strong>Client:</strong> {project.client}
          </span>
          <span>
            <strong>Timeline:</strong> {project.duration}
          </span>
        </div>

        <img src={project.image} alt={project.title} className="project-details__hero-img" />

        <div className="project-details__metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="project-details__metric-card">
              <span className="project-details__metric-value">{metric.value}</span>
              <span className="project-details__metric-label">{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="project-details__grid">
          <div className="project-details__box">
            <h3>The Challenge</h3>
            <p>{project.challenge}</p>
          </div>
          <div className="project-details__box">
            <h3>Our SEO &amp; Marketing Solution</h3>
            <p>{project.solution}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
