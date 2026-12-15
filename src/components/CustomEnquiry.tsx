import Reveal from './Reveal';
import { WhatsAppIcon } from './Icons';
import { customEnquiryLink } from '@/lib/whatsapp';

/** "Custom painting" call-to-action: opens WhatsApp with a pre-filled brief to complete. */
export default function CustomEnquiry({ id = 'custom' }: { id?: string }) {
  return (
    <section className="section" style={{ paddingTop: 0 }} aria-labelledby={`${id}-title`} id={id}>
      <div className="wrap">
        <Reveal>
          <div className="cta-band">
            <span className="eyebrow">Custom paintings</span>
            <h2 id={`${id}-title`}>
              Want a painting <span className="gold-text">made for you?</span>
            </h2>
            <p>
              Tell us the deity or subject, the size and framing you have in mind, and when you need it. Send your
              enquiry on WhatsApp and we will reply with details, timeline and pricing.
            </p>
            <a href={customEnquiryLink()} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
              <WhatsAppIcon /> Enquire about a custom painting
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
