import { useState } from 'react';
import { artworks } from '../data';
import { ArrowIcon } from './Icons';
import { Art } from './Art';

const INITIAL_COUNT = 8;
const PAGE_SIZE = 4;

export function Collection() {
  const [count, setCount] = useState(INITIAL_COUNT);
  const visible = artworks.slice(0, count);
  const hasMore = count < artworks.length;

  return (
    <section className="collection" aria-labelledby="collection-title">
      <div className="collection__head">
        <h2 id="collection-title">Collection</h2>
        <a href="#" className="collection__all">
          View all collection <ArrowIcon />
        </a>
      </div>

      <p className="collection__intro">
        Our collection currently contains more than 100,000 works of art and design dating from
        ancient times to today.
      </p>

      <ul className="collection__grid">
        {visible.map((artwork, i) => (
          <li key={`${artwork.title}-${i}`} className={`artwork artwork--${artwork.size}`}>
            <Art media={artwork.media} alt={artwork.title} className="artwork__image" />
            <h3>{artwork.title}</h3>
            <p className="artwork__period">{artwork.period}</p>
          </li>
        ))}
      </ul>

      {hasMore && (
        <div className="collection__more">
          <button
            type="button"
            className="btn btn--dark"
            onClick={() => setCount((c) => Math.min(c + PAGE_SIZE, artworks.length))}
          >
            Load more
          </button>
        </div>
      )}
    </section>
  );
}
