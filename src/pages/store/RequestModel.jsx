import { useEffect, useRef, useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { Icon } from '../../components/Art.jsx';

const STORAGE = ['Not sure', '64 GB', '128 GB', '256 GB', '512 GB', '1 TB'];
const CONDITION = [
  ['new', 'New'],
  ['preowned', 'Pre-owned'],
  ['either', 'Either'],
];
const EMPTY = { model: '', storage: STORAGE[0], condition: 'either', colour: '', name: '', contact: '', notes: '' };

/** "Can't find your model?": the customer types what they want; the submission is simulated. */
export default function RequestModel({ open, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const heading = useRef(null);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    // after a confirmation, the next opening starts with a fresh form
    setDone((d) => {
      if (d) setForm(EMPTY);
      return null;
    });
  }, [open]);

  useEffect(() => {
    if (done) heading.current?.focus();
  }, [done]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (form.model.trim().length < 3) errs.model = 'Tell us which model you are looking for, e.g. iPhone 14 Pro.';
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.';
    const c = form.contact.trim();
    if (!/^\S+@\S+\.\S+$/.test(c) && !/^(\+27|0)\d{9}$/.test(c.replace(/[\s()-]/g, ''))) errs.contact = 'Enter an email address or a South African mobile number.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`rq-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone({ ref: `REQ-${Math.floor(10000 + Math.random() * 90000)}`, ...form, name: form.name.trim().split(' ')[0] });
    }, 900);
  };

  return (
    <Modal open={open} onClose={onClose} label="Request a phone">
      <div className="request">
        {done ? (
          <div className="confirm" role="status">
            <span className="confirm__icon">
              <Icon name="check" size={26} />
            </span>
            <h3 className="display display--sm" tabIndex={-1} ref={heading}>
              Thanks, {done.name}.
            </h3>
            <p className="body">
              Request <b>{done.ref}</b>: <b>{done.model.trim()}</b>
              {done.storage !== 'Not sure' && `, ${done.storage}`}
              {done.colour.trim() && `, ${done.colour.trim()}`}, condition: {CONDITION.find(([id]) => id === done.condition)[1].toLowerCase()}. We&apos;ll contact you on {done.contact.trim()} within one working day with a price.
            </p>
            <p className="drawer__fine">This is a demonstration: nothing was sent.</p>
            <button type="button" className="btn btn--solid" onClick={onClose}>
              <span>Done</span>
            </button>
          </div>
        ) : (
          <form className="request__form" onSubmit={submit} noValidate>
            <div className="request__head">
              <p className="eyebrow">Sourcing service</p>
              <h3 className="display display--sm">Can&apos;t find your model?</h3>
              <p className="body">Tell us what you&apos;re after. We source new and certified pre-owned stock every week.</p>
            </div>
            <div className="details">
              <div className={`field field--wide${errors.model ? ' is-invalid' : ''}`}>
                <label htmlFor="rq-model">Model</label>
                <input id="rq-model" placeholder="e.g. iPhone 14 Pro Max" value={form.model} onChange={set('model')} aria-invalid={!!errors.model} />
                {errors.model && <p className="field__error">{errors.model}</p>}
              </div>
              <div className="field">
                <label htmlFor="rq-storage">Storage</label>
                <select id="rq-storage" value={form.storage} onChange={set('storage')}>
                  {STORAGE.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="rq-colour">Colour (optional)</label>
                <input id="rq-colour" placeholder="e.g. Deep Purple" value={form.colour} onChange={set('colour')} />
              </div>
              <fieldset className="opt field--wide">
                <legend>Condition</legend>
                <div className="opt__row" role="radiogroup" aria-label="Condition">
                  {CONDITION.map(([id, label]) => (
                    <button key={id} type="button" role="radio" aria-checked={form.condition === id} className="pill" onClick={() => setForm((f) => ({ ...f, condition: id }))}>
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className={`field${errors.name ? ' is-invalid' : ''}`}>
                <label htmlFor="rq-name">Your name</label>
                <input id="rq-name" autoComplete="name" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
                {errors.name && <p className="field__error">{errors.name}</p>}
              </div>
              <div className={`field${errors.contact ? ' is-invalid' : ''}`}>
                <label htmlFor="rq-contact">Email or mobile</label>
                <input id="rq-contact" autoComplete="email" value={form.contact} onChange={set('contact')} aria-invalid={!!errors.contact} />
                {errors.contact && <p className="field__error">{errors.contact}</p>}
              </div>
              <div className="field field--wide">
                <label htmlFor="rq-notes">Anything else (optional)</label>
                <textarea id="rq-notes" maxLength={240} placeholder="Budget, deadline, dual SIM…" value={form.notes} onChange={set('notes')} />
              </div>
            </div>
            <button type="submit" className="btn btn--solid btn--block" disabled={busy}>
              <span>{busy ? 'Sending…' : 'Send request'}</span>
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
