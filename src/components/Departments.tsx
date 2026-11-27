import { departments } from '../data';
import { ArrowIcon } from './Icons';
import { Art } from './Art';

export function Departments() {
  return (
    <section className="departments" aria-labelledby="departments-title">
      <h2 id="departments-title" className="sr-only">
        Collections by period
      </h2>

      <div className="departments__grid">
        {departments.map((department) => (
          <article key={department.title} className="department">
            <header className="department__head">
              <h3>{department.title}</h3>
              <a href="#" aria-label={`Explore ${department.title}`}>
                <ArrowIcon />
              </a>
            </header>

            <Art media={department.media} alt={department.title} className="department__image" />

            <ul className="department__artists">
              {department.artists.map((artist) => (
                <li key={artist}>
                  <a href="#">{artist}</a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
