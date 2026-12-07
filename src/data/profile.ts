import type { Profile } from '../types/project';
import { asset } from '../utils/assets';

/**
 * PLACEHOLDER PROFILE CONTENT — provisional.
 *
 * Draft positioning copy and placeholder contact details. Nothing here is a
 * verified claim. Confirm the name spelling, bio, contact info, résumé and reel
 * before publishing. (The design mockup wordmark reads "Stiener"; the brief
 * specifies "Steiner", which is used here.)
 */
export const profile: Profile = {
  name: 'Henry Steiner',
  wordmark: 'Henry Steiner',
  tagline: 'Storytelling at the intersection of news, culture, and sports.',

  // Draft hero headline — edit freely. Rendered as stacked oversized lines.
  headlineLines: ['TV NEWS +', 'SPORTS', 'PRODUCER'],

  intro:
    'TV and news producer with a growing focus in sports — developing stories, producing coverage, and bringing live and longform ideas to life.',

  bio:
    'TV and news producer with a growing focus in sports — developing stories, producing coverage, and bringing live and longform ideas to life. [Placeholder bio — replace with Henry’s confirmed background and experience.]',

  // Placeholder contact details — replace before publishing.
  email: 'hello@example.com',
  resumeUrl: asset('documents/henry-steiner-resume.pdf'),

  // Placeholder reel — replace with Henry’s actual showreel URL.
  reelUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',

  // Provisional expertise tags — confirm before publishing.
  expertise: [
    { id: 'tv-production', label: 'TV Production' },
    { id: 'news', label: 'News' },
    { id: 'sports', label: 'Sports' },
    { id: 'field-producing', label: 'Field Producing' },
    { id: 'live', label: 'Live' },
    { id: 'editing', label: 'Editing' },
  ],

  // Placeholder social links — replace with real profiles or remove.
  socials: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { id: 'imdb', label: 'IMDb', url: 'https://www.imdb.com/' },
  ],
};
