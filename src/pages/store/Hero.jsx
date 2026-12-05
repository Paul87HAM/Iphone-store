import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap.js';
import { goTo } from '../../lib/navigation.js';
import { stageControl } from '../../lib/stage.js';
import SplitText from '../../components/SplitText.jsx';
import { Icon } from '../../components/Art.jsx';

/** Graphite showroom light, Long Street behind the glass, and the 3D iPhone (drawn by Stage3D). */
export default function Hero({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero__bg img', { scale: 1.12 }, { scale: 1, duration: 2.6 }, 0)
        .fromTo('.hero__lamp', { opacity: 0 }, { opacity: 1, duration: 1.8 }, 0.2)
        .fromTo('.hero .hsplit .split__i', { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.07, ease: 'power4.out' }, 0.1)
        .fromTo('.hero [data-hero-in]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 }, 0.5)
        .fromTo('.hero__tool', { y: 60, opacity: 0, rotate: 12 }, { y: 0, opacity: 1, rotate: 5, duration: 1.6 }, 0.6);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" className="hero hero--apex theme-dark" ref={root}>
      <div className="hero__bg" aria-hidden="true">
        <img src="images/store-street.jpg" alt="" decoding="async" />
        <span className="hero__lamp" />
        <span className="hero__plinth" />
      </div>

      <figure className="hero__tool hero__tool--box" aria-hidden="true">
        <img src="images/story-box.jpg" alt="" decoding="async" />
      </figure>

      <div className="hero__ui wrap">
        <div className="hero__copy">
          <p className="eyebrow" data-hero-in>
            Apex Mobile · 42 Long Street, Cape Town
          </p>
          <SplitText as="h1" text="The iPhone you want. *Priced right.*" className="display display--xl hero__title" reveal={false} />
          <p className="lede" data-hero-in>
            New and certified pre-owned iPhones, with a 12-month warranty.
          </p>
          <div className="hero__actions" data-hero-in>
            <button type="button" className="btn btn--solid btn--lg" onClick={() => goTo('shop')} data-magnetic>
              <span>Shop iPhones</span>
              <Icon name="arrow" size={16} />
            </button>
            <button type="button" className="btn btn--lg" onClick={() => goTo('tradein')}>
              <Icon name="swap" size={16} />
              <span>Trade in</span>
            </button>
          </div>
        </div>

        <div className="hero__stagehint" data-hero-in>
          <button type="button" className="icon-btn" onClick={() => stageControl.rotate(-Math.PI / 2)} aria-label="Turn the phone left">
            <Icon name="rotateL" />
          </button>
          <p>
            <span className="hint-fine">Move to tilt · drag to turn · click to flip</span>
            <span className="hint-coarse">Tap the phone to flip it over</span>
          </p>
          <button type="button" className="icon-btn" onClick={() => stageControl.rotate(Math.PI / 2)} aria-label="Turn the phone right">
            <Icon name="rotateR" />
          </button>
        </div>
      </div>
    </section>
  );
}
