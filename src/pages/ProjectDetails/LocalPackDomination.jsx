import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import serviceAnalytics from '../../images/service-analytics.jpg'
import serviceManaged from '../../images/service-managed.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'local-pack-domination',
  slug: '/projects/local-pack-domination',
  title: 'Local Pack Domination',
  image: aboutTeam1,
  introHeading: 'Winning Google Map Pack Rankings Across 12 Locations',
  introText:
    'A multi-location clinic group needed stronger local visibility to drive patient bookings. We optimized every Google Business Profile, standardized local citations, and launched geo-targeted service pages.',
  subImages: [serviceAnalytics, serviceManaged],
  info: [
    { label: 'Completion Date', value: '09 December 2025' },
    { label: 'Client', value: 'Multi-Location Clinic' },
    { label: 'Category', value: 'Local SEO' },
    { label: 'Location', value: 'Chicago, USA' },
    { label: 'Budget', value: '$8,400.00' },
  ],
  factsHeading: 'Interesting Facts in Local SEO',
  factsText:
    'Nearly half of all Google searches have local intent. Consistent NAP data and localized landing pages are the foundation of Map Pack rankings.',
  checklist: [
    'Google Business Optimization',
    'NAP Citation Cleanup',
    'LocalBusiness Schema',
    'Geo-Targeted Pages',
    'Review Generation Flow',
    'Local Grid Rank Tracking',
  ],
  resultsText:
    'All 12 clinic locations reached Top-3 Map Pack rankings, driving +310% more direction requests and +175% inbound phone calls.',
  resultsHighlights: [
    {
      title: 'Top-3 Map Pack Visibility',
      description: 'Ranked #1–#3 for primary service keywords across all 12 service areas.',
    },
    {
      title: 'High-Intent Local Calls',
      description: 'Turned local searchers directly into booked appointments.',
    },
  ],
  bottomText:
    'Our local SEO playbook ensures every branch stands out in Google Maps and organic results:',
  bottomPoints: [
    'Audited and fixed 450+ inconsistent directory citations',
    'Added automated post-visit review request workflows',
    'Created unique, helpful landing pages for each city',
    'Tracked call and direction conversions per location',
  ],
  bottomImage: aboutTeam2,
}

export default function LocalPackDomination(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
