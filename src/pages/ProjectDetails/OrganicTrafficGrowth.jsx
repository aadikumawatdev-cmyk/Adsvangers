import serviceAnalytics from '../../images/service-analytics.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import serviceConsulting from '../../images/service-consulting.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'organic-traffic-growth',
  slug: '/projects/organic-traffic-growth',
  title: 'Organic Traffic Growth',
  image: serviceAnalytics,
  introHeading: 'Scaling Non-Branded Organic Traffic with Technical SEO',
  introText:
    'We partnered with a fast-growing FinTech SaaS platform to rebuild their organic acquisition funnel. By fixing crawlability bottlenecks, restructuring internal links, and targeting high-intent commercial keywords, we turned organic search into their #1 revenue channel.',
  subImages: [aboutTeam1, aboutTeam2],
  info: [
    { label: 'Completion Date', value: '18 September 2025' },
    { label: 'Client', value: 'FinTech SaaS Platform' },
    { label: 'Category', value: 'SEO & Analytics' },
    { label: 'Location', value: 'New York, USA' },
    { label: 'Budget', value: '$14,500.00' },
  ],
  factsHeading: 'Interesting Facts in SEO & Analytics',
  factsText:
    'Every growth campaign begins with deep technical diagnostics and search-intent mapping to ensure every published page compounds in organic value.',
  checklist: [
    'Technical Crawl Audit',
    'Keyword Intent Clustering',
    'Core Web Vitals Tuning',
    'Schema Markup Setup',
    'Conversion Rate Tracking',
    'Competitor Gap Analysis',
  ],
  resultsText:
    'Within six months, the platform achieved +240% organic traffic growth, 85+ top-3 keyword rankings, and a domain rating jump to DR 68.',
  resultsHighlights: [
    {
      title: 'Sustained Ranking Velocity',
      description: 'Consistent page-one visibility across high-converting commercial search terms.',
    },
    {
      title: 'Lower Acquisition Cost',
      description: 'Reduced reliance on expensive paid clicks by capturing compounding organic demand.',
    },
  ],
  bottomText:
    'Our ongoing analytics framework tracks keyword movement, user engagement, and pipeline attribution every week:',
  bottomPoints: [
    'Resolved 1,200+ duplicate and orphan URL issues',
    'Built 40+ high-intent comparison and solution landing pages',
    'Improved mobile Core Web Vitals score to 96/100',
    'Increased organic demo signups by 185% quarter-over-quarter',
  ],
  bottomImage: serviceConsulting,
}

export default function OrganicTrafficGrowth(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
