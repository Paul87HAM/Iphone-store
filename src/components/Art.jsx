// Vector drawings: the no-WebGL stand-in for the 3D phone (also used for photo-less cards), and small line icons.
import { useId } from 'react';

/**
 * An iPhone drawn in SVG. `side="back"` shows the camera plateau; `colour` tints the body.
 * Gradient ids are unique per instance so many drawings can share a page.
 */
export function PhoneArt({ colour = '#c2a68a', side = 'front', className, title }) {
  const id = `pa${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 160 320" width="160" height="320" className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'}>
      <defs>
        <linearGradient id={`${id}-rim`} x1="0" x2="1">
          <stop offset="0" stopColor={colour} stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor={colour} stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id={`${id}-scr`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b1d22" />
          <stop offset="0.6" stopColor="#2c2a2a" />
          <stop offset="1" stopColor="#5a4836" />
        </linearGradient>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={colour} />
          <stop offset="1" stopColor={colour} stopOpacity="0.78" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="312" rx="56" ry="6" fill="#000" opacity="0.35" />
      {/* side buttons */}
      <rect x="4" y="62" width="4" height="14" rx="2" fill={colour} />
      <rect x="4" y="86" width="4" height="26" rx="2" fill={colour} />
      <rect x="4" y="118" width="4" height="26" rx="2" fill={colour} />
      <rect x="152" y="92" width="4" height="38" rx="2" fill={colour} />
      <rect x="7" y="6" width="146" height="296" rx="26" fill={`url(#${id}-rim)`} />
      {side === 'front' ? (
        <>
          <rect x="10" y="9" width="140" height="290" rx="23" fill="#060607" />
          <rect x="15" y="14" width="130" height="280" rx="19" fill={`url(#${id}-scr)`} />
          <rect x="58" y="22" width="44" height="12" rx="6" fill="#000" />
          <text x="80" y="92" textAnchor="middle" fontFamily="Manrope, Arial, sans-serif" fontSize="34" fontWeight="600" fill="#f4efe7" opacity="0.92">
            9:41
          </text>
          <path d="M15 210 C60 180 100 240 145 200 L145 294 L15 294 Z" fill="#d6ba96" opacity="0.16" />
        </>
      ) : (
        <>
          <rect x="10" y="9" width="140" height="290" rx="23" fill={`url(#${id}-back)`} />
          <rect x="18" y="18" width="70" height="70" rx="17" fill="#000" opacity="0.12" />
          {[
            [36, 36],
            [36, 70],
            [70, 53],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="13" fill={colour} stroke="#000" strokeOpacity="0.25" />
              <circle cx={cx} cy={cy} r="10" fill="#0b0c10" />
              <circle cx={cx - 2} cy={cy - 2} r="3.5" fill="#2a3550" />
            </g>
          ))}
          <circle cx="72" cy="30" r="4.5" fill="#f3ecd8" />
          <circle cx="72" cy="76" r="3.5" fill="#111" />
        </>
      )}
    </svg>
  );
}

const ICONS = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  device: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 5h3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  battery: (
    <>
      <rect x="3" y="7.5" width="16" height="9" rx="2" />
      <path d="M21 10.5v3M6 10.5v3M9 10.5v3M12 10.5v3" />
    </>
  ),
  returns: <path d="M4 4v6h6M5.5 15a7 7 0 1 0 1.6-7.4L4 10" />,
  truck: (
    <>
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  swap: <path d="M4 8h14l-4-4M20 16H6l4 4" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  back: <path d="M20 12H5M11 6l-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M4 12.5 9.5 18 20 6.5" />,
  bag: (
    <>
      <path d="M5 8h14l-1 12H6z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  rotateL: <path d="M4 4v6h6M5.5 15a7 7 0 1 0 1.6-7.4L4 10" />,
  rotateR: <path d="M20 4v6h-6M18.5 15a7 7 0 1 1-1.6-7.4L20 10" />,
  star: <path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8z" />,
};

export function Icon({ name, size = 18, className }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
