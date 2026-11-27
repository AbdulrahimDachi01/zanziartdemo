import { footerColumns } from '../data';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <p className="site-footer__logo">ozeum</p>
          <address>
            Art and History Museum
            <br />
            12 Nostrand Ave, Brooklyn, NY 11205
            <br />
            <a href="tel:+18001234545">+1 (800) 123 45 45</a>
          </address>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.heading} className="site-footer__col" aria-label={column.heading}>
            <h4>{column.heading}</h4>
            <ul>
              {column.items.map((item) => (
                <li key={item}>
                  <a href="#">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="site-footer__bottom">
        <p>© 2019 Ozeum. All rights reserved.</p>
        <p>Designed as a React and TypeScript adaptation.</p>
      </div>
    </footer>
  );
}
