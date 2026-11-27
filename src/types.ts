/**
 * Media is either a real image (`src`) or a tonal placeholder
 * used until real artwork photography is supplied.
 */
export interface Media {
  tone: [string, string];
  src?: string;
}

export interface Slide {
  period: string;
  title: string;
  cta: string;
  media: Media;
}

export interface Department {
  title: string;
  media: Media;
  artists: string[];
}

export type ArtworkSize = 'tall' | 'wide' | 'square';

export interface Artwork {
  title: string;
  period: string;
  size: ArtworkSize;
  media: Media;
}
