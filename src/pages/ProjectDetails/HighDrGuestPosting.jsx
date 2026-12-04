import serviceConsulting from '../../images/service-consulting.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import serviceManaged from '../../images/service-managed.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'high-dr-guest-posting',
  slug: '/projects/high-dr-guest-posting',
  title: 'High-DR Guest Posting',
  image: serviceConsulting,
  introHeading: 'Building Authority Through Editorial Guest Posting',
  introText:
    'For a B2B Cloud Solutions provider competing in a saturated SERP, we executed a white-hat outreach and guest posting campaign. Every placement was manually vetted for real organic traffic, editorial standards, and topical relevance.',
  subImages: [aboutTeam2, aboutTeam1],
  info: [
    { label: 'Completion Date', value: '12 October 2025' },
    { label: 'Client', value: 'B2B Cloud Solutions' },
    { label: 'Category', value: 'Link Building' },
    { label: 'Location', value: 'Austin, USA' },
    { label: 'Budget', value: '$11,200.00' },
  ],
  factsHeading: 'Interesting Facts in Link Building',
  factsText:
    'Quality always beats quantity in modern link building. We focus on contextual, do-follow editorial links that pass real authority and referral traffic.',
  checklist: [
    'Manual Blogger Outreach',
    'DR 60+ Vetted Domains',
    'Natural Anchor Distribution',
    '100% Editorial Content',
    'Spam-Free Link Profile',
    'Live Placement Reporting',
  ],
  resultsText:
    'Over four months, we secured 60+ editorial backlinks with an average authority of DR 72, driving a 135% increase in qualified referral leads.',
  resultsHighlights: [
    {
      title: 'High-Authority Placements',
      description: 'Featured on trusted industry publications with real, engaged readership.',
    },
    {
      title: 'Safe, White-Hat Growth',
      description: 'Algorithm-proof backlink velocity with zero PBNs or automated link farms.',
    },
  ],
  bottomText:
    'Each guest post was crafted by subject-matter writers to match the host publication’s editorial voice:',
  bottomPoints: [
    '60+ live contextual backlinks on DR 60–85 websites',
    'Average organic traffic of 25,000+ monthly visits per host site',
    'Balanced branded, exact, and partial-match anchor profile',
    '135% surge in referral traffic and inbound enterprise inquiries',
  ],
  bottomImage: serviceManaged,
}

export default function HighDrGuestPosting(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
