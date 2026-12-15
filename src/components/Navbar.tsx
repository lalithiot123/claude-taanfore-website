'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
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

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul>
              {NAV_LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} className="m-link" aria-current={isActive(pathname, l.href) ? 'page' : undefined}>
                    <small>0{i + 1}</small>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mobile-menu__foot">
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--block">
                <WhatsAppIcon /> Enquire on WhatsApp
              </a>
              <span>{SITE.displayPhone}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
