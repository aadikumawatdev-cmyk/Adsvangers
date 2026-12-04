import aboutTeam2 from '../../images/about-team-2.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import serviceProtection from '../../images/service-protection.jpg'
import serviceAnalytics from '../../images/service-analytics.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'technical-seo-audit',
  slug: '/projects/technical-seo-audit',
  title: 'Technical SEO Audit',
  image: aboutTeam2,
  introHeading: 'Enterprise Crawl Optimization & Core Web Vitals',
  introText:
    'A global retail marketplace with 15,000+ product pages suffered from index bloat and slow mobile load times. We executed a deep technical SEO audit to unlock crawl budget and boost organic revenue.',
  subImages: [serviceProtection, serviceAnalytics],
  info: [
    { label: 'Completion Date', value: '15 January 2026' },
    { label: 'Client', value: 'Global Retail Marketplace' },
    { label: 'Category', value: 'E-Commerce SEO' },
    { label: 'Location', value: 'London, UK' },
    { label: 'Budget', value: '$16,000.00' },
  ],
  factsHeading: 'Interesting Facts in Technical SEO',
  factsText:
    'On large e-commerce sites, fixing faceted navigation and canonicalization can unlock massive ranking gains without writing a single new post.',
  checklist: [
    'Log File & Crawl Analysis',
    'Canonical Tag Architecture',
    'Faceted Navigation Fixes',
    'Product & Review Schema',
    'JS Rendering Optimization',
    'XML Sitemap Restructuring',
  ],
  resultsText:
    'The marketplace achieved a 98/100 Core Web Vitals score, +42% valid indexed product pages, and +165% organic revenue growth.',
  resultsHighlights: [
    {
      title: '98/100 Core Web Vitals',
      description: 'Faster page loads improved both search rankings and checkout conversion rates.',
    },
    {
      title: 'Zero Index Bloat',
      description: 'Search bots now focus 100% of crawl budget on revenue-generating pages.',
    },
  ],
  bottomText:
    'We partnered directly with the client’s engineering team to ship clean, lasting technical fixes:',
  bottomPoints: [
    'Eliminated 8,500+ low-value parameter URLs from the index',
    'Implemented dynamic Product, Offer, and AggregateRating schema',
    'Reduced Largest Contentful Paint (LCP) from 4.6s to 1.4s',
    'Grew organic e-commerce revenue by 165% year-over-year',
  ],
  bottomImage: aboutTeam1,
}

export default function TechnicalSeoAudit(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
