import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap.js';
import { CATEGORIES, PRODUCTS, fromPrice } from '../../data/store.js';
import { formatPrice } from '../../lib/format.js';
import { SectionHead } from '../../components/Bits.jsx';
import { Icon, PhoneArt } from '../../components/Art.jsx';

/** A product photo that falls back to the drawn phone in the model's first colour if it fails to load. */
export function ProductImage({ item, alt, className }) {
  const [failed, setFailed] = useState(!item.img);
  if (failed)
    return (
      <span className={`art-card ${className || ''}`} role="img" aria-label={alt}>
        <PhoneArt colour={item.colours?.[0]?.hex || '#a7a39b'} side="back" />
      </span>
    );
  return <img className={className} src={item.img} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

/** The shop: category filter, a card per product, and a "can't find your model?" request card. */
export default function Shop({ onChoose, onRequest }) {
  const [cat, setCat] = useState('all');
  const grid = useRef(null);
  const preowned = cat === 'preowned';
  const items = cat === 'all' ? PRODUCTS : preowned ? PRODUCTS.filter((p) => p.preowned) : PRODUCTS.filter((p) => p.cat === cat);

  // cards settle in whenever the filter changes
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
  }, [cat]);

  const choose = (p) => onChoose(preowned ? { ...p, startCondition: 'gradeB' } : p);

  return (
    <section id="shop" className="section theme-cream shop-section">
      <div className="wrap">
        <SectionHead
          eyebrow="Shop"
          title="Choose your *iPhone*"
          lede="Every price includes VAT, a 12-month warranty and free setup in store. Pre-owned phones are certified on 52 points."
          center
        />

        <div className="cats" role="group" aria-label="Filter the shop">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="pill" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        <ul className="cards cards--menu cards--shop" ref={grid}>
          {items.map((p) => {
            const price = preowned ? fromPrice(p, 'gradeB') : p.price;
            const from = preowned || p.storage?.length > 1 || p.preowned || p.options?.some((o) => o.delta > 0);
            return (
              <li key={p.id} className="card card--menu card--product" data-reveal-card>
                <button type="button" className="card__media" onClick={() => choose(p)} aria-label={`Configure ${p.name}`} tabIndex={-1}>
                  <ProductImage item={p} alt={p.name} />
                  {(preowned || p.tag) && <span className="card__badge">{preowned ? 'Certified pre-owned' : p.tag}</span>}
                </button>
                <div className="card__body">
                  <div className="card__row">
                    <h3 className="card__title">{p.name}</h3>
                    <span className="card__price">
                      {from && <small>from </small>}
                      {formatPrice(price)}
                    </span>
                  </div>
                  <p className="card__desc">{p.desc}</p>
                  {p.preowned && !preowned && <p className="card__note">Pre-owned from {formatPrice(fromPrice(p, 'gradeB'))}</p>}
                  <button type="button" className="btn btn--small btn--block" onClick={() => choose(p)}>
                    <span>{p.kind === 'phone' ? 'Choose options' : 'Add to cart'}</span>
                  </button>
                </div>
              </li>
            );
          })}
          <li className="card card--request" data-reveal-card>
            <span className="card--request__icon">
              <Icon name="search" size={26} />
            </span>
            <h3 className="card__title">Can&apos;t find your model?</h3>
            <p className="card__desc">
              Looking for a 14 Pro, a 12 mini, a specific colour or 1 TB? Tell us what you want and we&apos;ll source it, usually within a week.
            </p>
            <button type="button" className="btn btn--solid btn--small btn--block" onClick={onRequest}>
              <span>Request a phone</span>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
