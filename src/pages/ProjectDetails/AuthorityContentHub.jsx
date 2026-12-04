import serviceManaged from '../../images/service-managed.jpg'
import aboutTeam1 from '../../images/about-team-1.jpg'
import aboutTeam2 from '../../images/about-team-2.jpg'
import serviceAnalytics from '../../images/service-analytics.jpg'
import ProjectDetailsLayout from './ProjectDetailsLayout'

export const PROJECT_DATA = {
  id: 'authority-content-hub',
  slug: '/projects/authority-content-hub',
  title: 'Authority Content Hub',
  image: serviceManaged,
  introHeading: 'Capturing Search Intent with Topic-Cluster Content',
  introText:
    'We transformed a HealthTech brand’s disconnected blog into a structured authority content hub. By mapping pillar pages and supporting cluster articles to every stage of the buyer journey, we turned readers into qualified leads.',
  subImages: [aboutTeam1, aboutTeam2],
  info: [
    { label: 'Completion Date', value: '05 November 2025' },
    { label: 'Client', value: 'HealthTech Brand' },
    { label: 'Category', value: 'Content Marketing' },
    { label: 'Location', value: 'Boston, USA' },
    { label: 'Budget', value: '$12,800.00' },
  ],
  factsHeading: 'Interesting Facts in Content Marketing',
  factsText:
    'Search engines reward topical depth. Interlinked content clusters signal expertise and help multiple pages rank together.',
  checklist: [
    'Pillar & Cluster Mapping',
    'Semantic SEO Writing',
    'Featured Snippet Formatting',
    'Internal Link Architecture',
    'Content Refreshing',
    'Lead Magnet Integration',
  ],
  resultsText:
    'The content hub generated +190% more organic leads, 34 Google featured snippets, and an average time-on-page of 4 minutes 12 seconds.',
  resultsHighlights: [
    {
      title: 'Featured Snippet Dominance',
      description: 'Structured answers and comparison tables won 34 position-zero placements.',
    },
    {
      title: 'Higher Reader Engagement',
      description: 'Deep, actionable guides kept visitors reading and converting at 2.4x the prior rate.',
    },
  ],
  bottomText:
    'Our editorial workflow combines keyword data, subject-matter expertise, and conversion copywriting:',
  bottomPoints: [
    'Published 6 comprehensive pillar guides and 30 cluster articles',
    'Refreshed 22 legacy posts to reclaim lost rankings',
    'Added inline CTAs tailored to each article’s search intent',
    'Boosted organic newsletter and demo signups by 190%',
  ],
  bottomImage: serviceAnalytics,
}

export default function AuthorityContentHub(props) {
  return <ProjectDetailsLayout project={PROJECT_DATA} {...props} />
}
