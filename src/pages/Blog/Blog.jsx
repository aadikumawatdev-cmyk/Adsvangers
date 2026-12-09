import { useMemo, useRef, useState } from 'react'
import SplitTextHeading from '../../components/SplitText/SplitTextHeading'
import bannerAnalyticsBg from '../../images/service-analytics.jpg'
import { BLOG_CATEGORIES, BLOG_POSTS } from './blogPosts'
import './Blog.css'

const POSTS_PER_PAGE = 12

export default function Blog({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentPage, setCurrentPage] = useState(1)
  const [activePostId, setActivePostId] = useState(null)
  const listSectionRef = useRef(null)

  const activePost = useMemo(
    () => BLOG_POSTS.find((post) => post.id === activePostId) || null,
    [activePostId]
  )

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory

      if (!matchesCategory) return false
      if (!query) return true

      const searchableText = [
        post.title,
        post.excerpt,
        post.category,
        post.relatedService,
        ...post.intro,
        ...post.sections.flatMap((section) => [
          section.heading,
          ...section.paragraphs,
          ...(section.bullets || []),
        ]),
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(query)
    })
  }, [searchQuery, selectedCategory])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedPosts = useMemo(() => {
    const startIndex = (safePage - 1) * POSTS_PER_PAGE
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)
  }, [filteredPosts, safePage])

  function handleSearchChange(event) {
    setSearchQuery(event.target.value)
    setCurrentPage(1)
  }

  function handleCategorySelect(category) {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  function handleResetFilters() {
    setSearchQuery('')
    setSelectedCategory('All')
    setCurrentPage(1)
  }

  function handlePageChange(page) {
    setCurrentPage(page)
    if (listSectionRef.current) {
      listSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleOpenPost(postId) {
    setActivePostId(postId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="blog-page" aria-label="Blog Page">
      <header
        className="blog-banner"
        style={{ backgroundImage: `url(${bannerAnalyticsBg})` }}
      >
        <div className="blog-banner__overlay" aria-hidden="true" />
        <svg
          className="blog-banner__waves"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-40,220 C260,110 560,290 920,165 C1160,85 1330,155 1490,115"
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M-40,270 C320,175 640,315 1020,210 C1230,150 1370,195 1490,170"
            fill="none"
            stroke="rgba(255, 77, 28, 0.28)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="blog-banner__inner">
          <SplitTextHeading
            as="h1"
            className="blog-banner__title"
            text={activePost ? activePost.category : 'SEO & Marketing Blog'}
          />
          <nav className="blog-banner__breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="blog-banner__crumb-btn"
              onClick={() => onNavigate?.('home')}
            >
              Home
            </button>
            <span aria-hidden="true">&rarr;</span>
            {activePost ? (
              <>
                <button
                  type="button"
                  className="blog-banner__crumb-btn"
                  onClick={() => setActivePostId(null)}
                >
                  Blog
                </button>
                <span aria-hidden="true">&rarr;</span>
                <span>Article</span>
              </>
            ) : (
              <span>Blog</span>
            )}
          </nav>
        </div>
      </header>

      {activePost ? (
        <section className="blog-article-view" aria-label={activePost.title}>
          <div className="blog-container">
            <button
              type="button"
              className="blog-back-btn"
              onClick={() => setActivePostId(null)}
            >
              <span aria-hidden="true">&larr;</span> Back to all articles
            </button>

            <article className="blog-detail-card">
              <div className="blog-detail-media">
                <img
                  src={activePost.image}
                  alt={activePost.alt}
                  className="blog-detail-image"
                />
              </div>

              <div className="blog-detail-body">
                <div className="blog-card__meta">
                  <span className="blog-card__badge">{activePost.category}</span>
                  <span className="blog-card__date">{activePost.date}</span>
                  <span className="blog-card__readtime">{activePost.readTime}</span>
                </div>

                <SplitTextHeading
                  as="h2"
                  className="blog-detail-title"
                  text={activePost.title}
                />

                {activePost.intro.map((paragraph, index) => (
                  <p key={index} className="blog-detail-paragraph">
                    {paragraph}
                  </p>
                ))}

                <div className="blog-detail-toc">
                  <span className="blog-detail-toc-label">IN THIS GUIDE</span>
                  <ol className="blog-detail-toc-list">
                    {activePost.sections.map((section, index) => (
                      <li key={section.heading}>
                        <a
                          href={`#section-${index}`}
                          className="blog-detail-toc-link"
                          onClick={(event) => {
                            event.preventDefault()
                            const el = document.getElementById(`section-${index}`)
                            if (el) {
                              el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            }
                          }}
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="blog-detail-sections">
                  {activePost.sections.map((section, index) => (
                    <section
                      key={section.heading}
                      id={`section-${index}`}
                      className="blog-detail-section"
                    >
                      <h3 className="blog-detail-heading">{section.heading}</h3>

                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="blog-detail-paragraph">
                          {paragraph}
                        </p>
                      ))}

                      {section.bullets && (
                        <ul className="blog-detail-bullets">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>

                <div className="blog-detail-takeaways">
                  <h3 className="blog-detail-takeaways-title">Key Takeaways</h3>
                  <ul className="blog-detail-takeaways-list">
                    {activePost.takeaways.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="blog-detail-cta">
                  <div>
                    <span className="blog-detail-cta-label">RELATED SERVICE</span>
                    <p className="blog-detail-cta-name">{activePost.relatedService}</p>
                  </div>
                  <div className="blog-detail-cta-actions">
                    <button
                      type="button"
                      className="blog-primary-btn"
                      onClick={() => onNavigate?.('services')}
                    >
                      Explore Services <span aria-hidden="true">&rarr;</span>
                    </button>
                    <button
                      type="button"
                      className="blog-secondary-btn"
                      onClick={() => onNavigate?.('contact')}
                    >
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : (
        <section
          ref={listSectionRef}
          className="blog-main-section"
          aria-label="Blog articles"
        >
          <div className="blog-container">
            <div className="blog-controls">
              <div className="blog-search-wrap">
                <span className="blog-search-icon" aria-hidden="true">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search articles on SEO, AI search, link building, digital PR..."
                  className="blog-search-input"
                  aria-label="Search blog articles"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="blog-search-clear"
                    onClick={() => {
                      setSearchQuery('')
                      setCurrentPage(1)
                    }}
                    aria-label="Clear search"
                  >
                    &times;
                  </button>
                )}
              </div>

              <div
                className="blog-filter-bar"
                role="tablist"
                aria-label="Filter articles by category"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`blog-filter-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleCategorySelect(category)}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="blog-section-head">
              <SplitTextHeading
                as="h2"
                className="blog-section-title"
                text="More articles"
              />
              <span className="blog-results-count">
                Showing {paginatedPosts.length} of {filteredPosts.length} articles
                {totalPages > 1 ? ` (Page ${safePage} of ${totalPages})` : ''}
              </span>
            </div>

            {paginatedPosts.length > 0 ? (
              <>
                <div className="blog-grid">
                  {paginatedPosts.map((post) => (
                    <article key={post.id} className="blog-card">
                      <div className="blog-card__media">
                        <img
                          src={post.image}
                          alt={post.alt}
                          className="blog-card__image"
                        />
                      </div>

                      <div className="blog-card__body">
                        <div className="blog-card__meta">
                          <span className="blog-card__badge">{post.category}</span>
                          <span className="blog-card__date">{post.date}</span>
                        </div>

                        <h3 className="blog-card__title">
                          <button
                            type="button"
                            className="blog-card__title-btn"
                            onClick={() => handleOpenPost(post.id)}
                          >
                            {post.title}
                          </button>
                        </h3>

                        <p className="blog-card__excerpt">{post.excerpt}</p>

                        <button
                          type="button"
                          className="blog-card__read-btn"
                          onClick={() => handleOpenPost(post.id)}
                        >
                          Read article <span aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav className="blog-pagination" aria-label="Blog pagination">
                    <button
                      type="button"
                      className="blog-page-btn"
                      disabled={safePage === 1}
                      onClick={() => handlePageChange(safePage - 1)}
                    >
                      &larr; Prev
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNum = index + 1
                      const isCurrent = pageNum === safePage
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`blog-page-btn blog-page-num ${isCurrent ? 'is-active' : ''}`}
                          onClick={() => handlePageChange(pageNum)}
                        >
                          {pageNum}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      className="blog-page-btn"
                      disabled={safePage === totalPages}
                      onClick={() => handlePageChange(safePage + 1)}
                    >
                      Next &rarr;
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="blog-empty-state">
                <h3 className="blog-empty-title">No matching articles found</h3>
                <p className="blog-empty-text">
                  Try adjusting your search keywords or switching back to all
                  categories.
                </p>
                <button
                  type="button"
                  className="blog-primary-btn"
                  onClick={handleResetFilters}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
