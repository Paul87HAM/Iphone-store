import { useState } from 'react';
import { DELIVERY_FEE, FREE_DELIVERY_FROM, PROVINCES } from '../../data/store.js';
import { formatPrice } from '../../lib/format.js';
import { goTo } from '../../lib/navigation.js';
import { MAX_QTY, useOrder } from '../../context/OrderContext.jsx';
import Drawer from '../../components/Drawer.jsx';
import QuantitySelector from '../../components/QuantitySelector.jsx';
import { Icon, PhoneArt } from '../../components/Art.jsx';

const PAY = [
  { id: 'card', label: 'Card' },
  { id: 'eft', label: 'EFT' },
  { id: 'instant', label: 'Instant EFT' },
  { id: 'pay4', label: 'Pay in 4' },
];
const MODES = [
  ['courier', `Courier delivery`],
  ['collect', 'Collect at 42 Long Street'],
];

const EMPTY = {
  name: '',
  phone: '',
  email: '',
  mode: 'courier',
  street: '',
  suburb: '',
  city: '',
  postcode: '',
  province: PROVINCES[0],
  pay: 'card',
  cardNo: '',
  cardExp: '',
  cardCvc: '',
};

export const deliveryFee = (mode, amount) => (mode === 'courier' && amount < FREE_DELIVERY_FROM ? DELIVERY_FEE : 0);

function LineImage({ item }) {
  if (item.kind === 'trade')
    return (
      <span className="line__img line__img--icon" aria-hidden="true">
        <Icon name="swap" size={26} />
      </span>
    );
  return item.img ? <img className="line__img" src={item.img} alt="" /> : <span className="line__img"><PhoneArt side="back" /></span>;
}

/** The cart: lines → checkout (delivery or collection, simulated payment) → confirmation. */
export default function OrderDrawer() {
  const { open, closeOrder, lines, count, goodsTotal, credit, subtotal, hasGoods, setQty, remove, clear } = useOrder();
  const [stage, setStage] = useState('cart');
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);

  const fee = deliveryFee(form.mode, subtotal);
  const total = subtotal + fee;

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const pick = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const place = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your full name.';
    if (!/^(\+27|0)\d{9}$/.test(form.phone.replace(/[\s()-]/g, ''))) errs.phone = 'Use a South African number, e.g. 082 555 0123.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Enter an email address for your invoice.';
    if (form.mode === 'courier') {
      if (form.street.trim().length < 4) errs.street = 'Enter the street address.';
      if (form.suburb.trim().length < 2) errs.suburb = 'Enter the suburb.';
      if (form.city.trim().length < 2) errs.city = 'Enter the city or town.';
      if (!/^\d{4}$/.test(form.postcode.trim())) errs.postcode = 'South African postal codes have four digits.';
    }
    if (form.pay === 'card') {
      if (!/^\d{16}$/.test(form.cardNo.replace(/\s/g, ''))) errs.cardNo = 'Enter the 16-digit card number (any test number).';
      const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(form.cardExp.trim());
      if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) errs.cardExp = 'Use MM/YY.';
      if (!/^\d{3,4}$/.test(form.cardCvc.trim())) errs.cardCvc = '3 or 4 digits.';
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`co-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    // simulated payment authorisation
    setTimeout(() => {
      setDone({
        no: `APX-${Math.floor(100000 + Math.random() * 900000)}`,
        lines: lines.map((l) => ({ key: l.key, name: l.item.name, qty: l.qty, total: l.total, summary: l.summary, trade: l.item.kind === 'trade' })),
        credit,
        fee,
        total,
        name: form.name.trim().split(' ')[0],
        email: form.email.trim(),
        mode: form.mode,
        city: form.city.trim(),
        pay: form.pay,
      });
      clear();
      setBusy(false);
      setStage('done');
    }, 1400);
  };

  const finish = () => {
    closeOrder();
    setTimeout(() => {
      setDone(null);
      setForm(EMPTY);
      setErrors({});
      setStage('cart');
    }, 500);
  };

  const title = stage === 'checkout' ? 'Checkout' : stage === 'done' ? 'Order placed' : `Your cart (${count})`;

  const field = (k, label, props = {}) => (
    <div className={`field${errors[k] ? ' is-invalid' : ''}${props.wide ? ' field--wide' : ''}`}>
      <label htmlFor={`co-${k}`}>{label}</label>
      <input id={`co-${k}`} value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `co-${k}-err` : undefined} {...props.input} />
      {errors[k] && (
        <p className="field__error" id={`co-${k}-err`}>
          {errors[k]}
        </p>
      )}
    </div>
  );

  const totals = (fees) => (
    <dl className="totals">
      <div>
        <dt>Items</dt>
        <dd>{formatPrice(fees.goods)}</dd>
      </div>
      {fees.credit > 0 && (
        <div>
          <dt>Trade-in credit</dt>
          <dd>−{formatPrice(fees.credit)}</dd>
        </div>
      )}
      {fees.fee !== undefined && (
        <div>
          <dt>{fees.mode === 'collect' ? 'Collection' : 'Courier'}</dt>
          <dd>{fees.fee ? formatPrice(fees.fee) : 'Free'}</dd>
        </div>
      )}
    </dl>
  );

  let body;
  let footer = null;
  if (stage === 'done' && done) {
    const payNote = {
      card: 'Paid by card.',
      eft: `Pay by EFT within 48 hours using reference ${done.no}. We'll email the banking details to ${done.email}.`,
      instant: 'Paid by Instant EFT.',
      pay4: `Pay in 4: ${formatPrice(Math.ceil(done.total / 4))} today, then three more payments every two weeks.`,
    }[done.pay];
    body = (
      <div className="placed" role="status">
        <span className="confirm__icon">
          <Icon name="check" size={26} />
        </span>
        <p className="display display--sm">Thank you, {done.name}.</p>
        <p className="body">
          Order <b>{done.no}</b>{' '}
          {done.mode === 'courier'
            ? `will be couriered to ${done.city} in 1–3 working days. We'll SMS the tracking number.`
            : 'will be ready to collect at 42 Long Street within two hours, during store hours. Bring your ID.'}
        </p>
        <ul className="placed__lines">
          {done.lines.map((l) => (
            <li key={l.key}>
              <span>
                {l.trade ? l.name : `${l.qty} × ${l.name}`}
                {l.summary && <small>{l.summary}</small>}
              </span>
              <b>{l.trade ? `−${formatPrice(-l.total)}` : formatPrice(l.total)}</b>
            </li>
          ))}
        </ul>
        <div className="placed__totals">{totals({ goods: done.total - done.fee + done.credit, credit: done.credit, fee: done.fee, mode: done.mode })}</div>
        <p className="body">{payNote}</p>
        <div className="drawer__total">
          <span>Total</span>
          <b>{formatPrice(done.total)}</b>
        </div>
        <p className="drawer__fine">This is a demonstration: no payment was taken and no order was sent.</p>
      </div>
    );
    footer = (
      <button type="button" className="btn btn--solid btn--block" onClick={finish}>
        <span>Done</span>
      </button>
    );
  } else if (stage === 'checkout' && hasGoods) {
    body = (
      <form id="checkout" className="checkout" onSubmit={place} noValidate>
        <p className="demo-note">
          <Icon name="shield" size={16} /> Demonstration checkout: no payment is taken. Use any test details.
        </p>
        <fieldset className="opt">
          <legend>Delivery</legend>
          <div className="opt__row" role="radiogroup" aria-label="Delivery or collection">
            {MODES.map(([id, label]) => (
              <button key={id} type="button" role="radio" aria-checked={form.mode === id} className="pill" onClick={() => pick('mode', id)}>
                {label}
                <small>{id === 'collect' ? 'free' : deliveryFee('courier', subtotal) ? formatPrice(DELIVERY_FEE) : 'free'}</small>
              </button>
            ))}
          </div>
          {form.mode === 'courier' && subtotal < FREE_DELIVERY_FROM && (
            <p className="field__hint opt__hint">Free courier delivery on orders over {formatPrice(FREE_DELIVERY_FROM)}.</p>
          )}
        </fieldset>
        {form.mode === 'courier' && (
          <div className="details details--tight">
            {field('street', 'Street address', { wide: true, input: { autoComplete: 'address-line1' } })}
            {field('suburb', 'Suburb', { input: { autoComplete: 'address-level3' } })}
            {field('city', 'City / town', { input: { autoComplete: 'address-level2' } })}
            {field('postcode', 'Postal code', { input: { inputMode: 'numeric', autoComplete: 'postal-code', maxLength: 4 } })}
            <div className="field">
              <label htmlFor="co-province">Province</label>
              <select id="co-province" value={form.province} onChange={set('province')}>
                {PROVINCES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>
        )}
        {field('name', 'Full name', { input: { autoComplete: 'name' } })}
        <div className="details details--tight">
          {field('phone', 'Mobile number', { input: { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '082 555 0123' } })}
          {field('email', 'Email', { input: { type: 'email', autoComplete: 'email', inputMode: 'email' } })}
        </div>
        <fieldset className="opt">
          <legend>Payment</legend>
          <div className="opt__row" role="radiogroup" aria-label="Payment">
            {PAY.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={form.pay === p.id} className="pill" onClick={() => pick('pay', p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>
        {form.pay === 'card' && (
          <div className="details details--card">
            {field('cardNo', 'Card number', { wide: true, input: { inputMode: 'numeric', autoComplete: 'off', placeholder: '4242 4242 4242 4242', maxLength: 19 } })}
            {field('cardExp', 'Expiry', { input: { inputMode: 'numeric', autoComplete: 'off', placeholder: 'MM/YY', maxLength: 5 } })}
            {field('cardCvc', 'CVC', { input: { inputMode: 'numeric', autoComplete: 'off', placeholder: '123', maxLength: 4 } })}
          </div>
        )}
        {form.pay === 'eft' && <p className="pay-note">We&apos;ll email banking details and your reference. Your order is reserved for 48 hours.</p>}
        {form.pay === 'instant' && <p className="pay-note">You would be sent to your bank&apos;s secure page to approve the payment (simulated).</p>}
        {form.pay === 'pay4' && (
          <p className="pay-note">
            Four interest-free payments of <b>{formatPrice(Math.ceil(total / 4))}</b>, the first today and then every two weeks (simulated).
          </p>
        )}
        <div className="order-summary">
          <h3>Order summary</h3>
          <ul>
            {lines.map((l) => (
              <li key={l.key}>
                <span>
                  {l.item.kind === 'trade' ? l.item.name : `${l.qty} × ${l.item.name}`}
                  {l.summary && <small>{l.summary}</small>}
                </span>
                <b>{l.item.kind === 'trade' ? `−${formatPrice(-l.total)}` : formatPrice(l.total)}</b>
              </li>
            ))}
          </ul>
          {totals({ goods: goodsTotal, credit, fee, mode: form.mode })}
        </div>
      </form>
    );
    footer = (
      <>
        <div className="drawer__total">
          <span>Total</span>
          <b>{formatPrice(total)}</b>
        </div>
        <div className="drawer__actions">
          <button type="button" className="btn" onClick={() => setStage('cart')}>
            <Icon name="back" size={16} />
            <span>Back</span>
          </button>
          <button type="submit" form="checkout" className="btn btn--solid" disabled={busy}>
            <span>{busy ? 'Processing…' : `Place order · ${formatPrice(total)}`}</span>
          </button>
        </div>
      </>
    );
  } else {
    body =
      lines.length === 0 ? (
        <div className="drawer__empty">
          <Icon name="device" size={34} />
          <p className="display display--sm">Your cart is empty.</p>
          <p className="body">Choose an iPhone or an accessory, or estimate your trade-in.</p>
          <button
            type="button"
            className="btn btn--solid"
            onClick={() => {
              closeOrder();
              setTimeout(() => goTo('shop'), 400);
            }}
          >
            <span>Shop iPhones</span>
          </button>
        </div>
      ) : (
        <ul className="lines">
          {lines.map((l) => (
            <li key={l.key} className="line">
              <LineImage item={l.item} />
              <div className="line__info">
                <h3>{l.item.name}</h3>
                {l.summary && <p>{l.summary}</p>}
                <div className="line__row">
                  {l.item.kind === 'trade' ? (
                    <span className="line__tag">Confirmed at hand-over</span>
                  ) : (
                    <QuantitySelector value={l.qty} min={0} max={MAX_QTY} onChange={(q) => setQty(l.key, q)} label={`Quantity of ${l.item.name}`} />
                  )}
                  <span className="line__price">{l.item.kind === 'trade' ? `−${formatPrice(-l.total)}` : formatPrice(l.total)}</span>
                </div>
                <button type="button" className="link link--small" onClick={() => remove(l.key)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      );
    if (lines.length) {
      footer = (
        <>
          {totals({ goods: goodsTotal, credit })}
          <div className="drawer__total">
            <span>Subtotal</span>
            <b>{formatPrice(subtotal)}</b>
          </div>
          <p className="drawer__fine">
            {hasGoods
              ? `Prices include VAT. Courier ${formatPrice(DELIVERY_FEE)}, free over ${formatPrice(FREE_DELIVERY_FROM)}, or collect in store for free.`
              : 'Add a phone or an accessory to use your trade-in credit.'}
          </p>
          <button type="button" className="btn btn--solid btn--block" onClick={() => setStage('checkout')} disabled={!hasGoods}>
            <span>Checkout</span>
            <Icon name="arrow" size={16} />
          </button>
        </>
      );
    }
  }

  return (
    <Drawer open={open} onClose={stage === 'done' ? finish : closeOrder} title={title} footer={footer} label="Your cart">
      {body}
    </Drawer>
  );
}
