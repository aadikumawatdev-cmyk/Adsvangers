import './NotFound.css'

export default function NotFound({ onNavigate }) {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="not-found__container">
        <span className="not-found__badge">ERROR 404</span>
        <div className="not-found__code" aria-hidden="true">
          4<span>0</span>4
        </div>
        <h1 id="not-found-title" className="not-found__title">
          Oops! Page Not Found
        </h1>
        <p className="not-found__desc">
          The page you are looking for might have been removed, had its URL changed, or is
          temporarily unavailable.
        </p>

        <div className="not-found__actions">
          <button
            type="button"
            className="not-found__btn not-found__btn--primary"
            onClick={() => onNavigate?.('home')}
          >
            &larr; Back to Home
          </button>
          <button
            type="button"
            className="not-found__btn not-found__btn--outline"
            onClick={() => onNavigate?.('contact')}
          >
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}
