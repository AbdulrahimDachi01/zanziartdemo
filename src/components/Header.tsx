import { useEffect, useState } from 'react';
import { navLeft, navRight } from '../data';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const allLinks = [...navLeft, ...navRight];

  return (
    <header className="site-header">
      <div className="utility-bar">
        <p>The museum is open today 10 a.m. – 5 p.m.</p>
        <p className="utility-bar__address">12 Nostrand Ave, Brooklyn, NY 11205</p>
        <div className="utility-bar__actions">
          <button type="button">Search</button>
          <button type="button">Language</button>
        </div>
      </div>

      <nav className="main-nav" aria-label="Main">
        <ul className="nav-list nav-list--left">
          {navLeft.map((label) => (
            <li key={label}>
              <a href="#">{label}</a>
            </li>
          ))}
        </ul>

        <a className="logo" href="#top" aria-label="Ozeum home">
          ozeum
        </a>

        <ul className="nav-list nav-list--right">
          {navRight.map((label) => (
            <li key={label}>
              <a href="#">{label}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className="menu-toggle__bars" aria-hidden="true" />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul>
          {allLinks.map((label) => (
            <li key={label}>
              <a href="#" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
