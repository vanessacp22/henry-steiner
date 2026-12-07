import type { Project } from '../types/project';
import { asset } from '../utils/assets';

/**
 * PLACEHOLDER PROJECT CONTENT — provisional.
 *
 * These entries demonstrate the layout from the design mockup. Titles, roles,
 * organizations, dates and media are NOT verified credits — do not treat them as
 * real professional accomplishments. Replace with confirmed projects, real
 * thumbnails, and real YouTube/Vimeo URLs before publishing.
 */
export const projects: Project[] = [
  {
    id: 'national-news-coverage',
    title: 'National News Coverage',
    organization: 'Placeholder Network',
    category: 'News',
    role: 'Field Producer',
    description:
      'Placeholder entry demonstrating a news field-production card. Replace with a confirmed project.',
    thumbnail: asset('images/placeholder-1.svg'),
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    date: '2025',
    featured: true,
  },
  {
    id: 'the-next-generation',
    title: 'The Next Generation',
    organization: 'Placeholder Publication',
    category: 'Sports Feature',
    role: 'Producer',
    description:
      'Placeholder entry demonstrating a longform sports feature card. Replace with a confirmed project.',
    thumbnail: asset('images/placeholder-2.svg'),
    videoUrl: 'https://vimeo.com/76979871',
    date: '2025',
    featured: true,
  },
  {
    id: 'basketball-in-the-bay',
    title: 'Basketball in the Bay',
    organization: 'Placeholder Publication',
    category: 'Culture + Sports',
    role: 'Producer / Editor',
    description:
      'Placeholder entry demonstrating a culture-and-sports card. Replace with a confirmed project.',
    thumbnail: asset('images/placeholder-3.svg'),
    externalUrl: 'https://example.com/',
    date: '2024',
    featured: true,
  },
  {
    id: 'on-assignment',
    title: 'On Assignment',
    organization: 'Placeholder Network',
    category: 'News',
    role: 'Producer',
    description:
      'Placeholder entry demonstrating an on-assignment field card. Replace with a confirmed project.',
    thumbnail: asset('images/placeholder-4.svg'),
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    date: '2024',
    featured: true,
  },
];

/** Projects shown in the homepage "Featured Work" grid. */
export const featuredProjects = projects.filter((p) => p.featured);
