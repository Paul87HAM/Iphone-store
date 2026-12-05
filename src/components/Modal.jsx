import { useEffect, useRef } from 'react';
import { Icon } from './Art.jsx';

/** Centred dialog (bottom sheet on phones). Escape / scrim / close button dismiss it. */
export default function Modal({ open, onClose, label, children }) {
  const closeBtn = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    document.documentElement.classList.add('modal-open');
    const t = setTimeout(() => closeBtn.current?.focus(), 200);
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('modal-open');
      opener.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className={`modal${open ? ' is-open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
      <div className="modal__scrim" onClick={onClose} />
      <div className="modal__panel theme-cream" role="dialog" aria-modal="true" aria-label={label} data-no-stage>
        <button type="button" ref={closeBtn} className="icon-btn modal__close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        {children}
      </div>
    </div>
  );
}
