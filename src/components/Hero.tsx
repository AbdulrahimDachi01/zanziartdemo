import { useState } from 'react';
import { slides } from '../data';
import { ArrowIcon } from './Icons';
import { Art } from './Art';

export function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const next = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <section className="hero" id="top" aria-roledescription="carousel" aria-label="Current exhibitions">
      <Art media={slide.media} alt={`Exhibition: ${slide.title}`} className="hero__bg" />

      <div className="hero__content" aria-live="polite">
        <p className="hero__period">{slide.period}</p>
        <h1 className="hero__title">{slide.title}</h1>
        <a className="btn btn--light" href="#">
          {slide.cta}
        </a>
      </div>

      <button type="button" className="hero__next" onClick={next} aria-label="Next exhibition">
        <ArrowIcon />
      </button>

      <div className="hero__dots">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={i === index ? 'is-active' : ''}
            aria-label={`Show exhibition ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
