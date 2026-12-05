import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap.js';
import { useScrollStory } from '../../hooks/useScrollStory.js';
import { useMagnetic } from '../../hooks/useMagnetic.js';
import { OrderProvider, useOrder } from '../../context/OrderContext.jsx';
import { STORE_HOURS } from '../../data/store.js';
import Nav from '../../components/Nav.jsx';
import Footer from '../../components/Footer.jsx';
import Stage3D from '../../components/Stage3D.jsx';
import { Icon, PhoneArt } from '../../components/Art.jsx';
import Hero from './Hero.jsx';
import { Why, Camera, Preowned, Visit } from './Story.jsx';
import Shop from './Shop.jsx';
import TradeIn from './TradeIn.jsx';
import Configure from './Configure.jsx';
import RequestModel from './RequestModel.jsx';
import OrderDrawer from './OrderDrawer.jsx';

const loadPhone = () => import('../../three/PhoneScene.js').then((m) => m.PhoneScene);

// Where the phone sits in each chapter. The shop and the trade-in estimator are full of
// buttons, so the phone is not there at all (opacity 0 and listed in `hidden`).
const STORY = {
  desktop: {
    hero: { x: 0.4, y: -0.04, scale: 1, yaw: -0.35, opacity: 1 },
    why: { x: -0.44, y: -0.04, scale: 0.92, yaw: 0.45, opacity: 1 },
    camera: { x: 0.4, y: -0.02, scale: 1.12, yaw: Math.PI + 0.35, opacity: 1 },
    preowned: { x: -0.44, y: -0.04, scale: 0.92, yaw: Math.PI * 2 - 0.4, opacity: 1 },
    shop: { x: -0.44, y: -0.04, scale: 0.92, yaw: Math.PI * 2 - 0.4, opacity: 0 },
    tradein: { x: 0.42, y: -0.04, scale: 0.9, yaw: Math.PI * 2, opacity: 0 },
    visit: { x: 0.42, y: -0.04, scale: 0.9, yaw: Math.PI * 2 + 0.4, opacity: 1 },
  },
  mobile: {
    hero: { x: 0, y: 0.56, scale: 0.5, yaw: -0.3, opacity: 1 },
    why: { x: 0, y: 0, scale: 0.7, yaw: 0.45, opacity: 0.16 },
    camera: { x: 0, y: 0, scale: 0.72, yaw: Math.PI + 0.3, opacity: 0.18 },
    preowned: { x: 0, y: 0, scale: 0.7, yaw: Math.PI * 2 - 0.4, opacity: 0.16 },
    shop: { x: 0, y: 0, scale: 0.7, yaw: Math.PI * 2 - 0.4, opacity: 0 },
    tradein: { x: 0, y: 0, scale: 0.7, yaw: Math.PI * 2, opacity: 0 },
    visit: { x: 0, y: 0, scale: 0.72, yaw: Math.PI * 2 + 0.4, opacity: 0.16 },
  },
  order: ['why', 'camera', 'preowned', 'shop', 'tradein', 'visit'],
  hidden: ['shop', 'tradein'],
  after: ({ reduce }) => {
    if (reduce) return;
    // the 52 checks tick through as the section scrolls past
    const items = gsap.utils.toArray('.checks li');
    if (items.length)
      gsap.fromTo(
        items,
        { opacity: 0.25 },
        { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.checks', start: 'top 85%', end: 'bottom 55%', scrub: true } }
      );
  },
};

const LINKS = [
  { id: 'shop', label: 'Shop' },
  { id: 'why', label: 'Why Apex' },
  { id: 'camera', label: 'Camera' },
  { id: 'preowned', label: 'Pre-owned' },
  { id: 'tradein', label: 'Trade-in' },
  { id: 'visit', label: 'Visit' },
];

function CartButton() {
  const { count, bump, openOrder } = useOrder();
  const badge = useRef(null);
  useEffect(() => {
    if (bump && badge.current) gsap.fromTo(badge.current, { scale: 1.8 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1,0.5)' });
  }, [bump]);
  return (
    <button type="button" className="nav__order" onClick={openOrder} aria-label={`Open your cart, ${count} item${count === 1 ? '' : 's'}`}>
      <Icon name="bag" />
      <span className="link">Cart</span>
      <span className="nav__count" ref={badge}>
        {count}
      </span>
    </button>
  );
}

function Site({ ready }) {
  useScrollStory(STORY);
  useMagnetic();
  const [item, setItem] = useState(null);
  const [requesting, setRequesting] = useState(false);
  const close = useCallback(() => setItem(null), []);
  const closeRequest = useCallback(() => setRequesting(false), []);

  return (
    <div className="site site--apex">
      <Nav brand={{ name: 'Apex', sub: 'Mobile · Cape Town' }} links={LINKS} action={<CartButton />} />
      <Stage3D load={loadPhone} fallback={<PhoneArt />} label="iPhone" />
      <main id="main">
        <Hero ready={ready} />
        <Why />
        <Camera />
        <Preowned />
        <Shop onChoose={setItem} onRequest={() => setRequesting(true)} />
        <TradeIn />
        <Visit />
      </main>
      <Footer
        name="Apex Mobile"
        tagline="Cape Town's iPhone specialists."
        hours={STORE_HOURS}
        address="42 Long Street, Cape Town"
        phone="021 555 0190"
        delivery="Courier delivery nationwide, 1–3 working days"
      />
      <Configure item={item} onClose={close} />
      <RequestModel open={requesting} onClose={closeRequest} />
      <OrderDrawer />
    </div>
  );
}

export default function Store({ ready }) {
  return (
    <OrderProvider>
      <Site ready={ready} />
    </OrderProvider>
  );
}
