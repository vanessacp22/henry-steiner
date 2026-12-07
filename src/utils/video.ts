import type { VideoProvider } from '../types/project';

export interface ParsedVideo {
  provider: VideoProvider;
  id: string;
  /** Privacy-friendly embed URL to load inside the modal iframe. */
  embedUrl: string;
}

/**
 * Parse a YouTube or Vimeo watch URL into an embeddable form.
 *
 * Supports:
 *   https://www.youtube.com/watch?v=ID
 *   https://youtu.be/ID
 *   https://vimeo.com/ID
 *
 * Returns null if the URL isn't a recognised provider, so callers can fall back
 * to opening the raw link instead of embedding.
 */
export function parseVideoUrl(url: string): ParsedVideo | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = u.searchParams.get('v');
      if (id) {
        return {
          provider: 'youtube',
          id,
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        };
      }
    }

    if (host === 'youtu.be') {
      const id = u.pathname.slice(1);
      if (id) {
        return {
          provider: 'youtube',
          id,
          embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        };
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = u.pathname.split('/').filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        return {
          provider: 'vimeo',
          id,
          embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1`,
        };
      }
    }
  } catch {
    // Fall through to null for malformed URLs.
  }

  return null;
}
