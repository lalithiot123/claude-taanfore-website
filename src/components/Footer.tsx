import Link from 'next/link';
import Logo from './Logo';
import { WhatsAppIcon } from './Icons';
import { NAV_LINKS, SITE } from '@/lib/site';
import { generalEnquiryLink, customEnquiryLink } from '@/lib/whatsapp';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="footer__about">
              Handcrafted Tanjore paintings — gold-foil devotional art in the South Indian tradition.
            </p>
          </div>
          <div>
            <p className="footer__title">Explore</p>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__title">Connect</p>
            <ul>
              <li>
                <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={customEnquiryLink()} target="_blank" rel="noopener noreferrer">
                  Custom paintings
                </a>
              </li>
              <li>
                {SITE.instagram ? (
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                ) : (
                  <span>Instagram — coming soon</span>
                )}
              </li>
              <li>
                {SITE.email ? <a href={`mailto:${SITE.email}`}>{SITE.email}</a> : <span>Email — coming soon</span>}
              </li>
            </ul>
          </div>
          <div>
            <p className="footer__title">Enquiries</p>
            <ul>
              <li>
                <a href={`tel:+${SITE.whatsapp}`}>{SITE.displayPhone}</a>
              </li>
              <li>
                <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--wa btn--sm" style={{ marginTop: 10 }}>
                  <WhatsAppIcon /> Chat with us
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} J Arts. All rights reserved.</span>
          <span>Handcrafted Tanjore art</span>
        </div>
      </div>
    </footer>
  );
}
