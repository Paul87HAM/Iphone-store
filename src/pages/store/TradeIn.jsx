import { useState } from 'react';
import { NOTE_MAX, TRADE_CONDITION, TRADE_MODELS, TRADE_STORAGE, tradeEstimate } from '../../data/store.js';
import { formatPrice } from '../../lib/format.js';
import { useOrder } from '../../context/OrderContext.jsx';
import { SectionHead } from '../../components/Bits.jsx';
import { Icon } from '../../components/Art.jsx';

/** Trade-in estimator: model (or "Other"), storage, condition slider → estimated credit → a credit line in the cart. */
export default function TradeIn() {
  const { add, openOrder } = useOrder();
  const [model, setModel] = useState(TRADE_MODELS[4].id);
  const [otherModel, setOtherModel] = useState('');
  const [storage, setStorage] = useState('128');
  const [condition, setCondition] = useState(2);
  const [added, setAdded] = useState(null);

  const isOther = model === 'other';
  const otherMissing = isOther && !otherModel.trim();
  const credit = tradeEstimate({ model, storage, condition });
  const c = TRADE_CONDITION[condition];
  const modelLabel = isOther ? otherModel.trim() : TRADE_MODELS.find((m) => m.id === model).label;
  const storageLabel = TRADE_STORAGE.find((s) => s.id === storage).label;

  const choose = (fn) => (v) => {
    fn(v);
    setAdded(null);
  };

  const addCredit = () => {
    if (otherMissing) {
      document.getElementById('ti-other')?.focus();
      return;
    }
    const trade = `${isOther ? `Other: ${modelLabel}` : modelLabel} · ${storageLabel} · ${c.label}`;
    add('trade-in', { trade, credit });
    setAdded(trade);
  };

  return (
    <section id="tradein" className="section theme-cream tradein">
      <div className="wrap tradein__grid">
        <div>
          <SectionHead
            eyebrow="Trade-in"
            title="Your old iPhone is *worth something.*"
            lede="Get an estimate in seconds. We confirm the value when we see the phone, in store or when the courier collects it."
          />
          <ul className="tradein__steps" data-reveal>
            <li>
              <b>1</b> Estimate here and add the credit to your cart.
            </li>
            <li>
              <b>2</b> Hand over the phone when you collect, or to the courier at delivery.
            </li>
            <li>
              <b>3</b> We check it in five minutes and wipe it securely. The credit comes off your order.
            </li>
          </ul>
        </div>

        <div className="tradein__panel" data-reveal>
          <fieldset className="opt">
            <legend>Your phone</legend>
            <div className="opt__row" role="radiogroup" aria-label="Model to trade in">
              {TRADE_MODELS.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={model === m.id} className="pill" onClick={() => choose(setModel)(m.id)}>
                  {m.label}
                </button>
              ))}
              <button type="button" role="radio" aria-checked={isOther} aria-controls="ti-other-wrap" className="pill" onClick={() => choose(setModel)('other')}>
                Other
                <small>tell us</small>
              </button>
            </div>
            {isOther && (
              <div className={`field other-field${otherMissing ? ' is-invalid' : ''}`} id="ti-other-wrap">
                <label htmlFor="ti-other">Which model?</label>
                <input
                  id="ti-other"
                  type="text"
                  autoFocus
                  maxLength={NOTE_MAX}
                  placeholder="e.g. iPhone XS Max, iPhone 12 mini"
                  value={otherModel}
                  onChange={(e) => choose(setOtherModel)(e.target.value)}
                  aria-invalid={otherMissing}
                  aria-describedby="ti-other-hint"
                />
                <p className="field__hint" id="ti-other-hint">
                  {otherMissing ? 'Type the model, or choose one from the list.' : 'We start from a cautious estimate and confirm in store.'}
                </p>
              </div>
            )}
          </fieldset>

          <fieldset className="opt">
            <legend>Storage</legend>
            <div className="opt__row" role="radiogroup" aria-label="Storage">
              {TRADE_STORAGE.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={storage === s.id} className="pill" onClick={() => choose(setStorage)(s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="field range-field">
            <label htmlFor="ti-cond">
              Condition · <b>{c.label}</b>
            </label>
            <input
              id="ti-cond"
              type="range"
              min="0"
              max={TRADE_CONDITION.length - 1}
              step="1"
              value={condition}
              onChange={(e) => choose(setCondition)(Number(e.target.value))}
              aria-valuetext={c.label}
              aria-describedby="ti-cond-note"
              style={{ '--p': `${(condition / (TRADE_CONDITION.length - 1)) * 100}%` }}
            />
            <div className="range-field__ticks" aria-hidden="true">
              {TRADE_CONDITION.map((x) => (
                <span key={x.label}>{x.label}</span>
              ))}
            </div>
            <p className="field__hint" id="ti-cond-note">
              {c.note}
            </p>
          </div>

          <div className="tradein__result" aria-live="polite">
            <span>Estimated credit</span>
            <b>{isOther ? `up to ${formatPrice(credit)}` : formatPrice(credit)}</b>
          </div>
          <button type="button" className="btn btn--solid btn--block" onClick={addCredit} disabled={otherMissing}>
            <Icon name="swap" size={16} />
            <span>Add {formatPrice(credit)} credit to my cart</span>
          </button>
          {added && (
            <p className="tradein__added" role="status">
              <Icon name="check" size={16} /> Added: {added}.{' '}
              <button type="button" className="link link--small" onClick={openOrder}>
                View cart
              </button>
            </p>
          )}
          <p className="drawer__fine">Estimates assume the phone powers on, is paid off and is signed out of iCloud.</p>
        </div>
      </div>
    </section>
  );
}
