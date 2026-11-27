import type { Media } from '../types';

interface ArtProps {
  media: Media;
  alt: string;
  className?: string;
}

/**
 * Renders a real image when `media.src` is set, otherwise a tonal
 * placeholder. Swap placeholders for photography by adding `src` in data.ts.
 */
export function Art({ media, alt, className = '' }: ArtProps) {
  if (media.src) {
    return <img className={`art ${className}`} src={media.src} alt={alt} loading="lazy" />;
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`art art--placeholder ${className}`}
      style={{ background: `linear-gradient(160deg, ${media.tone[0]} 0%, ${media.tone[1]} 100%)` }}
    />
  );
}
