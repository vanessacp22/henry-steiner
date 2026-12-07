/** Supported external video providers for the lazy-loaded video modal. */
export type VideoProvider = 'youtube' | 'vimeo';

/**
 * A single portfolio project / media piece.
 *
 * Either `videoUrl` (plays in the in-page modal) or `externalUrl` (opens in a
 * new tab) may be provided. If both are absent the card is non-interactive.
 */
export interface Project {
  /** Stable unique identifier. */
  id: string;
  /** Project title, shown on the card. */
  title: string;
  /** Employer, network or publication (e.g. "CBS News"). */
  organization: string;
  /** Editorial category (e.g. "Sports Feature"). */
  category: string;
  /** Henry's production role on the piece (e.g. "Field Producer"). */
  role: string;
  /** Short description used for accessibility and future detail views. */
  description: string;
  /** Thumbnail image path. Resolve through `asset()` for correct base URL. */
  thumbnail: string;
  /** Optional externally hosted video (YouTube/Vimeo) opened in the modal. */
  videoUrl?: string;
  /** Optional external link opened in a new tab. */
  externalUrl?: string;
  /** Publication / production date (ISO or free-form display string). */
  date: string;
  /** Whether the project appears in the homepage "Featured Work" grid. */
  featured: boolean;
}

/** A labelled area of expertise, rendered as a tag. */
export interface Expertise {
  id: string;
  label: string;
}

/** A social / external profile link. */
export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

/** Top-level profile configuration for the site owner. */
export interface Profile {
  name: string;
  /** Short wordmark used in the navbar (may omit punctuation styling). */
  wordmark: string;
  tagline: string;
  /** Stacked hero headline lines, rendered largest-to-smallest. */
  headlineLines: string[];
  intro: string;
  bio: string;
  email: string;
  /** Résumé document path, resolved through `asset()`. */
  resumeUrl: string;
  /** Showreel URL opened in the video modal. */
  reelUrl: string;
  expertise: Expertise[];
  socials: SocialLink[];
}
