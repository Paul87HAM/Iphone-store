import { goTo } from '../../lib/navigation.js';
import { SectionHead, Photo } from '../../components/Bits.jsx';
import { Icon } from '../../components/Art.jsx';
import { STORE_HOURS, DELIVERY_FEE, FREE_DELIVERY_FROM } from '../../data/store.js';
import { formatPrice } from '../../lib/format.js';

const PROMISES = [
  { icon: 'shield', title: '12-month warranty', text: 'Every iPhone we sell, new or pre-owned, is covered for a full year. Repairs are done here on Long Street.' },
  { icon: 'battery', title: 'Battery health 85% or more', text: 'Pre-owned phones leave with at least 85% battery health, or we fit a new battery before you collect.' },
  { icon: 'returns', title: '7-day returns', text: 'Changed your mind? Bring it back within seven days in the condition you bought it for a full refund.' },
  { icon: 'truck', title: 'Delivered nationwide', text: `Insured courier to your door in 1–3 working days. ${formatPrice(DELIVERY_FEE)}, free over ${formatPrice(FREE_DELIVERY_FROM)}.` },
];

export function Why() {
  return (
    <section id="why" className="section theme-black why">
      <div className="wrap why__grid">
        <div className="why__stage" aria-hidden="true" />
        <div>
          <SectionHead eyebrow="Why Apex" title="Specialists, *not a shelf in a megastore.*" />
          <p className="body" data-reveal>
            We only sell iPhones and the things that go with them. Since 2016 we have helped Cape Town choose, set up, trade in and repair
            them, and every phone is checked by a technician before it goes in the box.
          </p>
          <ul className="promises">
            {PROMISES.map((p) => (
              <li key={p.title} className="promise" data-reveal-card>
                <span className="promise__icon">
                  <Icon name={p.icon} size={22} />
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const LENSES = [
  { spec: '48 MP', name: 'Fusion main camera', text: 'Shoots 24 MP by default with more detail in low light; 2× optical-quality zoom from the same sensor.' },
  { spec: '5×', name: 'Tetraprism telephoto', text: '120 mm on the 16 Pro, 15 Pro Max and 16 Pro Max: portraits and the Table Mountain cable car from Camps Bay.' },
  { spec: '48 MP', name: 'Ultra Wide', text: 'Macro from 2 cm and sweeping street scenes, on iPhone 16 Pro and Pro Max.' },
];

export function Camera() {
  return (
    <section id="camera" className="section theme-dark camera">
      <div className="wrap camera__grid">
        <div>
          <SectionHead eyebrow="The camera" title="Three lenses. *One button.*" />
          <p className="body" data-reveal>
            Turn the phone over and the plateau tells the story. Try every model side by side in store; we&apos;ll transfer your photos from
            the old phone while you wait.
          </p>
          <ul className="lenses">
            {LENSES.map((l) => (
              <li key={l.name} className="lens" data-reveal-card>
                <b>{l.spec}</b>
                <span>{l.name}</span>
                <p>{l.text}</p>
              </li>
            ))}
          </ul>
          <Photo src="images/story-cameras.jpg" alt="The three rear cameras of an iPhone 14 Pro, close up" ratio="16 / 8" className="camera__photo" parallax={8} />
        </div>
        <div className="camera__stage" aria-hidden="true" />
      </div>
    </section>
  );
}

// 52 checks in 8 groups
const CHECKS = [
  ['Display & touch', 8],
  ['Battery & charging', 6],
  ['Cameras & Face ID', 8],
  ['Audio & microphones', 6],
  ['Buttons & haptics', 6],
  ['Cellular, Wi-Fi, Bluetooth', 7],
  ['Sensors & GPS', 6],
  ['Housing & iCloud lock', 5],
];

const GRADES = [
  { g: 'Grade A', t: 'Like new. No visible marks at arm’s length. Typically 22% below new.' },
  { g: 'Grade B', t: 'Light scratches on the frame or back, flawless screen. Typically 32% below new.' },
];

export function Preowned() {
  return (
    <section id="preowned" className="section theme-black preowned">
      <div className="wrap preowned__grid">
        <div className="preowned__stage" aria-hidden="true" />
        <div>
          <SectionHead eyebrow="Certified pre-owned" title="Fifty-two checks. *Then it’s certified.*" />
          <p className="body" data-reveal>
            Each pre-owned iPhone is wiped, tested on 52 points by a technician, cleaned and graded. Anything that fails is repaired with
            quality parts or not sold. You get the same 12-month warranty as on a new phone.
          </p>
          <ol className="checks" aria-label="The 52-point check">
            {CHECKS.map(([name, n]) => (
              <li key={name}>
                <span>{name}</span>
                <b>{n}</b>
              </li>
            ))}
          </ol>
          <dl className="grades" data-reveal>
            {GRADES.map((x) => (
              <div key={x.g}>
                <dt>{x.g}</dt>
                <dd>{x.t}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="btn btn--solid" onClick={() => goTo('shop')} data-magnetic>
            <span>Shop pre-owned</span>
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
      <div className="wrap">
        <Photo src="images/story-inside.jpg" alt="An iPhone taken apart on a technician's bench" ratio="16 / 6" className="preowned__photo" parallax={10} />
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" className="section theme-black visit">
      <div className="wrap visit__grid">
        <div>
          <SectionHead eyebrow="Visit or delivery" title="Come in on Long Street. *Or we’ll come to you.*" />
          <p className="body" data-reveal>
            42 Long Street, Cape Town, between Strand and Waterkant. Try any model, get a screen protector fitted while you wait, or have your
            data moved across. Not in Cape Town? Insured courier delivery anywhere in South Africa, {formatPrice(DELIVERY_FEE)} or free over{' '}
            {formatPrice(FREE_DELIVERY_FROM)}.
          </p>
          <dl className="hours-list" data-reveal>
            {STORE_HOURS.map(([d, h]) => (
              <div key={d}>
                <dt>{d}</dt>
                <dd>{h}</dd>
              </div>
            ))}
          </dl>
          <div className="visit__actions" data-reveal>
            <a className="btn btn--solid" href="https://www.google.com/maps/search/?api=1&query=42+Long+Street+Cape+Town" target="_blank" rel="noreferrer">
              <Icon name="pin" size={16} />
              <span>Get directions</span>
            </a>
            <a className="link" href="tel:+27215550190">
              021 555 0190
            </a>
          </div>
          <Photo src="images/store-display.jpg" alt="iPhone 15 Pro and Pro Max on display stands" ratio="16 / 9" className="visit__photo" parallax={6} />
        </div>
        <div className="visit__stage" aria-hidden="true" />
      </div>
    </section>
  );
}
