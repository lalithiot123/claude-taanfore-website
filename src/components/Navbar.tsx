'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { WhatsAppIcon } from './Icons';
import { NAV_LINKS, SITE } from '@/lib/site';
import { generalEnquiryLink } from '@/lib/whatsapp';

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${solid || open ? 'nav--solid' : ''}`} style={{ zIndex: 100 }}>
        <div className="wrap nav__inner" style={{ width: '100%' }}>
          <Logo onClick={() => setOpen(false)} />
          <nav aria-label="Primary">
            <ul className="nav__links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nav__link" aria-current={isActive(pathname, l.href) ? 'page' : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--sm nav__cta">
            <WhatsAppIcon /> Enquire
          </a>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
        <ul>
          {NAV_LINKS.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: open ? `${0.1 + i * 0.07}s` : '0s' }}>
              <Link href={l.href} className="m-link" aria-current={isActive(pathname, l.href) ? 'page' : undefined}>
                <small>0{i + 1}</small>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu__foot">
          <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--block">
            <WhatsAppIcon /> Enquire on WhatsApp
          </a>
          <span>{SITE.displayPhone}</span>
        </div>
      </div>
    </>
  );
}
