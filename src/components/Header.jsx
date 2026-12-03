import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { business, phoneHref } from '../data/businessInfo.js';

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Gallery', '#gallery'],
  ['Hours', '#hours'],
  ['Visit', '#visit'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav clay">
        <a className="brand" href="#top" aria-label={`${business.name}, back to top`} onClick={() => setOpen(false)}>
          <span className="brand__badge" aria-hidden="true">13</span>
          <span className="brand__name">Fury 13 Tattoo</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--ember btn--sm" href={phoneHref}>
            <Phone size={18} aria-hidden="true" />
            <span>Call</span>
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu clay" aria-label="Mobile">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
