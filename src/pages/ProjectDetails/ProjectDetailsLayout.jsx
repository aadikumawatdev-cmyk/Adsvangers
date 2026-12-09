import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import './ProjectDetails.css'

export default function ProjectDetailsLayout({
  project,
  prevProject,
  nextProject,
  onSelectProject,
  onBackHome,
}) {
  return (
    <article className="pd-page">
      <header className="pd-hero">
        <SplitTextHeading as="h1" className="pd-hero__title" text="Project Details" />
        <div className="pd-hero__breadcrumb">
          <button type="button" className="pd-hero__breadcrumb-btn" onClick={onBackHome}>
            Home
          </button>
          <span aria-hidden="true">&rarr;</span>
          <span>{project.title}</span>
        </div>
      </header>

      <div className="pd-body">
        <div className="pd-container">
          <div className="pd-main-image-wrap">
            <img src={project.image} alt={project.title} className="pd-main-image" />
          </div>

          <div className="pd-intro-grid">
            <div>
              <SplitTextHeading as="h2" className="pd-heading" text={project.introHeading} />
              <p className="pd-text">{project.introText}</p>
              <div className="pd-sub-images">
                {project.subImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${project.title} highlight ${idx + 1}`}
                    className="pd-sub-image"
                  />
                ))}
              </div>
            </div>

            <aside className="pd-info-card" aria-label="Project Information">
              <h3 className="pd-info-card__title">Project Information</h3>
              <div className="pd-info-card__bar" aria-hidden="true" />
              <ul className="pd-info-list">
                {project.info.map((row) => (
                  <li key={row.label} className="pd-info-item">
                    <span className="pd-info-label">{row.label}</span>
                    <span className="pd-info-value">{row.value}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <section className="pd-section">
            <SplitTextHeading as="h2" className="pd-heading" text={project.factsHeading} />
            <p className="pd-text">{project.factsText}</p>
            <ul className="pd-checklist">
              {project.checklist.map((item) => (
                <li key={item} className="pd-checklist__item">
                  <span className="pd-checklist__tick" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="pd-section">
            <SplitTextHeading as="h2" className="pd-heading" text="The Results of Our Project" />
            <p className="pd-text">{project.resultsText}</p>
            <div className="pd-results-grid">
              {project.resultsHighlights.map((item) => (
                <div key={item.title} className="pd-result-item">
                  <div className="pd-result-head">
                    <span className="pd-result-icon" aria-hidden="true">
                      &#10003;
                    </span>
                    <h3 className="pd-result-title">{item.title}</h3>
                  </div>
                  <p className="pd-result-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="pd-bottom-grid">
            <div>
              <p className="pd-text">{project.bottomText}</p>
              <ul className="pd-arrows-list">
                {project.bottomPoints.map((point) => (
                  <li key={point} className="pd-arrows-item">
                    <span className="pd-arrows-icon" aria-hidden="true">
                      &rarr;
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <img
              src={project.bottomImage}
              alt={`${project.title} strategy`}
              className="pd-bottom-image"
            />
          </div>

          <nav className="pd-pager" aria-label="Project navigation">
            {prevProject && (
              <button
                type="button"
                className="pd-pager__btn"
                onClick={() => onSelectProject(prevProject)}
              >
                <img
                  src={prevProject.image}
                  alt={prevProject.title}
                  className="pd-pager__thumb"
                />
                <span>
                  <span className="pd-pager__label">Prev</span>
                  <span className="pd-pager__name">{prevProject.title}</span>
                </span>
              </button>
            )}

            {nextProject && (
              <button
                type="button"
                className="pd-pager__btn pd-pager__btn--next"
                onClick={() => onSelectProject(nextProject)}
              >
                <span>
                  <span className="pd-pager__label">Next</span>
                  <span className="pd-pager__name">{nextProject.title}</span>
                </span>
                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  className="pd-pager__thumb"
                />
              </button>
            )}
          </nav>
        </div>
      </div>
    </article>
  )
}
