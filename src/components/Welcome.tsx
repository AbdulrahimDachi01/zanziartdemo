import { welcomeMedia } from '../data';
import { ArrowIcon } from './Icons';
import { Art } from './Art';

export function Welcome() {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome__text">
        <h2 id="welcome-title">Welcome to the Art and History Museum Ozeum</h2>
        <p>
          Not only the outstanding quality of the collection, but also our high level of activity in
          the areas of research, exhibitions and education guarantee the Ozeum a prominent position
          in the international museum landscape.
        </p>
        <a className="btn btn--text" href="#">
          More about <ArrowIcon />
        </a>
      </div>

      <Art
        media={welcomeMedia}
        alt="A visitor looks at framed works on a deep red gallery wall"
        className="welcome__image"
      />
    </section>
  );
}
