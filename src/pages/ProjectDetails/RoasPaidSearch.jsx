import serviceProtection from '../../images/service-protection.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import serviceConsulting from '../../images/service-consulting.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'roas-paid-search',
  slug: '/projects/roas-paid-search',
  title: 'ROAS Paid Search',
  image: serviceProtection,
  introHeading: 'Maximizing Return on Ad Spend with Precision PPC',
  introText:
    'A D2C E-Commerce store was burning budget on broad-match keywords with low conversion rates. We restructured their Google Ads and Meta retargeting funnels around high-intent buyer terms and dedicated landing pages.',
  subImages: [aboutTeam2, aboutTeam1],
  info: [
    { label: 'Completion Date', value: '22 November 2025' },
    { label: 'Client', value: 'D2C E-Commerce Store' },
    { label: 'Category', value: 'Performance Ads' },
    { label: 'Location', value: 'Los Angeles, USA' },
    { label: 'Budget', value: '$9,600.00' },
  ],
  factsHeading: 'Interesting Facts in Performance Marketing',
  factsText:
    'Profitable paid search depends on tight keyword-to-landing-page alignment and relentless negative keyword sculpting.',
  checklist: [
    'Google Shopping & Search',
    'Negative Keyword Sculpting',
    'Dynamic Retargeting',
    'A/B Ad Copy Testing',
    'Landing Page CRO',
    'Server-Side Conversion API',
  ],
  resultsText:
    'Within 90 days, the account achieved a 4.8x Return on Ad Spend, cut Cost Per Acquisition by 38%, and lifted conversion rate to 5.4%.',
  resultsHighlights: [
    {
      title: 'Profitable Scale',
      description: 'Scaled monthly ad spend while maintaining a 4.8x blended ROAS.',
    },
    {
      title: '38% Lower CPA',
      description: 'Eliminated wasted spend on non-converting search queries.',
    },
  ],
  bottomText:
    'We continuously optimize bids, creatives, and post-click experiences for maximum profitability:',
  bottomPoints: [
    'Segmented campaigns by product margin and buyer intent',
    'Built 8 high-speed, mobile-first landing pages',
    'Implemented server-side tracking for accurate attribution',
    'Increased repeat purchases through segmented retargeting',
  ],
  bottomImage: serviceConsulting,
}

export default function RoasPaidSearch(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
