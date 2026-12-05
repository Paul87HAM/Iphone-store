import { CREDITS } from '../data/credits.js';
import { Icon } from './Art.jsx';

/** Site footer: address, hours, delivery, and the photo credits. */
export default function Footer({ name, tagline, hours, address, phone, delivery }) {
  return (
    <footer className="footer theme-black">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <p className="footer__name">{name}</p>
          <p className="footer__tag">{tagline}</p>
        </div>
        <div>
          <h3 className="footer__h">Visit</h3>
          <p className="footer__line">
            <Icon name="pin" size={15} /> {address}
          </p>
          <p className="footer__line">
            <Icon name="phone" size={15} /> <a href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
          </p>
        </div>
        <div>
          <h3 className="footer__h">Hours</h3>
          <dl className="footer__hours">
            {hours.map(([d, h]) => (
              <div key={d}>
                <dt>{d}</dt>
                <dd>{h}</dd>
              </div>
            ))}
          </dl>
        </div>
        {delivery && (
          <div>
            <h3 className="footer__h">Delivery</h3>
            <p className="footer__line">
              <Icon name="truck" size={15} /> {delivery}
            </p>
            <p className="footer__line">
              <Icon name="shield" size={15} /> 12-month warranty on every phone
            </p>
          </div>
        )}
      </div>

      <div className="wrap footer__base">
        <details className="credits">
          <summary>Photo credits</summary>
          <p>
            Photographs from Wikimedia Commons, used under the licences shown. Images may be cropped and resized. iPhone is a trademark of
            Apple Inc.; Apex Mobile is a fictional, independent reseller.
          </p>
          <ul>
            {CREDITS.map((c) => (
              <li key={c.file}>
                <a href={c.page} target="_blank" rel="noreferrer">
                  {c.title}
                </a>{' '}
                · {c.artist} · {c.license}
              </li>
            ))}
          </ul>
        </details>
        <p className="footer__fine">
          © {new Date().getFullYear()} {name}. A front-end demonstration: products, prices, orders and payments are simulated.
        </p>
      </div>
    </footer>
  );
}
