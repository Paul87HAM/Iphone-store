import { useEffect, useRef, useState } from 'react';
import { CONDITIONS, NOTE_MAX, WARRANTY, describe, unitPrice } from '../../data/store.js';
import { formatPrice } from '../../lib/format.js';
import { MAX_QTY, useOrder } from '../../context/OrderContext.jsx';
import Modal from '../../components/Modal.jsx';
import QuantitySelector from '../../components/QuantitySelector.jsx';
import { ProductImage } from './Shop.jsx';

const defaults = (item) => ({
  storage: item?.storage?.[0]?.id,
  colour: item?.colours?.[0]?.id,
  condition: item?.preowned ? item.startCondition || 'new' : undefined,
  option: item?.options?.[0]?.id,
  care: false,
  note: '',
});

/** "+R 2 500" / "−R 5 800" / "included" for a price difference. */
const delta = (d) => (d === 0 ? null : `${d > 0 ? '+' : '−'}${formatPrice(Math.abs(d))}`);

/** Storage, colour, condition, accessory option, extended warranty, "Other" request and quantity, with a live price. */
export default function Configure({ item, onClose }) {
  const { add, openOrder } = useOrder();
  const [opts, setOpts] = useState(() => defaults(item));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [other, setOther] = useState(false);
  const shown = useRef(item);
  if (item) shown.current = item; // keep the content while the modal animates closed
  const it = shown.current;

  useEffect(() => {
    if (!item) return;
    setOpts(defaults(item));
    setQty(1);
    setAdded(false);
    setOther(false);
  }, [item]);

  if (!it) return <Modal open={false} onClose={onClose} label="Configure" />;

  const set = (k, v) => setOpts((o) => ({ ...o, [k]: v }));
  const unit = unitPrice(it, opts);
  const base = (patch) => unitPrice(it, { ...opts, care: false, ...patch });
  const colour = it.colours?.find((c) => c.id === opts.colour);
  const isPhone = it.kind === 'phone';

  const note = other ? opts.note.trim() : '';
  const otherMissing = other && !note;

  const confirm = () => {
    if (otherMissing) {
      document.getElementById('cf-other')?.focus();
      return;
    }
    add(it.id, { ...opts, note }, qty);
    setAdded(true);
    setTimeout(() => {
      onClose();
      setAdded(false);
    }, 900);
  };

  return (
    <Modal open={!!item} onClose={onClose} label={`Configure ${it.name}`}>
      <div className="custom custom--apex">
        <div className="custom__media">
          <ProductImage item={it} alt={it.name} />
          {colour && (
            <span className="custom__chip">
              <i style={{ background: colour.hex }} /> {colour.label}
            </span>
          )}
        </div>
        <div className="custom__body">
          <h3 className="display display--sm">{it.name}</h3>
          <p className="body">{it.desc}</p>

          {it.storage && (
            <fieldset className="opt">
              <legend>Storage</legend>
              <div className="opt__row" role="radiogroup" aria-label="Storage">
                {it.storage.map((s) => (
                  <button key={s.id} type="button" role="radio" aria-checked={opts.storage === s.id} className="pill" onClick={() => set('storage', s.id)}>
                    {s.label}
                    {delta(base({ storage: s.id }) - base({ storage: it.storage[0].id })) && (
                      <small>{delta(base({ storage: s.id }) - base({ storage: it.storage[0].id }))}</small>
                    )}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {it.colours && (
            <fieldset className="opt">
              <legend>
                Colour · <span className="opt__current">{colour?.label}</span>
              </legend>
              <div className="opt__row" role="radiogroup" aria-label="Colour">
                {it.colours.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={opts.colour === c.id}
                    aria-label={c.label}
                    title={c.label}
                    className="swatch"
                    style={{ '--sw': c.hex }}
                    onClick={() => set('colour', c.id)}
                  />
                ))}
              </div>
            </fieldset>
          )}

          {it.preowned && (
            <fieldset className="opt">
              <legend>Condition</legend>
              <div className="opt__row" role="radiogroup" aria-label="Condition">
                {CONDITIONS.map((c) => (
                  <button key={c.id} type="button" role="radio" aria-checked={opts.condition === c.id} className="pill" onClick={() => set('condition', c.id)}>
                    {c.label}
                    <small>{delta(base({ condition: c.id }) - base({ condition: 'new' })) || c.note}</small>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {it.options && (
            <fieldset className="opt">
              <legend>{it.optionLabel || 'Option'}</legend>
              <div className="opt__row" role="radiogroup" aria-label={it.optionLabel || 'Option'}>
                {it.options.map((o) => (
                  <button key={o.id} type="button" role="radio" aria-checked={opts.option === o.id} className="pill" onClick={() => set('option', o.id)}>
                    {o.label}
                    {o.delta > 0 && <small>+{formatPrice(o.delta)}</small>}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset className="opt">
            <legend>{isPhone ? 'Extras & requests' : 'Requests'}</legend>
            <div className="opt__row">
              {isPhone && (
                <button type="button" aria-pressed={opts.care} className="pill" onClick={() => set('care', !opts.care)}>
                  {WARRANTY.label}
                  <small>+{formatPrice(WARRANTY.delta)}</small>
                </button>
              )}
              <button type="button" aria-pressed={other} aria-controls="cf-other-wrap" className="pill" onClick={() => setOther((v) => !v)}>
                Other
                <small>tell us</small>
              </button>
            </div>
            {other && (
              <div className={`field other-field${otherMissing ? ' is-invalid' : ''}`} id="cf-other-wrap">
                <label htmlFor="cf-other">Your request</label>
                <input
                  id="cf-other"
                  type="text"
                  autoFocus
                  maxLength={NOTE_MAX}
                  placeholder={isPhone ? 'e.g. a colour not listed, need it by Friday, eSIM only' : 'e.g. gift wrap, need it by Friday'}
                  value={opts.note}
                  onChange={(e) => set('note', e.target.value)}
                  aria-invalid={otherMissing}
                  aria-describedby="cf-other-hint"
                />
                <p className="field__hint" id="cf-other-hint">
                  {otherMissing ? 'Type your request, or tap Other again to remove it.' : `No extra charge · ${opts.note.length}/${NOTE_MAX}`}
                </p>
              </div>
            )}
          </fieldset>

          <div className="custom__foot">
            <QuantitySelector value={qty} onChange={setQty} max={MAX_QTY} label={`Quantity of ${it.name}`} />
            <button type="button" className={`btn btn--solid custom__add${added ? ' is-added' : ''}`} onClick={confirm} disabled={added || otherMissing}>
              <span className="btn__a">Add to cart · {formatPrice(unit * qty)}</span>
              <span className="btn__b">Added</span>
            </button>
          </div>
          <p className="custom__summary" aria-live="polite">
            {describe(it, { ...opts, note }) || 'Standard'} · {formatPrice(unit)} each
          </p>
          <button
            type="button"
            className="link link--small"
            onClick={() => {
              onClose();
              setTimeout(openOrder, 250);
            }}
          >
            View your cart
          </button>
        </div>
      </div>
    </Modal>
  );
}
