import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import CustomEnquiry from '@/components/CustomEnquiry';
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/Icons';
import { SITE } from '@/lib/site';
import { generalEnquiryLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact J Arts on WhatsApp to enquire about Tanjore paintings, sizes, framing and pricing.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Contact</span>
            <h1>
              Let’s <span className="gold-text">talk</span> art
            </h1>
            <p>The quickest way to reach us is WhatsApp. Ask about a painting, sizes, framing or pricing.</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Reveal>
            <div className="cta-band" style={{ marginBottom: 28 }}>
              <h2 style={{ marginTop: 0 }}>
                Message us on <span className="gold-text">WhatsApp</span>
              </h2>
              <p>Share the painting you like and we will reply with details and pricing.</p>
              <a href={generalEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                <WhatsAppIcon /> Start a chat — {SITE.displayPhone}
              </a>
            </div>
          </Reveal>

          <div className="contact-grid">
            <Reveal>
              <a className="contact-card" href={`tel:+${SITE.whatsapp}`}>
                <PhoneIcon />
                <h3>Phone</h3>
                <p>{SITE.displayPhone}</p>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              {SITE.email ? (
                <a className="contact-card" href={`mailto:${SITE.email}`}>
                  <MailIcon />
                  <h3>Email</h3>
                  <p>{SITE.email}</p>
                </a>
              ) : (
                <div className="contact-card">
                  <MailIcon />
                  <h3>Email</h3>
                  <p className="placeholder">Email address coming soon</p>
                </div>
              )}
            </Reveal>
            <Reveal delay={0.16}>
              {SITE.instagram ? (
                <a className="contact-card" href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                  <h3>Instagram</h3>
                  <p>Follow our latest work</p>
                </a>
              ) : (
                <div className="contact-card">
                  <InstagramIcon />
                  <h3>Instagram</h3>
                  <p className="placeholder">Instagram link coming soon</p>
                </div>
              )}
            </Reveal>
            <Reveal delay={0.24}>
              <div className="contact-card">
                <PinIcon />
                <h3>Visit</h3>
                {SITE.address ? <p>{SITE.address}</p> : <p className="placeholder">Address coming soon</p>}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CustomEnquiry id="custom" />
    </>
  );
}
