import { useEffect, useRef } from 'react';
import { Icon } from './Art.jsx';

/**
 * Side panel shared by the cart and anything else that slides in.
 * Locks page scroll, closes on Escape or the scrim, and returns focus to the opener.
 */
export default function Drawer({ open, onClose, title, children, footer, label }) {
  const closeBtn = useRef(null);
  const opener = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    document.documentElement.classList.add('drawer-open');
    const t = setTimeout(() => closeBtn.current?.focus(), 350);
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('drawer-open');
      opener.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`scrim${open ? ' is-open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside
        className={`drawer theme-dark${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-hidden={!open}
        inert={open ? undefined : ''}
        data-no-stage
      >
        <header className="drawer__head">
          <h2>{title}</h2>
          <button type="button" ref={closeBtn} className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </button>
        </header>
        <div className="drawer__body">{children}</div>
        {footer && <footer className="drawer__foot">{footer}</footer>}
      </aside>
    </>
  );
}
